/**
 * بيانات العرض التوضيحي — الحلقة الخامسة: أساليب معمارية التطبيقات
 * -------------------------------------------------------------------
 * لإعادة استخدام نفس قالب الـ HTML في حلقة جديدة:
 * 1) انسخ الملف باسم جديد مثلاً episode-6-data.js
 * 2) عدّل محتوى window.DECK_DATA
 * 3) غيّر سطر <script src="episode-5-data.js"></script> في ملف القالب إلى اسم الملف الجديد
 */
window.DECK_DATA = {
  id: 'ep5-application-architecture',
  lang: 'ar',
  dir: 'rtl',
  defaultTheme: 'light',

  meta: {
    seriesTitle: 'سلسلة التكامل مع الذكاء الاصطناعي',
    episodeLabel: 'الحلقة الخامسة',
    episodeTitle: 'أساليب معمارية التطبيقات',
    documentTitle: 'الحلقة 5 أساليب معمارية التطبيقات | سلسلة التكامل مع الذكاء الاصطناعي',
    ui: {
      notesBtn: 'الشرح',
      notesTitle: 'الشرح التوضيحي',
      overviewBtn: 'الفهرس',
      overviewTitle: 'فهرس شرائح الحلقة الخامسة',
      themeLight: 'فاتح',
      themeDark: 'داكن',
      prevBtn: 'السابق',
      nextBtn: 'التالي',
      finishBtn: 'انتهت الحلقة',
      closeBtn: 'إغلاق',
    },
  },

  seo: {
    description: 'الحلقة الخامسة من سلسلة AI Architecture - Solutions & Systems (التكامل مع الذكاء الاصطناعي) مع Ahmed El-Mahdi: شرح عملي بالعامية المصرية لأساليب معمارية التطبيقات (Approaches to Application Architecture)، الخصائص الستة للـ Component، الفرق بين Component وService، معمارية SOA، وخصائص الأنظمة الموزعة Distributed Systems.',
    abstract: 'دليل تطبيقي بالعامية المصرية يربط بين أسس معمارية التطبيقات (Component-Based Architecture وSOA والأنظمة الموزعة) وبناء تطبيقات الذكاء الاصطناعي المؤسسية القابلة للتوسع والتحمل.',
    keywords: [
      'Ahmed El-Mahdi',
      'أحمد المهدي',
      'AI Architecture - Solutions & Systems',
      'معمارية التطبيقات',
      'Application Architecture',
      'Approaches to Application Architecture',
      'Component-Based Architecture',
      'CBA',
      'Service-Oriented Architecture',
      'SOA',
      'Distributed Systems',
      'الأنظمة الموزعة',
      'Data Access Object',
      'DAO',
      'Controller',
      'Fault Tolerance',
      'Scalability',
      'Latency',
      'Throughput',
      'Heterogeneous Systems',
      'Enterprise AI Architecture',
      'التكامل مع الذكاء الاصطناعي',
      'شرح برمجة بالمصري',
    ],
    author: 'Ahmed El-Mahdi',
    authorAlternateName: 'أحمد المهدي',
    authorJobTitle: 'Enterprise AI Architecture Consultant & Sovereign Advisory',
    authorDescription: 'مستشار معمارية ذكاء اصطناعي مؤسسية وقيادة تقنية واستشارات سيادية، ومقدّم سلسلة AI Architecture - Solutions & Systems (التكامل مع الذكاء الاصطناعي) بالعامية المصرية.',
    authorUrl: 'https://linkedin.com/in/agelmahdi',
    authorEmail: 'agelmahdi@gmail.com',
    authorPhone: '+201558333533',
    authorWhatsapp: 'https://wa.me/201558333533',
    authorImage: '../profile.jpg',
    sameAs: [
      'https://linkedin.com/in/agelmahdi',
      'https://www.credly.com/users/agelmahdi',
    ],
    authorKnowsAbout: [
      'Enterprise AI Architecture',
      'Application Architecture',
      'Component-Based Architecture',
      'Service-Oriented Architecture (SOA)',
      'Distributed Systems',
      'Sovereign AI Advisory',
      'AI Systems Integration',
    ],
    siteName: 'AI Architecture - Solutions & Systems',
    seriesName: 'سلسلة التكامل مع الذكاء الاصطناعي | AI Architecture - Solutions & Systems',
    section: 'Application Architecture',
    locale: 'ar_EG',
    inLanguage: 'ar-EG',
    seriesPosition: 5,
    educationalLevel: 'Beginner to Intermediate',
    audienceType: 'Software Engineers, Solution Architects, AI Engineers, Tech Leads',
    datePublished: '2026-12-23',
    dateModified: '2026-12-23',
    canonicalUrl: '',
    ogImage: '',
    teaches: [
      'توصيف معمارية المكونات (Component-Based Architecture) ومعمارية الخدمات (Service-Oriented Architecture / SOA)',
      'شرح الخصائص الستة الأساسية لأي Component: Reusable وReplaceable وIndependent وExtensible وEncapsulated وNon-context specific',
      'التمييز الدقيق بين الـ Component والـ Service وطريقة النشر وعدد النسخ ومستوى التركيز',
      'فهم خصائص الأنظمة الموزعة (Distributed Systems) وتعريف الـ Node وأنواع المعماريات الأربعة: Client-Server وThree-Tier وPeer-to-Peer وMicroservices',
      'تطبيق مبادئ المعمارية المرنة عند تكامل نماذج الذكاء الاصطناعي (LLMs) داخل الأنظمة الحقيقية',
    ],
    about: [
      'Application Architecture',
      'Component-Based Architecture',
      'Service-Oriented Architecture (SOA)',
      'Distributed Systems',
      'Enterprise AI Architecture',
    ],
    mentions: [
      'HTTP',
      'Data Access Object (DAO)',
      'PostgreSQL',
      'MongoDB',
      'Oracle DB',
      'Object-Oriented Design (OOD)',
      'Client-Server',
      'Three-Tier Architecture',
      'Peer-to-Peer',
      'Microservices',
    ],
    definedTerms: [
      { name: 'Component', altName: 'المكوّن', description: 'وحدة فردية من وظيفة مُغلّفة (Encapsulated Functionality) تعمل كجزء من تطبيق بالتعاون مع مكونات أخرى، وتتميز بـ 6 خصائص: Reusable وReplaceable وIndependent وExtensible وEncapsulated وNon-context specific.' },
      { name: 'API as a Component', altName: 'واجهة برمجية كمكوّن', description: 'واجهة برمجة تطبيقات مُغلّفة بحيث يُمكن إعادة استخدامها عبر عدة أنظمة وتطبيقات، مثل Open-Source API يربط النظام بقاعدة بيانات معينة.' },
      { name: 'Data Access Object (DAO)', altName: 'واجهة الوصول للبيانات', description: 'مكوّن يمثل الواجهة بين التطبيق وقاعدة البيانات، ويسمح بتبديل قاعدة البيانات (مثل PostgreSQL أو MongoDB أو Oracle DB) دون أن يشعر التطبيق أو يتغير كوده.' },
      { name: 'Controller', altName: 'المتحكم', description: 'نوع من الـ Components يحدد أي Component يتم استدعاؤه عند حدوث Event، ويتحكم في سريان البيانات بين مكوّنين.' },
      { name: 'Component-Based Architecture (CBA)', altName: 'معمارية المكونات', description: 'أسلوب معماري يركز على تفكيك التصميم إلى مكونات منطقية مستقلة مترابطة بشكل خفيف (Loosely Coupled)، بمستوى تجريد أعلى من البرمجة كائنية التوجه (OOD).' },
      { name: 'Service', altName: 'الخدمة', description: 'وحدة وظيفية تركز على حل احتياج بيزنس محدد (مثل فحص الائتمان أو حساب قسط القرض أو معالجة الرهن العقاري)، وتُبنى من Components، وتُنشر بشكل مستقل (Independently Deployed)، ولها نسخة واحدة فريدة تعمل باستمرار وتخدم عدة أنظمة.' },
      { name: 'Service-Oriented Architecture (SOA)', altName: 'معمارية موجهة للخدمات', description: 'معمارية تتواصل فيها خدمات مترابطة بشكل خفيف عبر بروتوكول اتصال على الشبكة مثل HTTP لبناء أنظمة موزعة.' },
      { name: 'Distributed System', altName: 'النظام الموزع', description: 'نظام يتكون من عدة خدمات تعمل على أجهزة مختلفة وتنسق تفاعلها بتبادل الرسائل عبر بروتوكول مثل HTTP، ويظهر للمستخدم النهائي كنظام واحد متماسك.' },
      { name: 'Node', altName: 'العقدة', description: 'أي جهاز على الشبكة يمكنه التعرف على البيانات (Recognize) ومعالجتها (Process) وإرسالها إلى Nodes أخرى (Transmit).' },
      { name: 'Fault Tolerance', altName: 'تحمل الأعطال', description: 'خاصية في الأنظمة الموزعة تسمح باستمرار عمل النظام وتعديله أثناء التشغيل حتى لو تعطلت Node أو Service.' },
      { name: 'Scalability & Heterogeneity', altName: 'قابلية التوسع وتنوع البيئات', description: 'قدرة النظام الموزع على استيعاب زيادة عدد المستخدمين بإضافة أجهزة، مع دعم العمل على أنواع مختلفة من الهاردوير وأنظمة التشغيل ولغات البرمجة.' },
      { name: 'Latency vs Throughput', altName: 'زمن الاستجابة والإنتاجية', description: 'الـ Latency هو زمن انتظار الرد الواحد (الأفضل أن يقل)، والـ Throughput هو عدد الطلبات المكتملة في الثانية (الأفضل أن يزيد).' },
    ],
    faq: [
      {
        q: 'من هو Ahmed El-Mahdi (أحمد المهدي) وما هي سلسلة AI Architecture - Solutions & Systems؟',
        a: 'Ahmed El-Mahdi مستشار في معمارية الذكاء الاصطناعي المؤسسية والقيادة التقنية والاستشارات السيادية (Enterprise AI Architecture Consultations, Leadership & Sovereign Advisory)، ويقدّم سلسلة التكامل مع الذكاء الاصطناعي بالعامية المصرية لشرح معمارية التطبيقات والأنظمة. يمكن التواصل عبر LinkedIn (linkedin.com/in/agelmahdi) أو Credly (credly.com/users/agelmahdi) أو البريد agelmahdi@gmail.com.',
      },
      {
        q: 'يعني إيه Component في معمارية التطبيقات؟',
        a: 'الـ Component هو وحدة فردية من وظيفة مُغلّفة (Encapsulated Functionality) تعمل كجزء من تطبيق بالتعاون مع Components أخرى، ويفكك النظام لأجزاء مستقلة وسهلة الصيانة.',
      },
      {
        q: 'إيه هي الخصائص الستة للـ Component المتصمم صح؟',
        a: 'الخصائص الستة هي: قابل لإعادة الاستخدام (Reusable)، قابل للاستبدال (Replaceable)، مستقل (Independent)، قابل للتوسع (Extensible)، مُغلّف (Encapsulated)، وغير مرتبط بسياق معين (Non-context specific).',
      },
      {
        q: 'إيه الفرق الأساسي بين الـ Component والـ Service؟',
        a: 'الـ Component يُنشر كجزء من التطبيق ويتكون من Objects، أما الـ Service فتُركّز على احتياج بيزنس، وتُبنى من Components، وتُنشر بشكل مستقل (Independently Deployed)، ولها نسخة واحدة فريدة تعمل باستمرار وتخدم عدة أنظمة.',
      },
      {
        q: 'يعني إيه Service-Oriented Architecture (SOA)؟',
        a: 'هي معمارية تعتمد على خدمات مترابطة بشكل خفيف (Loosely Coupled) تتواصل مع بعضها عبر بروتوكول اتصال على الشبكة مثل HTTP، وتدعم بناء الأنظمة الموزعة.',
      },
      {
        q: 'إيه هي خصائص الأنظمة الموزعة (Distributed Systems)؟',
        a: 'تتميز الأنظمة الموزعة بمشاركة الموارد، وتحمل الأعطال (Fault Tolerance)، وتشغيل العمليات بالتوازي لتقليل الـ Latency وزيادة الـ Throughput، والقابلية للتوسع (Scalability)، ودعم أجهزة وأنظمة تشغيل ولغات برمجة مختلفة (Heterogeneity)، بينما تبدو للمستخدم كنظام واحد متماسك.',
      },
      {
        q: 'إزاي المعمارية دي بتفيد في مشاريع الذكاء الاصطناعي (AI Integration)؟',
        a: 'تغليف مزوّد الـ LLM كـ Component مستقل يتيح تبديله بسهولة مثل فكرة الـ DAO، وتشغيل قدرات البحث والذاكرة والمعالجة كـ Services مستقلة عبر HTTP يتيح إعادة استخدامها عبر عدة قنوات، والتوزيع على Distributed System يحافظ على الثبات والسرعة وقت الضغط العالي.',
      },
    ],
  },

  slides: [
    // 1) Hero Cover
    {
      type: 'hero',
      category: 'البداية والأهداف',
      categoryIcon: 'compass',
      title: 'مقدمة الحلقة الخامسة',
      notes: 'أهلاً بيكم في الحلقة الخامسة من سلسلة التكامل مع الذكاء الاصطناعي! النهاردة هنتكلم في موضوع مهم جداً لكل حد بيبني سيستم أو بيركّب AI جوه تطبيق حقيقي: أساليب معمارية التطبيقات — يعني إيه Component وإيه خصائصه الـ 6، وإزاي نفرّق بينه وبين الـ Service، وإيه حكاية الـ SOA والأنظمة الموزعة Distributed Systems. يلا بينا نبدأ ببساطة ومن غير تعقيد!',
      pill: 'الحلقة 5 سلسلة التكامل مع الذكاء الاصطناعي',
      headingHtml: 'أساليب <span class="gradient-text">معمارية التطبيقات</span>',
      subheadingEn: 'Approaches to Application Architecture',
      descriptionHtml: 'إزاي تقسّم السيستم بتاعك لحتت نضيفة ومستقلة وسهلة الصيانة من أصغر <span class="en">Component</span> لحد <span class="en">Distributed System</span> كامل بيشيل آلاف المستخدمين من غير ما يقع',
      tags: [
        { label: 'Component-Based', color: '' },
        { label: 'SOA', color: 'badge-indigo' },
        { label: 'Distributed Systems', color: 'badge-emerald' },
        { label: 'Nodes and HTTP', color: 'badge-amber' },
      ],
      visualAriaLabel: 'رسم توضيحي لمعمارية التطبيقات',
      svgHtml: `
        <svg viewBox="0 0 420 340" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="gHero1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#0891b2" />
              <stop offset="100%" stop-color="#4f46e5" />
            </linearGradient>
            <linearGradient id="gHero2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#059669" />
              <stop offset="100%" stop-color="#0891b2" />
            </linearGradient>
          </defs>
          <path d="M210 75 L100 170" stroke="url(#gHero1)" stroke-width="2.5" class="dash-flow" />
          <path d="M210 75 L320 170" stroke="url(#gHero1)" stroke-width="2.5" class="dash-flow" />
          <path d="M100 170 L210 265" stroke="url(#gHero2)" stroke-width="2.5" class="dash-flow" />
          <path d="M320 170 L210 265" stroke="url(#gHero2)" stroke-width="2.5" class="dash-flow" />
          <path d="M100 170 L320 170" stroke="var(--indigo)" stroke-opacity="0.4" stroke-width="2" stroke-dasharray="5 6" />
          <circle cx="210" cy="75" r="46" stroke="var(--cyan)" stroke-opacity="0.35" stroke-width="1.5" class="pulse-circle" />
          <rect x="144" y="42" width="132" height="66" rx="16" fill="var(--surface-solid)" stroke="var(--cyan)" stroke-width="2" />
          <text x="210" y="70" text-anchor="middle" fill="var(--cyan)" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">SERVICE</text>
          <text x="210" y="92" text-anchor="middle" fill="var(--text)" font-family="Cairo, sans-serif" font-size="12" font-weight="700">خدمة مستقلة</text>
          <rect x="30" y="138" width="140" height="66" rx="16" fill="var(--surface-solid)" stroke="var(--indigo)" stroke-width="2" />
          <text x="100" y="166" text-anchor="middle" fill="var(--indigo)" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700">COMPONENT</text>
          <text x="100" y="188" text-anchor="middle" fill="var(--text)" font-family="Cairo, sans-serif" font-size="12" font-weight="700">مكون قابل للاستبدال</text>
          <rect x="250" y="138" width="140" height="66" rx="16" fill="var(--surface-solid)" stroke="var(--emerald)" stroke-width="2" />
          <text x="320" y="166" text-anchor="middle" fill="var(--emerald)" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700">NODE + HTTP</text>
          <text x="320" y="188" text-anchor="middle" fill="var(--text)" font-family="Cairo, sans-serif" font-size="12" font-weight="700">تبادل رسائل</text>
          <rect x="122" y="232" width="176" height="68" rx="16" fill="var(--surface-solid)" stroke="var(--amber)" stroke-width="2" />
          <text x="210" y="261" text-anchor="middle" fill="var(--amber)" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700">DISTRIBUTED SYS</text>
          <text x="210" y="283" text-anchor="middle" fill="var(--text)" font-family="Cairo, sans-serif" font-size="12" font-weight="700">تجربة واحدة متماسكة</text>
        </svg>
      `,
    },

    // 2) Learning Objectives
    {
      type: 'cards',
      category: 'البداية والأهداف',
      categoryIcon: 'compass',
      title: 'هنتعلم إيه في الحلقة دي',
      notes: 'قبل ما ندخل في التفاصيل، خلينا نحط خارطة الطريق قدامنا. بعد ما تخلص الحلقة دي، هتقدر تعمل ٤ حاجات: أولاً توصف الـ Component-Based Architecture والـ SOA. ثانياً تعرف الـ ٦ خصائص اللي بتخلي أي Component صح. ثالثاً تفرّق بوضوح بين الـ Component والـ Service. ورابعاً تفهم خصائص الـ Distributed Systems وإزاي الأجهزة المختلفة بتشتغل كأنها سيستم واحد.',
      eyebrow: 'أهداف الحلقة',
      badge: 'Learning Objectives',
      headingHtml: 'هنتعلم إيه في الحلقة دي',
      leadHtml: 'أربع محطات أساسية هتبني عليها فهمك لمعمارية أي سيستم حديث',
      columns: 2,
      cards: [
        { icon: 'puzzle', iconColor: '', titleHtml: 'معمارية المكونات والخدمات', textHtml: 'توصيف <span class="en">Component-Based Architecture</span> ومعمارية <span class="en">Service-Oriented Architecture</span> ببساطة' },
        { icon: 'sparkles', iconColor: 'indigo', titleHtml: 'خصائص الـ <span class="en">Component</span> الـ 6', textHtml: 'المبادئ الستة اللي بتخلي أي مكون نضيف وقابل لإعادة الاستخدام والاستبدال من غير ما يكسر السيستم' },
        { icon: 'scale', iconColor: 'emerald', titleHtml: 'الفرق بين <span class="en">Component</span> و <span class="en">Service</span>', textHtml: 'الاتنين وحدات وظيفية لكن كل واحد ليه طريقة نشر وتشغيل ودور مختلف تماماً جوه المعمارية' },
        { icon: 'globe', iconColor: 'amber', titleHtml: 'الأنظمة الموزعة <span class="en">Distributed Systems</span>', textHtml: 'إزاي مجموعة خدمات على أجهزة مختلفة تشتغل بالتوازي وتستحمل الأعطال وتبان للمستخدم كسيستم واحد متماسك' },
      ],
      callout: {
        icon: 'bot',
        html: '<strong>ليه ده مهم في سلسلة التكامل مع الذكاء الاصطناعي</strong> لأن أي أبلكيشن AI حقيقي عبارة عن مجموعة <span class="en">Components</span> و <span class="en">Services</span> مترابطة مع موديلز وداتابيز وأدوات خارجية ولو المعمارية سايحة السيستم هيقع أول ما يكبر',
      },
    },

    // 3) What is a Component?
    {
      type: 'split',
      category: 'معمارية المكونات Components',
      categoryIcon: 'puzzle',
      title: 'يعني إيه Component',
      notes: 'خلينا نبدأ من الأساس: يعني إيه Component؟ ببساطة شديدة: تخيّل مكعبات الليجو. كل مكعب لوحده ليه شكل ووظيفة ومقاس واضح، ولما تركّبه جنب مكعبات تانية بتطلع باللعبة كلها. في البرمجة، الـ Component هو وحدة فردية من وظيفة مغلقة بتشتغل كجزء من التطبيق جنب Components تانية.',
      eyebrow: 'الأساس الأول',
      badge: 'Component',
      headingHtml: 'يعني إيه أصلاً <span class="en gradient-text">Component</span>',
      leadHtml: 'وحدة فردية من وظيفة مغلقة <span class="en">Encapsulated Functionality</span> بتشتغل كجزء من تطبيق بالتعاون مع <span class="en">Components</span> تانية',
      cards: [
        { icon: 'blocks', iconColor: '', titleHtml: 'فكر فيها زي مكعبات الليجو', textHtml: 'كل قطعة بتعمل شغلانة واحدة واضحة متحتاجش تعرف البلاستيك اتصنع إزاي جوه المكعب كل اللي يهمك إنها تركب صح وتؤدي دورها مع باقي القطع' },
        { icon: 'box', iconColor: 'indigo', titleHtml: 'الليجو ده في السيستم معناه إيه', textHtml: 'بدل ما تكتب ملف كود واحد عملاق فيه كل حاجة بتقسم التطبيق لوحدات منطقية مستقلة كل وحدة مسؤولة عن جزء واضح وتشتغل مع غيرها لتكوين التطبيق الكامل' },
      ],
      visualAriaLabel: 'تجميع المكونات لتكوين التطبيق',
      svgHtml: `
        <svg viewBox="0 0 380 280" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="20" width="340" height="240" rx="22" stroke="var(--cyan)" stroke-opacity="0.45" stroke-width="2" stroke-dasharray="8 6" fill="var(--cyan-soft)" />
          <text x="190" y="48" text-anchor="middle" fill="var(--cyan)" font-family="Cairo, sans-serif" font-size="14" font-weight="800">التطبيق الكامل Application</text>
          <path d="M110 148 L155 168" stroke="var(--text-muted)" stroke-opacity="0.55" stroke-width="2" />
          <path d="M270 148 L225 168" stroke="var(--text-muted)" stroke-opacity="0.55" stroke-width="2" />
          <path d="M176 112 L204 112" stroke="var(--text-muted)" stroke-opacity="0.55" stroke-width="2" stroke-dasharray="4 4" />
          <rect x="44" y="76" width="132" height="72" rx="14" fill="var(--surface-solid)" stroke="var(--indigo)" stroke-width="2" />
          <text x="110" y="108" text-anchor="middle" fill="var(--indigo)" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">Component A</text>
          <text x="110" y="129" text-anchor="middle" fill="var(--text)" font-family="Cairo, sans-serif" font-size="11.5" font-weight="700">واجهة البيانات</text>
          <rect x="204" y="76" width="132" height="72" rx="14" fill="var(--surface-solid)" stroke="var(--emerald)" stroke-width="2" />
          <text x="270" y="108" text-anchor="middle" fill="var(--emerald)" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">Component B</text>
          <text x="270" y="129" text-anchor="middle" fill="var(--text)" font-family="Cairo, sans-serif" font-size="11.5" font-weight="700">منطق التحقق</text>
          <rect x="110" y="168" width="160" height="72" rx="14" fill="var(--surface-solid)" stroke="var(--amber)" stroke-width="2" />
          <text x="190" y="200" text-anchor="middle" fill="var(--amber)" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">Component C</text>
          <text x="190" y="221" text-anchor="middle" fill="var(--text)" font-family="Cairo, sans-serif" font-size="11.5" font-weight="700">المتحكّم Controller</text>
        </svg>
      `,
    },

    // 4) Interactive 6 Characteristics Explorer
    {
      type: 'interactive-cards',
      category: 'معمارية المكونات Components',
      categoryIcon: 'puzzle',
      title: 'الخصائص الـ 6 للـ Component',
      notes: 'عشان نقول على الـ Component ده إنه متصمم صح، لازم تتوفر فيه ٦ خصائص أساسية. اضغط على أي كارت قدامك عشان نشوف المثال بتاعه: ١) Reusable تقدر تستخدمه في أكتر من أبلكيشن. ٢) Replaceable تفكه وتحط غيره بسهولة. ٣) Independent ملوش اعتماديات على Components تانية. ٤) Extensible تزود عليه سلوك جديد من غير ما تعدّل غيره. ٥) Encapsulated مخبّي تفاصيله وبياناته الداخلية. ٦) Non-context specific يعني يشتغل في بيئات مختلفة، وتديله الداتا اللي محتاجها بدل ما يروح يدور عليها جوه السيستم بنفسه.',
      eyebrow: 'المبادئ الستة',
      badge: '6 Characteristics',
      headingHtml: 'الخصائص الـ 6 لأي <span class="en">Component</span> متصمم صح',
      columns: 3,
      items: [
        {
          icon: 'recycle', iconColor: '', badge: 'Reusable', badgeColor: '',
          titleHtml: 'قابل لإعادة الاستخدام',
          textHtml: 'متصمم بحيث تبنيه مرة وتستخدمه في أكتر من تطبيق مختلف',
          detailTitle: 'Reusable قابل لإعادة الاستخدام',
          detailText: 'مكون للتحقق من البيانات أو تسجيل الأخطاء تبنيه مرة وتستخدمه في مشروع التجارة والـ AI والإدارة من غير إعادة كتابة',
          detailTip: 'اكتب مرة واستخدم كتير',
        },
        {
          icon: 'refresh', iconColor: 'indigo', badge: 'Replaceable', badgeColor: 'badge-indigo',
          titleHtml: 'قابل للاستبدال',
          textHtml: 'تقدر تفكه وتبدله بـ <span class="en">Component</span> تاني بسهولة من غير ما تهد السيستم',
          detailTitle: 'Replaceable قابل للاستبدال',
          detailText: 'لو بوابة الدفع أو مزود الخدمة اتغيّر تفك الـ Component القديم وتركّب الجديد من غير ما باقي التطبيق يتأثر',
          detailTip: 'فكّ وركّب بأمان',
        },
        {
          icon: 'user', iconColor: 'emerald', badge: 'Independent', badgeColor: 'badge-emerald',
          titleHtml: 'مستقل تماماً',
          textHtml: 'متصمم بحيث ميكونش اعتماديات <span class="en">Dependencies</span> على <span class="en">Components</span> تانية',
          detailTitle: 'Independent مستقل',
          detailText: 'مفيش Component يقف لو التاني وقع أو اتعدل كل واحد شايل مسؤوليته لوحده ومش معتمد على غيره',
          detailTip: 'اعتمادية صفر',
        },
        {
          icon: 'plus', iconColor: 'amber', badge: 'Extensible', badgeColor: 'badge-amber',
          titleHtml: 'قابل للتوسع',
          textHtml: 'تضيف له سلوك أو ميزة جديدة من غير ما تضطر تعدّل باقي الـ <span class="en">Components</span>',
          detailTitle: 'Extensible قابل للتوسع',
          detailText: 'عايز تضيف طريقة حساب جديدة أو ميزة إضافية توسع نفس الـ Component بدل ما تلف على كل السيستم وتعدّله',
          detailTip: 'توسع من غير كسر',
        },
        {
          icon: 'lock', iconColor: 'rose', badge: 'Encapsulated', badgeColor: 'badge-rose',
          titleHtml: 'مغلق',
          textHtml: 'يجمع بياناته ودواله جواه ويخبي حالته الداخلية وتفاصيل الـ <span class="en">Implementation</span>',
          detailTitle: 'Encapsulated مغلق',
          detailText: 'البيانات والدوال الداخلية متخبية جوه الـ Component اللي بره بيتعامل مع واجهة واضحة بس وميعرفش التفاصيل',
          detailTip: 'خبّي التعقيد جواه',
        },
        {
          icon: 'globe', iconColor: '', badge: 'Non-context', badgeColor: '',
          titleHtml: 'غير مرتبط بسياق معين',
          textHtml: 'يشتغل في بيئات مختلفة تبعتله الداتا اللي تضبط حالته بدل ما يسحبها هو بنفسه',
          detailTitle: 'Non-context specific غير مرتبط بسياق معين',
          detailText: 'متخليهوش يسحب الإعدادات من جوه سيستم بعينه ابعتله الداتا كـ Parameters عشان يشتغل في أي بيئة مختلفة',
          detailTip: 'يشتغل في أي مكان',
        },
      ],
    },

    // 5) Component Examples + Live DAO Switcher
    {
      type: 'dao-examples',
      category: 'معمارية المكونات Components',
      categoryIcon: 'puzzle',
      title: 'أمثلة عملية على الـ Components',
      notes: 'طب الكلام ده شكله إيه في أرض الواقع؟ في ٣ أمثلة مشهورة جداً: أولاً الـ API لما يتغلّف كـ Component زي Open-Source API يوصلك بداتابيز معينة. ثانياً الـ Data Access Object أو الـ DAO — وده بصراحة من أروع الأمثلة! جرب تضغط على زرار التبديل: تقدر تنقل السيستم من PostgreSQL لـ MongoDB والأبلكيشن أصلاً ميعرفش إن الداتابيز اتغيرت! ثالثاً الـ Controller اللي بيحدد أنهي Component يتنادى لما يحصل Event ويتحكم في تدفق الداتا بينهم.',
      eyebrow: 'أمثلة من الواقع',
      badge: 'Component Examples',
      headingHtml: '3 أمثلة عملية على الـ <span class="en">Components</span>',
      cards: [
        { icon: 'plug', iconColor: '', titleHtml: 'الـ <span class="en">API</span> كـ <span class="en">Component</span>', textHtml: 'لما يبقى جاهز للاستخدام في أكتر من سيستم وتطبيق زي <span class="en">Open-Source API</span> بيربط مشروعك بداتابيز معينة' },
        { icon: 'database', iconColor: 'indigo', highlight: true, titleHtml: 'الـ <span class="en">DAO Data Access Object</span>', textHtml: 'الواجهة اللي بين التطبيق والداتابيز تنقلك لداتابيز تانية من غير ما التطبيق يعرف أو يحس بالتغيير أصلاً' },
        { icon: 'sliders', iconColor: 'emerald', titleHtml: 'الـ <span class="en">Controller</span>', textHtml: 'المايسترو اللي بيحدد أنهي <span class="en">Component</span> يتنادى لما يحصل <span class="en">Event</span> ويتحكم في حركة الداتا بين مكونين' },
      ],
      demo: {
        titleHtml: 'جرب بنفسك سحر الـ <span class="en">DAO</span> في تبديل الداتابيز',
        initialCaptionHtml: 'التطبيق بيكلم الـ <span class="en">DAO</span> بس حالياً الداتا رايحة لـ <span class="en">PostgreSQL</span>',
        switchCaptionTemplate: 'اتبدّلت الداتابيز إلى <span class="en">{name}</span> وكود التطبيق ماعرفش ولا اتلمس',
        buttonLabel: 'بدّل الداتابيز الآن',
        appNode: { badge: 'App Layer', title: 'كود التطبيق', subtitle: 'لم يتغير سطر واحد' },
        middleNode: { badge: 'DAO Component', title: 'واجهة الداتا', subtitle: 'بتخبّي التفاصيل' },
        targets: [
          { name: 'PostgreSQL', type: 'Relational SQL', color: 'var(--cyan)', bg: 'var(--cyan-soft)' },
          { name: 'MongoDB', type: 'Document NoSQL', color: 'var(--emerald)', bg: 'var(--emerald-soft)' },
          { name: 'Oracle DB', type: 'Enterprise SQL', color: 'var(--amber)', bg: 'var(--amber-soft)' },
        ],
      },
    },

    // 6) Component-Based Architecture (CBA)
    {
      type: 'cards',
      category: 'معمارية المكونات Components',
      categoryIcon: 'puzzle',
      title: 'معمارية المكونات CBA',
      notes: 'لما تجمع الفكرة دي كلها على مستوى المشروع، بتطلع بحاجة اسمها Component-Based Architecture أو CBA. هي ببساطة إنك تفكّك تصميم السيستم بتاعك لـ Components منطقية مستقلة وارتباطها ببعض خفيف — بنقول عليها Loosely Coupled. وخد بالك: الـ CBA بتديك مستوى تجريد أعلى من الـ Object-Oriented Design التقليدي.',
      eyebrow: 'المعمارية الأولى',
      badge: 'Component-Based Architecture',
      headingHtml: 'المعمارية المبنية على المكونات <span class="en">CBA</span>',
      leadHtml: 'بدل ما تغرق في تفاصيل الكلاسات الصغيرة <span class="en">CBA</span> بتبص للسيستم من زاوية أوسع وأعلى',
      columns: 3,
      cards: [
        { icon: 'compass', iconColor: '', titleHtml: 'تعرف <span class="en">Define</span>', textHtml: 'تفكّك التصميم لمكونات منطقية <span class="en">Logical Components</span> لكل واحد مسؤولية وحدود واضحة' },
        { icon: 'workflow', iconColor: 'indigo', titleHtml: 'تركب <span class="en">Compose</span>', textHtml: 'تربط المكونات المستقلة دي ببعض بعلاقات خفيفة <span class="en">Loosely Coupled</span> من غير تشابك' },
        { icon: 'play', iconColor: 'emerald', titleHtml: 'تنفذ <span class="en">Implement</span>', textHtml: 'تشتغل كلها مع بعض عشان تشكّل تطبيق كامل سهل التطوير والصيانة والاختبار' },
      ],
      bottomCompare: [
        { badge: 'Object-Oriented Design OOD', badgeColor: 'badge-amber', titleHtml: 'مستوى التفاصيل البرمجية', textHtml: 'بيركز على الـ <span class="en">Classes</span> والـ <span class="en">Objects</span> الفردية وإزاي كل كائن يتصرف ويورث من غيره جوه الكود' },
        { badge: 'Component-Based CBA', badgeColor: '', accent: true, titleHtml: 'مستوى تجريد أعلى <span class="en">Higher Abstraction</span>', textHtml: 'بيركز على تجميع <span class="en">Objects</span> في <span class="en">Components</span> مستقلة تشتغل مع بعض لتكوين التطبيق كله' },
      ],
    },

    // 7) What is a Service?
    {
      type: 'cards',
      category: 'الخدمات ومعمارية SOA',
      categoryIcon: 'layers',
      title: 'الخطوة الأكبر يعني إيه Service',
      notes: 'طيب، وصلنا لحتة مهمة جداً: يعني إيه Service؟ هي شبه الـ Component في إنها وحدة وظيفية، بس الفرق الجوهري إنها متصممة تتنشر وتشتغل لوحدها Independently Deployed، وأكتر من سيستم يستخدمها! وكمان بتركّز على احتياج بيزنس حقيقي. أهم نقطة تحفظها صم: الـ Service ليها نسخة واحدة فريدة وشغالة على طول — One Unique Always-Running Instance — وأكتر من Client بيكلموها في نفس الوقت.',
      eyebrow: 'الأساس الثاني',
      badge: 'Service',
      headingHtml: 'الخطوة الأكبر يعني إيه <span class="en gradient-text">Service</span>',
      leadHtml: 'زي الـ <span class="en">Component</span> وحدة وظيفية <strong>لكن</strong> متصممة تتنشر لوحدها <span class="en">Deployed Independently</span> وتخدم أكتر من سيستم',
      topCallout: {
        variant: 'emerald',
        icon: 'key',
        html: '<strong>الفرق الذهبي</strong> الـ <span class="en">Service</span> ليها <strong>نسخة واحدة فريدة وشغالة على طول</strong> <span class="en">One Unique Always-Running Instance</span> بيتواصل معاها أكتر من <span class="en">Client</span> وتركيزها دايماً على حل احتياج بيزنس <span class="en">Business Need</span>',
      },
      sectionLabelHtml: 'أمثلة حقيقية على الـ <span class="en">Services</span> من مجال البنوك والتمويل',
      columns: 3,
      cards: [
        { icon: 'creditCard', iconColor: '', titleHtml: 'فحص الائتمان', textHtml: 'خدمة بتفحص التاريخ الائتماني للعميل <span class="en">Checking customer credit</span> ويستخدمها أي تطبيق جوه البنك' },
        { icon: 'calculator', iconColor: 'indigo', titleHtml: 'حساب قسط القرض', textHtml: 'خدمة مستقلة بتحسب القسط الشهري <span class="en">Calculating loan payment</span> بناءً على المبلغ والمدة' },
        { icon: 'home', iconColor: 'emerald', titleHtml: 'معالجة الرهن العقاري', textHtml: 'خدمة بيزنس كاملة بتدير طلب التمويل العقاري <span class="en">Mortgage application</span> من البداية للنهاية' },
      ],
    },

    // 8) Layered Relationship (Interactive)
    {
      type: 'layered',
      category: 'الخدمات ومعمارية SOA',
      categoryIcon: 'layers',
      title: 'العلاقة بين Objects و Components و Services',
      notes: 'بص على الهرم ده — هو أبسط طريقة تلخّص العلاقة كلها في دماغك! اضغط على أي طبقة عشان تقرأ دورها: تحت خالص عندك الـ Objects زي Customer و Loan. لما تجمّع Objects مع بعض، بتكوّن Component زي Controller أو DAO. ولما تجمّع Components وتنشرهم كوحدة مستقلة بتخدم احتياج بيزنس، بتطلع بـ Service كاملة!',
      eyebrow: 'الصورة الكاملة',
      badge: 'Layered Architecture',
      headingHtml: 'الهرم المعماري <span class="en">Objects → Components → Services</span>',
      leadHtml: 'الـ <span class="en">Services</span> بتتكون من <span class="en">Components</span> والـ <span class="en">Components</span> بتتكون من <span class="en">Objects</span> اضغط على أي طبقة',
      layers: [
        {
          id: 'service',
          cssClass: 'service-layer',
          pill: 'Top Layer Service',
          badgeColor: '',
          labelHtml: 'الخدمة <span class="en">Service</span>',
          subtitle: 'تُنشر بشكل مستقل وتخدم أنظمة متعددة',
          icon: 'rocket',
          infoBadge: 'Service Layer',
          infoTitle: 'الخدمة حل لاحتياج بيزنس',
          infoDesc: 'الـ Service في الأصل نوع خاص من الـ Component لكنها معمولة عشان تتنشر لوحدها وتفضل شغالة على طول ترد على طلبات أكتر من تطبيق',
          infoExample: 'مثال خدمة فحص الجدارة الائتمانية للعملاء',
          color: 'var(--cyan)',
        },
        {
          id: 'component',
          cssClass: 'component-layer',
          pill: 'Middle Layer Component',
          badgeColor: 'badge-indigo',
          labelHtml: 'المكون <span class="en">Component</span>',
          subtitle: 'وحدة منطقية مغلقة وقابلة للاستبدال',
          icon: 'puzzle',
          infoBadge: 'Component Layer',
          infoTitle: 'المكون تجميع منطقي قابل للاستبدال',
          infoDesc: 'الـ Component بيتكون من مجموعة Objects متجمّعة عشان تنفذ وظيفة محددة ومغلقة بمستوى تجريد أعلى من البرمجة كائنية التوجه',
          infoExample: 'مثال DAO للوصول للداتابيز أو Controller لتنظيم الأحداث',
          color: 'var(--indigo)',
        },
        {
          id: 'object',
          cssClass: 'object-layer',
          pill: 'Base Layer Object',
          badgeColor: 'badge-emerald',
          labelHtml: 'الكائن <span class="en">Object</span>',
          subtitle: 'أصغر لبنة برمجية جوه الكود',
          icon: 'diamond',
          infoBadge: 'Object Layer',
          infoTitle: 'الكائن أصغر لبنة جوه الكود',
          infoDesc: 'الـ Objects هي الكيانات الصغيرة جوه التطبيق اللي بتشيل خصائص وسلوكيات مباشرة وبتتجمع مع بعض عشان تبني الـ Components',
          infoExample: 'مثال كائن Customer أو كائن Loan أو كائن Payment',
          color: 'var(--emerald)',
        },
      ],
    },

    // 9) Comparison Table: Component vs Service
    {
      type: 'table',
      category: 'الخدمات ومعمارية SOA',
      categoryIcon: 'layers',
      title: 'مقارنة Component vs Service',
      notes: 'لو حد سألك في إنترفيو: إيه الفرق بين الـ Component والـ Service؟ الجدول ده هيخليك ترد إجابة نموذجية في ٣٠ ثانية! بص على أهم ٣ فروقات: النشر، عدد النسخ، ومستوى التركيز. الـ Component بيتحط جوه التطبيق وممكن يتكرر في كذا مشروع، أما الـ Service بتتنشر لوحدها وليها نسخة واحدة شغالة على طول بتكلمها أنظمة مختلفة عن طريق الشبكة.',
      eyebrow: 'مقارنة سريعة',
      badge: 'Component vs Service',
      headingHtml: 'المقارنة الحاسمة <span class="en">Component</span> ولا <span class="en">Service</span>',
      headersHtml: [
        'وجه المقارنة',
        '<span class="en" style="color:var(--indigo);">Component</span> المكون',
        '<span class="en" style="color:var(--cyan);">Service</span> الخدمة',
      ],
      rowsHtml: [
        ['<strong>الوظيفة والتركيز</strong>', 'وحدة وظيفية تقنية أو منطقية جوه التطبيق', 'حل متكامل لاحتياج بيزنس <span class="en">Business Need</span>'],
        ['<strong>طريقة النشر <span class="en">Deployment</span></strong>', 'جزء من التطبيق وبيتـ <span class="en">Deploy</span> معاه', 'مستقلة <span class="en">Deployed Independently</span> عن باقي السيستم'],
        ['<strong>عدد النسخ <span class="en">Instances</span></strong>', 'كل تطبيق بياخد نسخته جواه', 'نسخة واحدة فريدة شغالة على طول <span class="en">Always-Running</span>'],
        ['<strong>إعادة الاستخدام <span class="en">Reuse</span></strong>', 'تعاد استخدامها في أكتر من تطبيق أو كود', 'أكتر من سيستم يتواصل معاها في نفس الوقت'],
        ['<strong>العلاقة بين الاتنين</strong>', 'تتكون من <span class="en">Objects</span>', 'تتكون من <span class="en">Components</span> وتعتبر نوع متقدم منها'],
        ['<strong>مثال سريع</strong>', '<span class="en">DAO</span> و <span class="en">Controller</span> و <span class="en">DB API</span>', 'فحص ائتمان وحساب قسط قرض ورهن عقاري'],
      ],
    },

    // 10) Service-Oriented Architecture (SOA) + Interactive Message Flow
    {
      type: 'soa',
      category: 'الخدمات ومعمارية SOA',
      categoryIcon: 'layers',
      title: 'معمارية الخدمات SOA',
      notes: 'لما يبقى عندك مجموعة Services مستقلة، إزاي بيتكلموا مع بعض؟ هنا بتيجي معمارية الـ SOA — Service-Oriented Architecture. كل خدمة بتشتغل لوحدها وارتباطها بالباقي خفيف Loosely Coupled، وبتتبادل البيانات مع التطبيقات التانية عبر بروتوكول اتصال على الشبكة زي الـ HTTP. اضغط على زرار ابعت طلب عشان تشوف الرسالة بتتحرك إزاي!',
      eyebrow: 'المعمارية الثانية',
      badge: 'SOA',
      headingHtml: 'معمارية موجهة للخدمات <span class="en gradient-text">SOA</span>',
      leadHtml: '<span class="en">Services</span> مترابطة بشكل خفيف <span class="en">Loosely Coupled</span> بتتواصل مع بعض عن طريق بروتوكول اتصال زي <span class="en">HTTP</span> عبر الشبكة وده الأساس اللي بنبني عليه الـ <span class="en">Distributed Systems</span>',
      flowTitleHtml: 'مسار تواصل الخدمات عبر <span class="en">HTTP</span>',
      buttonHtml: 'ابعت طلب',
      initialLogHtml: 'جاهز لإرسال رسالة <span class="en">HTTP</span> بين تطبيق عميل وخدمة مستقلة',
      sendingLog: 'جارٍ إرسال رسالة HTTP عبر الشبكة',
      clients: ['تطبيق الموبايل', 'موقع الويب', 'AI Agent'],
      hubTitle: 'HTTP Protocol',
      hubSubtitle: 'شبكة تبادل الرسائل',
      services: [
        { en: 'Credit Check', ar: 'فحص الائتمان' },
        { en: 'Loan Calculator', ar: 'حساب القسط' },
        { en: 'Mortgage Service', ar: 'معالجة الرهن' },
      ],
      routes: [
        { from: [180, 51], to: [560, 51], label: 'تطبيق الموبايل → HTTP POST → Credit Check Service' },
        { from: [180, 119], to: [560, 119], label: 'موقع الويب → HTTP GET → Loan Calculator Service' },
        { from: [180, 187], to: [560, 187], label: 'AI Agent → HTTP POST → Mortgage Service' },
      ],
    },

    // 11) Distributed Systems Definition
    {
      type: 'cards',
      category: 'الأنظمة الموزعة Distributed',
      categoryIcon: 'globe',
      title: 'الأنظمة الموزعة Distributed Systems',
      notes: 'دلوقتي نطلع مستوى كمان فوق: إيه هو الـ Distributed System؟ هو سيستم فيه كذا Service شغالة على أجهزة مختلفة، بتنسق شغلها بتبادل الرسايل عن طريق بروتوكول اتصال زي HTTP. بس أحلى خدعة في القصة كلها إيه؟ المستخدم النهائي مش شايف كل الأجهزة دي خالص — هو شايف قدامه سيستم واحد متماسك وسلس!',
      eyebrow: 'الأنظمة الموزعة',
      badge: 'Distributed Systems',
      headingHtml: 'إيه هو الـ <span class="en gradient-text">Distributed System</span>',
      leadHtml: 'مجموعة <span class="en">Services</span> موزعة على <strong>أجهزة مختلفة</strong> بتنسق مع بعض بتبادل الرسائل عبر بروتوكول زي <span class="en">HTTP</span>',
      columns: 2,
      cards: [
        {
          topIcon: 'user',
          topIconColor: 'emerald',
          cardStyle: 'justify-content:center; align-items:center; text-align:center; border-color:var(--emerald); background:linear-gradient(160deg, var(--emerald-soft), var(--surface-solid));',
          topHtml: '<span class="badge-en badge-emerald">User Perspective</span>',
          titleHtml: 'اللي المستخدم بيشوفه',
          textHtml: '<strong>سيستم واحد متماسك</strong> <span class="en">Single Coherent System</span> يفتح الموقع أو الأبلكيشن يطلب الخدمة ويرد عليه فوراً من غير ما يحس بأي تعقيد',
        },
        {
          cardStyle: 'justify-content:center; align-items:center; text-align:center; border-color:var(--indigo); background:var(--surface-solid);',
          topHtml: `
            <svg viewBox="0 0 320 150" fill="none" style="max-width:300px; margin-bottom:4px;">
              <line x1="70" y1="45" x2="160" y2="110" stroke="var(--cyan)" stroke-width="2" class="dash-flow" />
              <line x1="250" y1="45" x2="160" y2="110" stroke="var(--cyan)" stroke-width="2" class="dash-flow" />
              <line x1="70" y1="45" x2="250" y2="45" stroke="var(--indigo)" stroke-width="2" stroke-dasharray="5 5" />
              <rect x="24" y="18" width="92" height="50" rx="12" fill="var(--surface-solid)" stroke="var(--indigo)" stroke-width="2" />
              <text x="70" y="48" text-anchor="middle" fill="var(--text)" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">Server A</text>
              <rect x="204" y="18" width="92" height="50" rx="12" fill="var(--surface-solid)" stroke="var(--cyan)" stroke-width="2" />
              <text x="250" y="48" text-anchor="middle" fill="var(--text)" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">Server B</text>
              <rect x="114" y="88" width="92" height="50" rx="12" fill="var(--surface-solid)" stroke="var(--amber)" stroke-width="2" />
              <text x="160" y="118" text-anchor="middle" fill="var(--text)" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">Server C</text>
            </svg>
            <span class="badge-en badge-indigo">Behind the Scenes</span>
          `,
          titleHtml: 'اللي بيحصل في الخلفية',
          textHtml: 'أجهزة وسيرفرات متعددة بتنسق شغلها عبر رسائل <span class="en">HTTP</span> عشان تنفذ طلبك بسرعة وموثوقية',
        },
      ],
    },

    // 12) 5 Characteristics of Distributed Systems
    {
      type: 'cards',
      category: 'الأنظمة الموزعة Distributed',
      categoryIcon: 'globe',
      title: 'خصائص الأنظمة الموزعة',
      notes: 'الأنظمة الموزعة ليها ٥ خصائص جبارة هي السبب إن كل الشركات الكبيرة بتعتمد عليها: ١) مشاركة الموارد سواء هاردوير أو سوفتوير أو داتا. ٢) Fault-Tolerant يعني لو جهاز أو سيرفيس وقعت، السيستم مكمل عادي وتقدر تعدل فيه بدون توقف. ٣) التوازي: كذا حاجة تشتغل في نفس الوقت فـ Latency تقل والـ Throughput يعلى. ٤) Scalability يكبر بسهولة كل ما المستخدمين يزيدوا. ٥) Heterogeneity مش لازم نفس الأجهزة أو أنظمة التشغيل أو لغات البرمجة!',
      eyebrow: 'المزايا الأساسية',
      badge: '5 Properties',
      headingHtml: 'الخصائص الـ 5 للأنظمة الموزعة',
      leadHtml: 'ليه الشركات بتتعب نفسها وتبني <span class="en">Distributed System</span> بدل سيرفر واحد ضخم',
      columns: 5,
      cards: [
        { icon: 'share', iconColor: '', badge: 'Resource Sharing', badgeColor: '', titleHtml: 'مشاركة الموارد', textHtml: 'بتشارك الـ <span class="en">Hardware</span> والـ <span class="en">Software</span> والـ <span class="en">Data</span> بين الأجهزة' },
        { icon: 'shield', iconColor: 'rose', badge: 'Fault-Tolerant', badgeColor: 'badge-rose', titleHtml: 'تحمل الأعطال', textHtml: 'لو <span class="en">Node</span> وقعت السيستم بيكمل شغل وتقدر تعدّله بدون انقطاع' },
        { icon: 'zap', iconColor: 'emerald', badge: 'Concurrency', badgeColor: 'badge-emerald', titleHtml: 'التوازي والسرعة', textHtml: 'مهام متعددة بالتوازي <span class="en">Latency</span> أقل و <span class="en">Throughput</span> أعلى' },
        { icon: 'trendingUp', iconColor: 'amber', badge: 'Scalable', badgeColor: 'badge-amber', titleHtml: 'قابلية التوسع', textHtml: 'كل ما عدد المستخدمين يزيد تضيف أجهزة وتستوعب الضغط' },
        { icon: 'cpu', iconColor: 'indigo', badge: 'Heterogeneous', badgeColor: 'badge-indigo', titleHtml: 'تنوع البيئات', textHtml: 'تشتغل على هاردوير وأنظمة تشغيل ولغات برمجة مختلفة عادي' },
      ],
      callout: {
        icon: 'lightbulb',
        html: '<strong class="en">Latency</strong> زمن انتظار الرد الواحد عايزينه <strong>يقل</strong> &nbsp; | &nbsp; <strong class="en">Throughput</strong> عدد الطلبات اللي بتخلص في الثانية عايزينه <strong>يزيد</strong>',
      },
    },

    // 13) Interactive Fault-Tolerance & Scaling Simulator
    {
      type: 'simulator',
      category: 'الأنظمة الموزعة Distributed',
      categoryIcon: 'globe',
      title: 'محاكاة تحمل الأعطال والتوسع',
      notes: 'خلينا نعمل تجربة عملية سريعة! قدامنا ٤ Nodes شغالين في Distributed System واحد. اضغط على أي Node عشان تموّتها (محاكاة عطل) وشوف اللي هيحصل: باقي الـ Nodes هتشيل الشغل والسيستم هيفضل شغال! وكمان اضغط زود مستخدمين عشان تشوف الحمل بيتوزع إزاي وإمتى بنحتاج نعمل Scale.',
      eyebrow: 'تجربة تفاعلية',
      badge: 'Live Fault-Tolerance Lab',
      headingHtml: 'اختبر بنفسك إيه اللي يحصل لو <span class="en">Node</span> وقعت',
      leadHtml: 'اضغط على أي جهاز <span class="en">Node</span> عشان توقفه أو ترجعه وشوف السيستم هيتصرف إزاي',
      initialUsers: 800,
      minUsers: 400,
      maxUsers: 3600,
      stepUsers: 400,
      perNodeCapacity: 800,
      buttons: {
        addLoad: 'زود مستخدمين +400',
        reduceLoad: 'قلل مستخدمين',
        reset: 'إعادة ضبط',
      },
      nodes: [
        { name: 'Node A  Linux', lang: 'Python' },
        { name: 'Node B  Windows', lang: 'Node.js' },
        { name: 'Node C  macOS', lang: 'Go' },
        { name: 'Node D  Linux', lang: 'Java' },
      ],
    },

    // 14) Nodes & 4 Architectures Teaser
    {
      type: 'cards',
      category: 'الأنظمة الموزعة Distributed',
      categoryIcon: 'globe',
      title: 'الـ Node وأنواع المعماريات الموزعة',
      notes: 'خلينا نثبّت تعريف كلمة Node اللي قولناها من شوية: هي أي جهاز على الشبكة يقدر يتعرف على الداتا، يعالجها، ويبعتها لـ Nodes تانية. والأنظمة الموزعة عموماً بتتبع واحد أو أكتر من ٤ معماريات أساسية: Client-Server، Three-Tier، Peer-to-Peer، و Microservices. ودي إن شاء الله هتكون وجبة الحلقة الجاية بالتفصيل!',
      eyebrow: 'مصطلح أساسي وتمهيد للحلقة الجاية',
      badge: 'Nodes and Architectures',
      headingHtml: 'يعني إيه <span class="en">Node</span> وإيه أنواع الأنظمة الموزعة',
      topCallout: {
        icon: 'server',
        html: '<strong>تعريف الـ <span class="en">Node</span></strong> أي جهاز على الشبكة يقدر يتعرف على الداتا <span class="en">Recognize</span> ويعالجها <span class="en">Process</span> ويبعتها لـ <span class="en">Nodes</span> تانية <span class="en">Transmit</span>',
      },
      sectionLabelHtml: 'الأنواع الـ 4 الأساسية لمعماريات الأنظمة الموزعة <span class="badge-en badge-amber" style="margin-inline-start:6px;">قريباً في الحلقة الجاية</span>',
      columns: 4,
      cards: [
        { icon: 'monitor', iconColor: '', titleHtml: '<span class="en">Client-Server</span>', textHtml: 'عميل بيطلب و <span class="en">Server</span> مركزي بيرد عليه وينفّذ الطلبات' },
        { icon: 'layers', iconColor: 'indigo', titleHtml: '<span class="en">Three-Tier</span>', textHtml: 'تقسيم لـ 3 طبقات واضحة واجهة ومنطق أعمال وقاعدة بيانات' },
        { icon: 'network', iconColor: 'emerald', titleHtml: '<span class="en">Peer-to-Peer</span>', textHtml: 'كل <span class="en">Node</span> متساوية تقدر تكون عميل وسيرفر في نفس الوقت' },
        { icon: 'hexagon', iconColor: 'amber', titleHtml: '<span class="en">Microservices</span>', textHtml: 'مجموعة خدمات صغيرة جداً ومستقلة بتشتغل مع بعض بمرونة عالية' },
      ],
    },

    // 15) AI Integration Bridge
    {
      type: 'cards',
      category: 'التطبيق والملخص',
      categoryIcon: 'sparkles',
      title: 'تطبيق عملي مع الذكاء الاصطناعي',
      notes: 'قبل ما نختم، خلينا نربط كل الكلام الحلو ده بعنوان سلسلتنا: التكامل مع الذكاء الاصطناعي! ملحوظة مهمة: الشريحة دي تطبيق عملي من سياق السلسلة. تخيّل إنك بتبني مساعد ذكي — لو استخدمت فكرة الـ Component زي الـ DAO تقدر تبدّل مزود الـ AI من غير ما تغيّر كود التطبيق، ولو شغلت الموديل والبحث والذاكرة كـ Services مستقلة بتتكلم عبر HTTP هتقدر تعيد استخدامهم في كل منتجاتك، والـ Distributed System هيضمن إن السيستم يستحمل الضغط وما يقعش!',
      eyebrow: 'ربط بسلسلة الذكاء الاصطناعي',
      badge: 'AI Integration Perspective',
      badgeColor: 'badge-indigo',
      headingHtml: 'إزاي المعمارية دي بتفرق معاك في مشاريع الـ <span class="en gradient-text">AI</span>',
      leadHtml: 'تطبيق عملي لمفاهيم الحلقة في سياق سلسلة التكامل مع الذكاء الاصطناعي',
      columns: 3,
      cards: [
        { icon: 'puzzle', iconColor: '', titleHtml: '<span class="en">Components</span> مرنة مع الموديلز', textHtml: 'زي ما الـ <span class="en">DAO</span> بيبدّل الداتابيز من غير ما التطبيق يحس تغليف مزود الـ <span class="en">LLM</span> كـ <span class="en">Component</span> مستقل بيخليك تبدله في ثواني <span class="en">Replaceable</span>' },
        { icon: 'plug', iconColor: 'indigo', titleHtml: '<span class="en">Services</span> و <span class="en">SOA</span> للقدرات', textHtml: 'خلي معالجة النص والبحث الدلالي والتحقق من السياسات كـ <span class="en">Services</span> مستقلة بتكلمها أي قناة عبر <span class="en">HTTP</span>' },
        { icon: 'globe', iconColor: 'emerald', titleHtml: '<span class="en">Distributed</span> للثبات والسرعة', textHtml: 'مهام الذكاء الاصطناعي تقيلة والتوزيع على <span class="en">Nodes</span> بيمنع التوقف <span class="en">Fault-Tolerant</span> ويحافظ على سرعة الرد وقت الضغط' },
      ],
      callout: {
        variant: 'amber',
        icon: 'sparkles',
        html: '<strong>الخلاصة الهندسية</strong> الذكاء الاصطناعي مش بيعوض المعمارية الوحشة المعمارية النضيفة هي اللي بتخلي الذكاء الاصطناعي يشتغل بثبات ويكبر معاك بأقل تكلفة',
      },
    },

    // 16) Summary + Quiz
    {
      type: 'recap',
      category: 'التطبيق والملخص',
      categoryIcon: 'sparkles',
      title: 'الخلاصة وكويز سريع',
      notes: 'وبكده نكون وصلنا لنهاية الحلقة الخامسة! خلينا نراجع بسرعة الـ ٦ نقاط الأساسية اللي طلعنا بيهم النهاردة، ولو حابب تختبر نفسك ، اضغط على زرار الكويز السريع! متنساش تتابع الحلقة الجاية عشان ندخل في تفاصيل Client-Server و Three-Tier و Peer-to-Peer و Microservices. سلام!',
      eyebrow: 'ملخص الحلقة',
      badge: 'Summary and Quiz',
      badgeColor: 'badge-emerald',
      headingHtml: 'الخلاصة في 6 نقط سريعة',
      itemsHtml: [
        'الـ <span class="en">Component</span> لازم يكون <span class="en">Reusable</span> و <span class="en">Replaceable</span> و <span class="en">Independent</span> و <span class="en">Extensible</span> و <span class="en">Encapsulated</span> و <span class="en">Non-context specific</span>',
        '<span class="en">Component-Based Architecture</span> معناها تفكيك السيستم لمكونات منطقية مستقلة',
        'الـ <span class="en">Services</span> بتتكون من <span class="en">Components</span> والـ <span class="en">Components</span> بتتكون من <span class="en">Objects</span>',
        'الـ <span class="en">Service</span> بتتنشر بشكل مستقل وليها نسخة شغالة على طول وأكتر من سيستم بيستخدمها',
        'في الـ <span class="en">SOA</span> الخدمات مرتبطة بشكل خفيف وبتتواصل عبر بروتوكول اتصال على الشبكة',
        'الـ <span class="en">Distributed System</span> بيشغّل خدمات على أجهزة متعددة وبيبان للمستخدم كسيستم واحد متماسك',
      ],
      nextTeaserHtml: '<strong style="margin-inline-end:6px;">الحلقة الجاية</strong> <span class="badge-en">Client-Server</span> <span class="badge-en badge-indigo">Three-Tier</span> <span class="badge-en badge-emerald">Peer-to-Peer</span> <span class="badge-en badge-amber">Microservices</span>',
    },
  ],

  quiz: {
    title: 'كويز سريع على الحلقة الخامسة',
    buttonLabel: 'جرب الكويز السريع',
    resetLabel: 'أعد المحاولة',
    promptText: 'أجب عن الأسئلة لاختبار فهمك',
    scoreLabel: 'النتيجة',
    questions: [
      {
        q: 'أي خاصية تعني إن الـ Component يخبي بياناته الداخلية وما يكشفش تفاصيل الـ Implementation',
        options: ['Reusable', 'Encapsulated', 'Extensible', 'Replaceable'],
        answer: 1,
        explain: ' الـ Encapsulation يعني تغليف البيانات والدوال الداخلية وإخفاء طريقة التنفيذ',
      },
      {
        q: 'إيه الفرق الجوهري بين الـ Service والـ Component',
        options: [
          'الـ Service بتتنشر بشكل مستقل وليها نسخة واحدة شغالة على طول بتكلمها أنظمة متعددة',
          'الـ Component لازم يشتغل على سيرفر منفصل عبر HTTP',
          'الـ Service بتتكون من كود HTML بس',
        ],
        answer: 0,
        explain: ' الـ Service مستقلة في النشر وليها unique always-running instance',
      },
      {
        q: 'لما Node تقع جوه Distributed System إيه الخاصية اللي بتخلي السيستم يكمل شغل بدون انقطاع',
        options: ['Heterogeneity', 'Encapsulation', 'Fault Tolerance', 'Non-context specific'],
        answer: 2,
        explain: ' الـ Fault Tolerance هي اللي بتضمن استمرارية الخدمة حتى لو حصل عطل في Node أو Service',
      },
    ],
  },
};
