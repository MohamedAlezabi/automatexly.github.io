import { useEffect, useState, type FormEvent } from "react";
import { Link } from "wouter";
import { ArrowLeft, Check, Copy, Lock, Star, MessageSquare, LogOut } from "lucide-react";
import type { Session } from "@supabase/supabase-js";
import { toast } from "sonner";
import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageToggle } from "@/components/LanguageToggle";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/Home";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { FREE_PROMPTS, STAR_PACKS, starPackUrl, promptsText, type FreePrompt } from "@/promptsContent";

const REF_KEY = "ax_ref_code";

type Wallet = { stars: number; referral_code: string; invited: number };
type Premium = { id: string; title_ar: string; title_en: string; category: string | null; star_cost: number; unlocked: boolean; body: string | null };

function pageUrl() {
  return `${window.location.origin}${import.meta.env.BASE_URL}prompts`;
}

function CopyButton({ text, label, done }: { text: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Button
      variant="outline"
      size="sm"
      className="rounded-full gap-1.5"
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
    >
      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />} {copied ? done : label}
    </Button>
  );
}

function PromptCard({ title, body, t }: { title: string; body: string; t: typeof promptsText.en }) {
  return (
    <div className="soft-card p-5 flex flex-col gap-3">
      <h3 className="font-bold text-foreground">{title}</h3>
      <p dir="rtl" className="text-foreground/80 leading-relaxed flex-1" style={{ fontFamily: "Cairo" }}>{body}</p>
      <div><CopyButton text={body} label={t.copy} done={t.copied} /></div>
    </div>
  );
}

