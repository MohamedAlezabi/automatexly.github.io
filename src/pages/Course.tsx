import { useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, MessageSquare } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageToggle } from "@/components/LanguageToggle";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/Home";
import { content, COURSE_WAITLIST_URL } from "@/content";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0 },
  transition: { duration: 0.5 },
};

function JoinButton({ label }: { label: string }) {
  return (
    <Button asChild size="lg" className="h-12 rounded-full font-semibold text-base">
      <a href={COURSE_WAITLIST_URL} target="_blank" rel="noopener noreferrer">
        <MessageSquare className="w-5 h-5 me-2" /> {label}
      </a>
    </Button>
  );
}

export default function Course() {
  const { language } = useLanguage();
  const c = content[language].course;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const previous = document.title;
    document.title = c.pageTitle;
    return () => {
      document.title = previous;
    };
  }, [c.pageTitle]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border">
        <nav className="container max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary text-primary-foreground font-extrabold tracking-tighter" style={{ fontFamily: "Poppins" }}>
              AX
            </span>
            <span className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors inline-flex items-center gap-1.5">
              <ArrowLeft className="w-4 h-4 rtl:-scale-x-100" /> {c.back}
            </span>
          </Link>
          <div className="flex items-center gap-1 sm:gap-2">
            <ThemeToggle />
            <LanguageToggle />
          </div>
        </nav>
      </header>

      {/* Intro */}
      <section className="hero-wash">
        <div className="container max-w-4xl mx-auto px-4 py-16 md:py-24">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-sm font-semibold text-primary mb-4">{c.eyebrow}</p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.15] text-foreground mb-6">{c.title}</h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-2xl">{c.text}</p>
            <JoinButton label={c.join} />
            <p className="text-sm text-muted-foreground mt-4">{c.joinNote}</p>
            <p className="mt-8 rounded-2xl bg-muted border border-border p-5 text-foreground/80 leading-relaxed max-w-2xl">{c.status}</p>
          </motion.div>
        </div>
      </section>

      {/* Who it's for + format */}
      <section className="py-20 md:py-24">
        <div className="container max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-6">
          <motion.div {...fadeUp} className="soft-card p-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-3 text-foreground">{c.forTitle}</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">{c.forText}</p>
            <div className="flex flex-wrap gap-2">
              {c.forItems.map((item) => (
                <span key={item} className="text-sm border border-primary/40 text-foreground rounded-full px-3 py-1.5">{item}</span>
              ))}
            </div>
          </motion.div>
          <motion.div {...fadeUp} className="soft-card p-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-5 text-foreground">{c.formatTitle}</h2>
            <ul className="space-y-3">
              {c.format.map((item) => (
                <li key={item} className="flex gap-3 text-foreground/80">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" /> {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Modules */}
      <section className="py-20 md:py-24 bg-muted/60 border-y border-border">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="mb-12 max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">{c.modulesTitle}</h2>
            <p className="text-lg md:text-xl text-muted-foreground mt-4">{c.modulesSubtitle}</p>
          </div>
          <ol className="grid md:grid-cols-2 gap-6">
            {c.modules.map((m, i) => (
              <motion.li key={m.title} {...fadeUp} className="soft-card p-6 flex gap-4">
                <span className="shrink-0 w-10 h-10 rounded-full bg-primary/15 text-primary font-bold flex items-center justify-center">{i + 1}</span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">{c.module} {i + 1}</p>
                  <h3 className="text-lg font-bold text-foreground mb-2">{m.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{m.desc}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* Teacher */}
      <section className="py-20 md:py-24">
        <div className="container max-w-4xl mx-auto px-4">
          <motion.div {...fadeUp}>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-6">{c.teacherTitle}</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">{c.teacherText}</p>
            <ul className="divide-y divide-border border-y border-border">
              {c.teacherItems.map((item) => (
                <li key={item} className="py-4 text-foreground/80">{item}</li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Final call */}
      <section className="pb-20 md:pb-28">
        <div className="container max-w-4xl mx-auto px-4">
          <motion.div {...fadeUp} className="soft-card hero-wash p-10 md:p-16 text-center">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-5">{c.finalTitle}</h2>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl mx-auto">{c.finalText}</p>
            <JoinButton label={c.join} />
          </motion.div>
        </div>
      </section>

      <footer className="py-10 border-t border-border">
        <p className="container max-w-6xl mx-auto px-4 text-sm text-muted-foreground text-center">{content[language].footer}</p>
      </footer>
    </div>
  );
}
