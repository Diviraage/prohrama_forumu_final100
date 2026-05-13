export interface ProfileSpeaker {
  name: string;
  role: string;
}

export const PROFILES = [
  {
    id: "arch",
    number: 1,
    emoji: "🏛️",
    title: "Архітектура і дизайн",
    color: "#F07070",
    bgColor: "#FFF0F0",
    description:
      "Просторове мислення, візуальна творчість, форма та функція. Для тих, хто бачить світ через призму краси та конструкції.",
    activities: [
      "Зустріч з KAI (НАУ)",
      "Майстер-класи з архітектурного дизайну",
      "Огляд портфоліо",
    ],
    speakers: [
      { name: "Світлана Бондар", role: "викладач · Архітектура ЛІКО" },
      { name: "Ірина Петрик", role: "викладач · Архітектура ЛІКО" },
      { name: "Олеся Терешина", role: "викладач · Архітектура ЛІКО" },
    ] as ProfileSpeaker[],
    universities: ["KAI (НАУ)"],
    universityNote: null,
    dot: "#EF233C",
  },
  {
    id: "econ",
    number: 2,
    emoji: "📊",
    title: "Економіка, бізнес та менеджмент",
    color: "#F4A623",
    bgColor: "#FFF8ED",
    description:
      "Ринки, стратегії, підприємництво та управління. Для тих, хто хоче розуміти, як влаштований бізнес, керувати командами та створювати цінність.",
    activities: [
      "Зустріч з KSE",
      "Зустріч з NAM",
      "Бізнес-кейси",
      "Зустрічі з підприємцями",
      "Соціально відповідальний бізнес",
      "Проєктний менеджмент (УСС)",
    ],
    speakers: [] as ProfileSpeaker[],
    universities: ["KSE", "NAM"],
    universityNote: null,
    dot: "#FF8C42",
  },
  {
    id: "it",
    number: 3,
    emoji: "💻",
    title: "IT",
    color: "#2A9D8F",
    bgColor: "#F0FDFB",
    description:
      "Код, алгоритми, продукти. Для тих, хто хоче будувати цифрове майбутнє та розуміти мову машин.",
    activities: [
      "Зустріч з AUK",
      "Зустріч з EPAM",
      "Хакатон",
      "Воркшоп з програмування",
    ],
    speakers: [
      { name: "Павло Волкотруб", role: "ІТ-спеціаліст ЛІКО · Ведення власного бізнесу" },
      { name: "Сергій Літвінов", role: "ІТ-спеціаліст ЛІКО · Ведення власного бізнесу" },
    ] as ProfileSpeaker[],
    universities: ["AUK", "EPAM"],
    universityNote: null,
    dot: "#06D6A0",
  },
  {
    id: "bio",
    number: 4,
    emoji: "🌿",
    title: "Біологія і технології",
    color: "#2D5E3C",
    bgColor: "#F0FDF4",
    description:
      "Природні системи, наукові дослідження, біотехнології. Для тих, хто цікавиться живим світом та сучасною наукою.",
    activities: [
      "Зустріч з КНУ",
      "Природничі майстер-класи",
      "Науковий квест",
      "Лабораторія досвіду",
    ],
    speakers: [
      { name: "Світлана Пилипчук", role: "викладач спецкурсу з медицини" },
      { name: "Ольга Тимчишин", role: "викладач Science" },
    ] as ProfileSpeaker[],
    universities: ["КНУ", "НУБіП"],
    universityNote: null,
    dot: "#22C55E",
  },
  {
    id: "cambridge",
    number: 5,
    emoji: "🌍",
    title: "Cambridge International Education",
    color: "#0072CE",
    bgColor: "#EEF6FF",
    description:
      "Міжнародна освітня програма Cambridge — навчання за міжнародними стандартами у ЛІКО-ШКОЛІ. Для тих, хто прагне до глобальної освіти та міжнародного визнання.",
    activities: [
      "Підготовка до Cambridge International AS & A Level",
    ],
    speakers: [
      { name: "Леся Костюченко", role: "викладач Math" },
      { name: "Ольга Тимчишин", role: "викладач Science" },
    ] as ProfileSpeaker[],
    universities: ["Cambridge"],
    universityNote: null,
    dot: "#0072CE",
  },
];

