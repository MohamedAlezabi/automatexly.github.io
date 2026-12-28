-- Run once in the Supabase SQL Editor if schema.sql was already applied before this fix.
-- Before: any signed-in user could set their own role to 'admin'.
BEGIN;
DROP POLICY IF EXISTS "Public profiles are viewable by everyone." ON public.profiles;
DROP POLICY IF EXISTS "Users can insert their own profile." ON public.profiles;
DROP POLICY IF EXISTS "Users can view own profile." ON public.profiles;
DROP POLICY IF EXISTS "Users can update own profile." ON public.profiles;

CREATE POLICY "Users can view own profile."
  ON public.profiles FOR SELECT USING ( auth.uid() = id );
CREATE POLICY "Users can update own profile."
  ON public.profiles FOR UPDATE USING ( auth.uid() = id ) WITH CHECK ( auth.uid() = id );

REVOKE INSERT, UPDATE ON public.profiles FROM anon, authenticated;
GRANT UPDATE (full_name) ON public.profiles TO authenticated;
COMMIT;

-- Check the result: every account listed here should be one you recognise.
SELECT id, full_name, created_at FROM public.profiles WHERE role = 'admin';
