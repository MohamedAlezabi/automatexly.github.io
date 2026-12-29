// All text on the home page, in English and Arabic.
// Edit the words here; the layout lives in Home.tsx.

export const WHATSAPP_URL = 'https://wa.me/218918956478';
export const GITHUB_URL = 'https://github.com/MohamedAlezabi';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/malezabi/';
export const ALMUSTASHAR_URL = 'https://almustashar-digital.com/';
export const RPP_URL = 'https://github.com/MohamedAlezabi/Reverse-Prompting-Protocol';
export const TUSSNA_URL = 'https://www.tussnaroadmap4women.com/';
export const SOLAN_URL = 'https://solan-tourism.vercel.app/';
export const CV_URL = `${import.meta.env.BASE_URL}Mohamed-Alezabi-CV.pdf`;

export const content = {
  en: {
    nav: { work: 'Work', services: 'Services', about: 'About', contact: 'Contact', cta: 'WhatsApp me' },
    hero: {
      eyebrow: 'Mohamed Alezabi · AutomateX',
      title: 'I build websites and chatbots, and I teach people to use AI.',
      text: 'I’m a freelance developer and AI trainer from Zuwara, Libya. I work in Arabic and English, with local businesses, training centers and community initiatives.',
      primary: 'Message me on WhatsApp',
      secondary: 'See my work',
      cv: 'Download my CV',
      photoAlt: 'Mohamed Alezabi speaking with a microphone at an event',
    },
    work: {
      title: 'Selected work',
      subtitle: 'Real projects, built for real people in Libya.',
      visit: 'Visit the live site',
      tussna: {
        tag: 'Website and AI chatbot',
        title: 'Tussna Roadmap for Women',
        desc: 'A bilingual platform for Libya Unites Us, an EU-supported initiative that helps Libyan women enter the job market and know their legal rights.',
        points: ['Arabic and English', 'Laws and rights library', 'Training pages and consultation requests', 'An AI chatbot I built for the site'],
        alt: 'Homepage of the Tussna Roadmap for Women platform',
      },
      solan: {
        tag: 'Website',
        title: 'Solan Travel Libya',
        desc: 'A travel website for a tourism company in Zuwara. It shows trips to Sabratha, Leptis Magna, Jabal Nafusa, the Ubari lakes and Tripoli, and visitors book over WhatsApp.',
        points: ['Built around the client’s own photos', 'Tour cards and a photo gallery', 'Booking through WhatsApp', 'Made to work well on phones'],
        alt: 'Homepage of the Solan Travel Libya website',
      },
      bot: {
        tag: 'Chatbot',
        title: 'Almustashar chatbot',
        desc: 'A chatbot for Almustashar Digital, a digital services and training company in Tripoli. It walks visitors through services and courses, collects quote requests, books consultations and passes the chat to a person when needed.',
        hello: 'How can we help you today?',
        options: ['Explore Services', 'Request a Quote', 'Book a Consultation', 'Training & Courses', 'Talk to a Human'],
        visit: 'See it on Almustashar’s site',
      },
      rpp: {
        tag: 'Open source',
        title: 'Reverse Prompting Protocol',
        desc: 'A prompting framework I wrote and keep open on GitHub.',
        visit: 'Read it on GitHub',
      },
      training: {
        tag: 'Training',
        title: 'AI Crash Course',
        desc: 'Hands-on AI courses in Arabic, with a bilingual student workbook. I’ve run six of them with Almustashar Digital in Tripoli, and more in Zuwara, with around 10 to 15 people in each. I also gave a workshop on AI tools and prompting for the Human Resources Development Fund at the Ministry of Labor.',
        photoAlt: 'Mohamed Alezabi teaching the AI Crash Course in front of a class',
        format: '3 days · 9 hours',
        days: ['Basics & Prompting', 'Content & Design', 'Video & Projects'],
        day: 'Day',
      },
    },
    services: {
      title: 'What I can do for you',
      items: [
        { title: 'Websites', desc: 'Clear, bilingual websites for businesses, initiatives and centers. Arabic and English, and built to work well on phones.' },
        { title: 'Chatbots and automation', desc: 'Chatbots for your website or social pages that answer common questions, take requests and hand over to a person. Small automations that cut repetitive work.' },
        { title: 'AI training', desc: 'Practical AI courses in Arabic for teams, students and centers: prompting, writing, images and video, and using AI in everyday work.' },
      ],
      stepsTitle: 'How we’d work together',
      steps: [
        { title: 'We talk', desc: 'You tell me what you need, on WhatsApp or a call, and I ask the questions that matter.' },
        { title: 'I build', desc: 'I share early versions so you can see progress and ask for changes along the way.' },
        { title: 'You launch', desc: 'I put it live and show you how to use and update it.' },
      ],
    },
    about: {
      title: 'About me',
      text: [
        'I’m Mohamed, Mo to most people. I’m from Zuwara and I studied software engineering. AutomateX is the name I use for my freelance work.',
        'My day job is Head of Media & IT at the Amazigh Research and Studies Center in Zuwara. I lead a small media team, look after the center’s IT, built its website, and help digitize its archive of historical documents and old newspapers.',
        'I speak Tamazight, Arabic and English.',
      ],
      expTitle: 'Experience',
      exp: [
        { role: 'Head of Media & IT', org: 'Amazigh Research and Studies Center', when: 'Now' },
        { role: 'AI trainer', org: 'Almustashar Digital and community centers in Zuwara', when: 'Now' },
        { role: 'Freelance developer', org: 'AutomateX', when: 'Now' },
        { role: 'Project manager, Peace Education Project', org: 'EGAS', when: '2022' },
        { role: 'IT instructor', org: 'CESVI', when: '2021' },
      ],
      eduTitle: 'Education',
      edu: [
        { role: 'Higher Diploma in Software Engineering', org: 'Higher Institute of Sciences and Technology', when: '2025' },
        { role: 'Professional Foundations', org: 'ALX', when: '2026' },
      ],
    },
    contact: {
      title: 'Have a project in mind?',
      text: 'Tell me what you need. WhatsApp is the fastest way to reach me.',
      whatsapp: 'Message me on WhatsApp',
    },
    footer: '© 2026 Mohamed Alezabi · AutomateX',
  },
  ar: {
    nav: { work: 'أعمالي', services: 'خدماتي', about: 'عني', contact: 'تواصل', cta: 'راسلني' },
    hero: {
      eyebrow: 'محمد العزابي · AutomateX',
      title: 'أبني المواقع وروبوتات المحادثة، وأعلّم الناس استخدام الذكاء الاصطناعي.',
      text: 'مطوّر مستقل ومدرّب في الذكاء الاصطناعي من زوارة، ليبيا. أعمل بالعربية والإنجليزية مع الشركات المحلية ومراكز التدريب والمبادرات المجتمعية.',
      primary: 'راسلني على واتساب',
      secondary: 'شاهد أعمالي',
      cv: 'حمّل سيرتي الذاتية',
      photoAlt: 'محمد العزابي يتحدث بالميكروفون في إحدى الفعاليات',
    },
    work: {
      title: 'من أعمالي',
      subtitle: 'مشاريع حقيقية، لأناس حقيقيين في ليبيا.',
      visit: 'زيارة الموقع',
      tussna: {
        tag: 'موقع إلكتروني وروبوت محادثة',
        title: 'منصة ليبيا تجمعنا (Tussna)',
        desc: 'منصة بلغتين لمبادرة مدعومة من الاتحاد الأوروبي، تساعد المرأة الليبية على دخول سوق العمل ومعرفة حقوقها القانونية.',
        points: ['بالعربية والإنجليزية', 'مكتبة للقوانين والحقوق', 'صفحات للتدريب وطلب الاستشارات', 'روبوت محادثة بالذكاء الاصطناعي بنيته للموقع'],
        alt: 'الصفحة الرئيسية لمنصة ليبيا تجمعنا',
      },
      solan: {
        tag: 'موقع إلكتروني',
        title: 'سولان للسياحة',
        desc: 'موقع لشركة سياحة في زوارة، يعرض رحلات إلى صبراتة ولبدة وجبل نفوسة وبحيرات أوباري وطرابلس، ويحجز الزوار عبر واتساب.',
        points: ['مبني على صور العميل نفسه', 'بطاقات للرحلات ومعرض صور', 'الحجز عبر واتساب', 'يعمل جيدًا على الهاتف'],
        alt: 'الصفحة الرئيسية لموقع سولان للسياحة',
      },
      bot: {
        tag: 'روبوت محادثة',
        title: 'روبوت محادثة المستشار',
        desc: 'روبوت محادثة لشركة المستشار (Almustashar Digital) للخدمات الرقمية والتدريب في طرابلس. يعرّف الزوار بالخدمات والدورات، ويجمع طلبات عروض الأسعار، ويحجز الاستشارات، ويحوّل المحادثة إلى موظف عند الحاجة.',
        hello: 'كيف يمكننا مساعدتك اليوم؟',
        options: ['استكشف الخدمات', 'اطلب عرض سعر', 'احجز استشارة', 'التدريب والدورات', 'تحدث مع موظف'],
        visit: 'شاهده على موقع المستشار',
      },
      rpp: {
        tag: 'مفتوح المصدر',
        title: 'بروتوكول الأوامر العكسية (RPP)',
        desc: 'إطار عمل لكتابة الأوامر للذكاء الاصطناعي كتبته بنفسي، ومتاح للجميع على GitHub.',
        visit: 'اقرأه على GitHub',
      },
      training: {
        tag: 'تدريب',
        title: 'دورة الذكاء الاصطناعي المكثفة',
        desc: 'دورات عملية في الذكاء الاصطناعي باللغة العربية، مع كراسة للمتدرب بلغتين. قدّمت ست دورات مع شركة المستشار في طرابلس، وأخرى في زوارة، بمعدل 10 إلى 15 متدربًا في كل دورة. وقدّمت أيضًا ورشة عن أدوات الذكاء الاصطناعي وكتابة الأوامر لصندوق تنمية الموارد البشرية بوزارة العمل.',
        photoAlt: 'محمد العزابي يقدّم دورة الذكاء الاصطناعي المكثفة أمام المتدربين',
        format: '3 أيام · 9 ساعات',
        days: ['الأساسيات وكتابة الأوامر', 'المحتوى والتصميم', 'الفيديو والمشاريع'],
        day: 'اليوم',
      },
    },
    services: {
      title: 'ماذا أقدّم لك',
      items: [
        { title: 'المواقع الإلكترونية', desc: 'مواقع واضحة بلغتين للشركات والمبادرات والمراكز، بالعربية والإنجليزية، وتعمل جيدًا على الهاتف.' },
        { title: 'روبوتات المحادثة والأتمتة', desc: 'روبوتات محادثة لموقعك أو صفحاتك تجيب على الأسئلة المتكررة، وتستقبل الطلبات، وتحوّل المحادثة إلى شخص. وأتمتة بسيطة توفّر عليك العمل المتكرر.' },
        { title: 'التدريب على الذكاء الاصطناعي', desc: 'دورات عملية بالعربية للفرق والطلاب والمراكز: كتابة الأوامر، والكتابة، والصور والفيديو، واستخدام الذكاء الاصطناعي في العمل اليومي.' },
      ],
      stepsTitle: 'كيف نعمل معًا',
      steps: [
        { title: 'نتحدث', desc: 'تخبرني بما تحتاجه على واتساب أو في مكالمة، وأسألك الأسئلة المهمة.' },
        { title: 'أبني', desc: 'أشاركك نسخًا أولية لترى التقدّم وتطلب التعديلات أولًا بأول.' },
        { title: 'نطلق', desc: 'أنشر العمل وأشرح لك كيف تستخدمه وتحدّثه.' },
      ],
    },
    about: {
      title: 'عني',
      text: [
        'أنا محمد، ويناديني أغلب الناس "مو". من زوارة، ودرست هندسة البرمجيات. AutomateX هو الاسم الذي أقدّم به عملي المستقل.',
        'أعمل رئيسًا لقسم الإعلام وتقنية المعلومات في مركز الدراسات والأبحاث الأمازيغية بزوارة. أقود فريقًا إعلاميًا صغيرًا، وأتابع الشؤون التقنية للمركز، وبنيت موقعه الإلكتروني، وأساهم في رقمنة أرشيفه من الوثائق التاريخية والصحف القديمة.',
        'أتحدث الأمازيغية والعربية والإنجليزية.',
      ],
      expTitle: 'الخبرات',
      exp: [
        { role: 'رئيس قسم الإعلام وتقنية المعلومات', org: 'مركز الدراسات والأبحاث الأمازيغية', when: 'حاليًا' },
        { role: 'مدرّب ذكاء اصطناعي', org: 'شركة المستشار ومراكز مجتمعية في زوارة', when: 'حاليًا' },
        { role: 'مطوّر مستقل', org: 'AutomateX', when: 'حاليًا' },
        { role: 'مدير مشروع التربية على السلام', org: 'منظمة EGAS', when: '2022' },
        { role: 'مدرّس تقنية معلومات', org: 'CESVI', when: '2021' },
      ],
      eduTitle: 'التعليم',
      edu: [
        { role: 'دبلوم عالٍ في هندسة البرمجيات', org: 'المعهد العالي للعلوم والتقنية', when: '2025' },
        { role: 'برنامج الأسس المهنية', org: 'ALX', when: '2026' },
      ],
    },
    contact: {
      title: 'عندك مشروع في بالك؟',
      text: 'أخبرني بما تحتاجه. واتساب أسرع طريقة للتواصل معي.',
      whatsapp: 'راسلني على واتساب',
    },
    footer: '© 2026 محمد العزابي · AutomateX',
  },
};