export type Stage = "all" | "1" | "2" | "3";

export const STAGES = [
  { id: "all" as Stage, label: "Всі" },
  { id: "1" as Stage, label: "Усвідомлюй і проєктуй" },
  { id: "2" as Stage, label: "Усвідомлюй та дій" },
  { id: "3" as Stage, label: "Дій" },
];

export interface Speaker {
  name: string;
  role: string;
  topic?: string;
  cabinet?: string;
}

export interface Org {
  name: string;
  role: string;
  topic?: string;
  cabinet?: string;
  color?: string;
  speakerName?: string;
  speakerRole?: string;
}

export interface UniEntry {
  name: string;
  profile: string;
  cabinet: string;
  color?: string;
}

export interface Activity {
  id: string;
  emoji: string;
  time: string;
  timeEnd: string;
  title: string;
  description: string;
  location: string;
  bullets: string[];
  speakers?: Speaker[];
  orgs?: Org[];
  uniEntries?: UniEntry[];
  mapColor: string;
  mapTextColor: string;
  profileDots: string[];
  stage: Stage;
  isParentTrack?: boolean;
}

export const DETAIL_ACTIVITY_IDS = [
  "opening",
  "testing",
  "universities",
  "liko-profiles",
  "lab",
  "lab-speakers",
  "lab-orgs",
  "social-business",
  "parent-track",
  "alla-session",
  "ual-game",
  "lunch",
  "reflection",
];

