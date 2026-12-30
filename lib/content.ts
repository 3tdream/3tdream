import { L, type Localized } from "./localized";
import type { ReplyLang } from "@/types/lead";

/* ------------------------------------------------------------------ */
/* BRAND                                                               */
/* ------------------------------------------------------------------ */

export const BRAND = {
  name: "3TDream",
  expansion: L("Time To Team Dream", "Time To Team Dream", "Time To Team Dream"),
  tagline: L("Product Designer · AI Product Builder · Lecturer", "Product Designer · AI Product Builder · Lecturer", "Product Designer · AI Product Builder · Lecturer"),
  intro: L("Проектирую понятные цифровые продукты, создаю AI-инструменты и преподаю UX/UI. Соединяю продуктовую задачу, интерфейс и реализацию.", "I design clear digital products, build AI tools and teach UX/UI. I connect the product problem, the interface and its implementation.", "אני מעצב מוצרים דיגיטליים ברורים, בונה כלי AI ומלמד UX/UI. מחבר בין אתגר המוצר, הממשק והמימוש."),};

/* ------------------------------------------------------------------ */
/* PROFILE                                                             */
/* ------------------------------------------------------------------ */

export const PROFILE = {
  name: "Michael Shigrin Sokol",
  location: L("Хайфа, Израиль", "Haifa, Israel", "חיפה, ישראל"),
  // The positioning — the "designer → AI builder" arc that isn't stated
  // anywhere public yet. This is the site's chance to claim it explicitly.
  // One role per entry: the display heading sets each on its own line, so a
  // role is never split mid-phrase by a line break. Titles stay in English
  // in every locale.
  roles: [
    L("Product Designer", "Product Designer", "Product Designer"),
    L("AI Product Builder", "AI Product Builder", "AI Product Builder"),
    L("Lecturer", "Lecturer", "Lecturer"),
  ],
  bio: L(
    "Я прошёл путь от графического дизайна в рекламе до продуктового UX/UI, а теперь собираю AI-продукты целиком — от идеи и интерфейса до кода и деплоя. Дизайнерский глаз плюс инженерия: один человек закрывает весь цикл.",
    "I went from graphic design in advertising to product UX/UI, and now I build AI products end to end — from idea and interface to code and deploy. A designer's eye plus engineering: one person covering the whole cycle.",
    "עברתי מעיצוב גרפי בפרסום ל-UX/UI מוצרי, והיום אני בונה מוצרי AI מקצה לקצה — מרעיון וממשק ועד קוד ודיפלוי. עין של מעצב יחד עם הנדסה: אדם אחד שסוגר את כל המחזור."
  ),
};

/* ------------------------------------------------------------------ */
/* TIMELINE  — growth stages.                                          */
/* ⚠️ `period` values are APPROXIMATE — Mike to confirm exact years.   */
/* Anchors used: Behance "member since 2013", GitHub since 2017,       */
/* LinkedIn "7+ yrs", AI-product work 2024–2026.                       */
/* ------------------------------------------------------------------ */

export type TimelineEntry = {
  period: string; // editable; "~" = approximate
  role: Localized;
  org: Localized;
  desc: Localized;
  kind: Localized; // short tag for the era
};

export const TIMELINE: TimelineEntry[] = [
{ period: "Nov 2025–Present", role: L("UX/UI & Game Product Lecturer", "UX/UI & Game Product Lecturer", "UX/UI & Game Product Lecturer"), org: L("Tiltan", "Tiltan", "Tiltan"), desc: L("Part-time", "Part-time", "Part-time"), kind: L("Part-time", "Part-time", "Part-time") },
{ period: "May 2023–May 2026", role: L("Product Designer / Product Manager", "Product Designer / Product Manager", "Product Designer / Product Manager"), org: L("AR Software", "AR Software", "AR Software"), desc: L("Product", "Product", "Product"), kind: L("Product", "Product", "Product") },
{ period: "Aug 2020–Jun 2022", role: L("Art Director & Product Manager", "Art Director & Product Manager", "Art Director & Product Manager"), org: L("BrainyOdds", "BrainyOdds", "BrainyOdds"), desc: L("Product", "Product", "Product"), kind: L("Product", "Product", "Product") },
{ period: "Dec 2017–Nov 2020", role: L("UX/UI & 3D Designer", "UX/UI & 3D Designer", "UX/UI & 3D Designer"), org: L("Freelance", "Freelance", "Freelance"), desc: L("Design", "Design", "Design"), kind: L("Design", "Design", "Design") }
];

/* ------------------------------------------------------------------ */
/* NAV                                                                 */
/* ------------------------------------------------------------------ */

export const NAV: { href: string; label: Localized; index: string }[] = [
  { href: "/", label: L("Главная", "Home", "בית"), index: "01" },
  { href: "/projects", label: L("Проекты", "Projects", "עבודות"), index: "02" },
  { href: "/courses", label: L("Курсы", "Courses", "קורסים"), index: "03" },
  { href: "/about", label: L("Обо мне", "About", "אודות"), index: "04" },
  { href: "/contact", label: L("Контакт", "Contact", "צור קשר"), index: "05" },
];

/* ------------------------------------------------------------------ */
/* STATS (hero)                                                        */
/* ------------------------------------------------------------------ */

