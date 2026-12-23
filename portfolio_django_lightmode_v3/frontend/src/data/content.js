/**
 * Single source of truth for ALL portfolio content.
 * Every user-facing string is { en, ar }. Edit here — no component changes needed.
 *
 * Accuracy rules (from the master brief):
 *  - Only facts that exist in the repositories / were confirmed by the owner.
 *  - Items flagged `verify: true` still need the owner's confirmation before launch.
 */

export const profile = {
  firstName: { en: 'ANAS', ar: 'أنس' },
  lastName: { en: 'YAGHI', ar: 'ياغي' },
  fullName: { en: 'Anas Atallah Yaghi', ar: 'أنس عطا الله ياغي' },
  logo: 'AY',
  title: { en: 'Backend Developer', ar: 'مطوّر Backend' },
  heroSubtitle: {
    en: 'BACKEND DEVELOPER · PYTHON & DJANGO',
    ar: 'مطوّر Backend · Python و Django',
  },
  heroIntro: {
    en: 'I build reliable backend systems and REST APIs with Python, Django and PostgreSQL — focused on clean data models, safe transactions and well-documented APIs.',
    ar: 'أبني أنظمة Backend موثوقة وواجهات REST API باستخدام Python وDjango وPostgreSQL، مع تركيز على نمذجة بيانات نظيفة ومعاملات آمنة وتوثيق واضح للواجهات.',
  },
  heroStatus: {
    en: '// BASED IN GAZA, PALESTINE · OPEN TO OPPORTUNITIES',
    ar: '// غزة، فلسطين · متاح لفرص العمل',
  },
  location: { en: 'Gaza, Palestine', ar: 'غزة، فلسطين' },
  /** Put a real file in /public (e.g. /Anas-Yaghi-CV.pdf) and set this to enable the Download Resume button. */
  resumeUrl: '',
};

export const links = {
  email: 'anasyaghi99@gmail.com',
  // Number exactly as written in the brief. NOTE: it has 13 digits — please double-check it.
  whatsappDisplay: '+972 595 358 5207',
  whatsappDigits: '9725953585207',
  linkedin: 'https://www.linkedin.com/in/anas-yaghi-a431aa287/',
  github: 'https://github.com/anasyaghi9',
  codeforces: 'https://codeforces.com/profile/anasyaghi99',
};

/** Lines shown in the hero "code window" (Python, matches the owner's real stack). */
export const heroCode = {
  filename: 'anas.yaghi@dev',
  lines: [
    [['p', 'anas'], ['o', ' = {']],
    [['i', '    '], ['k', '"role"'], ['o', ': '], ['s', '"Backend Developer"'], ['o', ',']],
    [['i', '    '], ['k', '"focus"'], ['o', ': ['], ['s', '"APIs"'], ['o', ', '], ['s', '"Databases"'], ['o', ', '], ['s', '"Auth"'], ['o', '],']],
    [['i', '    '], ['k', '"code"'], ['o', ': '], ['s', '"Clean"'], ['o', ',']],
    [['i', '    '], ['k', '"data"'], ['o', ': '], ['s', '"Consistent"'], ['o', ',']],
    [['i', '    '], ['k', '"mission"'], ['o', ': '], ['s', '"Build backends that are']],
    [['i', '        '], ['s', 'reliable, secure, maintainable."'], ['o', ',']],
    [['i', '    '], ['k', '"stack"'], ['o', ': [']],
    [['i', '        '], ['s', '"Python"'], ['o', ', '], ['s', '"Django"'], ['o', ', '], ['s', '"DRF"'], ['o', ',']],
    [['i', '        '], ['s', '"PostgreSQL"'], ['o', ', '], ['s', '"Redis"'], ['o', ', '], ['s', '"Celery"'], ['o', ',']],
    [['i', '        '], ['s', '"Docker"'], ['o', ', '], ['s', '"pytest"']],
    [['i', '    '], ['o', ']']],
    [['o', '}']],
    [],
    [['c', '# Building the backend, one commit at a time.']],
  ],
};

