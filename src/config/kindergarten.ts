/**
 * ЕДИНЫЙ ФАЙЛ С ДАННЫМИ ДЕТСКОГО САДА.
 * Телефон, адрес, группы, питание, кружки, документы и правила приёма меняются только здесь.
 *
 * Пустые поля (time, menu, admission, documents…) заполняются по мере готовности:
 * пока поле пустое, сайт не показывает выдуманных данных и нерабочих кнопок.
 */
export type Lang = "kk" | "ru";
export type L10n = Record<Lang, string>;

export type Meal = {
  id: string;
  art: string;
  name: L10n;
  /** Время, например "08:30". Пусто — не показывается. */
  time: string;
  /** Пример блюд. Пусто — не показывается. */
  menu: L10n;
};

export type DocLink = {
  title: L10n;
  /** Google Drive, Облако Mail.ru, OneDrive и т. п. — полная ссылка https://… */
  url: string;
};

const none: L10n = { kk: "", ru: "" };

export const kindergarten = {
  brand: "АйшабибіК",
  kind: { kk: "балабақшасы", ru: "детский сад" } satisfies L10n,
  fullName: { kk: "«АйшабибіК» балабақшасы", ru: "Детский сад «АйшабибіК»" } satisfies L10n,
  legalName: { kk: "ЖШС «Ақбота К»", ru: "ТОО «Ақбота К»" } satisfies L10n,

  address: {
    kk: "Алматы облысы, Іле ауданы, Қарасу ауылы, Рысқұлов көшесі, 23",
    ru: "Алматинская область, Илийский район, село Карасу, улица Рыскулова, 23",
  } satisfies L10n,
  phone: "+7 705 464 23 45",
  phoneHref: "tel:+77054642345",
  whatsapp: "https://wa.me/77054642345",
  instagram: "https://www.instagram.com/aisha_bibik/",
  instagramHandle: "@aisha_bibik",
  hours: "07:00–18:00",
  opens: "07:00",
  closes: "18:00",

  ages: "3–5",
  groupsCount: 3,
  mealsCount: 5,
  language: { kk: "Қазақ тілі", ru: "Казахский" } satisfies L10n,

  /** Точка проверена по карточке «Айша Биби К» в 2GIS (тот же адрес). */
  map: {
    firmId: "70000001055485129",
    lat: 43.425047,
    lon: 77.039416,
    zoom: 16,
    url: "https://2gis.kz/almaty/firm/70000001055485129",
    route: "https://2gis.kz/almaty/directions/points/%7C77.039416%2C43.425047%3B70000001055485129",
  },

  groups: [
    {
      id: "bobek",
      art: "teddy",
      name: "Бөбек",
      age: 3,
      level: { kk: "Орта топ", ru: "Средняя группа" },
      text: {
        kk: "Ойын, қарым-қатынас және алғашқы дағдыларды меңгеру.",
        ru: "Игры, общение и развитие базовых навыков.",
      },
    },
    {
      id: "baldyrgan",
      art: "seedling",
      name: "Балдырған",
      age: 4,
      level: { kk: "Ересек топ", ru: "Старшая группа" },
      text: {
        kk: "Сөйлеуді, ойлауды және шығармашылық қабілеттерді дамыту.",
        ru: "Развитие речи, мышления и творческих способностей.",
      },
    },
    {
      id: "balapan",
      art: "chick",
      name: "Балапан",
      age: 5,
      level: { kk: "Мектепалды топ", ru: "Предшкольная группа" },
      text: {
        kk: "Мектепке дайындық, дербестік және танымдық даму.",
        ru: "Подготовка к школе, самостоятельность и познавательное развитие.",
      },
    },
  ] satisfies { id: string; art: string; name: string; age: number; level: L10n; text: L10n }[],

  /** time и menu пока не предоставлены — впишите их, и они появятся на сайте. */
  meals: [
    { id: "breakfast", art: "porridge", name: { kk: "Таңғы ас", ru: "Завтрак" }, time: "", menu: none },
    { id: "brunch", art: "apple", name: { kk: "Екінші таңғы ас", ru: "Второй завтрак" }, time: "", menu: none },
    { id: "lunch", art: "stew", name: { kk: "Түскі ас", ru: "Обед" }, time: "", menu: none },
    { id: "snack", art: "milk", name: { kk: "Бесін ас", ru: "Полдник" }, time: "", menu: none },
    { id: "dinner", art: "salad", name: { kk: "Кешкі ас", ru: "Ужин" }, time: "", menu: none },
  ] as Meal[],

  /**
   * Правила приёма — только официально утверждённые. Пример строки:
   * { kk: "Өтініш беру", ru: "Подать заявление" }
   */
  admissionSteps: [] as L10n[],
  /** Утверждённый перечень документов для приёма. */
  admissionDocuments: [] as L10n[],
  /** Режим дня. Пример: { time: "09:00", title: { kk: "Сабақ", ru: "Занятие" } } */
  schedule: [] as { time: string; title: L10n }[],

  /**
   * Документы из облака. Пример:
   * { title: { kk: "Жарғы", ru: "Устав" }, url: "https://drive.google.com/…" }
   * Файлы PDF/Word достаточно положить в public/documents — они появятся сами.
   */
  documents: [] as DocLink[],
} as const;

export const SECTIONS = ["about", "groups", "clubs", "gallery", "parents", "documents", "contacts"] as const;
export type SectionId = (typeof SECTIONS)[number] | "home";

export const isUrl = (value: string) => /^https:\/\/\S+$/i.test(value.trim());

/** Ссылка на чат WhatsApp с готовым текстом. */
export const waLink = (text: string) => `${kindergarten.whatsapp}?text=${encodeURIComponent(text)}`;

export const map2gisEmbed = () => {
  const { lat, lon, zoom, firmId } = kindergarten.map;
  const options = { pos: { lat, lon, zoom }, opt: { city: "almaty" }, org: firmId };
  return `https://widgets.2gis.com/widget?type=firmsonmap&options=${encodeURIComponent(JSON.stringify(options))}`;
};
