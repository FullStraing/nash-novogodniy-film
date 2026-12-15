/**
 * Example media lives in /public/examples. Every slot falls back to a drawn placeholder,
 * so the page never shows a broken image while files are missing.
 *
 * All people in the examples are fictional (generated), and the page says so.
 */

/** Family on the sofa watching their own cartoon on TV (16:9). */
export const HERO_IMAGE = "/examples/hero.jpg";
/** The same scene with the TV picture moving (scripts/make-hero.sh). */
export const HERO_VIDEO = "/examples/hero.mp4";

export const STILLS = [
  { src: "/examples/still-1.jpg", caption: "Наш первый Новый год", hue: 225 },
  { src: "/examples/still-2.jpg", caption: "Маме — с любовью", hue: 15 },
  { src: "/examples/still-3.jpg", caption: "Вся семья в сборе", hue: 200 },
  { src: "/examples/still-4.jpg", caption: "Айгерим и Бакыт", hue: 140 },
  { src: "/examples/still-5.jpg", caption: "Наряжаем ёлку", hue: 340 },
  { src: "/examples/still-6.jpg", caption: "Бабушке", hue: 30 },
] as const;

/** Real photo → cartoon character pairs ("Из вашего фото — герои"). */
export const BEFORE_AFTER = [
  {
    photo: "/examples/before-1.jpg",
    cartoon: "/examples/after-1.jpg",
    caption: "Айгерим и Бакыт",
  },
  {
    photo: "/examples/before-3.jpg",
    cartoon: "/examples/after-3.jpg",
    caption: "Мээрим и Данияр",
  },
  {
    photo: "/examples/before-4.jpg",
    cartoon: "/examples/after-4.jpg",
    caption: "Мама и Алина",
  },
  {
    photo: "/examples/before-5.jpg",
    cartoon: "/examples/after-5.jpg",
    caption: "Семья Асановых",
  },
] as const;

/**
 * Example films: vertical MP4 (9:16, H.264, ≤ 8 MB) plus a cover JPG. `photo` is the source
 * photo shown as a small polaroid on the card, so visitors see who the cartoon is made from.
 */
export const FILMS: readonly {
  video: string;
  cover: string;
  photo?: string;
  title: string;
  hue: number;
}[] = [
  {
    video: "/examples/film-5.mp4",
    cover: "/examples/film-5.jpg",
    photo: "/examples/before-3.jpg",
    title: "Наш первый Новый год вдвоём",
    hue: 225,
  },
  {
    video: "/examples/film-6.mp4",
    cover: "/examples/film-6.jpg",
    photo: "/examples/before-4.jpg",
    title: "Маме — с любовью",
    hue: 15,
  },
  {
    video: "/examples/film-7.mp4",
    cover: "/examples/film-7.jpg",
    photo: "/examples/before-5.jpg",
    title: "Вся семья в сборе",
    hue: 200,
  },
  {
    video: "/examples/film-2.mp4",
    cover: "/examples/film-2.jpg",
    title: "Свидание на катке",
    hue: 340,
  },
];