export const about = {
  // **text** marks the lime-highlighted words
  heading: {
    en: "I'm Anas Yaghi, a **backend developer** who values **correctness** and **clarity**.",
    ar: 'أنا أنس ياغي، **مطوّر Backend** يهتم بـ**الدقة** و**الوضوح**.',
  },
  text: {
    en: "I'm a backend developer from Gaza focused on Python and Django. My projects range from a seat-booking API that prevents double-booking with row-level locks and database constraints, to token-authenticated REST APIs. I sharpen my problem solving on Codeforces, and my backend training started with the Gaza Sky Geeks learning path.",
    ar: 'أنا مطوّر Backend من غزة أركّز على Python وDjango. تتنوع مشاريعي بين واجهة لحجز المقاعد تمنع الحجز المزدوج عبر قفل الصفوف وقيود قاعدة البيانات، وواجهات REST API تعتمد على التوكن. أطوّر مهارات حل المشكلات على Codeforces، وبدأ تدريبي في الـBackend عبر مسار Gaza Sky Geeks.',
  },
  // Real, verifiable numbers only (4 repos · 2022–2026 degree · technologies listed under Skills).
  stats: [
    { icon: 'terminal', value: 4, suffix: '', label: { en: 'PROJECTS COMPLETED', ar: 'مشاريع مكتملة' } },
    { icon: 'code', value: 4, suffix: '', label: { en: 'YEARS OF CS STUDY', ar: 'سنوات دراسة الحاسوب' } },
    { icon: 'layers', value: 10, suffix: '+', label: { en: 'TECHNOLOGIES USED', ar: 'تقنية مستخدمة' } },
  ],
};

/** Services — derived from work that exists in the repositories. verify: confirm wording with the owner. */
export const services = [
  {
    icon: 'server',
    title: { en: 'REST API Development', ar: 'تطوير REST API' },
    text: {
      en: 'Designing and building RESTful APIs with Django REST Framework.',
      ar: 'تصميم وبناء واجهات RESTful باستخدام Django REST Framework.',
    },
  },
  {
    icon: 'database',
    title: { en: 'Database Design', ar: 'تصميم قواعد البيانات' },
    text: {
      en: 'Relational models in PostgreSQL with constraints and indexes.',
      ar: 'نماذج علائقية في PostgreSQL مع قيود وفهارس.',
    },
  },
  {
    icon: 'shield',
    title: { en: 'Auth & Permissions', ar: 'المصادقة والصلاحيات' },
    text: {
      en: 'JWT and token authentication with role-based access control.',
      ar: 'مصادقة JWT والتوكن مع تحكم بالوصول حسب الأدوار.',
    },
  },
  {
    icon: 'lock',
    title: { en: 'Data Consistency', ar: 'سلامة البيانات' },
    text: {
      en: 'Transactions, row locking and constraints to avoid conflicting writes.',
      ar: 'معاملات وقفل صفوف وقيود لمنع التعارض في الكتابة.',
    },
  },
  {
    icon: 'zap',
    title: { en: 'Background Jobs', ar: 'المهام الخلفية' },
    text: {
      en: 'Celery tasks, Redis caching and rate limiting for responsive APIs.',
      ar: 'مهام Celery وتخزين مؤقت بـRedis وتحديد معدل الطلبات.',
    },
  },
  {
    icon: 'container',
    title: { en: 'API Docs & Docker', ar: 'التوثيق وDocker' },
    text: {
      en: 'OpenAPI / Swagger docs and reproducible Docker Compose setups.',
      ar: 'توثيق OpenAPI / Swagger وبيئات Docker Compose قابلة للتكرار.',
    },
  },
];