export const STATS: { value: string; label: Localized }[] = [
{ value: "01", label: L("Продуктовый дизайн и управление", "Product Designer", "עיצוב וניהול מוצר") },
{ value: "02", label: L("Разработка AI-продуктов", "AI Product Builder", "פיתוח מוצרי AI") },
{ value: "03", label: L("Преподавание", "Lecturer", "הוראה") }
];

/* ------------------------------------------------------------------ */
/* SERVICES                                                            */
/* ------------------------------------------------------------------ */

export type Service = {
  id: string;
  title: Localized;
  desc: Localized;
};

export const SERVICES: Service[] = [
  {
    id: "product",
    title: L("Продукт в продакшене", "Production-ready product", "מוצר מוכן לפרודקשן"),
    desc: L(
      "Веб-приложение от идеи до живого деплоя на Vercel: продукт, архитектура, код, запуск.",
      "A web app from idea to a live Vercel deploy: product, architecture, code, launch.",
      "אפליקציית web מרעיון ועד דיפלוי חי ב-Vercel: מוצר, ארכיטקטורה, קוד, השקה."
    ),
  },
  {
    id: "ai",
    title: L("AI-агенты и автоматизация", "AI agents & automation", "סוכני AI ואוטומציה"),
    desc: L(
      "Пайплайны на LLM, мульти-агентные системы, чат-ассистенты, автоматизация рутины.",
      "LLM pipelines, multi-agent systems, chat assistants, automating the boring parts.",
      "פייפליינים מבוססי LLM, מערכות מרובות-סוכנים, צ׳אט-בוטים, אוטומציה."
    ),
  },
  {
    id: "bots",
    title: L("Боты записи и чат", "Booking & chat bots", "בוטים לתורים וצ׳אט"),
    desc: L(
      "Запись клиентов через чат, Telegram, синхронизация с Google Calendar, админка.",
      "Client booking via chat & Telegram, Google Calendar sync, an admin dashboard.",
      "קביעת תורים בצ׳אט וטלגרם, סנכרון Google Calendar, פאנל ניהול."
    ),
  },
  {
    id: "web",
    title: L("Сайты и лендинги", "Sites & landing pages", "אתרים ודפי נחיתה"),
    desc: L(
      "Быстрые отзывчивые сайты с чистой типографикой и осмысленной конверсией.",
      "Fast, responsive sites with clean typography and conversion that makes sense.",
      "אתרים מהירים ורספונסיביים, טיפוגרפיה נקייה והמרה הגיונית."
    ),
  },
];

/* ------------------------------------------------------------------ */
/* PROJECTS                                                            */
/* ------------------------------------------------------------------ */

export type ProjectStatus = "live" | "wip";

export type Project = {
  slug: string;
  title: string;
  year?: string; // Omit when the project period has not been confirmed.
  statuses: ProjectStatus[]; // one or both of "live" / "wip"
  tagline: Localized;
  description: Localized;
  role: Localized;
  tags: string[];
  url?: string;
  linkLabel?: Localized;
  accent?: boolean;
  aiGenerated?: boolean; // The shipped artifact was produced by agents, not hand-built.
};