export default function Prompts() {
  const { language } = useLanguage();
  const t = promptsText[language];
  const configured = Boolean(isSupabaseConfigured());

  const [session, setSession] = useState<Session | null>(null);
  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [premium, setPremium] = useState<Premium[] | null>(null);
  const [mode, setMode] = useState<"signUp" | "signIn">("signUp");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  // Keep an invite code from the link until the visitor signs up.
  useEffect(() => {
    const ref = new URLSearchParams(window.location.search).get("ref");
    if (ref) localStorage.setItem(REF_KEY, ref.trim().toUpperCase());
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const previous = document.title;
    document.title = t.pageTitle;
    return () => { document.title = previous; };
  }, [t.pageTitle]);

  useEffect(() => {
    if (!configured) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, [configured]);

  const loadPremium = async () => {
    if (!configured) return setPremium([]);
    const { data, error } = await supabase.rpc("list_premium_prompts");
    setPremium(error ? null : (data as Premium[]));
  };

  const loadWallet = async () => {
    const pending = localStorage.getItem(REF_KEY);
    let { data, error } = await supabase.rpc("ensure_wallet");
    if (error) return;
    let w = (data as Wallet[])[0];
    if (pending && w && pending !== w.referral_code) {
      const res = await supabase.rpc("claim_referral", { code: pending });
      localStorage.removeItem(REF_KEY);
      if (res.data === "ok") {
        toast.success(t.referralOk);
        ({ data, error } = await supabase.rpc("ensure_wallet"));
        if (!error) w = (data as Wallet[])[0];
      }
    } else if (pending) {
      localStorage.removeItem(REF_KEY);
    }
    setWallet(w ?? null);
  };

  useEffect(() => {
    loadPremium();
    if (session) loadWallet();
    else setWallet(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.user.id]);

  const submitAuth = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "signUp") {
        const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: pageUrl() } });
        if (error) throw error;
        if (!data.session) toast(t.checkEmail);
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
      setPassword("");
    } catch (err: any) {
      toast.error(err?.message || t.error);
    } finally {
      setBusy(false);
    }
  };

  const unlock = async (p: Premium) => {
    if (!session) return toast(t.signInFirst);
    if (wallet && wallet.stars < p.star_cost) return toast(t.notEnough);
    const { error } = await supabase.rpc("unlock_prompt", { pid: p.id });
    if (error) return toast.error(error.message.includes("not_enough_stars") ? t.notEnough : t.error);
    await Promise.all([loadPremium(), loadWallet()]);
  };

  const groups = (Object.keys(t.categories) as FreePrompt["category"][]).map((cat) => ({
    cat,
    items: FREE_PROMPTS.filter((p) => p.category === cat),
  }));
  const inviteLink = wallet ? `${pageUrl()}?ref=${wallet.referral_code}` : "";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border">
        <nav className="container max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary text-primary-foreground font-extrabold tracking-tighter" style={{ fontFamily: "Poppins" }}>AX</span>
            <span className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors inline-flex items-center gap-1.5">
              <ArrowLeft className="w-4 h-4 rtl:-scale-x-100" /> {t.back}
            </span>
          </Link>
          <div className="flex items-center gap-1 sm:gap-2">
            {wallet && (
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 text-primary px-3 py-1 text-sm font-semibold">
                <Star className="w-4 h-4" /> {wallet.stars}
              </span>
            )}
            <ThemeToggle />
            <LanguageToggle />
          </div>
        </nav>
      </header>

      <section className="hero-wash">
        <div className="container max-w-4xl mx-auto px-4 py-16 md:py-20">
          <p className="text-sm font-semibold text-primary mb-4">{t.eyebrow}</p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.15] mb-6">{t.title}</h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">{t.text}</p>
        </div>
      </section>

      {/* Wallet, sign-up and invite link */}
      {configured && (
        <section className="py-12">
          <div className="container max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-6">
            <div className="soft-card p-7">
              <h2 className="text-2xl font-bold mb-3 flex items-center gap-2"><Star className="w-6 h-6 text-primary" /> {t.walletTitle}</h2>
              {session && wallet ? (
                <>
                  <p className="text-5xl font-bold text-primary mb-2">{wallet.stars}</p>
                  <p className="text-sm text-muted-foreground mb-6">{session.user.email}</p>
                  <Button variant="ghost" size="sm" className="gap-1.5" onClick={() => supabase.auth.signOut()}>
                    <LogOut className="w-4 h-4" /> {t.signOut}
                  </Button>
                </>
              ) : (
                <form onSubmit={submitAuth} className="space-y-3">
                  <p className="text-muted-foreground mb-4">{t.walletSignedOut}</p>
                  <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.email}
                    className="w-full h-11 rounded-xl border border-input bg-background px-4" />
                  <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} placeholder={t.password}
                    className="w-full h-11 rounded-xl border border-input bg-background px-4" />
                  <Button type="submit" disabled={busy} className="w-full h-11 rounded-full font-semibold">{mode === "signUp" ? t.signUp : t.signIn}</Button>
                  <button type="button" className="text-sm text-primary" onClick={() => setMode(mode === "signUp" ? "signIn" : "signUp")}>
                    {mode === "signUp" ? t.haveAccount : t.noAccount}
                  </button>
                </form>
              )}
            </div>

            <div className="soft-card p-7">
              {wallet ? (
                <>
                  <h2 className="text-2xl font-bold mb-3">{t.inviteTitle}</h2>
                  <p className="text-muted-foreground mb-4">{t.inviteText}</p>
                  <p dir="ltr" className="rounded-xl bg-muted border border-border px-4 py-3 text-sm break-all mb-4">{inviteLink}</p>
                  <div className="flex items-center justify-between gap-3">
                    <CopyButton text={inviteLink} label={t.copyLink} done={t.copied} />
                    <span className="text-sm text-muted-foreground">{t.invited}: {wallet.invited}</span>
                  </div>
                </>
              ) : (
                <BuyStars t={t} />
              )}
            </div>
          </div>
        </section>
      )}

      {/* Premium prompts */}
      {configured && (
        <section className="py-12 bg-muted/60 border-y border-border">
          <div className="container max-w-6xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{t.premiumTitle}</h2>
            <p className="text-lg text-muted-foreground mt-3 mb-8">{t.premiumSubtitle}</p>
            {premium === null ? (
              <p className="text-muted-foreground">{t.premiumOffline}</p>
            ) : premium.length === 0 ? (
              <p className="text-muted-foreground">{t.premiumEmpty}</p>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {premium.map((p) => {
                  const title = language === "ar" ? p.title_ar : p.title_en;
                  return p.unlocked && p.body ? (
                    <PromptCard key={p.id} title={title} body={p.body} t={t} />
                  ) : (
                    <div key={p.id} className="soft-card p-5 flex flex-col gap-3">
                      <h3 className="font-bold flex items-center gap-2"><Lock className="w-4 h-4 text-primary" /> {title}</h3>
                      <p className="text-sm text-muted-foreground flex-1">{p.category}</p>
                      <Button size="sm" className="rounded-full gap-1.5 self-start" onClick={() => unlock(p)}>
                        <Star className="w-4 h-4" /> {t.open} · {p.star_cost} {t.star}
                      </Button>
                    </div>
                  );
                })}
              </div>
            )}
            {wallet && <div className="mt-10 max-w-xl"><BuyStars t={t} email={session?.user.email} /></div>}
          </div>
        </section>
      )}

      {/* Free prompts */}
      <section className="py-16">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{t.freeTitle}</h2>
          <p className="text-lg text-muted-foreground mt-3 mb-10">{t.freeSubtitle}</p>
          <div className="space-y-12">
            {groups.map((g) => (
              <div key={g.cat}>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">{t.categories[g.cat]}</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {g.items.map((p) => (
                    <PromptCard key={p.titleEn} title={language === "ar" ? p.titleAr : p.titleEn} body={p.body} t={t} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Course link */}
      <section className="pb-20">
        <div className="container max-w-4xl mx-auto px-4">
          <div className="soft-card hero-wash p-10 text-center">
            <h2 className="text-3xl font-bold mb-4">{t.courseTitle}</h2>
            <p className="text-lg text-muted-foreground mb-8">{t.courseText}</p>
            <Button asChild size="lg" className="h-12 rounded-full font-semibold">
              <Link href="/course">{t.courseCta}</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

function BuyStars({ t, email }: { t: typeof promptsText.en; email?: string }) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-3">{t.buyTitle}</h2>
      <p className="text-muted-foreground mb-5">{t.buyText}</p>
      <div className="space-y-3">
        {STAR_PACKS.map((pack) => (
          <a key={pack.stars} href={starPackUrl(pack.stars, pack.priceLyd, email)} target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-between rounded-xl border border-border px-4 py-3 hover:border-primary/50 transition-colors">
            <span className="inline-flex items-center gap-2 font-semibold"><Star className="w-4 h-4 text-primary" /> {pack.stars} {t.star}</span>
            <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">{pack.priceLyd} {t.lyd} <MessageSquare className="w-4 h-4" /></span>
          </a>
        ))}
      </div>
    </div>
  );
}