/** Skills — only technologies that appear in the owner's repositories or training. No percentages. */
export const skillGroups = [
  {
    title: { en: 'Languages', ar: 'اللغات' },
    items: ['Python', 'SQL'],
  },
  {
    title: { en: 'Backend', ar: 'الـBackend' },
    items: ['Django', 'Django REST Framework', 'Celery', 'Django Templates'],
  },
  {
    title: { en: 'Databases & Cache', ar: 'قواعد البيانات والتخزين المؤقت' },
    items: ['PostgreSQL', 'Redis', 'SQLite'],
  },
  {
    title: { en: 'APIs & Auth', ar: 'الواجهات والمصادقة' },
    items: ['REST APIs', 'JWT (SimpleJWT)', 'Token Auth', 'OpenAPI / Swagger', 'Rate Limiting'],
  },
  {
    title: { en: 'Tools & Testing', ar: 'الأدوات والاختبار' },
    items: ['Docker Compose', 'Git & GitHub', 'pytest', 'Locust'],
  },
  {
    title: { en: 'Problem Solving', ar: 'حل المشكلات' },
    items: ['Data Structures', 'OOP', 'Codeforces'],
  },
];

/**
 * Projects. status: 'completed' | 'in-progress'. featured: shown on the home page.
 * `thumb` selects an ILLUSTRATION component (not a screenshot). Replace with real screenshots
 * by adding `image: '/images/projects/<file>.webp'` when available.
 */