export const PROJECTS: Project[] = [
  {
    slug: "mission-control",
    title: "Mission Control",
    year: "2026",
    statuses: ["live", "wip"],
    accent: true,
    url: "https://mc-landing-b.vercel.app",
    tagline: {"ru":"Дизайн процесса работы AI-агентов с проверками реальных файлов.","en":"Designing an AI-agent workflow checked against real files.","he":"עיצוב תהליך עבודה לסוכני AI עם בדיקות מול קבצים אמיתיים."},
    description: {"ru":"Оркестрация AI-агентов и интерфейс контроля S0–S12","en":"AI-agent orchestration and an S0–S12 control interface","he":"תזמור סוכני AI וממשק בקרה לשלבים S0–S12"},
    role: {"ru":"Founder · Product Designer: концепция, процесс и интерфейс","en":"Founder · Product Designer: concept, workflow and interface","he":"Founder · מעצב מוצר: קונספט, תהליך וממשק"},
    tags: ["AI", "Multi-agent", "Next.js", "Pipeline"],
  },
  {
    slug: "mc-plugins",
    title: "MC Plugins",
    year: "2026",
    statuses: ["live", "wip"],
    tagline: L(
      "Правила и навыки Mission Control как плагин Claude Code.",
      "Mission Control's rules and skills as a Claude Code plugin.",
      "הכללים והמיומנויות של Mission Control כתוסף ל-Claude Code."
    ),
    description: L(
      "Приватный маркетплейс 3tdream-mc: плагин mc-marketing с шестью навыками для маркетинга и исследований. Установка одной командой, версия закреплена.",
      "Private marketplace 3tdream-mc: the mc-marketing plugin with six skills for marketing and research. One-command install, pinned version.",
      "מרקטפלייס פרטי 3tdream-mc: התוסף mc-marketing עם שש מיומנויות לשיווק ומחקר. התקנה בפקודה אחת, גרסה נעולה."
    ),
    role: L("Автор: состав, правила и упаковка", "Author: contents, rules and packaging", "יוצר: תוכן, כללים ואריזה"),
    tags: ["Claude Code", "Plugins", "AI", "Marketing"],
  },
  {
    slug: "data-bridge",
    title: "Legacy Data Bridge",
    year: "2026",
    statuses: ["live"],
    url: "https://mc-landing-b.vercel.app/case-farms",
    linkLabel: L("Читать кейс", "Read the case", "לקריאת הקייס"),
    tagline: L(
      "Данные с экрана старой программы без API — в базу клиента.",
      "Data from the screen of legacy software with no API, into the client's database.",
      "נתונים ממסך של תוכנה ישנה בלי API — ישר למסד הנתונים של הלקוח."
    ),
    description: L(
      "Агротех-компании нужны были ежедневные показатели корма и воды с пяти ферм. Цифры существовали только на экране контроллера на ферме: ни API, ни экспорта. Собрали съём экрана, чтение AI, детерминированную проверку и доставку, которая работает сама. Запуск за 20 календарных дней, 7–19 секунд на одно чтение, без ручных шагов. Клиент получил полный пакет для самостоятельного размещения.",
      "An agri-tech company needed daily feed and water readings from five farms. The numbers existed only on the screen of a controller on each farm: no API, no export. We built screen capture, AI reading, a deterministic check and delivery that runs itself. Live in 20 calendar days, 7–19 seconds per reading, no manual steps. The client received a full self-hosting package.",
      "חברת אגרו-טק נזקקה לנתוני מזון ומים יומיים מחמש חוות. המספרים היו קיימים רק על מסך הבקר בכל חווה: בלי API ובלי ייצוא. בנינו לכידת מסך, קריאה באמצעות AI, בדיקה דטרמיניסטית ומשלוח שרץ לבד. עלה לאוויר תוך 20 ימים קלנדריים, 7–19 שניות לקריאה, בלי שלבים ידניים. הלקוח קיבל חבילה מלאה לאירוח עצמי."
    ),
    role: L("Mission Control by 3TDream · полный цикл", "Mission Control by 3TDream · full cycle", "Mission Control by 3TDream · מחזור מלא"),
    tags: ["Data", "AI vision", "Automation", "AgriTech"],
  },
  {
    slug: "sinornis",
    title: "Sinornis",
    statuses: [],
    url: "https://www.sinornis.com/",
    linkLabel: L("Сайт проекта", "Visit website", "לאתר הפרויקט"),
    tagline: L(
      "AI и IoT для птицеводства.",
      "AI and IoT for poultry farming.",
      "AI ו-IoT לענף הלול."
    ),
    description: L(
      "Мой вклад: обновления UX/UI дашборда в рамках работы команды над существующим продуктом.",
      "My contribution: dashboard UX/UI updates within an existing product and project team.",
      "התרומה שלי: עדכוני UX/UI לדשבורד כחלק מצוות הפרויקט ובמסגרת מוצר קיים."
    ),
    role: L("Участие в UX/UI", "UX/UI contribution", "תרומה ל-UX/UI"),
    tags: ["AgriTech", "Dashboard", "UX/UI"],
  },
  {
    "slug": "aidiap",
    "title": "AiDiap",
    "year": "2024",
    "statuses": [],
    "tagline": {
      "ru": "Онбординг: одно решение на каждом шаге.",
      "en": "Onboarding, one decision at a time.",
      "he": "כניסה ראשונית, החלטה אחת בכל שלב."
    },
    "description": {
      "ru": "Мобильный онбординг подключённого продукта: выбор языка, создание аккаунта и визуальная последовательность.",
      "en": "Mobile onboarding for a connected product: language selection, account creation and a cohesive visual journey.",
      "he": "תהליך הצטרפות במובייל למוצר מחובר: בחירת שפה, יצירת חשבון ושפה חזותית עקבית."
    },
    "role": {
      "ru": "Product Designer (UX/UI) · AR Software",
      "en": "Product Designer (UX/UI) · AR Software",
      "he": "Product Designer (UX/UI) · AR Software"
    },
    "tags": [
      "Connected product",
      "Mobile UX",
      "Onboarding"
    ],
    "url": "https://apps.apple.com/il/app/aidiap/id6689501626",
    "linkLabel": {
      "ru": "Страница в App Store",
      "en": "App Store listing",
      "he": "עמוד ב-App Store"
    }
  },
  {
    "slug": "cycleaseai",
    "title": "CycleaseAI",
    "year": "2024",
    "statuses": [],
    "tagline": {
      "ru": "Четыре режима. Единый интерфейс управления.",
      "en": "Four modes. One control experience.",
      "he": "ארבעה מצבים. חוויית שליטה אחת."
    },
    "description": {
      "ru": "Интерфейс подключённого устройства: четыре различимых режима, статус и адаптация с телефона на планшет.",
      "en": "Connected-device UX: four distinctive modes, device status and a consistent UI across phone and tablet.",
      "he": "חוויית שימוש במכשיר מחובר: ארבעה מצבים מובחנים, מצב המכשיר וממשק עקבי בטלפון ובטאבלט."
    },
    "role": {
      "ru": "Product Designer / Product Manager",
      "en": "Product Designer / Product Manager",
      "he": "Product Designer / Product Manager"
    },
    "tags": [
      "IoT",
      "Mobile UX",
      "UI system",
      "Tablet"
    ]
  },
  {
    slug: "cyberguard",
    title: "CyberGuard",
    year: "2026",
    statuses: ["live", "wip"],
    url: "https://cyberguard-mc.vercel.app",
    tagline: L(
      "Личная кибербезопасность: проверка цифрового следа и план по его защите.",
      "Personal cyber security: check your digital footprint, then close the gaps.",
      "אבטחת סייבר אישית: בדיקת הטביעה הדיגיטלית ותוכנית לסגירת הפערים."
    ),
    description: L(
      "Проверяем email и телефон по известным утечкам, собираем цифровой след и считаем Cyber Health Score — а дальше выдаём понятный план: пароли, 2FA, настройки приватности. Превенция, а не разбор последствий. Трёхъязычный интерфейс с RTL.",
      "Checks your email and phone against known breaches, maps your digital footprint and computes a Cyber Health Score — then hands you a plain plan: passwords, 2FA, privacy settings. Prevention, not damage control. Trilingual UI with RTL.",
      "בודק אימייל וטלפון מול דליפות ידועות, ממפה את הטביעה הדיגיטלית ומחשב Cyber Health Score — ואז נותן תוכנית ברורה: סיסמאות, 2FA, הגדרות פרטיות. מניעה, לא ניהול נזקים. ממשק תלת-לשוני עם RTL."
    ),
    role: L("Партнёр · продукт и инженерия", "Partner · product & engineering", "שותף · מוצר והנדסה"),
    tags: ["Security", "OSINT", "Trilingual", "Next.js"],
  },
  {
    slug: "master-daily",
    title: "Master Daily",
    year: "2026",
    statuses: ["live", "wip"],
    url: "https://master-daily.vercel.app",
    tagline: L(
      "Система записи для салона в Израиле — чат, Telegram, Google Calendar.",
      "A booking system for a salon in Israel — chat, Telegram, Google Calendar.",
      "מערכת תורים לסלון בישראל — צ׳אט, טלגרם, Google Calendar."
    ),
    description: L(
      "Клиенты записываются через чат-бота, мастера видят расписание в админке и Telegram, всё синхронизируется с Google Calendar в обе стороны. Умное распределение слотов и интерливинг услуг.",
      "Clients book through a chat bot, stylists see the schedule in an admin panel and Telegram, everything syncs two-way with Google Calendar. Smart slot allocation and service interleaving.",
      "לקוחות קובעים תור דרך בוט צ׳אט, הספרים רואים לוח בפאנל ובטלגרם, הכל מסונכרן דו-כיווני עם Google Calendar. הקצאת תורים חכמה."
    ),
    role: L("Полный цикл — продукт и код", "Full cycle — product & code", "מחזור מלא — מוצר וקוד"),
    tags: ["Booking", "Telegram", "Google Calendar", "Next.js"],
  },
  {
    slug: "merge-cruise",
    title: "Merge Cruise",
    year: "2026",
    statuses: ["live"],
    url: "https://alon-merge-cruise.vercel.app/app/",
    linkLabel: L("Открыть демо", "Open the demo", "לפתיחת הדמו"),
    tagline: L(
      "Пять играбельных уровней merge-игры в ленте в стиле соцсети.",
      "Five playable merge-game levels inside a social-style feed.",
      "חמישה שלבים שניתן לשחק של משחק מיזוג, בתוך פיד בסגנון רשת חברתית."
    ),
    description: L(
      "Первая фаза для игрового клиента: пять уровней с лестницей сложности, приложение-лента, где игры живут в сторис и рилсах, и рекламный playable одним файлом на 3,15 МБ без сетевых запросов. Пройдено 15 из 15 приёмочных проверок.",
      "Phase one for a game client: five levels with a difficulty ladder, a feed app where the games live in stories and reels, and an ad playable that ships as a single 3.15 MB file with no network calls. Passed 15 of 15 acceptance checks.",
      "שלב ראשון עבור לקוח בתחום המשחקים: חמישה שלבים עם סולם קושי, אפליקציית פיד שבה המשחקים חיים בסטוריז וברילס, ו-playable פרסומי בקובץ אחד של 3.15MB בלי קריאות רשת. עבר 15 מתוך 15 בדיקות קבלה."
    ),
    role: L("Mission Control by 3TDream · геймдизайн и код", "Mission Control by 3TDream · game design & code", "Mission Control by 3TDream · עיצוב משחק וקוד"),
    tags: ["Game", "Playable ads", "Merge"],
  },
  {
    slug: "remi",
    title: "Remi",
    year: "2026",
    statuses: ["wip"],
    tagline: L(
      "Голосовой компаньон для людей 65+ в Израиле.",
      "A voice companion for people 65+ in Israel.",
      "מלווה קולי לאנשים בגיל 65+ בישראל."
    ),
    description: L(
      "Двуязычное приложение-компаньон: голосовой секретарь, редактируемое расписание, забота о самочувствии и экстренный вызов MDA-101. PWA, доступность в приоритете, RU/EN/HE.",
      "A bilingual companion app: a voice secretary, an editable schedule, wellness check-ins and an MDA-101 emergency call. PWA, accessibility-first, RU/EN/HE.",
      "אפליקציית מלווה דו-לשונית: מזכיר קולי, לוח זמנים נערך, מעקב רווחה וחיוג חירום מד״א-101. PWA, נגישות בראש, RU/EN/HE."
    ),
    role: L("Продукт, дизайн, код", "Product, design, code", "מוצר, עיצוב, קוד"),
    tags: ["Voice AI", "PWA", "Accessibility", "Trilingual"],
    url: "https://remi-pi-lac.vercel.app",
  },
  {
    slug: "zdorovdv",
    title: "ZdorovDV",
    year: "2025",
    statuses: ["live", "wip"],
    url: "https://zdorovdv.vercel.app",
    tagline: L(
      "Сайт медицинской клиники с записью и AI-чатом.",
      "A medical clinic site with booking and an AI chat.",
      "אתר מרפאה רפואית עם תורים וצ׳אט AI."
    ),
    description: L(
      "27 услуг, пошаговый мастер записи и AI-ассистент, который отвечает на вопросы пациентов и ведёт к записи. Чистый, доверительный интерфейс для здравоохранения.",
      "27 services, a step-by-step booking wizard and an AI assistant that answers patient questions and guides them to book. A clean, trustworthy healthcare interface.",
      "27 שירותים, אשף תורים שלב-אחר-שלב ועוזר AI שעונה לשאלות מטופלים ומוביל לקביעת תור. ממשק נקי ואמין לתחום הבריאות."
    ),
    role: L("Сайт, мастер записи, AI-чат", "Site, booking wizard, AI chat", "אתר, אשף תורים, צ׳אט AI"),
    tags: ["Healthcare", "AI chat", "Booking"],
  },
  {
    slug: "uxi-course",
    title: "UXI Course",
    year: "2025",
    statuses: ["live", "wip"],
    url: "https://uxi-entry-course.vercel.app",
    tagline: L("Платформа обучения UX/UI.", "A UX/UI learning platform.", "פלטפורמת לימוד UX/UI."),
    description: L("Учебные материалы, задания, прототипирование и итоговый проект. Разбор структуры курса и существующих материалов.", "Learning material, assignments, prototyping and a final project. A closer look at the course structure and existing material.", "חומרי לימוד, משימות, יצירת אב טיפוס ופרויקט גמר. מבט על מבנה הקורס והחומרים הקיימים."),
    role: L("Платформа и контент-движок", "Platform & content engine", "פלטפורמה ומנוע תוכן"),
    tags: ["EdTech", "Course platform", "Video"],
  },
  {
    slug: "cv-creator",
    title: "CV Creator",
    year: "2025",
    statuses: ["wip"],
    url: "https://cv-creator-one-woad.vercel.app/",
    tagline: L(
      "AI-конструктор резюме с публикацией на хостинге.",
      "An AI résumé builder that publishes to a hosted page.",
      "בונה קורות חיים מבוסס AI שמפרסם לעמוד מתארח."
    ),
    description: L(
      "Пользователь описывает опыт — AI собирает структурированное резюме и публикует его как отдельную страницу. Часть экосистемы Mission Control.",
      "The user describes their experience — AI assembles a structured résumé and publishes it as its own page. Part of the Mission Control ecosystem.",
      "המשתמש מתאר ניסיון — AI מרכיב קורות חיים מובנים ומפרסם כעמוד נפרד. חלק מהאקוסיסטם של Mission Control."
    ),
    role: L("Продукт и интеграция", "Product & integration", "מוצר ואינטגרציה"),
    tags: ["AI", "Generator", "Next.js"],
  },
  {
    slug: "storefront-runtime",
    title: "Danan Store",
    year: "2026",
    statuses: ["live"],
    url: "https://storefront-runtime.vercel.app/",
    aiGenerated: true,
    tagline: L(
      "Интернет-магазин, собранный агентами Mission Control Agent Academy.",
      "An online store built by the agents of the Mission Control Agent Academy.",
      "חנות מקוונת שנבנתה על ידי הסוכנים של Mission Control Agent Academy."
    ),
    description: L(
      "Витрина, каталог из семи товаров и корзина на работающем рантайме с базой данных. Сайт, тексты и товары сгенерированы агентами — это их результат, а не ручная вёрстка. Часть экосистемы Mission Control.",
      "A storefront, a seven-item catalog and a cart on a live runtime with a database. The site, its copy and its products were generated by agents — this is their output, not hand-built work. Part of the Mission Control ecosystem.",
      "חלון ראווה, קטלוג של שבעה מוצרים ועגלת קניות על ריצה חיה עם מסד נתונים. האתר, הטקסטים והמוצרים נוצרו על ידי סוכנים — זו התוצרת שלהם ולא עבודה ידנית. חלק מהאקוסיסטם של Mission Control."
    ),
    role: L(
      "Сгенерировано AI · Mission Control Agent Academy",
      "AI-generated · Mission Control Agent Academy",
      "נוצר על ידי AI · Mission Control Agent Academy"
    ),
    tags: ["AI-generated", "Storefront", "Agents", "Next.js"],
  },
];

