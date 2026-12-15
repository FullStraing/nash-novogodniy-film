export const RECIPIENTS = [
  {
    id: "family",
    emoji: "👨‍👩‍👧",
    title: "Всей семье",
    hint: "Главное приключение года",
  },
  { id: "kids", emoji: "🧒", title: "Ребёнку", hint: "Аяз Ата зовёт по имени" },
  { id: "mom", emoji: "💐", title: "Маме", hint: "Она точно заплачет" },
  {
    id: "grandparents",
    emoji: "👵",
    title: "Бабушке и дедушке",
    hint: "История их жизни",
  },
  {
    id: "couple",
    emoji: "💞",
    title: "Любимому человеку",
    hint: "Как всё началось",
  },
] as const;

export type RecipientId = (typeof RECIPIENTS)[number]["id"];

export const STORIES = [
  {
    id: "kindest-year",
    title: "Самый добрый год",
    text: "Аяз Ата рассказывает, за что он благодарит героев в этом году",
  },
  {
    id: "magic-trip",
    title: "Волшебное путешествие",
    text: "Герои летят на санях над ночным Бишкеком к большой ёлке",
  },
  {
    id: "first-new-year",
    title: "Первый Новый год малыша",
    text: "Самый маленький герой встречает свой первый праздник",
  },
  {
    id: "how-we-met",
    title: "Как мы встретились",
    text: "История любви: от первой встречи до этой зимы",
  },
  {
    id: "dastarkhan",
    title: "Праздник у дастархана",
    text: "Вся семья собирается вместе, а Аяз Ата приходит в гости",
  },
] as const;

export type StoryId = (typeof STORIES)[number]["id"];

export const DEFAULT_STORY: Record<RecipientId, StoryId> = {
  family: "magic-trip",
  kids: "kindest-year",
  mom: "kindest-year",
  grandparents: "dastarkhan",
  couple: "how-we-met",
};

export const LANGUAGES = [
  { id: "ru", title: "Русский" },
  { id: "ky", title: "Кыргызча" },
] as const;

export type LanguageId = (typeof LANGUAGES)[number]["id"];

export const TARIFFS = [
  {
    id: "short",
    title: "Короткий",
    duration: "1:30",
    popular: false,
    perks: ["Мультфильм 1,5 минуты", "Посвящение в титрах"],
  },
  {
    id: "standard",
    title: "Стандарт",
    duration: "2:00",
    popular: true,
    perks: ["Мультфильм 2 минуты", "Посвящение в титрах", "Озвучка Аяз Ата"],
  },
  {
    id: "premium",
    title: "Премиум",
    duration: "3:00",
    popular: false,
    perks: [
      "Мультфильм 3 минуты",
      "Песня с именами в титрах",
      "Письмо от Аяз Ата в фильме",
    ],
  },
] as const;

export type TariffId = (typeof TARIFFS)[number]["id"];

export function findTariff(id: string) {
  return TARIFFS.find((t) => t.id === id);
}

export const ids = <T extends readonly { id: string }[]>(items: T) =>
  items.map((i) => i.id) as unknown as [T[number]["id"], ...T[number]["id"][]];