export const ACTIVITIES: Activity[] = [
  /* ───── ВІДКРИТТЯ ───── */
  {
    id: "opening",
    emoji: "🌳",
    time: "10:00",
    timeEnd: "10:45",
    title: "Урочисте відкриття та знайомство з програмою та експертами форуму",
    description: "Урочисте відкриття форуму, презентація програми та знайомство з усіма спікерами й організаторами.",
    location: "Атріум",
    bullets: ["Привітання від організаторів", "Презентація програми форуму", "Знайомство з експертами та спікерами"],
    mapColor: "#7B5EA7",
    mapTextColor: "white",
    profileDots: ["#EF233C", "#FF8C42", "#06D6A0", "#22C55E", "#818CF8"],
    stage: "1",
  },

  /* ───── БЛОК 1 ───── */
  {
    id: "testing",
    emoji: "📝",
    time: "10:45",
    timeEnd: "11:15",
    title: "Профорієнтаційне тестування та визначення психологічного профілю",
    description:
      "Профорієнтаційне тестування у Атріумі допомагає визначити сильні сторони та схильності. Додатково — визначення психологічного профілю особистості у каб. 123.",
    location: "Атріум · каб. 123",
    bullets: ["Після — перехід до університету свого профілю"],
    speakers: [
      {
        name: "Владислав Лопуга",
        role: "кар'єрний консультант LIKO",
        topic: "Профорієнтаційний тест",
        cabinet: "123",
      },
      {
        name: "Діана Руда",
        role: "психолог ЛІКО-ШКОЛИ",
        topic: "Визначення психологічного профілю особистості",
        cabinet: "Атріум",
      },
    ],
    mapColor: "#9B5DE5",
    mapTextColor: "white",
    profileDots: ["#EF233C", "#FF8C42", "#06D6A0", "#22C55E", "#818CF8"],
    stage: "1",
  },
  {
    id: "universities",
    emoji: "🏫",
    time: "10:45",
    timeEnd: "12:20",
    title: "Знайомство з університетами",
    description: "Знайомство з університетами та освітніми напрямками ЛІКО-школи по профілях на 1 та 2 поверсі.",
    location: "каб. 017, 112, 113, 216, 217",
    bullets: [],
    uniEntries: [
      { name: "KAI (НАУ)", profile: "Архітектура і дизайн", cabinet: "017", color: "#C0392B" },
      { name: "КНУ", profile: "Біологія і технології", cabinet: "112", color: "#2D5E3C" },
      { name: "НУБіП", profile: "«НУБіП-Експрес: 15 зупинок у світі сучасної науки»", cabinet: "113", color: "#1A5E20" },
      { name: "KSE · NAM", profile: "Економіка і Менеджмент", cabinet: "216", color: "#2E4A7C" },
      { name: "AUK", profile: "IT", cabinet: "217", color: "#1E7A6E" },
      { name: "EPAM", profile: "IT", cabinet: "217", color: "#0072CE" },
    ],
    mapColor: "#2D5E3C",
    mapTextColor: "white",
    profileDots: ["#EF233C", "#FF8C42", "#06D6A0", "#22C55E", "#818CF8"],
    stage: "1",
  },

  /* ───── БЛОК 2 ───── */
  {
    id: "liko-profiles",
    emoji: "🎓",
    time: "11:15",
    timeEnd: "12:20",
    title: "Знайомство з профілями ЛІКО-ШКОЛИ",
    description:
      "Дізнайся про навчальні профілі ЛІКО-ШКОЛИ від власних викладачів та ІТ-спеціалістів школи. Архітектурний майстер-клас, Cambridge International Education та презентація ведення власного бізнесу від ІТ-фахівців.",
    location: "каб. 017, 022",
    bullets: [],
    speakers: [
      { name: "Світлана Бондар", role: "Архітектура ЛІКО · Майстер-клас від викладачів", cabinet: "017" },
      { name: "Ірина Петрик", role: "Архітектура ЛІКО · Майстер-клас від викладачів", cabinet: "017" },
      { name: "Олеся Терешина", role: "Архітектура ЛІКО · Майстер-клас від викладачів", cabinet: "017" },
      { name: "Павло Волкотруб", role: "ІТ ЛІКО · Презентація ведення власного бізнесу", cabinet: "022" },
      { name: "Сергій Літвінов", role: "ІТ ЛІКО · Презентація ведення власного бізнесу", cabinet: "022" },
      { name: "Леся Костюченко", role: "Cambridge International Education · викладач Math" },
      { name: "Ольга Тимчишин", role: "Cambridge International Education · викладач Science" },
      { name: "Світлана Пилипчук", role: "Біологія і технології · викладач спецкурсу з медицини" },
    ],
    mapColor: "#7C3AED",
    mapTextColor: "white",
    profileDots: ["#EF233C", "#06D6A0", "#0072CE", "#22C55E"],
    stage: "2",
  },
  {
    id: "lab",
    emoji: "🔬",
    time: "11:15",
    timeEnd: "12:20",
    title: "Лабораторія досвіду",
    description: "Активні паралельні сесії де теорія стає практикою. Зустрічі з особистими експертами та молодіжними організаціями й бізнесами.",
    location: "Кабінети 1–2 поверх",
    bullets: [],
    speakers: [
      { name: "Мороз Віра", role: "CEO бізнесу", topic: "симуляція співбесід", cabinet: "223" },
      { name: "Корнієченко Тарас", role: "CEO бізнесу", cabinet: "223" },
      { name: "Олеся Романенко", role: "CEO · КНУБА", topic: "Знайомство з університетом КНУБА", cabinet: "219" },
      { name: "Тетяна Бринзак", role: "Директор з HR", topic: "Аналіз портфоліо, симуляція бесід, рекомендації для самопрезентації" },
    ],
    mapColor: "#F07070",
    mapTextColor: "white",
    profileDots: ["#EF233C", "#FF8C42", "#06D6A0", "#22C55E", "#818CF8"],
    stage: "2",
  },
  {
    id: "lab-speakers",
    emoji: "🎤",
    time: "11:15",
    timeEnd: "12:20",
    title: "Спікери",
    description: "Зустрічі з кар'єрними консультантами та особистими експертами форуму.",
    location: "Кабінети 1–2 поверх",
    bullets: [],
    speakers: [
      { name: "Домініка Іванова-Бекар", role: "кар'єрний консультант", topic: "Перша робота: особливості працевлаштування молоді", cabinet: "213" },
      { name: "Андрій Ємець", role: "спортивний тренер", topic: "Місце спорту у Work-life balance", cabinet: "114" },
    ],
    mapColor: "#F07070",
    mapTextColor: "white",
    profileDots: ["#EF233C", "#FF8C42", "#06D6A0", "#22C55E", "#818CF8"],
    stage: "2",
  },
  {
    id: "lab-orgs",
    emoji: "🏢",
    time: "11:15",
    timeEnd: "12:20",
    title: "Організації і бізнеси",
    description: "Молодіжні організації та бізнеси форуму — практичне знайомство з індустрією.",
    location: "Кабінети 1–2 поверх",
    bullets: [],
    orgs: [
      { name: "uBoost", role: "менторство стартап-проєктів", cabinet: "206" },
      { name: "Туристичний оператор «Еліта тур»", role: "Знайомство з туристичною галуззю", cabinet: "108" },
      { name: "УСС", role: "Профорієнтаційне тестування та майстер-клас з проєктного менеджменту", cabinet: "123" },
      {
        name: "DEC",
        role: "Освітня компанія",
        topic: "Інтерактивне визначення власної траєкторії вступу до університету",
        cabinet: "212",
        speakerName: "Самара Анастасія Вячеславівна",
        speakerRole: "Керівник відділу партнерства",
      },
    ],
    mapColor: "#F07070",
    mapTextColor: "white",
    profileDots: ["#EF233C", "#FF8C42", "#06D6A0", "#22C55E", "#818CF8"],
    stage: "2",
  },
  {
    id: "social-business",
    emoji: "🤝",
    time: "11:15",
    timeEnd: "12:20",
    title: "Соціально відповідальний бізнес",
    description: "Зустрічі з підприємцями, що будують бізнес з місією.",
    location: "каб. 016, 101",
    bullets: [],
    speakers: [
      {
        name: "Лукʼянець Олеся",
        role: "Global Team Management, навчання для ветеранів",
        topic: "Воркшоп по створенню стартапу",
        cabinet: "016",
      },
      {
        name: "Іван Костюк",
        role: "Соціально відповідальний бізнес",
        topic: "Реабілітація ветеранів",
        cabinet: "101",
      },
    ],
    mapColor: "#E91E8C",
    mapTextColor: "white",
    profileDots: ["#FF8C42", "#818CF8"],
    stage: "2",
  },
  {
    id: "parent-track",
    emoji: "👨‍👩‍👧",
    time: "11:15",
    timeEnd: "12:20",
    title: "Батьківська лінійка",
    description:
      "Дві сесії по 30 хвилин — спершу обираєш одну, потім іншу. Зустрічі з психологами ЛІКО-школи. Підготовка до усвідомленого вибору разом із дитиною.",
    location: "каб. 207, 210",
    bullets: [
      "Психологічні ресурси для батьків",
      "Як підтримати підлітка без тиску",
      "Відкриті запитання від батьків",
      "Конкретні рекомендації для сім'ї",
    ],
    speakers: [
      {
        name: "Георгій Хубян",
        role: "психолог LIKO SCHOOL",
        topic: "«Особистість у CV: ваша невидима перевага»",
        cabinet: "210",
      },
      {
        name: "Юлія Панчук",
        role: "психолог LIKO SCHOOL",
        topic: "«Як зберегти себе і підтримати старшокласника/цю у період вибору»",
        cabinet: "207",
      },
    ],
    mapColor: "#4C9BE8",
    mapTextColor: "white",
    profileDots: [],
    stage: "2",
    isParentTrack: true,
  },
  /* ───── ДІЙ ───── */
  {
    id: "alla-session",
    emoji: "🌟",
    time: "13:20",
    timeEnd: "15:30",
    title: "Командні ігри · Алла Годлевська",
    description: "Інтерактивна стратегічна сесія та міні-лекція про усвідомлений вибір без страху.",
    location: "HUB",
    bullets: [
      "Стратегічна сесія «Майбутнє: чесно про вибір»",
      "Міні-лекція «Вибір без гарантій: як не боятися майбутнього»",
    ],
    speakers: [{ name: "Алла Годлевська", role: "фасилітатор командних ігор" }],
    mapColor: "#F4A623",
    mapTextColor: "white",
    profileDots: ["#EF233C", "#FF8C42", "#06D6A0", "#22C55E", "#818CF8"],
    stage: "3",
  },
  {
    id: "ual-game",
    emoji: "🏛️",
    time: "13:20",
    timeEnd: "15:30",
    title: "«Державотворець» — симуляційна гра про громадянську свідомість",
    description: "Симуляційна гра від Української академії лідерства: прийняття державних рішень та командна взаємодія.",
    location: "Атріум",
    bullets: [
      "Симуляція прийняття державних рішень",
      "Командна взаємодія та лідерство",
      "Громадянська свідомість та відповідальність",
    ],
    orgs: [{ name: "УАЛ", role: "Українська академія лідерства · організатор" }],
    mapColor: "#C0392B",
    mapTextColor: "white",
    profileDots: ["#EF233C", "#818CF8"],
    stage: "3",
  },
  {
    id: "lunch",
    emoji: "🍽️",
    time: "12:30",
    timeEnd: "13:10",
    title: "Обідня перерва",
    description: "Час для переведення духу, неформального спілкування та обговорення вражень від першої половини дня.",
    location: "Їдальня",
    bullets: ["Вільне спілкування", "Неформальні розмови з наставниками", "Перезавантаження енергії"],
    mapColor: "#48BFD3",
    mapTextColor: "white",
    profileDots: [],
    stage: "2",
  },
  {
    id: "reflection",
    emoji: "✨",
    time: "15:30",
    timeEnd: "16:00",
    title: "Підсумки і вдячність",
    description: "Завершення форуму: підбиття підсумків дня, висловлення вдячності учасникам та спікерам, план на майбутнє.",
    location: "Атріум",
    bullets: ["Підведення підсумків дня", "Вдячність учасникам та спікерам", "План на майбутнє"],
    mapColor: "#B39DDB",
    mapTextColor: "white",
    profileDots: [],
    stage: "3",
  },
];