/* ------------------------------------------------------------------ */
/* COURSES                                                             */
/* ------------------------------------------------------------------ */

export type Course = {
  slug: string;
  title: string;
  level: Localized;
  tagline: Localized;
  description: Localized;
  meta: Localized[]; // short bullets (format, length, language…)
  audience: Localized;
  /** An internal route ("/courses/...") is rendered as a Link; anything else
   *  opens in a new tab. The bridge-agent course lives on this site. */
  url: string;
  cta: Localized;
};

export const COURSES: Course[] = [
  {
    slug: "ai-fundamentals",
    title: "AI Fundamentals",
    level: L("Для начинающих · старт скоро", "For beginners · starting soon", "למתחילים · מתחיל בקרוב"),
    tagline: L(
      "Основы искусственного интеллекта — от понятий к практике и приёмам работы с AI-инструментами.",
      "AI fundamentals — from the concepts to practice and working habits with AI tools.",
      "יסודות ה-AI — מהמושגים לפרקטיקה ולעבודה עם כלי AI."
    ),
    description: L(
      "Интерактивный курс: разбираем, что происходит внутри «чёрного ящика» — от математики больших языковых моделей до автономных агентов — и зачем это понимать человеку, который просто пользуется AI. Программа ещё собирается: опубликован первый модуль, дату старта объявлю отдельно.",
      "An interactive course: what actually happens inside the black box — from the math behind large language models to autonomous agents — and why it matters to someone who simply uses AI. The curriculum is still being assembled: the first module is published, the start date will be announced.",
      "קורס אינטראקטיבי: מה קורה בתוך ה\"קופסה השחורה\" — מהמתמטיקה של מודלי שפה גדולים ועד סוכנים אוטונומיים — ולמה זה חשוב למי שפשוט משתמש ב-AI. התוכנית עדיין נבנית: המודול הראשון פורסם, מועד הפתיחה יוכרז."
    ),
    meta: [
      L("Пара 90 минут (2 × 45)", "A 90-minute session (2 × 45)", "מפגש 90 דקות (2 × 45)"),
      L("Интерактивный формат", "Interactive format", "פורמט אינטראקטיבי"),
      L("Модуль 1 опубликован", "Module 1 published", "מודול 1 פורסם"),
      L("Программа в разработке", "Curriculum in progress", "התוכנית בבנייה"),
    ],
    audience: L(
      "Для тех, кто пользуется AI и хочет понимать, как он устроен — без математического бэкграунда.",
      "For people who use AI and want to understand how it works — no maths background needed.",
      "למי שמשתמש ב-AI ורוצה להבין איך זה עובד — בלי רקע במתמטיקה."
    ),
    url: "https://ai-fundamentals-mc.vercel.app/",
    cta: L("Смотреть программу", "See the programme", "לצפייה בתוכנית"),
  },
  {
    slug: "uxi",
    title: "UXI — UX/UI",
    level: L("С нуля · для начинающих", "From scratch · beginners", "מאפס · למתחילים"),
    tagline: L(
      "Живой курс UX/UI дизайна — от первого экрана до готового кейса.",
      "A live UX/UI design course — from your first screen to a finished case.",
      "קורס עיצוב UX/UI חי — מהמסך הראשון ועד קייס מוגמר."
    ),
    description: L(
      "Авторский курс, где я веду с нуля к профессии дизайнера: теория маленькими порциями, практика в Figma на каждой встрече и живой разбор работ. К концу — реальный проект в портфолио.",
      "An author-led course where I take you from zero to designer: theory in small doses, hands-on Figma every session, and live critique of your work. You finish with a real portfolio project.",
      "קורס אישי שבו אני מלווה מאפס למקצוע: תיאוריה במנות קטנות, תרגול ב-Figma בכל מפגש וביקורת חיה על העבודות. בסוף — פרויקט אמיתי לתיק."
    ),
    meta: [
      L("13 живых встреч", "13 live meetings", "13 מפגשים חיים"),
      L("Практика в Figma", "Hands-on Figma", "תרגול ב-Figma"),
      L("Разбор домашних заданий", "Homework critique", "בדיקת שיעורי בית"),
      L("Кейс в портфолио", "A portfolio case", "קייס לתיק עבודות"),
    ],
    audience: L(
      "Для тех, кто начинает в дизайне с нуля или переходит в UX/UI.",
      "For anyone starting design from scratch or switching into UX/UI.",
      "למי שמתחיל בעיצוב מאפס או עובר ל-UX/UI."
    ),
    url: "https://uxi-entry-course.vercel.app/",
    cta: L("Открыть курс", "Open the course", "לפתיחת הקורס"),
  },
  {
    slug: "bridge-agent",
    title: "Build a Bridge Agent",
    level: L("Для инженеров · практикум", "For engineers · hands-on", "למהנדסים · פרקטי"),
    tagline: L(
      "Снять числа с экрана программы, к которой нет API — и довести их до своего эндпоинта.",
      "Read numbers off a desktop application nobody will give you an API for — and get them to your own endpoint.",
      "לקרוא מספרים ממסך של תוכנה שאין לה API — ולהעביר אותם ל-endpoint שלכם."
    ),
    description: L(
      "Восемь модулей на английском, собранных из системы, которая работает в проде: снимает экран раз в сутки и пережила четырнадцатичасовой обрыв связи, не потеряв ни одного показания. Каждый модуль заканчивается проверкой, которую вы запускаете, а не абзацем «должно работать». Семь модулей из восьми ничего не стоят — платит только чтение экрана, на вашем ключе.",
      "Eight modules, assembled from a system that runs in production: it reads a screen once a day and survived a fourteen-hour network outage without losing a reading. Every module ends with a check you run, not a paragraph saying it should work. Seven of the eight cost nothing — only reading the screen spends, on your own key.",
      "שמונה מודולים, מתוך מערכת שרצה בפרודקשן: קוראת מסך פעם ביום ושרדה ניתוק רשת של ארבע-עשרה שעות בלי לאבד קריאה. כל מודול נגמר בבדיקה שאתם מריצים. שבעה מתוך שמונה לא עולים דבר."
    ),
    meta: [
      L("8 модулей + вступление", "8 modules + an opening", "8 מודולים + פתיחה"),
      L("Песочница с готовыми ответами", "A sandbox with the answers written down", "סביבת תרגול עם התשובות"),
      L("Проверка в конце каждого модуля", "A check at the end of each module", "בדיקה בסוף כל מודול"),
      L("~$0.02 за чтение, на своём ключе", "~$0.02 a reading, on your own key", "~$0.02 לקריאה, במפתח שלכם"),
    ],
    audience: L(
      "Для тех, кто пишет код и упёрся в программу без API: Windows, PowerShell, Node.",
      "For people who write code and have hit an application with no API: Windows, PowerShell, Node.",
      "למי שכותב קוד ונתקל בתוכנה בלי API: Windows, PowerShell, Node."
    ),
    url: "/courses/bridge-agent",
    cta: L("Читать курс", "Read the course", "לקריאת הקורס"),
  },
];