export const projects = [
  {
    slug: 'ticketing',
    image: '/images/projects/ticketing-live.webp',
    status: 'completed',
    featured: true,
    thumb: 'ticketing',
    title: { en: 'Event Ticketing API', ar: 'واجهة حجز تذاكر الفعاليات' },
    short: {
      en: 'Seat-booking backend that prevents double-booking with row locks and database constraints.',
      ar: 'نظام Backend لحجز المقاعد يمنع الحجز المزدوج عبر قفل الصفوف وقيود قاعدة البيانات.',
    },
    overview: {
      en: 'A backend for selling event tickets, built around one hard problem: many people trying to book the same seat at the same moment without any double booking.',
      ar: 'نظام Backend لبيع تذاكر الفعاليات، مبني حول مشكلة واحدة صعبة: عدة مستخدمين يحاولون حجز المقعد نفسه في اللحظة نفسها دون أي حجز مزدوج.',
    },
    features: {
      en: [
        'Event, seat and booking models with pending / confirmed / cancelled / expired booking states',
        'Atomic seat booking using select_for_update() row locking; losing requests get a clean 409 Conflict',
        'PostgreSQL partial unique index: at most one active booking per seat',
        '10-minute booking holds, expired automatically by a Celery beat task',
        'JWT authentication (SimpleJWT) with organizer and attendee roles',
        'Payment flow driven by signed (HMAC-SHA256), idempotent webhooks — built against a simulated gateway behind a strategy interface',
        'Redis-cached event list, plus rate limiting on login and booking',
        'Swagger / OpenAPI docs with drf-spectacular',
        'pytest suite covering booking services, webhooks, caching, query counts and a concurrency test; Locust load-test script included',
      ],
      ar: [
        'نماذج للفعاليات والمقاعد والحجوزات مع حالات: معلّق / مؤكَّد / ملغى / منتهي',
        'حجز ذرّي للمقاعد عبر قفل الصفوف select_for_update()، والطلبات الخاسرة تحصل على 409 Conflict بشكل نظيف',
        'فهرس فريد جزئي في PostgreSQL: حجز نشط واحد كحد أقصى لكل مقعد',
        'احتجاز الحجز لمدة 10 دقائق مع إنهاء تلقائي عبر مهمة Celery beat',
        'مصادقة JWT (SimpleJWT) مع أدوار المنظِّم والحاضر',
        'مسار دفع قائم على webhooks موقّعة (HMAC-SHA256) وآمنة التكرار، مبني على بوابة دفع محاكاة خلف واجهة Strategy',
        'تخزين مؤقت لقائمة الفعاليات في Redis مع تحديد معدل الطلبات لتسجيل الدخول والحجز',
        'توثيق Swagger / OpenAPI عبر drf-spectacular',
        'اختبارات pytest تغطي خدمات الحجز والـwebhooks والتخزين المؤقت وعدد الاستعلامات واختبار تزامن، مع سكربت اختبار حمل بـLocust',
      ],
    },
    challenge: {
      en: 'Two requests that both ask "is this seat free?" before either writes will both get "yes". The fix uses two independent layers: a row lock inside a transaction in the application, and a partial unique index in the database that refuses a second active booking even if the application code had a bug.',
      ar: 'طلبان يسألان "هل المقعد متاح؟" قبل أن يكتب أيٌّ منهما سيحصلان كلاهما على "نعم". الحل يعتمد على طبقتين مستقلتين: قفل للصف داخل معاملة في التطبيق، وفهرس فريد جزئي في قاعدة البيانات يرفض الحجز النشط الثاني حتى لو وُجد خطأ في الكود.',
    },
    stack: ['Python', 'Django 5.2', 'DRF', 'PostgreSQL', 'Redis', 'Celery', 'Docker Compose', 'SimpleJWT', 'drf-spectacular', 'pytest'],
    tags: ['Django', 'DRF', 'PostgreSQL', 'Redis'],
    github: 'https://github.com/anasyaghi9/ticketing',
    demo: 'https://anas-ticketing.pages.dev',
    note: {
      en: 'Payments run against a simulated gateway; no live payment provider is connected.',
      ar: 'تعمل المدفوعات عبر بوابة محاكاة؛ لا يوجد مزوّد دفع حقيقي متصل.',
    },
  },
  {
    slug: 'mini-social-network',
    image: '/images/projects/mini-social-network.webp',
    status: 'completed',
    featured: true,
    thumb: 'social',
    title: { en: 'Mini Social Network', ar: 'شبكة اجتماعية مصغّرة' },
    short: {
      en: 'Twitter-inspired Django app with profiles, follow / unfollow and 140-character posts.',
      ar: 'تطبيق Django مستوحى من تويتر: ملفات شخصية ومتابعة وإلغاء متابعة ومنشورات حتى 140 حرفاً.',
    },
    overview: {
      en: 'A Django-based mini social networking platform inspired by Twitter. Users have profiles, follow each other and post short messages called "dweets".',
      ar: 'منصة تواصل اجتماعي مصغّرة مبنية بـDjango ومستوحاة من تويتر. للمستخدمين ملفات شخصية ويتابعون بعضهم وينشرون رسائل قصيرة تُسمّى "Dweets".',
    },
    features: {
      en: [
        'A profile is created automatically for every new user (post_save signal)',
        'Asymmetric follow / unfollow relationships (many-to-many)',
        'Dweets limited to 140 characters',
        'Personalized dashboard feed from the users you follow, plus a form to post',
        'Profile pages showing posts, following and followers',
        'Django Admin for managing users, profiles and dweets',
        'Containerized with Docker Compose (Django + PostgreSQL)',
      ],
      ar: [
        'إنشاء ملف شخصي تلقائياً لكل مستخدم جديد (إشارة post_save)',
        'علاقات متابعة غير متماثلة (many-to-many)',
        'منشورات Dweets بحد أقصى 140 حرفاً',
        'لوحة رئيسية بخلاصة مخصّصة من الأشخاص الذين تتابعهم مع نموذج للنشر',
        'صفحات ملف شخصي تعرض المنشورات والمتابَعين والمتابِعين',
        'لوحة Django Admin لإدارة المستخدمين والملفات والمنشورات',
        'تشغيل بالحاويات عبر Docker Compose (Django + PostgreSQL)',
      ],
    },
    challenge: null,
    stack: ['Python', 'Django', 'PostgreSQL', 'Docker Compose', 'Django Templates', 'Bulma'],
    tags: ['Django', 'PostgreSQL', 'Docker', 'Bulma'],
    github: 'https://github.com/anasyaghi9/mini-social-network',
    demo: '',
    note: null,
  },
  {
    slug: 'meals-rater-api',
    image: '/images/projects/meals-rater-api.webp',
    status: 'completed',
    featured: true,
    thumb: 'meals',
    title: { en: 'Meals Rater API', ar: 'واجهة تقييم الوجبات' },
    short: {
      en: 'Token-authenticated REST API to browse meals and rate them 1–5, with live averages.',
      ar: 'واجهة REST بمصادقة التوكن لتصفّح الوجبات وتقييمها من 1 إلى 5 مع متوسط فوري.',
    },
    overview: {
      en: 'A REST API built with Django and Django REST Framework that lets users register, browse meals and rate them. Each meal exposes its live average rating and the number of ratings.',
      ar: 'واجهة REST مبنية بـDjango وDjango REST Framework تتيح للمستخدمين التسجيل وتصفّح الوجبات وتقييمها. تعرض كل وجبة متوسط تقييمها الفوري وعدد التقييمات.',
    },
    features: {
      en: [
        'User registration that returns an auth token, plus a token-request endpoint',
        'DRF token authentication on meal and rating endpoints',
        'Meal CRUD with computed rating count and average',
        'rate_meal action: creates or updates the caller’s own 1–5 rating',
        'Database unique constraint: one rating per user per meal',
        'Input validation with clear 400 / 404 responses',
      ],
      ar: [
        'تسجيل المستخدمين مع إرجاع توكن المصادقة، إضافة إلى نقطة طلب توكن',
        'مصادقة DRF بالتوكن على نقاط الوجبات والتقييمات',
        'عمليات CRUD للوجبات مع حساب عدد التقييمات والمتوسط',
        'إجراء rate_meal: ينشئ أو يحدّث تقييم المستخدم نفسه من 1 إلى 5',
        'قيد فريد في قاعدة البيانات: تقييم واحد لكل مستخدم لكل وجبة',
        'تحقق من المدخلات مع ردود 400 / 404 واضحة',
      ],
    },
    challenge: null,
    stack: ['Python', 'Django', 'DRF', 'Token Auth', 'SQLite'],
    tags: ['Django', 'DRF', 'Token Auth', 'SQLite'],
    github: 'https://github.com/anasyaghi9/MealsRater-APIs',
    demo: '',
    note: null,
  },
  {
    slug: 'little-lemon',
    image: '/images/projects/little-lemon.webp',
    status: 'completed',
    featured: false,
    thumb: 'lemon',
    title: { en: 'Little Lemon', ar: 'Little Lemon' },
    short: {
      en: 'Django restaurant project with Menu and Booking models on PostgreSQL and an admin panel.',
      ar: 'مشروع Django لمطعم مع نماذج Menu وBooking على PostgreSQL ولوحة إدارة.',
    },
    overview: {
      en: 'A Django project for a restaurant, built while learning the Django / DRF ecosystem: relational models on PostgreSQL, Django admin and a landing page.',
      ar: 'مشروع Django لمطعم، بُني أثناء تعلّم منظومة Django / DRF: نماذج علائقية على PostgreSQL ولوحة إدارة Django وصفحة رئيسية.',
    },
    features: {
      en: [
        'Menu model (title, price, inventory) and Booking model (name, guests, date)',
        'PostgreSQL database configuration',
        'Django admin registration for managing data',
        'Landing page served with Django templates and static files',
      ],
      ar: [
        'نموذج Menu (الاسم والسعر والمخزون) ونموذج Booking (الاسم وعدد الضيوف والتاريخ)',
        'إعداد قاعدة بيانات PostgreSQL',
        'تسجيل النماذج في لوحة Django admin لإدارة البيانات',
        'صفحة رئيسية عبر قوالب Django والملفات الثابتة',
      ],
    },
    challenge: null,
    stack: ['Python', 'Django', 'PostgreSQL'],
    tags: ['Django', 'PostgreSQL', 'Admin'],
    github: 'https://github.com/anasyaghi9/littlelemon',
    demo: '',
    note: null,
  },
  {
    slug: 'django-celery-background-tasks',
    image: '/images/projects/django-celery-background-tasks.webp',
    status: 'completed',
    featured: false,
    thumb: 'generic',
    title: { en: 'Django + Celery: Background Tasks', ar: 'Django + Celery: المهام الخلفية' },
    short: {
      en: 'Django project using Celery and Redis for asynchronous background tasks and scheduled emails.',
      ar: 'مشروع Django يستخدم Celery وRedis لتنفيذ المهام الخلفية غير المتزامنة والبريد المجدول.',
    },
    overview: {
      en: "A Django project showing how to integrate Celery and Redis to handle asynchronous tasks and scheduled operations, offloading slow work from Django's request-response cycle so the app stays responsive and ready to scale.",
      ar: 'مشروع Django يوضّح دمج Celery وRedis لمعالجة المهام غير المتزامنة والعمليات المجدولة، بنقل الأعمال البطيئة خارج دورة الطلب والاستجابة في Django ليبقى التطبيق سريع الاستجابة وقابلاً للتوسع.',
    },
    features: {
      en: [
        'Django dispatches tasks to a Redis broker',
        'Celery workers pick up and execute tasks, such as sending emails',
        'Celery Beat schedules periodic tasks through the same broker',
        'Slow work moved out of the request-response cycle',
      ],
      ar: [
        'يرسل Django المهام إلى وسيط Redis',
        'عمّال Celery يلتقطون المهام وينفّذونها، مثل إرسال البريد الإلكتروني',
        'يجدول Celery Beat المهام الدورية عبر الوسيط نفسه',
        'نقل الأعمال البطيئة خارج دورة الطلب والاستجابة',
      ],
    },
    challenge: null,
    stack: ['Python', 'Django', 'Celery', 'Redis'],
    tags: ['Django', 'Celery', 'Redis'],
    github: 'https://github.com/anasyaghi9/django-celery-rides',
    demo: '',
    note: null,
  },
  {
    slug: 'django-todo-gunicorn-nginx',
    image: '/images/projects/django-todo-gunicorn-nginx.webp',
    status: 'completed',
    featured: false,
    thumb: 'generic',
    title: { en: 'Django Todo List: Gunicorn + Nginx', ar: 'قائمة مهام Django: Gunicorn + Nginx' },
    short: {
      en: 'Django todo app deployed with Gunicorn as the app server and Nginx as a reverse proxy.',
      ar: 'تطبيق قائمة مهام بـDjango منشور باستخدام Gunicorn كخادم تطبيق وNginx كوسيط عكسي.',
    },
    overview: {
      en: 'A Todo List web app built with Python and Django, deployed with a production-oriented setup: Gunicorn runs the app with multiple workers and Nginx forwards incoming HTTP requests to it.',
      ar: 'تطبيق ويب لقائمة المهام مبني بـPython وDjango، ومنشور بإعداد قريب من الإنتاج: يشغّل Gunicorn التطبيق بعدة عمّال ويمرّر Nginx طلبات HTTP الواردة إليه.',
    },
    features: {
      en: [
        'Request flow: Browser → Nginx (port 8080) → Gunicorn (port 8000) → Django',
        'Gunicorn running the Django app with multiple workers',
        'Nginx configured as a reverse proxy',
        'Deployed and tested on Linux',
      ],
      ar: [
        'مسار الطلب: المتصفح ← Nginx (المنفذ 8080) ← Gunicorn (المنفذ 8000) ← Django',
        'تشغيل تطبيق Django عبر Gunicorn بعدة عمّال',
        'إعداد Nginx كوسيط عكسي',
        'نشر واختبار على Linux',
      ],
    },
    challenge: null,
    stack: ['Python', 'Django', 'Gunicorn', 'Nginx', 'Linux'],
    tags: ['Django', 'Gunicorn', 'Nginx'],
    github: 'https://github.com/anasyaghi9/django-todo-list',
    demo: '',
    note: null,
  },
];

