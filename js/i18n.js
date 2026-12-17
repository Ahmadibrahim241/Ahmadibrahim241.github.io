/* ==========================================================================
   Bilingual Copy (English Default + Arabic RTL)
   Strictly scrubbed: zero leaked prices, phones, credentials, or RWDM core IP.
   ========================================================================== */

export const COPY = {
  en: {
    metaTitle: 'Ahmad Ibrahim — Software Engineer',
    skipLink: 'Skip to main content',
    logoText: 'AHMAD.I',
    navHome: 'Home',
    navServices: 'Services',
    navAbout: 'About me',
    navPortfolio: 'Portfolio',
    navContact: 'Contact me',
    hireMe: 'Hire Me',
    downloadCv: 'Download CV',
    langSwitch: 'عربي',

    heroGreeting: 'Hi I am',
    heroName: 'Ahmad Ibrahim',
    heroRole: 'Software Engineer',
    heroRoleSub:
      'End-to-end Software Engineer spanning product design, application engineering, agentic workflows, QA testing, application security, and DevOps.',
    disciplines: [
      'Application Engineering',
      'UI/UX Design',
      'Agentic Engineering',
      'Vibe Coding',
      'QA Testing',
      'Application Security',
      'DevOps'
    ],
    stat1Val: '4+',
    stat1Lbl: 'Years Building',
    stat2Val: '80+',
    stat2Lbl: 'Models Shipped',
    stat3Val: '3',
    stat3Lbl: 'Flagship Systems',

    servicesTitle: 'Services & Disciplines',
    servicesSub: 'Full-lifecycle software engineering — from UI/UX architecture and agentic builds to security hardening, QA, and DevOps.',
    services: [
      {
        icon: 'server',
        title: 'Application Engineering & Architecture',
        desc: 'End-to-end web platforms, multi-tenant SaaS, and ERPs built with Django, PostgreSQL, OOP/SOLID, software design patterns (State, Strategy, Observer, Factory, Service Layer), and UML analysis.'
      },
      {
        icon: 'layout',
        title: 'UI/UX Design',
        desc: 'Wireframes, interactive Figma prototypes, token-driven design systems, and crisp Arabic RTL interfaces built for real usability.'
      },
      {
        icon: 'cpu',
        title: 'Agentic Engineering, n8n & Vibe Coding',
        desc: 'Orchestrating AI agents with n8n for automated workflows, rapid high-craft prototyping, and human-in-the-loop engineering pipelines.'
      },
      {
        icon: 'check',
        title: 'QA Testing & Load Simulation',
        desc: 'Smoke, Black-Box, White-Box, full Regression, and E2E testing, plus Load/Stress simulation (Locust, k6, pytest) to pinpoint bottlenecks and performance limits.'
      },
      {
        icon: 'shield',
        title: 'Application Security & Pentesting',
        desc: 'Vulnerability discovery, attack simulation, weakness & bottleneck analysis, HMAC auth, Fernet encryption, RBAC, MAC-bound sessions, and immutable ledgers.'
      },
      {
        icon: 'layers',
        title: 'DevOps & Software Infrastructure',
        desc: 'Developing resilient software infrastructure: Docker, Cloudflare Pages & Edge Functions, serverless Django on Vercel, PgBouncer pooling, Redis, and Gunicorn/Nginx.'
      }
    ],

    aboutTitle: 'About Me',
    aboutSub: 'Software Engineer · Application Engineering · UI/UX · Agentic Engineering · QA · AppSec · DevOps',
    aboutP1:
      'I am an Information Technology Engineering graduate from Al Manara University (Sep 2026) based in Latakia, Syria. Over the past four years I have worked across the full software engineering lifecycle — from systems analysis, UML diagrams, and UI/UX design in Figma to full-stack application engineering, multiple software design patterns, n8n AI agents, vibe coding, QA testing (Locust, k6), application security, and DevOps.',
    aboutP2:
      'My flagship work includes a multi-tenant engineering workspace powered by n8n AI agents for automated QA workflows (RWDM), a smart car wash ERP with 3-way anti-fraud reconciliation and hardware bridge APIs (ProWash), and Top Academy — built as two integrated systems: a public visitor booking & tracking site paired with a full internal management ERP.',
    aboutChips: [
      { k: 'Education', v: 'B.Sc. IT Engineering · 2026' },
      { k: 'Certification', v: 'UI/UX & PMP Fundamentals' },
      { k: 'Languages', v: 'Arabic · English (B2) · French (B1)' },
      { k: 'Availability', v: 'Remote & Full-Time Ready' }
    ],

    skills: [
      { name: 'Figma', pct: 95, icon: 'figma' },
      { name: 'Django / Python', pct: 92, icon: 'code' },
      { name: 'PostgreSQL', pct: 88, icon: 'db' },
      { name: 'HTML / CSS / JS', pct: 90, icon: 'globe' },
      { name: 'PS / Illustrator', pct: 85, icon: 'pen' }
    ],

    portfolioTitle: 'Portfolio',
    portfolioSub: 'Selected production systems and UI work. Proprietary RWDM internals and private client data are intentionally redacted.',
    filters: [
      { id: 'all', label: 'All' },
      { id: 'erp', label: 'Full-Stack ERP' },
      { id: 'saas', label: 'Multi-Tenant' },
      { id: 'web', label: 'Web & Edge' },
      { id: 'api', label: 'API & Data' }
    ],
    btnDetails: 'Details',
    btnVisit: 'Visitor Site',
    btnNda: 'Private Demo',

    projects: [
      {
        id: 'rwdm',
        title: 'RWDM Platform',
        cat: 'Multi-Tenant SaaS',
        filter: 'saas',
        img: './assets/shots/rwdm-redacted.png',
        badge: 'NDA Protected',
        badgeType: 'nda',
        sim: 'rwdm',
        tags: ['Django 5.2', 'django-tenants', 'PostgreSQL', 'n8n AI Agents', 'Fernet', 'Locust', 'k6'],
        metrics: [
          { num: '40', lbl: 'Domain Models' },
          { num: '174', lbl: 'RBAC Routes' },
          { num: '6', lbl: 'State-Pattern Roles' },
          { num: 'Schema', lbl: 'Tenant Isolation' }
        ],
        sections: [
          {
            h: 'Multi-Tenant Isolation',
            p: 'Built on django-tenants so every subscribed engineering company operates in its own PostgreSQL schema and subdomain, preventing any cross-tenant leakage.'
          },
          {
            h: 'Role Enforcement & Security',
            p: 'Six hierarchical role states govern reads and mutations across programs, sprints, tasks, and bugs. Repository tokens are encrypted at rest with Fernet and paired with an audit trail.'
          },
          {
            h: 'n8n AI Agents & Automated QA (IP Protected)',
            p: 'RWDM integrates AI agents orchestrated via n8n to automate testing workflows and generate diagnostic reports, paired with Locust and k6 load-testing benchmarks. To protect the core concept from cloning, the exact internal workflow graph, prompts, and scoring formulas are withheld and shown only in private walkthroughs.'
          }
        ]
      },
      {
        id: 'prowash',
        title: 'ProWash ERP Dashboard',
        cat: 'Full-Stack ERP',
        filter: 'erp',
        img: './assets/shots/prowash-dashboard.png',
        badge: 'Atomic Ledgers',
        badgeType: 'live',
        sim: 'prowash',
        tags: ['Django 6.1', 'PostgreSQL', 'State RBAC', 'Atomic Decimal', 'RTL UI'],
        metrics: [
          { num: '9', lbl: 'Modular Apps' },
          { num: '19', lbl: 'DB Models' },
          { num: '29', lbl: 'Automated Tests' },
          { num: '3-Way', lbl: 'Anti-Fraud Audit' }
        ],
        sections: [
          {
            h: 'Three-Way Anti-Fraud Closing',
            p: 'Cross-checks POS invoices, physical worker receipts, and immutable AI camera scan logs at every shift close — automatically flagging any uninvoiced vehicle.'
          },
          {
            h: 'Atomic Finance & Access Guard',
            p: 'Decimal-only math inside @transaction.atomic blocks with select_for_update row locking. Sessions are bound to approved device MAC addresses via middleware, backed by DB CheckConstraints.'
          },
          {
            h: 'Signal-Driven Inventory',
            p: 'Consumable stock deducts automatically on wash order creation via Django signals and posts compensating reversals on cancellation into an immutable ledger.'
          }
        ]
      },
      {
        id: 'academy-booking',
        title: 'Top Academy — Visitor Booking & Tracking',
        cat: 'System 1 · Web & Edge',
        filter: 'web',
        img: './assets/shots/top-academy-booking.png',
        badge: 'System 1 of 2 · Live UI',
        badgeType: 'live',
        visitorLink: true,
        sim: 'academy',
        tags: ['Cloudflare Pages', 'Edge Functions', 'HMAC', 'Arabic RTL', 'Tailwind'],
        metrics: [
          { num: '2 Systems', lbl: 'Dual Architecture' },
          { num: '60/min', lbl: 'Per-IP Rate Limit' },
          { num: '0 PII', lbl: 'Public API Payload' },
          { num: '14-Day', lbl: 'Live Slot Calendar' }
        ],
        sections: [
          {
            h: 'Part 1 of a Dual-System Platform',
            p: 'Top Academy consists of two separate integrated systems: (1) this public Visitor Booking & Tracking website, and (2) a full internal management ERP/POS for staff. Separating them keeps public traffic fast and isolated from internal operations.'
          },
          {
            h: 'Visitor Booking & Edge Security',
            p: 'Mobile-first Arabic RTL site on Cloudflare Pages featuring court selection, a 14-day live availability calendar, slot tracking, and printable digital vouchers. Availability queries pass through a Cloudflare Edge Function signing HMAC headers to a zero-PII endpoint with Redis + in-memory fallback rate limiting.'
          },
          {
            h: 'Sanitized Visitor Preview',
            p: 'Click "Visitor Site" to open the interactive visitor booking interface (sanitized with placeholder contact info; the internal staff management system remains private).'
          }
        ]
      },
      {
        id: 'prowash-bridge',
        title: 'ProWash — Hardware Bridge API',
        cat: 'API & Data',
        filter: 'api',
        img: './assets/shots/prowash-pos.png',
        badge: 'HMAC-SHA256',
        badgeType: 'default',
        sim: 'prowash',
        tags: ['REST API', 'HMAC', 'ESC/POS', 'OpenCV/YOLO Contract', 'ZKTeco'],
        metrics: [
          { num: '4', lbl: 'Hardware Endpoints' },
          { num: '2-Copy', lbl: 'Thermal Receipts' },
          { num: 'HMAC', lbl: 'Constant-Time Auth' },
          { num: 'Phase 1', lbl: 'Simulation Ready' }
        ],
        sections: [
          {
            h: 'Decoupled Field Hardware',
            p: 'Clean REST boundary isolating Django business logic from physical hardware: vision camera plate capture, ZKTeco biometric terminals, and dual-copy ESC/POS thermal receipt printers.'
          },
          {
            h: 'Attendance Gate & Security',
            p: 'Biometric punches gate POS worker assignment so only checked-in staff can receive vehicles. Every hardware call validates X-Hardware-Token using hmac.compare_digest.'
          }
        ]
      },
      {
        id: 'academy-erp',
        title: 'Top Academy — Full Management System (ERP)',
        cat: 'System 2 · Full-Stack ERP',
        filter: 'erp',
        img: './assets/shots/top-academy-erp.png',
        badge: 'System 2 of 2 · ~31k LOC',
        badgeType: 'default',
        sim: 'academy',
        tags: ['Django 6.1', 'Vercel', 'Aiven PG', 'Redis', 'Bootstrap RTL', 'Chart.js'],
        metrics: [
          { num: '21', lbl: 'ERP Models' },
          { num: '74 / 83', lbl: 'Views / Routes' },
          { num: '4', lbl: 'Staff RBAC Roles' },
          { num: '~31k', lbl: 'Total Lines of Code' }
        ],
        sections: [
          {
            h: 'Part 2 — Complete Internal Management ERP',
            p: 'The full private operations system running the sports complex across 4 isolated staff roles: Admin (with live role-preview switcher), Reception, Read-Only Accountant Auditor, and Isolated Buffet POS — documented with a full Arabic SRS.'
          },
          {
            h: 'End-to-End Operational Modules',
            p: 'Covers subscriber, coach, and worker profiles; printable barcode cards & a 5-state gate scanner (Active, Expiring Soon, Expired, Suspended, Archived); court scheduling & facilities map; nursery check-in/out; subscriptions & renewals; HR attendance, shifts, leave/overtime inbox, and deductions; buffet laser POS with stock alerts & shift handover; internal messaging; and CCTV monitoring.'
          },
          {
            h: 'Immutable Finance & Late-Night Cutoff',
            p: 'Cashbox transactions default to append-only immutable records so reception cannot alter or delete entries (only an audited Admin override can unlock one). Custom business-day cutoff logic shifts late-night operations accurately onto the right accounting day.'
          }
        ]
      },
      {
        id: 'pharma-wms',
        title: 'Pharmaceutical Warehouse WMS',
        cat: 'API & Data',
        filter: 'api',
        img: './assets/shots/pharma-warehouse.png',
        badge: 'Industry Partner',
        badgeType: 'default',
        sim: null,
        tags: ['Django', 'PostgreSQL', 'Data Modeling', 'Inventory Logic'],
        metrics: [
          { num: '2024', lbl: 'Delivered' },
          { num: 'FEFO', lbl: 'Expiry Logic' },
          { num: 'Zones', lbl: 'Cold-Chain Aware' },
          { num: 'Partner', lbl: 'Ibn Al-Haytham' }
        ],
        sections: [
          {
            h: 'University–Industry Partnership',
            p: 'Developed in collaboration with Ibn Al-Haytham Pharmaceutical Co. to track warehouse inventory movements, storage zones, and batch stock levels.'
          },
          {
            h: 'Role & Contribution',
            p: 'Contributed to relational data modeling and backend stock-management logic in Django and PostgreSQL. Preview uses abstracted sample telemetry.'
          }
        ]
      }
    ],

    contactTitle: 'Contact me',
    contactSub: 'Interested in a private RWDM walkthrough, a full-stack role, or a UI/UX project? Reach out directly.',
    phName: 'Name',
    phEmail: 'Email',
    phPhone: 'Phone Number (Optional)',
    phService: 'Service of Interest',
    serviceOpts: [
      'Application Engineering (Full-Stack)',
      'UI/UX Design (Figma)',
      'Agentic Engineering / Vibe Coding',
      'QA Testing & Load Benchmarking',
      'Application Security Review',
      'DevOps & Deployment',
      'RWDM Private Walkthrough'
    ],
    phTimeline: 'Timeline',
    phDetails: 'Project Details...',
    btnSend: 'Send',
    toastEmailSent: 'Opening your email client with the message details...',
    toastCopied: 'Email copied: Ahmad.ib2000@gmail.com',
    footerLocation: 'Latakia, Syria · Remote Ready',
    footerCopy: 'Designed & engineered by Ahmad Ibrahim · IP-protected & zero-tracking portfolio'
  },

  ar: {
    metaTitle: 'أحمد إبراهيم — مهندس برمجيات',
    skipLink: 'الانتقال إلى المحتوى الرئيسي',
    logoText: 'AHMAD.I',
    navHome: 'الرئيسية',
    navServices: 'الخدمات',
    navAbout: 'عني',
    navPortfolio: 'الأعمال',
    navContact: 'تواصل معي',
    hireMe: 'وظّفني',
    downloadCv: 'تحميل السيرة الذاتية',
    langSwitch: 'EN',

    heroGreeting: 'مرحباً، أنا',
    heroName: 'أحمد إبراهيم',
    heroRole: 'مهندس برمجيات',
    heroRoleSub:
      'مهندس برمجيات متكامل أغطي تصميم الواجهات، هندسة التطبيقات، الهندسة الوكيلية، الـ Vibe Coding، اختبار الجودة، أمن التطبيقات، والـ DevOps.',
    disciplines: [
      'هندسة التطبيقات',
      'تصميم UI/UX',
      'Agentic Engineering',
      'Vibe Coding',
      'اختبار الجودة QA',
      'أمن التطبيقات',
      'DevOps'
    ],
    stat1Val: '4+',
    stat1Lbl: 'سنوات خبرة',
    stat2Val: '80+',
    stat2Lbl: 'نموذج بيانات',
    stat3Val: '3',
    stat3Lbl: 'أنظمة رئيسية',

    servicesTitle: 'الخدمات والتخصصات',
    servicesSub: 'هندسة برمجيات شاملة — من تصميم UI/UX وهندسة التطبيقات والأنظمة الوكيلية وحتى اختبار الجودة وأمن التطبيقات والـ DevOps.',
    services: [
      {
        icon: 'server',
        title: 'هندسة التطبيقات والمعمارية',
        desc: 'بناء منصات ويب، أنظمة SaaS، وERP بـ Django وPostgreSQL مع OOP/SOLID، نماذج التصميم (State, Strategy, Observer, Factory, Service Layer)، ومخططات التحليل UML وإيجاد الحلول الهندسية.'
      },
      {
        icon: 'layout',
        title: 'تصميم UI/UX',
        desc: 'نماذج أولية وتفاعلية في Figma، أنظمة تصميم معيارية، وواجهات عربية RTL دقيقة مبنية لتجربة استخدام حقيقية.'
      },
      {
        icon: 'cpu',
        title: 'Agentic Engineering و n8n و Vibe Coding',
        desc: 'تدعيم الأنظمة بوكلاء ذكاء صنعي (AI Agents) عبر n8n لأتمتة سير العمل والاختبارات، وبناء نماذج سريعة عالية الجودة.'
      },
      {
        icon: 'check',
        title: 'اختبارات الجودة والضغط والمحاكاة (QA)',
        desc: 'اختبارات الدخان (Smoke)، الصناديق (الأسود والأبيض)، الانحدار الكامل (Regression)، E2E، والضغط والمحاكاة (Locust, k6, pytest) لكشف الاختناقات.'
      },
      {
        icon: 'shield',
        title: 'أمن التطبيقات وكشف الثغرات',
        desc: 'كشف الثغرات، محاكاة الهجمات، تحليل نقاط الضعف والاختناقات، توثيق HMAC، تشفير Fernet، صلاحيات RBAC، ربط MAC، وسجلات مالية ثابتة.'
      },
      {
        icon: 'layers',
        title: 'DevOps وتطوير البنى التحتية',
        desc: 'تطوير البنى التحتية للبرمجيات: حاويات Docker، Cloudflare Pages Functions، Django بدون خادم على Vercel، PgBouncer، Redis، وGunicorn/Nginx.'
      }
    ],

    aboutTitle: 'عني',
    aboutSub: 'مهندس برمجيات · هندسة تطبيقات · UI/UX · Agentic Engineering · QA · أمن تطبيقات · DevOps',
    aboutP1:
      'أنا خريج هندسة معلوماتية من جامعة المنارة (أيلول 2026) مقيم في اللاذقية، سوريا. خلال السنوات الأربع الماضية عملت عبر دورة هندسة البرمجيات الكاملة — من تحليل النظم ومخططات UML وإيجاد الحلول الهندسية وتصميم UI/UX في Figma، إلى هندسة التطبيقات وإتقان نماذج التصميم المتعددة، ووكلاء الذكاء الصنعي عبر n8n، والـ Vibe Coding، واختبارات الجودة والضغط (Locust, k6)، وأمن التطبيقات، والـ DevOps.',
    aboutP2:
      'تشمل أبرز أعمالي منصة هندسية متعددة المستأجرين مدعومة بوكلاء n8n لأتمتة سير عمل الاختبارات (RWDM)، ونظام ERP لمغاسل السيارات بمطابقة ثلاثية ضد التلاعب وجسور ربط عتادي (ProWash)، ومشروع توب أكاديمي المكوّن من نظامين متكاملين: نظام حجز وتتبع للزوار ونظام إدارة داخلي كامل (ERP/POS).',
    aboutChips: [
      { k: 'التعليم', v: 'إجازة هندسة معلوماتية · 2026' },
      { k: 'الشهادات', v: 'تخصص UI/UX وأساسيات PMP' },
      { k: 'اللغات', v: 'العربية · الإنجليزية (B2) · الفرنسية (B1)' },
      { k: 'التوفر', v: 'متاح للعمل عن بعد والدوام الكامل' }
    ],

    skills: [
      { name: 'Figma', pct: 95, icon: 'figma' },
      { name: 'Django / Python', pct: 92, icon: 'code' },
      { name: 'PostgreSQL', pct: 88, icon: 'db' },
      { name: 'HTML / CSS / JS', pct: 90, icon: 'globe' },
      { name: 'PS / Illustrator', pct: 85, icon: 'pen' }
    ],

    portfolioTitle: 'الأعمال والمشاريع',
    portfolioSub: 'مختارات من الأنظمة الإنتاجية وتصاميم الواجهات. تم حجب النواة الداخلية لـ RWDM وبيانات العملاء الخاصة عمداً.',
    filters: [
      { id: 'all', label: 'الكل' },
      { id: 'erp', label: 'أنظمة ERP' },
      { id: 'saas', label: 'تعدد المستأجرين' },
      { id: 'web', label: 'الويب والحافة' },
      { id: 'api', label: 'API والبيانات' }
    ],
    btnDetails: 'التفاصيل',
    btnVisit: 'موقع الزوار',
    btnNda: 'عرض خاص',

    projects: [
      {
        id: 'rwdm',
        title: 'منصة RWDM',
        cat: 'تعدد المستأجرين SaaS',
        filter: 'saas',
        img: './assets/shots/rwdm-redacted.png',
        badge: 'نواة محمية NDA',
        badgeType: 'nda',
        sim: 'rwdm',
        tags: ['Django 5.2', 'django-tenants', 'PostgreSQL', 'n8n AI Agents', 'Fernet', 'Locust', 'k6'],
        metrics: [
          { num: '40', lbl: 'نموذج بيانات' },
          { num: '174', lbl: 'مساراً محمياً' },
          { num: '6', lbl: 'أدوار بنمط State' },
          { num: 'Schema', lbl: 'عزل المستأجرين' }
        ],
        sections: [
          {
            h: 'عزل المستأجرين (Multi-Tenancy)',
            p: 'مبنية على django-tenants بحيث تعمل كل شركة هندسية ضمن مخطط PostgreSQL ونطاق فرعي مستقلين تماماً لمنع أي تداخل بيانات.'
          },
          {
            h: 'الصلاحيات والأمان',
            p: 'تحكم ست حالات أدوار هرمية عمليات القراءة والتعديل عبر البرامج والمهام والأعطال. تُحفظ مفاتيح المستودعات مشفرة بـ Fernet مع سجل تدقيق.'
          },
          {
            h: 'وكلاء n8n وأتمتة الاختبارات (محمي الفكرة)',
            p: 'تم تدعيم منصة RWDM بوكلاء ذكاء صنعي عبر n8n لأتمتة سير عمل الاختبارات وتجميع النتائج وتوليد تقارير التشخيص، بالتكامل مع أدوات اختبار الضغط Locust وk6. لحماية الفكرة من النسخ، تم حجب تفاصيل المخطط الداخلي والعقد والمعادلات عن العرض العام وتُعرض فقط في جلسات خاصة.'
          }
        ]
      },
      {
        id: 'prowash',
        title: 'لوحة قيادة ProWash ERP',
        cat: 'أنظمة ERP',
        filter: 'erp',
        img: './assets/shots/prowash-dashboard.png',
        badge: 'سجلات ذرية',
        badgeType: 'live',
        sim: 'prowash',
        tags: ['Django 6.1', 'PostgreSQL', 'State RBAC', 'Atomic Decimal', 'RTL UI'],
        metrics: [
          { num: '9', lbl: 'تطبيقات معيارية' },
          { num: '19', lbl: 'نموذج قاعدة بيانات' },
          { num: '29', lbl: 'اختباراً آلياً' },
          { num: '3-Way', lbl: 'مطابقة ضد التلاعب' }
        ],
        sections: [
          {
            h: 'المطابقة الثلاثية ضد التلاعب',
            p: 'تطابق فواتير نقطة البيع، الوصولات الورقية للعمال، وسجل كاميرا الرصد عند إغلاق كل وردية لكشف أي سيارة غير مفوترة تلقائياً.'
          },
          {
            h: 'المالية الذرية وحماية الجلسات',
            p: 'حسابات Decimal داخل معاملات ذرية مع قفل صفوف select_for_update. الجلسات مقيدة بعنوان MAC للجهاز عبر Middleware مع قيود CheckConstraints.'
          },
          {
            h: 'خصم المخزون التلقائي',
            p: 'يُخصم المخزون تلقائياً عند إنشاء الفاتورة عبر Django Signals وتُقيد عمليات عكسية عند الإلغاء في سجل غير قابل للتعديل.'
          }
        ]
      },
      {
        id: 'academy-booking',
        title: 'توب أكاديمي — نظام حجز وتتبع الزوار',
        cat: 'النظام 1 من 2 · الويب والحافة',
        filter: 'web',
        img: './assets/shots/top-academy-booking.png',
        badge: 'النظام 1 من 2 · واجهة حية',
        badgeType: 'live',
        visitorLink: true,
        sim: 'academy',
        tags: ['Cloudflare Pages', 'Edge Functions', 'HMAC', 'عربي RTL', 'Tailwind'],
        metrics: [
          { num: 'نظامين', lbl: 'معمارية مزدوجة' },
          { num: '60/د', lbl: 'حد الطلبات لكل IP' },
          { num: '0 PII', lbl: 'بيانات شخصية عامة' },
          { num: '14 يوماً', lbl: 'تقويم الحجز الحي' }
        ],
        sections: [
          {
            h: 'النظام الأول ضمن منصة من نظامين',
            p: 'يتكون مشروع توب أكاديمي من نظامين مستقلين ومتكاملين: (1) نظام الحجز والتتبع العام للزوار، و(2) نظام إدارة داخلي كامل (ERP/POS) للموظفين، مما يضمن سرعة وأمان الواجهة العامة وعزلها التام عن العمليات الداخلية.'
          },
          {
            h: 'تجربة الزوار والأمان الحافي',
            p: 'موقع عربي RTL للجوال أولاً على Cloudflare Pages يتيح اختيار الملعب، استعراض التوفر لـ 14 يوماً، تتبع المواعيد، وإصدار قسيمة حجز رقمية قابلة للطباعة عبر وسيط Edge Function بتوقيع HMAC ومحدد طلبات Redis دون كشف أي بيانات شخصية.'
          },
          {
            h: 'معاينة زوار منقّاة',
            p: 'اضغط "موقع الزوار" لفتح واجهة حجز الزوار التفاعلية (منقّاة من بيانات التواصل الخاصة؛ بينما يبقى نظام الإدارة الداخلي خاصاً).'
          }
        ]
      },
      {
        id: 'prowash-bridge',
        title: 'ProWash — جسر الربط العتادي API',
        cat: 'API والبيانات',
        filter: 'api',
        img: './assets/shots/prowash-pos.png',
        badge: 'HMAC-SHA256',
        badgeType: 'default',
        sim: 'prowash',
        tags: ['REST API', 'HMAC', 'ESC/POS', 'OpenCV/YOLO', 'ZKTeco'],
        metrics: [
          { num: '4', lbl: 'نقاط نهاية عتادية' },
          { num: 'نسختان', lbl: 'إيصالات حرارية' },
          { num: 'HMAC', lbl: 'تحقق آمن زمنياً' },
          { num: 'جاهز', lbl: 'وضع المحاكاة' }
        ],
        sections: [
          {
            h: 'فصل الأجهزة الميدانية',
            p: 'حدود REST نظيفة تفصل منطق Django عن كاميرات الرؤية الحاسوبية، أجهزة البصمة ZKTeco، وطابعات الفواتير الحرارية ESC/POS.'
          },
          {
            h: 'بوابة الحضور والأمان',
            p: 'تتحكم بصمة الحضور بإمكانية إسناد المركبات للعمال، وتتحقق كل مكالمة عتادية من التوكن باستخدام hmac.compare_digest.'
          }
        ]
      },
      {
        id: 'academy-erp',
        title: 'توب أكاديمي — نظام الإدارة الكامل (ERP)',
        cat: 'النظام 2 من 2 · أنظمة ERP',
        filter: 'erp',
        img: './assets/shots/top-academy-erp.png',
        badge: 'النظام 2 من 2 · ~31k سطر',
        badgeType: 'default',
        sim: 'academy',
        tags: ['Django 6.1', 'Vercel', 'Aiven PG', 'Redis', 'Bootstrap RTL', 'Chart.js'],
        metrics: [
          { num: '21', lbl: 'نموذج ERP' },
          { num: '74 / 83', lbl: 'دالة / مسار' },
          { num: '4', lbl: 'أدوار موظفين' },
          { num: '~31k', lbl: 'إجمالي أسطر الكود' }
        ],
        sections: [
          {
            h: 'النظام الثاني — إدارة تشغيلية ومالية كاملة',
            p: 'النظام الداخلي الكامل لإدارة المجمع الرياضي عبر 4 أدوار معزولة: المدير (مع مبدّل معاينة الأدوار)، الاستقبال، المحاسب (مدقق قراءة فقط)، ونقطة بيع البوفيه المعزولة — موثق بوثيقة SRS عربية كاملة.'
          },
          {
            h: 'وحدات النظام الكاملة',
            p: 'يشمل إدارة ملفات المشتركين والمدربين والعمال، طباعة بطاقات الباركود وبوابة المسح ذات الـ 5 حالات، جدولة الملاعب وخريطة المرافق، تسجيل دخول/خروج الحضانة، الاشتراكات والتجديد، الحضور والورديات والإجازات والساعات الإضافية والحسومات، نقطة بيع البوفيه بالليزر مع تنبيهات المخزون وتسليم الوردية، المراسلة الداخلية، ومراقبة الكاميرات.'
          },
          {
            h: 'صندوق ثابت ويوم عمل ليلي',
            p: 'القيود المالية غير قابلة للتعديل أو الحذف من الاستقبال (إلا بتدقيق مدير)، ويعالج منطق يوم العمل الورديات الليلية بعد منتصف الليل بدقة محاسبية.'
          }
        ]
      },
      {
        id: 'pharma-wms',
        title: 'نظام إدارة مستودعات الأدوية',
        cat: 'API والبيانات',
        filter: 'api',
        img: './assets/shots/pharma-warehouse.png',
        badge: 'شراكة صناعية',
        badgeType: 'default',
        sim: null,
        tags: ['Django', 'PostgreSQL', 'نمذجة بيانات', 'إدارة مخزون'],
        metrics: [
          { num: '2024', lbl: 'سنة التنفيذ' },
          { num: 'FEFO', lbl: 'منطق الصلاحية' },
          { num: 'مناطق', lbl: 'دعم سلسلة التبريد' },
          { num: 'شريك', lbl: 'ابن الهيثم' }
        ],
        sections: [
          {
            h: 'شراكة جامعية وصناعية',
            p: 'طُوّر بالتعاون مع شركة ابن الهيثم للصناعات الدوائية لتتبع حركات المخزون ومناطق التخزين ودفعات الأدوية.'
          },
          {
            h: 'الدور والمساهمة',
            p: 'المشاركة في نمذجة البيانات العلائقية والمنطق الخلفي لإدارة المخزون بـ Django وPostgreSQL. المعاينة تعرض بيانات تجريبية مجردة.'
          }
        ]
      }
    ],

    contactTitle: 'تواصل معي',
    contactSub: 'مهتم بجولة تقنية خاصة لمنصة RWDM أو فرصة عمل أو مشروع UI/UX؟ أرسل رسالتك مباشرة.',
    phName: 'الاسم الكامل',
    phEmail: 'البريد الإلكتروني',
    phPhone: 'رقم الهاتف (اختياري)',
    phService: 'الخدمة المطلوبة',
    serviceOpts: [
      'هندسة تطبيقات (Full-Stack)',
      'تصميم واجهات UI/UX (Figma)',
      'Agentic Engineering / Vibe Coding',
      'اختبار الجودة QA واختبار الضغط',
      'أمن التطبيقات ومراجعة الحماية',
      'DevOps والنشر السحابي',
      'طلب عرض خاص لمنصة RWDM'
    ],
    phTimeline: 'المدة الزمنية المتوقعة',
    phDetails: 'تفاصيل المشروع...',
    btnSend: 'إرسال',
    toastEmailSent: 'جاري فتح تطبيق البريد الإلكتروني مع تفاصيل رسالتك...',
    toastCopied: 'تم نسخ البريد: Ahmad.ib2000@gmail.com',
    footerLocation: 'اللاذقية، سوريا · متاح للعمل عن بعد',
    footerCopy: 'تصميم وهندسة أحمد إبراهيم · بورتوفوليو محمي الملكية الفكرية وخالٍ من التتبع'
  }
};