/* ------------------------------------------------------------------ */
/* CONTACT  — замените хендлы на свои реальные                         */
/* ------------------------------------------------------------------ */

export type ContactLink = {
  id: string;
  label: string;
  handle: string;
  href: string;
};

export const CONTACTS: ContactLink[] = [
  { id: "telegram", label: "Telegram", handle: "@MichaelShS", href: "https://t.me/MichaelShS" },
  { id: "whatsapp", label: "WhatsApp", handle: "+972 50 844 5938", href: "https://wa.me/972508445938" },
  { id: "email", label: "Email", handle: "3tdream@gmail.com", href: "mailto:3tdream@gmail.com" },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "/in/michael-shigrin-sokol",
    href: "https://www.linkedin.com/in/michael-shigrin-sokol-59aa8533/",
  },
  { id: "github", label: "GitHub", handle: "github.com/3tdream", href: "https://github.com/3tdream" },
  { id: "behance", label: "Behance", handle: "behance.net/3TDream", href: "https://www.behance.net/3TDream" },
];

export const CONTACT_CTA = L(
  "Есть проект? Расскажите в двух словах — отвечу быстро.",
  "Got a project? Tell me in two lines — I reply fast.",
  "יש פרויקט? ספרו בשתי שורות — אני עונה מהר."
);