/** Experience timeline. verify: exact dates, official names and responsibilities. */
export const experience = [
  {
    icon: 'briefcase',
    period: { en: 'Jul 2026 · 4 months', ar: 'يوليو 2026 · 4 أشهر' },
    role: { en: 'Back-End Team Leader', ar: 'قائد فريق Back-End' },
    org: { en: 'TAQAT — training / internship', ar: 'TAQAT — برنامج تدريب' },
    text: {
      en: 'Back-End team leader role in a four-month training / internship program.',
      ar: 'دور قائد فريق Back-End ضمن برنامج تدريبي مدته أربعة أشهر.',
    },
  },
  {
    icon: 'graduation',
    period: { en: 'Started Nov 2025', ar: 'بدأ في نوفمبر 2025' },
    role: { en: 'Backend Development Learning Path', ar: 'مسار تعلّم تطوير Backend' },
    org: { en: 'Gaza Sky Geeks', ar: 'Gaza Sky Geeks' },
    text: {
      en: 'Python fundamentals, advanced Python and OOP, data structures, problem solving and Django.',
      ar: 'أساسيات Python، وPython المتقدمة وOOP، وهياكل البيانات، وحل المشكلات، وDjango.',
    },
  },
];

export const education = [
  {
    degree: { en: 'Bachelor of Computer Science', ar: 'بكالوريوس علوم الحاسوب' },
    school: { en: 'Al-Azhar University', ar: 'جامعة الأزهر' },
    period: { en: '2022 – 2026', ar: '2022 – 2026' },
  },
];