export const PARENT_TRACK: { time: string; timeEnd: string; emoji: string; title: string; bullets: string[] }[] = [
  {
    time: "11:15",
    timeEnd: "11:45",
    emoji: "🧑‍👩‍👧",
    title: "Ресурси для батьків",
    bullets: ["Психологічні ресурси", "Як підтримати підлітка без тиску", "Інструменти для розмови про майбутнє"],
  },
  {
    time: "11:50",
    timeEnd: "12:20",
    emoji: "💬",
    title: "Q&A з психологами",
    bullets: ["Відкриті запитання від батьків", "Відповіді практикуючих психологів", "Конкретні рекомендації"],
  },
];

export const UNIVERSITIES = [
  { id: "kai", emoji: "🏛️", short: "KAI", full: "Київський авіаційний інститут (НАУ)", color: "#C0392B", profileDot: "#EF233C", profileLabel: "Архітектура і дизайн", badge: "Архітектура" },
  { id: "knu", emoji: "🌿", short: "КНУ", full: "Київський національний університет ім. Шевченка", color: "#2D5E3C", profileDot: "#22C55E", profileLabel: "Біологія і технології", badge: "Біологія і технології" },
  { id: "kse", emoji: "📈", short: "KSE", full: "Київська школа економіки", color: "#2E4A7C", profileDot: "#FF8C42", profileLabel: "Економіка і бізнес", badge: "Економіка" },
  { id: "auk", emoji: "💻", short: "AUK", full: "Американський Університет в Києві", color: "#1E7A6E", profileDot: "#06D6A0", profileLabel: "IT", badge: "IT" },
  { id: "nam", emoji: "📋", short: "NAM", full: "Національна академія менеджменту", color: "#4338CA", profileDot: "#818CF8", profileLabel: "Менеджмент", badge: "Менеджмент" },
  { id: "nubip", emoji: "🌾", short: "НУБіП", full: "Національний університет біоресурсів і природокористування України", color: "#1A5E20", profileDot: "#22C55E", profileLabel: "Біологія і технології", badge: "Біологія і технології" },
  { id: "knuba", emoji: "🏗️", short: "КНУБА", full: "Київський національний університет будівництва і архітектури", color: "#7B3F00", profileDot: "#EF233C", profileLabel: "Архітектура і дизайн", badge: "Архітектура" },
];

