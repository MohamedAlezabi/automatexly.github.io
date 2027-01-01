-- Prompt store: stars, referrals and premium prompts (phase 1).
-- Run once in the Supabase SQL Editor, after schema.sql.
-- Every star change happens inside the functions below, never from the browser.

BEGIN;

-- 1. Wallet columns on the existing profiles table.
-- profiles already blocks users from updating anything but full_name,
-- so nobody can edit their own stars.
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS stars INTEGER NOT NULL DEFAULT 0 CHECK (stars >= 0);
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS referral_code TEXT UNIQUE;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS referred_by UUID REFERENCES public.profiles(id);

-- 2. Every star added or spent, with the reason.
CREATE TABLE IF NOT EXISTS public.star_ledger (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  delta INTEGER NOT NULL,
  reason TEXT NOT NULL CHECK (reason IN ('welcome', 'referral_given', 'referral_joined', 'unlock', 'purchase', 'admin')),
  note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.star_ledger ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users see own star history." ON public.star_ledger;
CREATE POLICY "Users see own star history." ON public.star_ledger FOR SELECT USING (auth.uid() = user_id);
REVOKE INSERT, UPDATE, DELETE ON public.star_ledger FROM anon, authenticated;

-- 3. Premium prompts. Add them in the Table Editor, not in this public repo.
-- No SELECT policy: the text is only returned by list_premium_prompts() to people who opened it.
CREATE TABLE IF NOT EXISTS public.premium_prompts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title_ar TEXT NOT NULL,
  title_en TEXT NOT NULL,
  category TEXT,
  star_cost INTEGER NOT NULL DEFAULT 5 CHECK (star_cost > 0),
  body TEXT NOT NULL,
  is_published BOOLEAN NOT NULL DEFAULT false,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.premium_prompts ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.premium_prompts FROM anon, authenticated;

-- 4. Who opened which prompt.
CREATE TABLE IF NOT EXISTS public.prompt_unlocks (
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  prompt_id UUID NOT NULL REFERENCES public.premium_prompts(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, prompt_id)
);
ALTER TABLE public.prompt_unlocks ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users see own unlocks." ON public.prompt_unlocks;
CREATE POLICY "Users see own unlocks." ON public.prompt_unlocks FOR SELECT USING (auth.uid() = user_id);
REVOKE INSERT, UPDATE, DELETE ON public.prompt_unlocks FROM anon, authenticated;

-- 5. Who invited whom. One row per new account.
CREATE TABLE IF NOT EXISTS public.referrals (
  referred_id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  referrer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.referrals ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users see referrals they made." ON public.referrals;
CREATE POLICY "Users see referrals they made." ON public.referrals FOR SELECT USING (auth.uid() = referrer_id);
REVOKE INSERT, UPDATE, DELETE ON public.referrals FROM anon, authenticated;

-- Rules, in one place so they are easy to change.
CREATE OR REPLACE FUNCTION public.store_rule(rule TEXT) RETURNS INTEGER
LANGUAGE sql IMMUTABLE SET search_path = public AS $$
  SELECT CASE rule
    WHEN 'welcome' THEN 5            -- stars for signing up
    WHEN 'referrer' THEN 10          -- stars for the person who invited
    WHEN 'referred' THEN 5           -- extra stars for the new person
    WHEN 'monthly_cap' THEN 20       -- referral rewards per person per month
    WHEN 'claim_days' THEN 7         -- a new account can claim an invite within this many days
  END
$$;

-- Wallet: makes the invite code and gives the welcome stars once. Returns stars and code.
CREATE OR REPLACE FUNCTION public.ensure_wallet()
RETURNS TABLE (stars INTEGER, referral_code TEXT, invited INTEGER)
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  uid UUID := auth.uid();
  code TEXT;
BEGIN
  IF uid IS NULL THEN RAISE EXCEPTION 'not_signed_in'; END IF;

  PERFORM 1 FROM profiles p WHERE p.id = uid FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'no_profile'; END IF;

  IF (SELECT p.referral_code FROM profiles p WHERE p.id = uid) IS NULL THEN
    LOOP
      code := upper(substr(md5(random()::text || uid::text), 1, 6));
      EXIT WHEN NOT EXISTS (SELECT 1 FROM profiles p WHERE p.referral_code = code);
    END LOOP;
    UPDATE profiles SET referral_code = code WHERE id = uid;
  END IF;

  IF NOT EXISTS (SELECT 1 FROM star_ledger l WHERE l.user_id = uid AND l.reason = 'welcome') THEN
    UPDATE profiles SET stars = profiles.stars + store_rule('welcome') WHERE id = uid;
    INSERT INTO star_ledger (user_id, delta, reason) VALUES (uid, store_rule('welcome'), 'welcome');
  END IF;

  RETURN QUERY
    SELECT p.stars, p.referral_code, (SELECT count(*)::int FROM referrals r WHERE r.referrer_id = uid)
    FROM profiles p WHERE p.id = uid;
END;
$$;

-- Invite: the new person claims the code they arrived with. Rewards both, once.
CREATE OR REPLACE FUNCTION public.claim_referral(code TEXT)
RETURNS TEXT
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  uid UUID := auth.uid();
  inviter UUID;
  joined TIMESTAMPTZ;
BEGIN
  IF uid IS NULL THEN RAISE EXCEPTION 'not_signed_in'; END IF;
  IF EXISTS (SELECT 1 FROM referrals WHERE referred_id = uid) THEN RETURN 'already_claimed'; END IF;

  SELECT id INTO inviter FROM profiles WHERE referral_code = upper(trim(code));
  IF inviter IS NULL THEN RETURN 'unknown_code'; END IF;
  IF inviter = uid THEN RETURN 'own_code'; END IF;

  SELECT created_at INTO joined FROM profiles WHERE id = uid;
  IF joined < now() - make_interval(days => store_rule('claim_days')) THEN RETURN 'too_late'; END IF;

  INSERT INTO referrals (referred_id, referrer_id) VALUES (uid, inviter);
  UPDATE profiles SET referred_by = inviter, stars = stars + store_rule('referred') WHERE id = uid;
  INSERT INTO star_ledger (user_id, delta, reason) VALUES (uid, store_rule('referred'), 'referral_joined');

  IF (SELECT count(*) FROM star_ledger
      WHERE user_id = inviter AND reason = 'referral_given'
        AND created_at > date_trunc('month', now())) < store_rule('monthly_cap') THEN
    UPDATE profiles SET stars = stars + store_rule('referrer') WHERE id = inviter;
    INSERT INTO star_ledger (user_id, delta, reason) VALUES (inviter, store_rule('referrer'), 'referral_given');
  END IF;

  RETURN 'ok';
END;
$$;

-- Premium list: everyone sees titles and prices; the text only for prompts you opened.
CREATE OR REPLACE FUNCTION public.list_premium_prompts()
RETURNS TABLE (id UUID, title_ar TEXT, title_en TEXT, category TEXT, star_cost INTEGER, unlocked BOOLEAN, body TEXT)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT p.id, p.title_ar, p.title_en, p.category, p.star_cost,
         (u.user_id IS NOT NULL) AS unlocked,
         CASE WHEN u.user_id IS NOT NULL THEN p.body END AS body
  FROM premium_prompts p
  LEFT JOIN prompt_unlocks u ON u.prompt_id = p.id AND u.user_id = auth.uid()
  WHERE p.is_published
  ORDER BY p.sort_order, p.created_at;
$$;

-- Open a premium prompt with stars. Returns its text.
CREATE OR REPLACE FUNCTION public.unlock_prompt(pid UUID)
RETURNS TEXT
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  uid UUID := auth.uid();
  cost INTEGER;
  balance INTEGER;
BEGIN
  IF uid IS NULL THEN RAISE EXCEPTION 'not_signed_in'; END IF;

  SELECT star_cost INTO cost FROM premium_prompts WHERE id = pid AND is_published;
  IF cost IS NULL THEN RAISE EXCEPTION 'no_such_prompt'; END IF;

  IF NOT EXISTS (SELECT 1 FROM prompt_unlocks WHERE user_id = uid AND prompt_id = pid) THEN
    SELECT stars INTO balance FROM profiles WHERE id = uid FOR UPDATE;
    IF balance < cost THEN RAISE EXCEPTION 'not_enough_stars'; END IF;
    UPDATE profiles SET stars = stars - cost WHERE id = uid;
    INSERT INTO prompt_unlocks (user_id, prompt_id) VALUES (uid, pid);
    INSERT INTO star_ledger (user_id, delta, reason, note) VALUES (uid, -cost, 'unlock', pid::text);
  END IF;

  RETURN (SELECT body FROM premium_prompts WHERE id = pid);
END;
$$;

-- Admin only: add stars after someone pays by hand.
-- Example: SELECT admin_add_stars('buyer@example.com', 50, '10 LYD cash, 31 Dec');
CREATE OR REPLACE FUNCTION public.admin_add_stars(buyer_email TEXT, amount INTEGER, note TEXT DEFAULT NULL)
RETURNS INTEGER
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  buyer UUID;
  new_balance INTEGER;
BEGIN
  -- From the SQL Editor auth.uid() is empty, which is allowed. From the site, only admins.
  IF auth.uid() IS NOT NULL AND NOT EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin') THEN
    RAISE EXCEPTION 'admins_only';
  END IF;
  SELECT id INTO buyer FROM auth.users WHERE lower(email) = lower(trim(buyer_email));
  IF buyer IS NULL THEN RAISE EXCEPTION 'no_account_with_that_email'; END IF;

  UPDATE profiles SET stars = stars + amount WHERE id = buyer RETURNING stars INTO new_balance;
  INSERT INTO star_ledger (user_id, delta, reason, note) VALUES (buyer, amount, 'purchase', note);
  RETURN new_balance;
END;
$$;

REVOKE ALL ON FUNCTION public.ensure_wallet() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.claim_referral(TEXT) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.unlock_prompt(UUID) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.admin_add_stars(TEXT, INTEGER, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.ensure_wallet() TO authenticated;
GRANT EXECUTE ON FUNCTION public.claim_referral(TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION public.unlock_prompt(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.admin_add_stars(TEXT, INTEGER, TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION public.list_premium_prompts() TO anon, authenticated;

COMMIT;
