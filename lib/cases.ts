import { L, type Localized } from "./localized";
import { MISSION_CONTROL } from "./mission-control";
import { MC_PLUGINS } from "./mc-plugins";
/** A copyable command; `label` names the platform when a step differs between systems. */
export type CaseCommand = { label?: string; code: string };
export type CaseStep = { text: Localized; commands?: CaseCommand[] };
/** An animated left-to-right flow; `loop` is the label of the return path from the last stage back to the first. */
export type CaseFlow = { stages: { title: Localized; text: Localized }[]; loop?: Localized };
/** A bulleted list item; `name` is a literal identifier (e.g. a skill name) shown as-is in every language. */
export type CaseBullet = { name: string; text: Localized };
export type CaseSection = { title: Localized; body: Localized; steps?: CaseStep[]; flow?: CaseFlow; bullets?: CaseBullet[] };
export type CaseFigure ={ src: string; motionSrc?: string; width: number; height: number; caption: Localized };
export type CaseMeasurements = {
  title: Localized; intro: Localized; period: Localized; note: Localized;
  items: { label: Localized; value: string; note: Localized }[];
};
export type CaseStudy = {
  intro: Localized; role: Localized; deliverable: Localized; result: Localized;
  sections: CaseSection[];
  figures: CaseFigure[]; evidenceNote: Localized; measurements?: CaseMeasurements;
  demo?: { href: string; label: Localized; note: Localized };
};
export const CASES: Record<string, CaseStudy> = {
  "mission-control": {
    ...MISSION_CONTROL,
    demo: { href: "/projects/mission-control-home-demo.html", label: L("Открыть интерактивное демо (EN)", "Open interactive demo (EN)", "פתיחת הדגמה אינטראקטיבית (EN)"), note: L("Просмотрите условный прогон: Play/Pause, Replay и шкала времени. Без подключения к реальным системам и расходов.", "Play, pause, replay or scrub the sample run. No live system connection or expenditure.", "אפשר להפעיל, להשהות, להפעיל מחדש או לבחור זמן בהרצת הדוגמה. ללא חיבור למערכת אמיתית וללא הוצאות.") },
    figures: [
      {src:"/projects/mission-control-home-illustrative.webp",motionSrc:"/projects/mission-control-home-animated.gif",width:1600,height:1000,caption:L("Анимированная концепция актуального Home Mission Control: задача проходит Pipeline, агенты выполняют шаги, обновляются прогресс и лента событий. Все данные и действия условные; это демонстрация интерфейса, а не реальный прогон.", "Animated concept of the current Mission Control Home: a sample task moves through the pipeline, agents complete steps, and progress and the event trail update. All data and actions are synthetic; this illustrates the interface, not an actual run.", "המחשה מונפשת של מסך הבית העדכני של Mission Control: משימה לדוגמה עוברת ב-Pipeline, הסוכנים משלימים שלבים וההתקדמות ויומן האירועים מתעדכנים. הנתונים והפעולות מדומים; זו המחשת ממשק, לא הרצה בפועל.")},
      {src:"/projects/mission-control-architecture.png",width:941,height:919,caption:L("Карта Architecture. Сохранённый экран проекта; числа относятся к моменту снимка.", "Architecture map. Saved project screen; counts refer to the captured state.", "מפת Architecture. צילום מסך שמור; המספרים מתייחסים למועד הצילום.")},
      {src:"/projects/mission-control-knowledge.png",width:870,height:919,caption:L("Карта Knowledge. Связи сохранённых знаний проекта.", "Knowledge map. Relationships in stored project knowledge.", "מפת Knowledge. קשרים בידע הפרויקט שנשמר.")}
    ],
  },
  "mc-plugins": MC_PLUGINS,
  "sinornis": {
    intro: L("UX/UI дашборда существующей системы мониторинга птицеводства.", "Dashboard UX/UI for an existing poultry-monitoring product.", "עיצוב UX/UI לדשבורד של מערכת קיימת לניטור לולים."),
    role: L("Product Designer · вклад в UX/UI", "Product Designer · UX/UI contribution", "Product Designer · תרומה לעיצוב UX/UI"),
    deliverable: L("Дизайн дашборда в Adobe XD, версия V04", "Adobe XD dashboard design, V04", "עיצוב דשבורד ב-Adobe XD, גרסת V04"),
    result: L("4 марта 2026 года дизайн дашборда V04 передан проектной команде для рассмотрения.", "On 4 March 2026, V04 of the dashboard design was handed over to the project team for review.", "ב-4 במרץ 2026 הועברה גרסת V04 של עיצוב הדשבורד לצוות הפרויקט לצורך סקירה."),
    sections: [
      { title: L("Контекст продукта", "The product context", "הרקע למוצר"), body: L("Sinornis — AI- и IoT-продукт для птицеводства. Моя работа была посвящена UX/UI рабочего дашборда существующего продукта в составе проектной команды.", "Sinornis is an AI and IoT product for poultry farming. My work focused on the operational dashboard UX/UI of an existing product, as part of the project team.", "Sinornis הוא מוצר AI ו-IoT לענף הלול. במסגרת צוות הפרויקט התמקדתי בעיצוב UX/UI של הדשבורד התפעולי במוצר הקיים.") },
      { title: L("Мой вклад", "My contribution", "התרומה שלי"), body: L("Я подготовил обновления UX/UI дашборда в Adobe XD. Моя часть работы — развитие и итерации дизайна существующего интерфейса.", "I prepared dashboard UX/UI updates in Adobe XD. My contribution was design iteration within an existing interface.", "הכנתי עדכוני UX/UI לדשבורד ב-Adobe XD. התרומה שלי הייתה שיפור ופיתוח העיצוב של ממשק קיים.") },
      { title: L("От показателей к решениям", "From signals to decisions", "מנתונים להחלטות"), body: L("Отдельная концептуальная иллюстрация демонстрирует, как можно организовать обзор показателей, изучение тенденции и проверку события. Все значения и поведение демо условные; это не исходный интерфейс V04.", "A separate conceptual illustration demonstrates how key readings, trend exploration and event review can be organized. All demo readings and behavior are synthetic; it is not the original V04 interface.", "המחשה נפרדת מדגימה כיצד אפשר לארגן תצוגת מדדים, בחינת מגמות ובדיקת אירועים. כל הנתונים וההתנהגות בהדגמה מדומים; זה אינו הממשק המקורי של V04.") }
    ],
    figures: [{ src: "/projects/sinornis-dashboard-illustrative.png", motionSrc: "/projects/sinornis-dashboard-animated.gif", width: 1600, height: 1000, caption: L("Концептуальная иллюстрация с условными данными. Не оригинальный экран V04 и не сведения о реальной ферме.", "Conceptual illustration with synthetic data. Not the original V04 screen or actual farm data.", "המחשה רעיונית עם נתונים מדומים. לא מסך V04 המקורי ולא נתונים ממשק אמיתי של משק.") }],
    demo: { href: "/projects/sinornis-dashboard-demo.html", label: L("Открыть интерактивное демо (EN)", "Open interactive demo (EN)", "פתיחת הדגמה אינטראקטיבית (EN)"), note: L("Проиграйте условный день, поставьте на паузу или выберите время. Без подключения к реальным данным.", "Play the sample day, pause or scrub through time. No connection to real data.", "אפשר להפעיל יום לדוגמה, להשהות או לבחור זמן. ללא חיבור לנתונים אמיתיים.") },
    evidenceNote: L("Передача дизайна подтверждена. Статус внедрения и измеренные пользовательские или бизнес-результаты не установлены.", "The design handoff is confirmed. Implementation status and measured user or business outcomes are not established.", "העברת העיצוב מאומתת. סטטוס ההטמעה ותוצאות מדידות למשתמשים או לעסק אינם מאומתים.")
  },
  "aidiap": {
    "intro": {
      "ru": "Мобильный онбординг подключённого продукта: выбор языка, создание аккаунта и визуальная последовательность.",
      "en": "Mobile onboarding for a connected product: language selection, account creation and a cohesive visual journey.",
      "he": "תהליך הצטרפות במובייל למוצר מחובר: בחירת שפה, יצירת חשבון ושפה חזותית עקבית."
    },
    "role": {
      "ru": "Product Designer (UX/UI) · AR Software",
      "en": "Product Designer (UX/UI) · AR Software",
      "he": "Product Designer (UX/UI) · AR Software"
    },
    "deliverable": {
      "ru": "Макеты мобильного онбординга и storyboard, 2024",
      "en": "Mobile onboarding designs and storyboard, 2024",
      "he": "עיצוב תהליך הצטרפות במובייל וסטוריבורד, 2024"
    },
    "result": {
      "ru": "Архив оригинальных макетов фиксирует предложенную последовательность выбора языка и создания аккаунта.",
      "en": "The original designs document the proposed language selection and account creation journey.",
      "he": "העיצובים המקוריים מתעדים את מסלול בחירת השפה ויצירת החשבון שהוצע."
    },
    "sections": [
      {
        "title": {
          "ru": "Контекст",
          "en": "Product context",
          "he": "הרקע למוצר"
        },
        "body": {
          "ru": "AiDiap (ранее DigiSense) — подключённый продукт. Моя работа как Product Designer в AR Software включала UX/UI мобильного онбординга.",
          "en": "AiDiap, formerly DigiSense, is a connected product. My work as a product designer at AR Software included mobile onboarding UX/UI.",
          "he": "AiDiap, לשעבר DigiSense, הוא מוצר מחובר. עבודתי כמעצב מוצר ב-AR Software כללה UX/UI לתהליך ההצטרפות במובייל."
        }
      },
      {
        "title": {
          "ru": "Задача",
          "en": "The design challenge",
          "he": "אתגר העיצוב"
        },
        "body": {
          "ru": "Сделать первое взаимодействие понятным до настройки: представить продукт, предложить язык и создание аккаунта без перегрузки одного экрана.",
          "en": "Make the first interaction clear before setup: introduce the product, offer a language choice and create an account without overloading a single screen.",
          "he": "להבהיר את האינטראקציה הראשונה לפני ההגדרה: להציג את המוצר, לאפשר בחירת שפה ויצירת חשבון בלי להעמיס על מסך אחד."
        }
      },
      {
        "title": {
          "ru": "Решения",
          "en": "Design decisions",
          "he": "החלטות עיצוב"
        },
        "body": {
          "ru": "Один выбор на шаг: сначала язык, затем аккаунт. Единый визуальный характер связывает экраны; в storyboard описаны селектор и действие Continue.",
          "en": "One decision per step: language first, then account creation. A consistent visual style connects the screens; the storyboard specifies a selector and Continue action.",
          "he": "החלטה אחת בכל שלב: תחילה שפה, אחר כך חשבון. שפה חזותית עקבית מחברת את המסכים; הסטוריבורד מגדיר בורר ופעולת המשך."
        }
      }
    ],
    "figures": [
      {
        "src": "/projects/aidiap-onboarding-original.webp",
        "width": 1500,
        "height": 960,
        "caption": {
          "ru": "Оригинальные макеты storyboard, май 2024: выбор языка, раскрытый список и создание аккаунта.",
          "en": "Original storyboard designs, May 2024: language selection, expanded list and account creation.",
          "he": "עיצובי סטוריבורד מקוריים, מאי 2024: בחירת שפה, רשימה פתוחה ויצירת חשבון."
        }
      }
    ],
    "evidenceNote": {
      "ru": "Показаны проектные макеты. Варианты социального входа в прототипе не подтверждают их наличие в релизе. Измеренные результаты конверсии и тестов не заявлены.",
      "en": "These are design prototypes. Social sign-in options in the prototype do not establish their availability in the release. No conversion or usability metrics are claimed.",
      "he": "אלה אבות-טיפוס עיצוביים. אפשרויות כניסה חברתית באב-הטיפוס אינן אישור לזמינותן בגרסה שפורסמה. אין טענה למדדי המרה או שימושיות."
    }
  },
  "cycleaseai": {
    "intro": {
      "ru": "Интерфейс подключённого устройства: четыре различимых режима, статус и адаптация с телефона на планшет.",
      "en": "Connected-device UX: four distinctive modes, device status and a consistent UI across phone and tablet.",
      "he": "חוויית שימוש במכשיר מחובר: ארבעה מצבים מובחנים, מצב המכשיר וממשק עקבי בטלפון ובטאבלט."
    },
    "role": {
      "ru": "Product Designer / Product Manager",
      "en": "Product Designer / Product Manager",
      "he": "Product Designer / Product Manager"
    },
    "deliverable": {
      "ru": "Система мобильных экранов и режимов, 2024",
      "en": "Mobile interface and mode system, 2024",
      "he": "מערכת ממשק מובייל ומצבים, 2024"
    },
    "result": {
      "ru": "Четыре оригинальных экрана и снимки симуляторов iPhone/iPad показывают единый подход к управлению и адаптацию UI.",
      "en": "Four original screens and iPhone/iPad simulator captures show a consistent control concept and an adaptable UI.",
      "he": "ארבעה מסכים מקוריים וצילומי סימולטורים של iPhone ו-iPad מציגים גישת שליטה אחידה וממשק מותאם."
    },
    "sections": [
      {
        "title": {
          "ru": "Контекст",
          "en": "Product context",
          "he": "הרקע למוצר"
        },
        "body": {
          "ru": "В роли Product Designer / Product Manager я работал над интерфейсом подключённого устройства и представлением четырёх режимов на общей панели управления.",
          "en": "As Product Designer / Product Manager, I worked on the connected-device interface and the presentation of four modes on a common control surface.",
          "he": "בתפקיד Product Designer / Product Manager עבדתי על ממשק למכשיר מחובר והצגת ארבעה מצבים בלוח שליטה משותף."
        }
      },
      {
        "title": {
          "ru": "Система режимов",
          "en": "Mode system",
          "he": "מערכת מצבים"
        },
        "body": {
          "ru": "Basic, Enhanced, Focused и AI получили разные иконки. Выбранный режим выделяется, остальные визуально приглушены. Статус, Bluetooth, батарея, время и интенсивность остаются в знакомых местах.",
          "en": "Basic, Enhanced, Focused and AI have distinct icons. The selected mode is emphasized while the other modes are muted. Status, Bluetooth, battery, time and intensity remain in consistent locations.",
          "he": "ל-Basic, Enhanced, Focused ו-AI אייקונים מובחנים. המצב הנבחר מודגש והאחרים מוחלשים. מצב המכשיר, Bluetooth, סוללה, זמן ועוצמה נשארים במיקומים עקביים."
        }
      },
      {
        "title": {
          "ru": "Телефон и планшет",
          "en": "Phone and tablet",
          "he": "טלפון וטאבלט"
        },
        "body": {
          "ru": "Скриншоты симуляторов сентября 2024 показывают Active на iPhone и Standby на iPad. Оба используют одну визуальную систему; композиция адаптирована под размер экрана.",
          "en": "September 2024 simulator captures show Active on iPhone and Standby on iPad. Both share the same visual system, with the layout adapted for screen size.",
          "he": "צילומי סימולטור מספטמבר 2024 מציגים Active ב-iPhone ו-Standby ב-iPad. שניהם משתמשים באותה שפה חזותית, בפריסה מותאמת לגודל המסך."
        }
      }
    ],
    "figures": [
      {
        "src": "/projects/cycleaseai-modes-original.webp",
        "width": 2120,
        "height": 1000,
        "caption": {
          "ru": "Оригинальные макеты четырёх режимов: Basic, Enhanced, Focused и AI. Значения иллюстративны.",
          "en": "Original design exports: Basic, Enhanced, Focused and AI modes. Displayed values are illustrative.",
          "he": "ייצואי עיצוב מקוריים: Basic, Enhanced, Focused ו-AI. הערכים להמחשה בלבד."
        }
      },
      {
        "src": "/projects/cycleaseai-device-simulators.webp",
        "width": 1600,
        "height": 1040,
        "caption": {
          "ru": "Снимки симуляторов 30 сентября 2024: iPhone Active и iPad Standby.",
          "en": "Simulator captures on 30 September 2024: iPhone Active and iPad Standby.",
          "he": "צילומי סימולטור ב-30 בספטמבר 2024: iPhone Active ו-iPad Standby."
        }
      }
    ],
    "evidenceNote": {
      "ru": "Макеты и скриншоты симуляторов подтверждают интерфейсные решения, но не релиз или измеренные результаты. Значения на экранах не являются рекомендациями по использованию устройства.",
      "en": "Design exports and simulator captures demonstrate interface decisions, not release or measured outcomes. Displayed values are not device usage recommendations.",
      "he": "ייצואי עיצוב וצילומי סימולטור מדגימים החלטות ממשק, לא השקה או תוצאות מדידות. הערכים אינם המלצות שימוש במכשיר."
    }
  },
  "uxi-course": {
    intro:L("От разрозненных тем UX/UI к последовательному пути обучения и итоговому проекту.", "From individual UX/UI topics to a structured learning path and a final project.", "מנושאי UX/UI נפרדים למסלול לימוד מובנה ולפרויקט גמר."),
    role:L("Платформа, содержание и преподавание", "Platform, content & teaching", "פלטפורמה, תוכן והוראה"),
    deliverable:L("Учебная платформа и программа вводного курса", "Learning platform & introductory curriculum", "פלטפורמת למידה ותוכנית מבוא"),
    result:L("Создана платформа с каталогом занятий и учебными материалами. Публичная страница показывает порядок тем и длительность встреч; переход к занятиям требует входа.", "Built a platform with a lesson catalog and learning material. The public page shows topic order and meeting duration; opening lessons requires sign-in.", "נבנתה פלטפורמה עם קטלוג שיעורים וחומרי לימוד. העמוד הציבורי מציג את סדר הנושאים ומשך המפגשים; פתיחת שיעורים דורשת כניסה."),
    sections:[
      {title:L("Задача","The problem","האתגר"),body:L("Начинающему дизайнеру нужен маршрут от принципов интерфейса к практике. Задача UXI — связать темы, упражнения и итоговую презентацию так, чтобы каждый этап имел понятное место в программе.", "A beginning designer needs a route from interface principles to practice. UXI connects topics, exercises and a final presentation so each stage has a clear place in the curriculum.", "מעצבים מתחילים זקוקים למסלול מעקרונות הממשק לתרגול. UXI מחבר נושאים, תרגילים והצגת גמר כך שלכל שלב יש מקום ברור בתוכנית.")},
      {title:L("Моя роль","My role","התפקיד שלי"),body:L("Разработал платформу и содержание курса. Программа соединяет визуальные основы, wireframing, прототипирование, handoff и методы UX-исследований. Преподавание и работа с проектами студентов — часть моего профессионального направления.", "Developed the course platform and content. The curriculum connects visual fundamentals, wireframing, prototyping, handoff and UX research methods. Teaching and guiding student projects are part of my professional practice.", "פיתחתי את פלטפורמת הקורס ואת התוכן. התוכנית מחברת יסודות חזותיים, wireframing, יצירת אב טיפוס, handoff ושיטות מחקר UX. הוראה וליווי פרויקטים של תלמידים הם חלק מהעבודה המקצועית שלי.")},
      {title:L("Решение: понятный порядок","Decision: a clear sequence","החלטה: רצף ברור"),body:L("Каталог выстраивает темы в учебном порядке: введение, цвет и типографика, визуальная иерархия, проектирование и исследования. Карточки показывают название, краткое содержание и длительность. В исходниках порядок занятий задан отдельно от их постоянных идентификаторов.", "The catalog puts topics in teaching order: introduction, color and typography, visual hierarchy, design and research. Cards show the title, a short description and duration. In the source, teaching order is separate from permanent lesson IDs.", "הקטלוג מסדר את הנושאים לפי רצף לימודי: מבוא, צבע וטיפוגרפיה, היררכיה חזותית, עיצוב ומחקר. הכרטיסים מציגים כותרת, תיאור קצר ומשך. בקוד, סדר הלימוד נפרד ממזהי השיעורים הקבועים.")},
      {title:L("Решение: теория ведёт к проекту","Decision: theory leads to a project","החלטה: התאוריה מובילה לפרויקט"),body:L("Подтверждённый формат вводного курса — 13 встреч по 90 минут и 14-я встреча для презентации проекта. Курс рассчитан на русский, иврит и английский. Материалы организованы по встречам, частям и модулям; это структура обучения, а не свидетельство проведённых исследований или измеренного прогресса студентов.", "The confirmed introductory format is 13 meetings of 90 minutes, followed by a 14th meeting for project presentations. The course is offered in Russian, Hebrew and English. Material is organized by meetings, parts and modules; this is the teaching structure, not evidence of completed research or measured student progress.", "המתכונת המאושרת לקורס המבוא היא 13 מפגשים של 90 דקות ומפגש 14 להצגת הפרויקט. הקורס מוצע ברוסית, בעברית ובאנגלית. החומרים מאורגנים במפגשים, חלקים ומודולים; זהו מבנה הלימוד, ולא עדות למחקר שבוצע או להתקדמות תלמידים שנמדדה.")}
    ],
    figures:[{src:"/projects/uxi-course-overview.png",width:1440,height:1000,caption:L("Публичный каталог UXI, снято 18 октября 2026. Подписи на платформе отражают её текущую версию.", "Public UXI catalog, captured 18 October 2026. Labels reflect the current platform version.", "קטלוג UXI הציבורי, צולם ב-18 באוקטובר 2026. הכיתובים משקפים את הגרסה הנוכחית של הפלטפורמה.")}],
    evidenceNote:L("Основание: публичная платформа, исходники курса и подтверждённый формат. Данные о завершении курса и результатах студентов пока не представлены.", "Evidence: the public platform, course source and confirmed format. Course completion and student outcome data have not been supplied.", "מקורות: הפלטפורמה הציבורית, קוד הקורס והמתכונת המאושרת. נתוני השלמה ותוצאות תלמידים טרם נמסרו.")
  }
};