export interface ScheduleBlockItem {
  time: string;
  title: string;
  location: string;
  emoji: string;
  isTrack?: boolean;
  activityId?: string;
  subItems?: string[];
  speakerName?: string;
  badges?: string[];
}

export const OPENING_EVENT = {
  time: "10:00–10:45",
  title: "Урочисте відкриття та знайомство з програмою та експертами форуму",
  location: "Атріум",
  emoji: "🌳",
};

export const LUNCH_EVENT = {
  time: "12:30–13:10",
  title: "Обідня перерва",
  location: "Їдальня",
  emoji: "🍽️",
};

export const REFLECTION_EVENT = {
  time: "15:30–16:00",
  title: "Підсумки і вдячність",
  location: "Атріум",
  emoji: "✨",
};

export const SCHEDULE_BLOCKS: {
  stage: Stage;
  stageLabel: string;
  stageColor: string;
  description?: string;
  callToAction?: string;
  preNote?: string;
  items: ScheduleBlockItem[];
}[] = [
  {
    stage: "1",
    stageLabel: "Усвідомлюй і проєктуй",
    stageColor: "#7C3AED",
    description:
      "Наші експерти представлять програми у 3 часових слотах. Зустрічі з кар'єрними консультантами та психологами. Знайомство з університетами та освітніми напрямками ЛІКО-школи.",
    callToAction: "Заплануй і обери",
    items: [
      {
        time: "10:45–11:15",
        title: "Профорієнтаційне тестування та визначення психологічного профілю",
        location: "Атріум · каб. 123",
        emoji: "📝",
        activityId: "testing",
      },
      {
        time: "10:45–12:20",
        title: "Знайомство з університетами",
        location: "каб. 017, 112, 113, 216, 217",
        emoji: "🏫",
        isTrack: true,
        activityId: "universities",
      },
      {
        time: "10:45–11:50",
        title: "«Перша робота — особливості працевлаштування молоді»",
        location: "каб. 213",
        emoji: "💼",
        speakerName: "Домініка Іванова-Бекар",
        subItems: [
          "soft skills VS hard skills",
          "Посади для підлітків без досвіду роботи",
          "Канали пошуку роботи та перший досвід",
        ],
      },
      {
        time: "11:15–12:20",
        title: "Знайомство з профілями ЛІКО-ШКОЛИ",
        location: "каб. 017, 022",
        emoji: "🎓",
        isTrack: true,
        subItems: [
          "Архітектура і дизайн · Світлана Бондар, Ірина Петрик, Олеся Терешина (каб. 017)",
          "IT · Павло Волкотруб, Сергій Літвінов (каб. 022)",
          "Cambridge International Education · Леся Костюченко (Math), Ольга Тимчишин (Science)",
          "Біологія і технології · Світлана Пилипчук (медицина), Ольга Тимчишин (Science)",
        ],
      },
    ],
  },
  {
    stage: "2",
    stageLabel: "Проєктуй і дій",
    stageColor: "#06B6D4",
    preNote: "Кадрові інтерв'ю, знайомство з бізнесами та освітніми консультантами",
    items: [
      {
        time: "11:15–12:20",
        title: "Батьківська лінійка",
        location: "каб. 207, 210",
        emoji: "👨‍👩‍👧",
        isTrack: true,
        activityId: "parent-track",
      },
      {
        time: "11:15–12:20",
        title: "Лабораторія досвіду",
        location: "Кабінети 1–2 пов.",
        emoji: "🔬",
        isTrack: true,
        activityId: "lab",
      },
      {
        time: "11:15–12:20",
        title: "Соціально відповідальний бізнес",
        location: "каб. 016, 101",
        emoji: "🤝",
        isTrack: true,
        activityId: "social-business",
      },
      {
        time: "11:15–12:20",
        title: "Знайомство з профілями ЛІКО-ШКОЛИ",
        location: "каб. 017, 022",
        emoji: "🎓",
        isTrack: true,
        activityId: "liko-profiles",
      },
    ],
  },
  {
    stage: "3",
    stageLabel: "Дій",
    stageColor: "#E91E8C",
    items: [
      {
        time: "13:20–15:30",
        title: "Командні ігри · Алла Годлевська",
        location: "HUB",
        emoji: "🌟",
        activityId: "alla-session",
        badges: ["HUB"],
        subItems: [
          "Стратегічна сесія «Майбутнє: чесно про вибір»",
          "Міні-лекція «Вибір без гарантій: як не боятися майбутнього»",
        ],
      },
      {
        time: "13:20–15:30",
        title: "«Державотворець» — симуляційна гра про громадянську свідомість",
        location: "Атріум",
        emoji: "🏛️",
        activityId: "ual-game",
        badges: ["УАЛ", "Атріум"],
      },
    ],
  },
];