/**
 * Certifications. Exact titles / dates / verification URLs were not provided in the brief,
 * so none are invented. Add `title`, `date` and `url` per item when you have them.
 */
export const certifications = [
  { issuer: 'Meta', platform: 'Coursera', title: { en: '', ar: '' }, date: '', url: '' },
  { issuer: 'Anthropic', platform: '', title: { en: '', ar: '' }, date: '', url: '' },
];

/**
 * Testimonials — TEMPLATE ONLY. Real quotes are not available yet, so these are clearly marked samples.
 * Replace with real quotes and set isPlaceholder to false (hides the SAMPLE badge).
 */
export const testimonials = {
  isPlaceholder: true,
  items: [
    {
      name: { en: 'Client Name', ar: 'اسم العميل' },
      role: { en: 'Role, Company', ar: 'المنصب، الشركة' },
      quote: {
        en: 'Sample testimonial — replace this text with a real quote from a client, mentor or teammate.',
        ar: 'شهادة تجريبية — استبدل هذا النص باقتباس حقيقي من عميل أو مدرّب أو زميل.',
      },
    },
    {
      name: { en: 'Client Name', ar: 'اسم العميل' },
      role: { en: 'Role, Company', ar: 'المنصب، الشركة' },
      quote: {
        en: 'Sample testimonial — replace this text with a real quote from a client, mentor or teammate.',
        ar: 'شهادة تجريبية — استبدل هذا النص باقتباس حقيقي من عميل أو مدرّب أو زميل.',
      },
    },
    {
      name: { en: 'Client Name', ar: 'اسم العميل' },
      role: { en: 'Role, Company', ar: 'المنصب، الشركة' },
      quote: {
        en: 'Sample testimonial — replace this text with a real quote from a client, mentor or teammate.',
        ar: 'شهادة تجريبية — استبدل هذا النص باقتباس حقيقي من عميل أو مدرّب أو زميل.',
      },
    },
  ],
};

