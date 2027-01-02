import React, { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";
import { LanguageToggle } from "@/components/LanguageToggle";
import { Button } from "@/components/ui/button";
import {
  ArrowUpRight,
  Globe,
  MessageSquare,
  GraduationCap,
  Github,
  Linkedin,
  Menu,
  X,
  Moon,
  Sun,
  Download,
  Check,
  ExternalLink,
} from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { content, COURSE_WAITLIST_URL, WHATSAPP_URL, GITHUB_URL, LINKEDIN_URL, TUSSNA_URL, SOLAN_URL, ALMUSTASHAR_URL, RPP_URL, CV_URL, FIVERR_GIGS, FIVERR_PROFILE_URL } from "@/content";
import portrait from "@/assets/mohamed-portrait.webp";
import tussnaEn from "@/assets/tussna.webp";
import tussnaAr from "@/assets/tussna-ar.webp";
import solan from "@/assets/solan.webp";
import training from "@/assets/training.webp";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="rounded-full w-9 h-9 text-foreground"
    >
      {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </Button>
  );
}

const Logo = () => (
  <a href="#top" className="flex items-center gap-3">
    <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary text-primary-foreground font-extrabold tracking-tighter" style={{ fontFamily: "Poppins" }}>
      AX
    </span>
    <span dir="ltr" className="font-semibold text-foreground leading-tight hidden sm:block">
      Mohamed Alezabi
      <span className="block text-xs font-normal text-muted-foreground">AutomateX</span>
    </span>
  </a>
);

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0 },
  transition: { duration: 0.5 },
};

const Tag = ({ children }: { children: React.ReactNode }) => (
  <span className="text-sm font-semibold text-primary">{children}</span>
);

const SectionTitle = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="mb-12 max-w-2xl">
    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">{title}</h2>
    {subtitle && <p className="text-lg md:text-xl text-muted-foreground mt-4">{subtitle}</p>}
  </div>
);

const linkStyle =
  "inline-flex items-center gap-2 font-semibold text-foreground underline underline-offset-4 decoration-primary hover:text-primary transition-colors w-fit";

type Project = { tag: string; title: string; desc: string; points: string[]; alt: string };

function SiteProject({ p, image, url, visit, reverse }: { p: Project; image: string; url: string; visit: string; reverse?: boolean }) {
  return (
    <motion.article {...fadeUp} className="soft-card grid lg:grid-cols-2 mb-6">
      <a href={url} target="_blank" rel="noopener noreferrer" className={`block bg-muted ${reverse ? "lg:order-2" : ""}`}>
        <img src={image} alt={p.alt} width={1372} height={758} loading="lazy" className="w-full h-full object-cover object-left-top rtl:object-right-top" />
      </a>
      <div className="p-8 md:p-10 flex flex-col justify-center">
        <Tag>{p.tag}</Tag>
        <h3 className="text-2xl md:text-3xl font-bold mt-2 mb-4 text-foreground">{p.title}</h3>
        <p className="text-muted-foreground leading-relaxed mb-5">{p.desc}</p>
        <ul className="text-foreground/80 space-y-1.5 mb-7 list-disc ps-5 marker:text-primary">
          {p.points.map((pt) => <li key={pt}>{pt}</li>)}
        </ul>
        <a href={url} target="_blank" rel="noopener noreferrer" className={linkStyle}>
          {visit} <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
        </a>
      </div>
    </motion.article>
  );
}