export interface FloorRoom {
  floor: 1 | 2;
  cabinet: string;
  label: string;
  participants: string[];
  color: string;
  time: string;
}

export const FLOOR_ROOMS: FloorRoom[] = [
  /* ── Поверх 1 (Атріум, HUB, каб. 0xx та 1xx) ── */
  { floor: 1, cabinet: "Атріум", label: "Відкриття · Держатворець (УАЛ)", participants: [], color: "#7B5EA7", time: "10:00–10:45 · 13:20–15:30" },
  { floor: 1, cabinet: "HUB", label: "Командні ігри · Алла Годлевська", participants: ["Алла Годлевська"], color: "#F4A623", time: "13:20–15:30" },
  { floor: 1, cabinet: "016", label: "Лукʼянець Олеся · Global Team Management · Воркшоп по створенню стартапу", participants: ["Лукʼянець Олеся"], color: "#E91E8C", time: "11:15–12:20" },
  { floor: 1, cabinet: "017", label: "KAI · Архітектура ЛІКО", participants: ["С. Бондар", "І. Петрик", "О. Терешина"], color: "#C0392B", time: "10:45–12:20" },
  { floor: 1, cabinet: "022", label: "ІТ профіль ЛІКО ШКОЛИ", participants: ["П. Волкотруб", "С. Літвінов"], color: "#2A9D8F", time: "11:15–12:20" },
  { floor: 1, cabinet: "101", label: "Іван Костюк · Реабілітація ветеранів", participants: ["Іван Костюк"], color: "#E91E8C", time: "11:15–12:20" },
  { floor: 1, cabinet: "108", label: "Туристичний оператор «Еліта тур» · Туристична галузь", participants: [], color: "#F07070", time: "11:15–12:20" },
  { floor: 1, cabinet: "112", label: "КНУ · Біологія і технології", participants: [], color: "#2D5E3C", time: "10:45–12:20" },
  { floor: 1, cabinet: "113", label: "НУБіП · Біологія і технології", participants: [], color: "#1A5E20", time: "10:45–12:20" },
  { floor: 1, cabinet: "114", label: "Андрій Ємець · Work-life balance", participants: ["Андрій Ємець"], color: "#F07070", time: "11:15–12:20" },
  { floor: 1, cabinet: "123", label: "Профорієнтаційне тестування · УСС · Владислав Лопуга · Діана Руда", participants: [], color: "#9B5DE5", time: "10:45–12:20" },
  /* ── Поверх 2 (каб. 2xx) ── */
  { floor: 2, cabinet: "206", label: "uBoost · Менторство стартапів", participants: [], color: "#F07070", time: "11:15–12:20" },
  { floor: 2, cabinet: "207", label: "Батьківська лінійка · Психолог", participants: ["Юлія Панчук"], color: "#4C9BE8", time: "11:15–12:20" },
  { floor: 2, cabinet: "210", label: "Батьківська лінійка · Психолог", participants: ["Георгій Хубян"], color: "#8B5CF6", time: "11:15–12:20" },
  { floor: 2, cabinet: "212", label: "DEC · Самара Анастасія · Траєкторія вступу до університету", participants: ["Самара Анастасія"], color: "#F07070", time: "11:15–12:20" },
  { floor: 2, cabinet: "213", label: "Домініка Іванова-Бекар · Перша робота", participants: ["Домініка Іванова-Бекар"], color: "#F07070", time: "10:45–12:20" },
  { floor: 2, cabinet: "216", label: "KSE · NAM · Економіка і Менеджмент", participants: [], color: "#2E4A7C", time: "10:45–12:20" },
  { floor: 2, cabinet: "217 (AUK)", label: "AUK · IT", participants: [], color: "#1E7A6E", time: "10:45–12:20" },
  { floor: 2, cabinet: "217 (EPAM)", label: "EPAM · IT", participants: [], color: "#0072CE", time: "10:45–12:20" },
  { floor: 2, cabinet: "219", label: "Олеся Романенко · CEO · КНУБА", participants: ["Олеся Романенко"], color: "#F07070", time: "11:15–12:20" },
  { floor: 2, cabinet: "223", label: "Мороз Віра · Корнієченко Тарас · CEO", participants: ["Мороз Віра", "Корнієченко Тарас"], color: "#F07070", time: "11:15–12:20" },
];

