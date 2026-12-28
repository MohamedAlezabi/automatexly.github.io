import React from 'react';
import { ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import tussnaEn from '@/assets/tussna.webp';
import mohamed from '@/assets/mohamed.webp';
import tussnaAr from '@/assets/tussna-ar.webp';

const copy = {
  en: {
    workTitle: 'Selected work',
    workSubtitle: 'Real projects, built and delivered in Libya.',
    tussna: {
      tag: 'Website',
      title: 'Tussna Roadmap for Women',
      desc: 'A bilingual platform for Libya Unites Us, an EU-supported initiative that helps Libyan women enter the job market and know their legal rights.',
      points: ['Arabic and English', 'Laws and rights library', 'Training pages and consultation requests', 'Live chat'],
      link: 'Visit the live site',
      alt: 'Homepage of the Libya Unites Us platform',
    },
    bot: {
      tag: 'Chatbot',
      title: 'Almustashar chatbot',
      desc: 'A ManyChat bot for a digital services and training company in Tripoli. It guides customers through services and courses, collects quote requests, books consultations and hands over to a person when needed.',
      hello: 'How can we help you today?',
      options: ['Explore Services', 'Request a Quote', 'Book a Consultation', 'Training & Courses', 'Talk to a Human'],
    },
    training: {
      tag: 'Training',
      title: 'AI Crash Course',
      desc: 'Hands-on AI training in Arabic, with a bilingual student workbook. More than six trainings delivered, with around 10 to 15 people in each.',
      format: '3 days · 9 hours',
      days: ['Basics & Prompting', 'Content & Design', 'Video & Projects'],
      day: 'Day',
    },
    aboutAlt: 'Mohamed Alezabi speaking on stage with a microphone',
    aboutTitle: 'Hi, I’m Mohamed Alezabi',
    aboutText: [
      'I’m the person behind AutomateX. I build websites and chatbots, and I teach people how to use AI in their daily work.',
      'I’m based in Zuwara, Libya, studied software engineering, and work in Arabic and English.',
    ],
  },
  ar: {
    workTitle: 'من أعمالنا',
    workSubtitle: 'مشاريع حقيقية نُفِّذت وسُلِّمت في ليبيا.',
    tussna: {
      tag: 'موقع إلكتروني',
      title: 'منصة ليبيا تجمعنا (Tussna)',
      desc: 'منصة لمبادرة مدعومة من الاتحاد الأوروبي، تساعد المرأة الليبية على دخول سوق العمل ومعرفة حقوقها القانونية.',
      points: ['بالعربية والإنجليزية', 'مكتبة للقوانين والحقوق', 'صفحات للتدريب وطلب الاستشارات', 'محادثة مباشرة'],
      link: 'زيارة الموقع',
      alt: 'الصفحة الرئيسية لمنصة ليبيا تجمعنا',
    },
    bot: {
      tag: 'روبوت محادثة',
      title: 'روبوت محادثة المستشار',
      desc: 'روبوت على ManyChat لشركة خدمات رقمية وتدريب في طرابلس. يعرّف العملاء بالخدمات والدورات، ويجمع طلبات عروض الأسعار، ويحجز الاستشارات، ويحوّل المحادثة إلى موظف عند الحاجة.',
      hello: 'كيف يمكننا مساعدتك اليوم؟',
      options: ['استكشف الخدمات', 'اطلب عرض سعر', 'احجز استشارة', 'التدريب والدورات', 'تحدث مع موظف'],
    },
    training: {
      tag: 'تدريب',
      title: 'دورة الذكاء الاصطناعي المكثفة',
      desc: 'تدريب عملي على الذكاء الاصطناعي باللغة العربية، مع كراسة للطالب بلغتين. قدّمنا أكثر من ست دورات، بمعدل 10 إلى 15 متدربًا في كل دورة.',
      format: '3 أيام · 9 ساعات',
      days: ['الأساسيات والأوامر', 'المحتوى والتصميم', 'الفيديو والمشاريع'],
      day: 'اليوم',
    },
    aboutAlt: 'محمد العزابي يتحدث على المسرح ممسكًا بميكروفون',
    aboutTitle: 'مرحبًا، أنا محمد العزابي',
    aboutText: [
      'أنا مؤسس AutomateX. أبني المواقع وروبوتات المحادثة، وأدرّب الناس على استخدام الذكاء الاصطناعي في عملهم اليومي.',
      'أقيم في زوارة بليبيا، ودرست هندسة البرمجيات، وأعمل بالعربية والإنجليزية.',
    ],
  },
};

const Tag = ({ children }: { children: React.ReactNode }) => (
  <span className="text-sm font-semibold text-primary">{children}</span>
);

export function Work() {
  const { language } = useLanguage();
  const c = copy[language];
  return (
    <section id="work" className="py-28 relative z-20 scroll-mt-20">
      <div className="container max-w-6xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4 text-foreground">{c.workTitle}</h2>
        <p className="text-xl text-muted-foreground mb-14">{c.workSubtitle}</p>

        <article className="bento-card grid lg:grid-cols-2 mb-6">
          <img src={language === 'ar' ? tussnaAr : tussnaEn} alt={c.tussna.alt} width={1372} height={758} loading="lazy" className="w-full h-full object-cover object-left-top rtl:object-right-top" />
          <div className="p-8 md:p-10 flex flex-col justify-center">
            <Tag>{c.tussna.tag}</Tag>
            <h3 className="text-2xl md:text-3xl font-bold mt-2 mb-4 text-foreground">{c.tussna.title}</h3>
            <p className="text-muted-foreground leading-relaxed mb-5">{c.tussna.desc}</p>
            <ul className="text-foreground/80 space-y-1.5 mb-7 list-disc ps-5 marker:text-primary">
              {c.tussna.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <a href="https://www.tussnaroadmap4women.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-foreground underline underline-offset-4 decoration-primary hover:text-primary transition-colors w-fit">
              {c.tussna.link} <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
            </a>
          </div>
        </article>

        <div className="grid md:grid-cols-2 gap-6">
          <article className="bento-card p-8 flex flex-col">
            <Tag>{c.bot.tag}</Tag>
            <h3 className="text-2xl font-bold mt-2 mb-4 text-foreground">{c.bot.title}</h3>
            <p className="text-muted-foreground leading-relaxed mb-8">{c.bot.desc}</p>
            <div className="mt-auto rounded-2xl bg-background/70 border border-border p-5">
              <p className="bg-secondary text-foreground rounded-2xl rounded-ss-sm px-4 py-2.5 w-fit mb-3">{c.bot.hello}</p>
              <div className="flex flex-wrap gap-2">
                {c.bot.options.map((o) => <span key={o} className="text-sm border border-primary/50 text-foreground rounded-full px-3 py-1.5">{o}</span>)}
              </div>
            </div>
          </article>

          <article className="bento-card p-8 flex flex-col">
            <Tag>{c.training.tag}</Tag>
            <h3 className="text-2xl font-bold mt-2 mb-4 text-foreground">{c.training.title}</h3>
            <p className="text-muted-foreground leading-relaxed mb-8">{c.training.desc}</p>
            <div className="mt-auto rounded-2xl bg-background/70 border border-border p-5">
              <p className="font-semibold text-foreground mb-3">{c.training.format}</p>
              <ol className="space-y-2">
                {c.training.days.map((d, i) => (
                  <li key={d} className="flex gap-3 text-foreground/80">
                    <span className="text-primary font-semibold whitespace-nowrap">{c.training.day} {i + 1}</span>{d}
                  </li>
                ))}
              </ol>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export function About() {
  const { language } = useLanguage();
  const c = copy[language];
  const link = 'inline-flex items-center gap-2 font-semibold text-foreground hover:text-primary transition-colors';
  return (
    <section id="about" className="py-24 relative z-20 bg-card/60 border-y border-border scroll-mt-20">
      <div className="container max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
        <img src={mohamed} alt={c.aboutAlt} width={1000} height={915} loading="lazy" className="w-full rounded-3xl border border-border" />
        <div>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-6 text-foreground">{c.aboutTitle}</h2>
        {c.aboutText.map((p) => <p key={p} className="text-xl text-muted-foreground leading-relaxed mb-4">{p}</p>)}
        <div className="flex flex-wrap gap-6 mt-8">
          <a className={link} href="https://github.com/MohamedAlezabi" target="_blank" rel="noopener noreferrer"><Github className="w-5 h-5" /> GitHub</a>
          <a className={link} href="https://www.linkedin.com/in/mohamedalezabi/" target="_blank" rel="noopener noreferrer"><Linkedin className="w-5 h-5" /> LinkedIn</a>
        </div>
        </div>
      </div>
    </section>
  );
}