/**
 * Tools & technologies (icons are Simple Icons brand marks; `color` is the brand color shown on hover).
 * Only tools that appear in the owner's repositories / training — add more here (e.g. VS Code, Postman) if you use them.
 */
export const tools = [
  { name: 'Python', icon: 'python', color: '#3776AB' },
  { name: 'Django', icon: 'django', color: '#44B78B' },
  { name: 'DRF', icon: 'drf', color: '#A30000' },
  { name: 'PostgreSQL', icon: 'postgresql', color: '#4169E1' },
  { name: 'Redis', icon: 'redis', color: '#DC382D' },
  { name: 'Celery', icon: 'celery', color: '#37814A' },
  { name: 'Docker', icon: 'docker', color: '#2496ED' },
  { name: 'Git', icon: 'git', color: '#F05032' },
  { name: 'GitHub', icon: 'github', color: 'var(--text-strong)' },
  { name: 'pytest', icon: 'pytest', color: '#0A9EDC' },
  { name: 'Swagger', icon: 'swagger', color: '#85EA2D' },
  { name: 'JWT', icon: 'jwt', color: '#D63AFF' },
  { name: 'SQLite', icon: 'sqlite', color: '#44A3DA' },
  { name: 'Locust', icon: 'locust', color: '#3EC13E' },
];