export const TREE_NODES = [
  { emoji: "🌳", label: "Відкриття", subtitle: "10:00–10:45", desc: "Знайомство зі спікерами та програмою" },
  { emoji: "💡", label: "Усвідомлюй і проєктуй", subtitle: "10:45–12:20", desc: "Тести, психологи, університети, Перша робота" },
  { emoji: "⚡", label: "Усвідомлюй та дій", subtitle: "11:15–12:20", desc: "Лабораторія, Соц. бізнес, Батьківська лінійка" },
  { emoji: "🚀", label: "Дій", subtitle: "13:20–15:30", desc: "Командні ігри та симуляційна гра (УАЛ)" },
  { emoji: "🎯", label: "Підсумки і вдячність", subtitle: "15:30–16:00", desc: "Вдячність учасникам та спікерам, план на майбутнє" },
  { emoji: "🏫", label: "Університети", subtitle: "8 партнерів", desc: "KAI · КНУ · KSE · AUK · NAM · НУБіП · КНУБА" },
];

export type JourneyItem =
  | { type: "step"; emoji: string; label: string; separate?: boolean }
  | { type: "group"; color: string; items: { emoji: string; label: string }[] };

export const JOURNEY_STEPS: JourneyItem[] = [
  { type: "step", emoji: "🚀", label: "Старт" },
  { type: "step", emoji: "🌳", label: "Відкриття" },
  {
    type: "group",
    color: "#7C3AED",
    items: [
      { emoji: "📝", label: "Тестування" },
      { emoji: "🏫", label: "Університети" },
      { emoji: "🎓", label: "Профілі LIKO" },
    ],
  },
  {
    type: "group",
    color: "#06B6D4",
    items: [
      { emoji: "🎤", label: "Спікери" },
      { emoji: "🏢", label: "Організації і бізнеси" },
      { emoji: "🔬", label: "Лабораторія досвіду" },
      { emoji: "👨‍👩‍👧", label: "Батьківська лінійка" },
    ],
  },
  { type: "step", emoji: "🤝", label: "Волонтерські ініціативи" },
  { type: "step", emoji: "🍽️", label: "Обід", separate: true },
  { type: "step", emoji: "🎮", label: "Симуляційні ігри" },
  { type: "step", emoji: "✨", label: "Підсумки", separate: true },
];

export const METRICS = [
  { value: "6", unit: "ГОДИН", desc: "Від 10:00 до 16:00" },
  { value: "24", unit: "АКТИВНОСТІ", desc: "Від відкриття до підсумків" },
  { value: "5", unit: "ПРОФІЛІ", desc: "Архітектура · Економіка · IT · Біологія · Cambridge" },
  { value: "8", unit: "УНІВЕРСИТЕТИ", desc: "KAI · КНУ · KSE · AUK · EPAM · NAM · НУБіП · КНУБА" },
  { value: "2", unit: "ПОВЕРХИ", desc: "Активності (1 пов.) та університети (2 пов.)" },
  { value: "100+", unit: "УЧАСНИКІВ", desc: "Старшокласники, батьки, партнери" },
];