/* ------------------------------------------------------------------ */
/* DESIGN  — the craft side (links out to the full Behance gallery)    */
/* ------------------------------------------------------------------ */

export type Discipline = {
  id: string;
  title: Localized;
  credit: string; // where it was honed
  desc: Localized;
  tags: string[];
};

export const DESIGN = {
  behance: "https://www.behance.net/3TDream",
  creatives: "https://creatives.co.il/3tdream/",
  disciplines: [
    {
      id: "brand",
      title: L("Бренд и реклама", "Brand & advertising", "מיתוג ופרסום"),
      credit: "McCann Erickson · FIRMA",
      desc: L(
        "Айдентика и рекламная графика для крупных кампаний.",
        "Identity and advertising graphics for major campaigns.",
        "זהות וגרפיקת פרסום לקמפיינים גדולים."
      ),
      tags: ["Brand", "Identity", "Advertising"],
    },
    {
      id: "product",
      title: L("Продуктовый UX/UI", "Product UX/UI", "UX/UI מוצרי"),
      credit: "Figma · 3TDream",
      desc: L(
        "Интерфейсы, прототипы и дизайн-системы для веб-продуктов.",
        "Interfaces, prototypes and design systems for web products.",
        "ממשקים, אבות-טיפוס ומערכות עיצוב למוצרי web."
      ),
      tags: ["UX", "UI", "Figma", "Design systems"],
    },
    {
      id: "motion",
      title: L("3D и моушн", "3D & motion", "תלת-ממד ומושן"),
      credit: "IAC · After Effects · Three.js",
      desc: L(
        "Анимация, 3D и движение — от рекламных роликов до вебовых сцен.",
        "Animation, 3D and motion — from ad spots to web scenes.",
        "אנימציה, תלת-ממד ותנועה — מפרסומות ועד סצנות web."
      ),
      tags: ["3D", "Motion", "Animation"],
    },
  ] as Discipline[],
};

