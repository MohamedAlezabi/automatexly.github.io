// All text on the proof page (/proof), in English and Arabic.
// Edit the words here; the layout lives in src/pages/Proof.tsx.

// TESTIMONIALS: add new quotes from clients and students here,
// exactly as they wrote them, with their name and role.
// Ask each person before their words go on the site.
export const testimonials = [
  {
    quote:
      'Automatex has proven to be more than just a collaborator; it has been a reliable partner supporting the Libya Unites Us project since the proposal stage. We truly appreciate the efficiency and dedication of your team.',
    name: 'Erna Almansouri',
    role: { en: 'Project Manager, Libya Unites Us', ar: 'مديرة مشروع ليبيا تجمعنا (Libya Unites Us)' },
    when: { en: 'May 2026, by email', ar: 'مايو 2026، عبر البريد' },
  },
  // { quote: '...', name: '...', role: { en: '...', ar: '...' }, when: { en: '...', ar: '...' } },
];

export const proofContent = {
  en: {
    back: 'Back to home',
    hero: {
      eyebrow: 'Proof of work',
      title: 'Real trainings, real sites, real words from clients.',
      text: 'Everything on this page happened. The sites are live, the courses ran, and the quotes are copied exactly as people wrote them.',
    },
    trainings: {
      title: 'Trainings I’ve given',
      subtitle: 'Hands-on AI courses in Arabic, for companies, a government fund and community centers.',
      photoAlt: 'Mohamed Alezabi teaching the AI Crash Course in Tripoli',
      photoCaption: 'Teaching the AI Crash Course, 2026',
      items: [
        { org: 'Almustashar Digital, Tripoli', what: 'AI Crash Course: six courses with 10 to 15 people in each, with a bilingual student workbook.', when: 'April to June 2026' },
        { org: 'Human Resources Development Fund, Ministry of Labor', what: 'Workshop on AI tools and prompting.', when: 'June 2026' },
        { org: 'Zuwara Young Women’s Center', what: 'A four-week AI prompting course for girls 16 and up, done fully on phones.', when: 'October to November 2025' },
        { org: 'Amazigh Research and Studies Center, Zuwara', what: 'Google Drive, Docs and email training for the center’s staff, in two groups.', when: '' },
        { org: 'Tamazight Center, Zuwara', what: 'My first AI course.', when: 'April 2025' },
      ],
    },
    built: {
      title: 'What I’ve built',
      subtitle: 'Open them and click around. They’re all live.',
      visit: 'Open it',
      items: [
        { key: 'tussna', tag: 'Website', title: 'Tussna Roadmap for Women', desc: 'A bilingual platform for Libya Unites Us, an EU-supported initiative for Libyan women, with a laws and rights library and training pages.' },
        { key: 'tussnaBot', tag: 'AI chatbot', title: 'Tussna chatbot', desc: 'The AI chatbot I built for the Tussna Roadmap for Women site, so visitors can ask their questions right on the site.' },
        { key: 'solan', tag: 'Website', title: 'Solan Travel Libya', desc: 'A travel site for a tourism company in Zuwara, built around the client’s own photos, with booking over WhatsApp.' },
        { key: 'bot', tag: 'Chatbot', title: 'Almustashar chatbot', desc: 'A website chatbot for Almustashar Digital that explains services and courses, takes quote requests and books consultations.' },
      ],
    },
    words: {
      title: 'What clients say',
      original: '',
    },
    cta: {
      title: 'Want this for your business or team?',
      text: 'Tell me what you need. WhatsApp is the fastest way to reach me.',
      button: 'Message me on WhatsApp',
    },
  },
  ar: {
    back: 'العودة للرئيسية',
    hero: {
      eyebrow: 'شواهد من عملي',
      title: 'تدريبات حقيقية، ومواقع حقيقية، وكلام حقيقي من العملاء.',
      text: 'كل ما في هذه الصفحة حدث فعلًا. المواقع تعمل، والدورات أُقيمت، والاقتباسات منقولة كما كتبها أصحابها.',
    },
    trainings: {
      title: 'التدريبات التي قدّمتها',
      subtitle: 'دورات عملية في الذكاء الاصطناعي بالعربية، لشركات وصندوق حكومي ومراكز مجتمعية.',
      photoAlt: 'محمد العزابي يقدّم دورة الذكاء الاصطناعي المكثفة في طرابلس',
      photoCaption: 'أثناء تقديم دورة الذكاء الاصطناعي المكثفة، 2026',
      items: [
        { org: 'شركة المستشار (Almustashar Digital)، طرابلس', what: 'دورة الذكاء الاصطناعي المكثفة: ست دورات، في كل منها 10 إلى 15 متدربًا، مع كراسة للمتدرب بلغتين.', when: 'من أبريل إلى يونيو 2026' },
        { org: 'صندوق تنمية الموارد البشرية، وزارة العمل', what: 'ورشة عن أدوات الذكاء الاصطناعي وكتابة الأوامر.', when: 'يونيو 2026' },
        { org: 'مركز شابات زوارة', what: 'دورة لمدة أربعة أسابيع في كتابة الأوامر للبنات من عمر 16 فما فوق، كلها على الهاتف.', when: 'من أكتوبر إلى نوفمبر 2025' },
        { org: 'مركز الدراسات والأبحاث الأمازيغية، زوارة', what: 'تدريب على Google Drive والمستندات والبريد لموظفي المركز، على مجموعتين.', when: '' },
        { org: 'مركز تامازيغت، زوارة', what: 'أول دورة قدّمتها في الذكاء الاصطناعي.', when: 'أبريل 2025' },
      ],
    },
    built: {
      title: 'ما بنيته',
      subtitle: 'افتحها وجرّبها بنفسك. كلها تعمل الآن.',
      visit: 'افتح الموقع',
      items: [
        { key: 'tussna', tag: 'موقع إلكتروني', title: 'منصة ليبيا تجمعنا (Tussna)', desc: 'منصة بلغتين لمبادرة مدعومة من الاتحاد الأوروبي لدعم المرأة الليبية، فيها مكتبة للقوانين والحقوق وصفحات للتدريب.' },
        { key: 'tussnaBot', tag: 'روبوت محادثة بالذكاء الاصطناعي', title: 'روبوت محادثة Tussna', desc: 'روبوت المحادثة بالذكاء الاصطناعي الذي بنيته لمنصة ليبيا تجمعنا، ليطرح الزوار أسئلتهم مباشرة على الموقع.' },
        { key: 'solan', tag: 'موقع إلكتروني', title: 'سولان للسياحة', desc: 'موقع لشركة سياحة في زوارة، مبني على صور العميل نفسه، والحجز عبر واتساب.' },
        { key: 'bot', tag: 'روبوت محادثة', title: 'روبوت محادثة المستشار', desc: 'روبوت محادثة لموقع شركة المستشار يعرّف بالخدمات والدورات، ويستقبل طلبات عروض الأسعار، ويحجز الاستشارات.' },
      ],
    },
    words: {
      title: 'ماذا يقول العملاء',
      original: 'الاقتباس منقول بالإنجليزية كما كُتب.',
    },
    cta: {
      title: 'تريد شيئًا مثل هذا لعملك أو فريقك؟',
      text: 'أخبرني بما تحتاجه. واتساب أسرع طريقة للتواصل معي.',
      button: 'راسلني على واتساب',
    },
  },
};
