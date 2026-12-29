import { useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, MessageSquare, Quote, Bot } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageToggle } from "@/components/LanguageToggle";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/Home";
import { WHATSAPP_URL, TUSSNA_URL, SOLAN_URL, ALMUSTASHAR_URL } from "@/content";
import { proofContent, testimonials } from "@/proofContent";
import training from "@/assets/training.webp";
import tussnaEn from "@/assets/tussna.webp";
import tussnaAr from "@/assets/tussna-ar.webp";
import solan from "@/assets/solan.webp";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0 },
  transition: { duration: 0.5 },
};

const linkStyle =
  "inline-flex items-center gap-2 font-semibold text-foreground underline underline-offset-4 decoration-primary hover:text-primary transition-colors w-fit";

export default function Proof() {
  const { language } = useLanguage();
  const c = proofContent[language];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const builtMeta: Record<string, { url: string; image?: string }> = {
    tussna: { url: TUSSNA_URL, image: language === "ar" ? tussnaAr : tussnaEn },
    tussnaBot: { url: TUSSNA_URL },
    solan: { url: SOLAN_URL, image: solan },
    bot: { url: ALMUSTASHAR_URL },
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border">
        <nav className="container max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary text-primary-foreground font-extrabold tracking-tighter" style={{ fontFamily: "Poppins" }}>
              AX
            </span>
            <span className="text-sm font-medium text-foreground/70 inline-flex items-center gap-2">
              <ArrowLeft className="w-4 h-4 rtl:-scale-x-100" /> {c.back}
            </span>
          </Link>
          <div className="flex items-center gap-1 sm:gap-2">
            <ThemeToggle />
            <LanguageToggle />
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="hero-wash">
        <div className="container max-w-4xl mx-auto px-4 py-16 md:py-24">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-sm font-semibold text-primary mb-4">{c.hero.eyebrow}</p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.15] text-foreground mb-6">{c.hero.title}</h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">{c.hero.text}</p>
          </motion.div>
        </div>
      </section>

      {/* Trainings */}
      <section className="py-16 md:py-24">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="mb-10 max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">{c.trainings.title}</h2>
            <p className="text-lg md:text-xl text-muted-foreground mt-4">{c.trainings.subtitle}</p>
          </div>
          <div className="grid lg:grid-cols-[1.1fr_1fr] gap-8 items-start">
            {/* PHOTOS: add more workshop photos here (Mo teaching, or wide room shots). */}
            <motion.figure {...fadeUp} className="soft-card">
              <img src={training} alt={c.trainings.photoAlt} width={1372} height={914} loading="lazy" className="w-full object-cover" />
              <figcaption className="px-5 py-3 text-sm text-muted-foreground">{c.trainings.photoCaption}</figcaption>
            </motion.figure>
            <motion.ol {...fadeUp} className="divide-y divide-border border-y border-border">
              {c.trainings.items.map((t) => (
                <li key={t.org} className="py-5">
                  <div className="flex justify-between gap-6">
                    <p className="font-semibold text-foreground">{t.org}</p>
                    {t.when && <span className="text-sm text-muted-foreground whitespace-nowrap pt-0.5">{t.when}</span>}
                  </div>
                  <p className="text-muted-foreground leading-relaxed mt-1">{t.what}</p>
                </li>
              ))}
            </motion.ol>
          </div>
        </div>
      </section>

      {/* Built work */}
      <section className="py-16 md:py-24 bg-muted/60 border-y border-border">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="mb-10 max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">{c.built.title}</h2>
            <p className="text-lg md:text-xl text-muted-foreground mt-4">{c.built.subtitle}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {c.built.items.map((b) => {
              const meta = builtMeta[b.key];
              return (
                <motion.article key={b.key} {...fadeUp} className="soft-card flex flex-col">
                  {meta.image ? (
                    <a href={meta.url} target="_blank" rel="noopener noreferrer" className="block bg-muted">
                      <img src={meta.image} alt={b.title} width={1372} height={758} loading="lazy" className="w-full aspect-[16/9] object-cover object-left-top rtl:object-right-top" />
                    </a>
                  ) : b.key === "tussnaBot" ? (
                    <a href={meta.url} target="_blank" rel="noopener noreferrer" className="aspect-[16/9] bg-muted flex flex-col items-center justify-center gap-3 p-6">
                      <span className="w-16 h-16 rounded-2xl bg-primary/15 text-primary flex items-center justify-center"><Bot className="w-8 h-8" /></span>
                      <span dir="ltr" className="text-sm font-semibold text-foreground">Tussna Roadmap for Women</span>
                    </a>
                  ) : (
                    <div className="aspect-[16/9] bg-muted flex items-center justify-center p-6">
                      <div className="w-full max-w-[16rem] space-y-2">
                        <p className="bg-background text-foreground text-sm rounded-2xl rounded-ss-sm px-3 py-2 w-fit">{language === "ar" ? "كيف يمكننا مساعدتك اليوم؟" : "How can we help you today?"}</p>
                        <p className="text-xs border border-primary/40 text-foreground rounded-full px-3 py-1 w-fit">{language === "ar" ? "اطلب عرض سعر" : "Request a Quote"}</p>
                      </div>
                    </div>
                  )}
                  <div className="p-6 flex flex-col flex-1">
                    <span className="text-sm font-semibold text-primary">{b.tag}</span>
                    <h3 className="text-xl font-bold mt-2 mb-3 text-foreground">{b.title}</h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">{b.desc}</p>
                    <a href={meta.url} target="_blank" rel="noopener noreferrer" className={`${linkStyle} mt-auto`}>
                      {c.built.visit} <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="py-16 md:py-24">
          <div className="container max-w-4xl mx-auto px-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-10">{c.words.title}</h2>
            <div className="space-y-6">
              {testimonials.map((t) => (
                <motion.figure key={t.name} {...fadeUp} className="soft-card p-8 md:p-10">
                  <Quote className="w-8 h-8 text-primary mb-5" />
                  <blockquote dir="ltr" lang="en" className="text-xl md:text-2xl leading-relaxed text-foreground text-left" style={{ fontFamily: "Poppins" }}>
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-6">
                    <p className="font-semibold text-foreground">{t.name}</p>
                    <p className="text-muted-foreground">{t.role[language]} · {t.when[language]}</p>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
            {c.words.original && <p className="text-sm text-muted-foreground mt-4">{c.words.original}</p>}
          </div>
        </section>
      )}

      {/* Contact */}
      <section className="pb-20 md:pb-28">
        <div className="container max-w-4xl mx-auto px-4">
          <motion.div {...fadeUp} className="soft-card hero-wash p-10 md:p-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-5">{c.cta.title}</h2>
            <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">{c.cta.text}</p>
            <Button asChild size="lg" className="h-12 rounded-full font-semibold text-base">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <MessageSquare className="w-5 h-5 me-2" /> {c.cta.button}
              </a>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