/* ------------------------------------------------------------------ */
/* LEAD FORM  — trilingual copy for components/lead-form.tsx           */
/* (MC-557 / ADR-001). Field-level error mapping lives in              */
/* leadErrorMessage() below so both client and any future consumer     */
/* share one localization source for server-returned zod errors.       */
/* ------------------------------------------------------------------ */

// Page-level copy for app/contact/page.tsx — distinct from LEAD_FORM below,
// which only covers the form widget itself (field labels, submit/status
// copy). Keeps the page header/intro reusable even if the form ever moves.
export const CONTACT_PAGE = {
  index: "05",
  eyebrow: L("Контакт", "Contact", "צור קשר"),
  heading: L("Давайте сделаем продукт", "Let's build the product", "בואו נבנה את המוצר"),
  intro: L(
    "Опишите задачу в форме ниже, либо напишите напрямую — отвечаю обычно в течение дня.",
    "Describe the project in the form below, or reach out directly — I usually reply within a day.",
    "תארו את הפרויקט בטופס למטה, או צרו קשר ישירות — אני עונה בדרך כלל תוך יום."
  ),
} as const;

export const LEAD_FORM = {
  heading: L("Расскажите о проекте", "Tell me about your project", "ספרו לי על הפרויקט"),
  subheading: L(
    "Коротко опишите задачу — отвечу в выбранном вами языке.",
    "Describe the task briefly — I'll reply in your chosen language.",
    "תארו בקצרה את המשימה — אני אענה בשפה שתבחרו."
  ),
  fields: {
    name: L("Имя", "Name", "שם"),
    contact: L("Контакт (email / телефон / Telegram)", "Contact (email / phone / Telegram)", "פרטי קשר (אימייל / טלפון / טלגרם)"),
    role: L("Роль", "Role", "תפקיד"),
    roleOther: L("Уточните роль", "Specify your role", "פרטו את התפקיד"),
    industry: L("Индустрия", "Industry", "תחום"),
    industryOther: L("Уточните индустрию", "Specify your industry", "פרטו את התחום"),
    companySize: L("Размер компании", "Company size", "גודל החברה"),
    brief: L("Опишите задачу", "Describe the project", "תארו את הפרויקט"),
    replyLang: L("Язык ответа", "Reply language", "שפת מענה"),
  },
  submit: L("Отправить", "Send", "שליחה"),
  submitting: L("Отправка…", "Sending…", "שולח…"),
  success: L(
    "Спасибо! Сообщение получено, отвечу в ближайшее время.",
    "Thanks! Your message is in — I'll reply soon.",
    "תודה! ההודעה התקבלה, אחזור אליכם בקרוב."
  ),
  genericError: L(
    "Что-то пошло не так. Попробуйте ещё раз или напишите напрямую.",
    "Something went wrong. Please try again or reach out directly.",
    "משהו השתבש. נסו שוב או צרו קשר ישירות."
  ),
} as const;