export default function Home() {
  const { language } = useLanguage();
  const c = content[language];
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: "#work", label: c.nav.work },
    { href: "#services", label: c.nav.services },
    { href: "#packages", label: c.nav.packages },
    { href: "#fiverr", label: "Fiverr" },
    { href: "#about", label: c.nav.about },
    { href: `${import.meta.env.BASE_URL}proof`, label: language === "ar" ? "شواهد" : "Proof" },
    { href: "#contact", label: c.nav.contact },
  ];
  const serviceIcons = [Globe, MessageSquare, GraduationCap];

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border">
        <nav className="container max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Logo />
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">{l.label}</a>
            ))}
            <Link href="/course" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">{c.nav.course}</Link>
            <Link href="/prompts" className="text-sm font-medium text-primary hover:text-primary/80 transition-colors">{c.nav.prompts}</Link>
          </div>
          <div className="flex items-center gap-1 sm:gap-2">
            <ThemeToggle />
            <LanguageToggle />
            <Button asChild size="sm" className="hidden sm:inline-flex rounded-full font-semibold">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">{c.nav.cta}</a>
            </Button>
            <Button variant="ghost" size="icon" className="lg:hidden rounded-full" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((o) => !o)}>
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </nav>
        {menuOpen && (
          <div className="lg:hidden border-t border-border bg-background px-4 py-3 flex flex-col">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="py-3 font-medium text-foreground">{l.label}</a>
            ))}
            <Link href="/course" className="py-3 font-medium text-foreground">{c.nav.course}</Link>
            <Link href="/prompts" className="py-3 font-semibold text-primary">{c.nav.prompts}</Link>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="py-3 font-semibold text-primary">{c.nav.cta}</a>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="hero-wash">
        <div className="container max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-[1.2fr_1fr] gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-sm font-semibold text-primary mb-4">{c.hero.eyebrow}</p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.15] text-foreground mb-6">{c.hero.title}</h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-xl">{c.hero.text}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="h-12 rounded-full font-semibold text-base">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <MessageSquare className="w-5 h-5 me-2" /> {c.hero.primary}
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 rounded-full font-semibold text-base">
                <a href="#work">{c.hero.secondary}</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 rounded-full font-semibold text-base">
                <a href={CV_URL} download="Mohamed-Alezabi-CV.pdf">
                  <Download className="w-5 h-5 me-2" /> {c.hero.cv}
                </a>
              </Button>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }} className="max-w-sm md:max-w-none mx-auto w-full">
            <img src={portrait} alt={c.hero.photoAlt} width={760} height={1000} className="w-full rounded-3xl border border-border shadow-xl shadow-primary/10 object-cover" />
          </motion.div>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="py-20 md:py-28 scroll-mt-16">
        <div className="container max-w-6xl mx-auto px-4">
          <SectionTitle title={c.work.title} subtitle={c.work.subtitle} />
          <a href={`${import.meta.env.BASE_URL}proof`} className={`${linkStyle} -mt-6 mb-10`}>
            {language === "ar" ? "شاهد كل التدريبات وآراء العملاء" : "See all trainings and what clients say"} <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
          </a>

          <SiteProject p={c.work.tussna} image={language === "ar" ? tussnaAr : tussnaEn} url={TUSSNA_URL} visit={c.work.visit} />
          <SiteProject p={c.work.solan} image={solan} url={SOLAN_URL} visit={c.work.visit} reverse />

          <div className="grid md:grid-cols-2 gap-6">
            <motion.article {...fadeUp} className="soft-card p-8 flex flex-col">
              <Tag>{c.work.bot.tag}</Tag>
              <h3 className="text-2xl font-bold mt-2 mb-4 text-foreground">{c.work.bot.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-5">{c.work.bot.desc}</p>
              <a href={ALMUSTASHAR_URL} target="_blank" rel="noopener noreferrer" className={`${linkStyle} mb-8`}>
                {c.work.bot.visit} <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
              </a>
              <div className="mt-auto rounded-2xl bg-muted border border-border p-5">
                <p className="bg-background text-foreground rounded-2xl rounded-ss-sm px-4 py-2.5 w-fit mb-3">{c.work.bot.hello}</p>
                <div className="flex flex-wrap gap-2">
                  {c.work.bot.options.map((o) => <span key={o} className="text-sm border border-primary/40 text-foreground rounded-full px-3 py-1.5">{o}</span>)}
                </div>
              </div>
            </motion.article>

            <motion.article {...fadeUp} className="soft-card p-8 flex flex-col">
              <img src={training} alt={c.work.training.photoAlt} width={1372} height={914} loading="lazy" className="w-full rounded-2xl border border-border object-cover mb-6" />
              <Tag>{c.work.training.tag}</Tag>
              <h3 className="text-2xl font-bold mt-2 mb-4 text-foreground">{c.work.training.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-8">{c.work.training.desc}</p>
              <div className="mt-auto rounded-2xl bg-muted border border-border p-5">
                <p className="font-semibold text-foreground mb-3">{c.work.training.format}</p>
                <ol className="space-y-2">
                  {c.work.training.days.map((d, i) => (
                    <li key={d} className="flex gap-3 text-foreground/80">
                      <span className="text-primary font-semibold whitespace-nowrap">{c.work.training.day} {i + 1}</span>{d}
                    </li>
                  ))}
                </ol>
              </div>
            </motion.article>
          </div>

          <motion.article {...fadeUp} className="soft-card p-8 mt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <Tag>{c.work.rpp.tag}</Tag>
              <h3 className="text-2xl font-bold mt-2 mb-2 text-foreground">{c.work.rpp.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{c.work.rpp.desc}</p>
            </div>
            <a href={RPP_URL} target="_blank" rel="noopener noreferrer" className={linkStyle}>
              <Github className="w-5 h-5" /> {c.work.rpp.visit}
            </a>
          </motion.article>

          <motion.article {...fadeUp} className="soft-card hero-wash p-8 mt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="max-w-2xl">
              <Tag>{c.promptsTeaser.tag}</Tag>
              <h3 className="text-2xl font-bold mt-2 mb-2 text-foreground">{c.promptsTeaser.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{c.promptsTeaser.desc}</p>
            </div>
            <Link href="/prompts" className={linkStyle + " shrink-0"}>
              {c.promptsTeaser.link} <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
            </Link>
          </motion.article>

          <motion.article {...fadeUp} className="soft-card hero-wash p-8 mt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="max-w-2xl">
              <Tag>{c.course.teaser.tag}</Tag>
              <h3 className="text-2xl font-bold mt-2 mb-2 text-foreground">{c.course.teaser.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{c.course.teaser.desc}</p>
            </div>
            <div className="flex flex-col gap-3 shrink-0">
              <Link href="/course" className={linkStyle}>
                {c.course.teaser.link} <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
              </Link>
              <a href={COURSE_WAITLIST_URL} target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-2">
                <MessageSquare className="w-4 h-4" /> {c.course.join}
              </a>
            </div>
          </motion.article>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 md:py-28 bg-muted/60 border-y border-border scroll-mt-16">
        <div className="container max-w-6xl mx-auto px-4">
          <SectionTitle title={c.services.title} />
          <div className="grid md:grid-cols-3 gap-6 mb-20">
            {c.services.items.map((s, i) => {
              const Icon = serviceIcons[i];
              return (
                <motion.div key={s.title} {...fadeUp} className="soft-card p-8">
                  <Icon className="w-8 h-8 text-primary mb-5" />
                  <h3 className="text-xl font-bold mb-3 text-foreground">{s.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
                </motion.div>
              );
            })}
          </div>

          <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground mb-8">{c.services.stepsTitle}</h3>
          <ol className="grid md:grid-cols-3 gap-6">
            {c.services.steps.map((s, i) => (
              <motion.li key={s.title} {...fadeUp} className="flex gap-4">
                <span className="shrink-0 w-10 h-10 rounded-full bg-primary/15 text-primary font-bold flex items-center justify-center">{i + 1}</span>
                <div>
                  <p className="font-bold text-foreground mb-1">{s.title}</p>
                  <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="py-20 md:py-28 scroll-mt-16">
        <div className="container max-w-6xl mx-auto px-4">
          <SectionTitle title={c.packages.title} subtitle={c.packages.subtitle} />
          <div className="grid lg:grid-cols-3 gap-6">
            {c.packages.items.map((pk) => {
              const featured = "tag" in pk;
              return (
                <motion.article
                  key={pk.name}
                  {...fadeUp}
                  className={`soft-card p-8 flex flex-col ${featured ? "border-primary/50" : ""}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 mb-3">
                    <h3 className="text-2xl font-bold text-foreground">{pk.name}</h3>
                    {"tag" in pk && (
                      <span className="text-xs font-semibold text-primary bg-primary/10 rounded-full px-3 py-1">{pk.tag}</span>
                    )}
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-6">{pk.desc}</p>
                  <p className="mb-6 flex items-baseline gap-2">
                    <span dir="ltr" className="text-4xl font-bold tracking-tight text-foreground">{pk.price}</span>
                    <span className="text-lg font-semibold text-muted-foreground">{c.packages.currency}</span>
                  </p>
                  <ul className="space-y-3 mb-8">
                    {pk.features.map((f) => (
                      <li key={f} className="flex gap-3 text-foreground/80">
                        <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" /> <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild variant={featured ? "default" : "outline"} className="mt-auto h-11 rounded-full font-semibold">
                    <a href={`${WHATSAPP_URL}?text=${encodeURIComponent(pk.message)}`} target="_blank" rel="noopener noreferrer">
                      <MessageSquare className="w-4 h-4 me-2" /> {c.packages.ask}
                    </a>
                  </Button>
                </motion.article>
              );
            })}
          </div>
          <motion.ul {...fadeUp} className="mt-10 grid sm:grid-cols-2 gap-x-10 gap-y-3 text-muted-foreground list-disc ps-5 marker:text-primary">
            {c.packages.notes.map((n) => <li key={n}>{n}</li>)}
          </motion.ul>
        </div>
      </section>

      {/* Fiverr */}
      <section id="fiverr" className="py-20 md:py-28 bg-muted/60 border-y border-border scroll-mt-16">
        <div className="container max-w-6xl mx-auto px-4">
          <SectionTitle title={c.fiverr.title} subtitle={c.fiverr.subtitle} />
          <div className="grid md:grid-cols-3 gap-6">
            {c.fiverr.items.map((g, i) => (
              <motion.article key={g.name} {...fadeUp} className="soft-card p-8 flex flex-col">
                <h3 className="text-xl font-bold text-foreground mb-3">{g.name}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">{g.desc}</p>
                <p className="mb-6 flex items-baseline gap-2">
                  <span className="text-sm font-semibold text-muted-foreground">{c.fiverr.from}</span>
                  <span dir="ltr" className="text-3xl font-bold tracking-tight text-foreground">{g.price}</span>
                </p>
                <Button asChild variant="outline" className="mt-auto h-11 rounded-full font-semibold">
                  <a href={FIVERR_GIGS[i]} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 me-2" /> {c.fiverr.cta}
                  </a>
                </Button>
              </motion.article>
            ))}
          </div>
          <motion.div {...fadeUp} className="mt-8 text-center">
            <a className={`${linkStyle} justify-center`} href={FIVERR_PROFILE_URL} target="_blank" rel="noopener noreferrer">fiverr.com/moeazzabi <ArrowUpRight className="w-4 h-4" /></a>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 md:py-28 scroll-mt-16">
        <div className="container max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-12 lg:gap-16">
          <motion.div {...fadeUp}>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-8">{c.about.title}</h2>
            {c.about.text.map((p) => <p key={p} className="text-lg text-muted-foreground leading-relaxed mb-5">{p}</p>)}
            <div className="flex flex-wrap gap-6 mt-8">
              <a className={linkStyle} href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"><Linkedin className="w-5 h-5" /> LinkedIn</a>
              <a className={linkStyle} href={GITHUB_URL} target="_blank" rel="noopener noreferrer"><Github className="w-5 h-5" /> GitHub</a>
            </div>
          </motion.div>
          <motion.div {...fadeUp} className="space-y-10">
            {[{ title: c.about.expTitle, rows: c.about.exp }, { title: c.about.eduTitle, rows: c.about.edu }].map((block) => (
              <div key={block.title}>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">{block.title}</h3>
                <ul className="divide-y divide-border border-y border-border">
                  {block.rows.map((r) => (
                    <li key={r.role + r.org} className="py-4 flex justify-between gap-6">
                      <div>
                        <p className="font-semibold text-foreground">{r.role}</p>
                        <p className="text-muted-foreground">{r.org}</p>
                      </div>
                      <span className="text-sm text-muted-foreground whitespace-nowrap pt-0.5">{r.when}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 md:py-28 scroll-mt-16">
        <div className="container max-w-4xl mx-auto px-4">
          <motion.div {...fadeUp} className="soft-card hero-wash p-10 md:p-16 text-center">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-5">{c.contact.title}</h2>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl mx-auto">{c.contact.text}</p>
            <Button asChild size="lg" className="h-12 rounded-full font-semibold text-base">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <MessageSquare className="w-5 h-5 me-2" /> {c.contact.whatsapp}
              </a>
            </Button>
            <div className="flex flex-wrap justify-center gap-6 mt-8">
              <a className={linkStyle} href={CV_URL} download="Mohamed-Alezabi-CV.pdf"><Download className="w-5 h-5" /> {c.hero.cv}</a>
              <a className={linkStyle} href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"><Linkedin className="w-5 h-5" /> LinkedIn</a>
              <a className={linkStyle} href={GITHUB_URL} target="_blank" rel="noopener noreferrer"><Github className="w-5 h-5" /> GitHub</a>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="py-10 border-t border-border">
        <div className="container max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Logo />
          <p className="text-sm text-muted-foreground">{c.footer}</p>
        </div>
      </footer>
    </div>
  );
}