// Build notes double opt-in: footer form + the /subscribe/done and
// /subscribe/invalid landing pages (redirect targets of /api/subscribe/confirm).
// Contract: `success` is shown for EVERY 202 (new, repeat, bot, unconfigured) so the
// endpoint cannot be probed; `invalid` is the 400 invalid_field copy; `error` is for
// network failures and invalid_json. All strings are RU / EN / HE.
export const SUBSCRIBE_FORM = {
  label: L("Заметки о разработке", "Build notes", "עדכוני פיתוח"),
  placeholder: L("you@example.com", "you@example.com", "you@example.com"),
  submit: L("Подписаться", "Subscribe", "הרשמה"),
  submitting: L("Отправка…", "Sending…", "שולח…"),
  success: L(
    "Проверьте почту: отправили ссылку для подтверждения.",
    "Check your inbox: we sent a confirmation link.",
    "בדקו את תיבת הדואר: שלחנו קישור לאישור."
  ),
  error: L(
    "Не удалось отправить. Попробуйте ещё раз.",
    "Couldn't send that. Please try again.",
    "השליחה נכשלה. נסו שוב."
  ),
  invalid: L(
    "Введите корректный email.",
    "Enter a valid e-mail address.",
    "הזינו כתובת אימייל תקינה."
  ),
} as const;

export const SUBSCRIBE_DONE = {
  heading: L("Подписка подтверждена", "Subscription confirmed", "ההרשמה אושרה"),
  body: L(
    "Спасибо! Вы в списке заметок о разработке 3TDream.",
    "Thanks! You're on the 3TDream build notes list.",
    "תודה! נרשמתם לעדכוני הפיתוח של 3TDream."
  ),
  home: L("На главную", "Back to home", "חזרה לדף הבית"),
} as const;

export const SUBSCRIBE_INVALID = {
  heading: L("Ссылка недействительна", "Link invalid or expired", "הקישור לא תקף או שפג תוקפו"),
  body: L(
    "Ссылка устарела или повреждена. Подпишитесь заново через форму внизу страницы.",
    "This link has expired or is broken. Subscribe again with the form in the footer.",
    "הקישור פג תוקף או שגוי. הירשמו שוב דרך הטופס בתחתית העמוד."
  ),
  home: L("На главную", "Back to home", "חזרה לדף הבית"),
} as const;

// Maps a server-returned zod field error (field name + raw zod message) to a
// localized display string. Falls back to a generic "required" copy when the
// field has no dedicated mapping, so an unexpected zod message never leaks
// English internals to a RU/HE visitor.
export function leadErrorMessage(field: string, _zodMessage: string, lang: ReplyLang): string {
  const required: Record<ReplyLang, string> = {
    ru: "Это поле обязательно для заполнения.",
    en: "This field is required.",
    he: "שדה זה הוא חובה.",
  };
  const perField: Record<string, Record<ReplyLang, string>> = {
    brief: {
      ru: "Пожалуйста, опишите задачу — поле не может быть пустым.",
      en: "Please describe the project — this field can't be empty.",
      he: "נא לתאר את הפרויקט — שדה זה לא יכול להיות ריק.",
    },
    contact: {
      ru: "Укажите email, телефон или Telegram для связи.",
      en: "Please provide an email, phone, or Telegram handle.",
      he: "נא לציין אימייל, טלפון או משתמש טלגרם.",
    },
    formRenderedAt: {
      ru: "Не удалось отправить форму. Обновите страницу и попробуйте снова.",
      en: "Couldn't submit the form. Please refresh and try again.",
      he: "לא ניתן היה לשלוח את הטופס. רענן ונסה שוב.",
    },
  };
  return perField[field]?.[lang] ?? required[lang];
}
