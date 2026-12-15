# Как устроен сайт

## Стек

Next.js 16.5 (App Router) · React 19.3 · Tailwind v4 · motion 15 · zod 4 · vitest 5.
**Внимание:** это новая версия Next.js — перед кодом читай `node_modules/next/dist/docs/`
(см. AGENTS.md). Базы данных нет: заказы уходят в Telegram через Bot API.

## Страницы

- `/` — лендинг (`src/app/page.tsx`): PriceBar → Hero → Gallery → Films → HowItWorks →
  FromPhoto → ForWhom → Pricing → Faq → FinalCta → StickyCta.
- `/order` — мастер заказа (`src/components/order/`): StepWho (кому) → StepStory (сюжет,
  язык) → StepPhotos (фото) → StepPoster (бесплатная афиша, тариф, WhatsApp) → StepPay (QR) →
  StepDone. Ответы заполнены по умолчанию — клиент просто жмёт «ОК». Черновик хранится в
  localStorage; мастер рендерится только после гидрации (иначе mismatch).

## API (`src/app/api/`)

| Маршрут | Что делает |
|---|---|
| `POST /api/poster` | Делает афишу: Gemini image (`gemini-2.5-flash-image`, будет отключён 15.03.2027) или, без ключа, афишу из фото клиента. Дневной лимит `POSTER_DAILY_CAP`, rate limit |
| `POST /api/order` | Валидирует (zod), проверяет, что файлы — реальные картинки, считает цену `priceFor(tariff, now)` и уникальную сумму, подписывает заказ HMAC (`ORDER_SECRET`), шлёт фото и заказ в Telegram |
| `POST /api/paid` | «Я оплатил»: проверяет HMAC-токен заказа (подделка отклоняется), шлёт владельцу сообщение со ссылками WhatsApp |

## Ключевые модули (`src/lib/`)

- `pricing.ts` — график цен по датам (Бишкек UTC+6), `priceFor`, `priceState`.
- `deadline.ts` — `ORDER_DEADLINE` (29.12.2026 23:59 Бишкек).
- `catalog.ts` — получатели, сюжеты, языки, тарифы.
- `order.ts` — схема заказа и `buildOrder` (уникальная сумма).
- `messages.ts` — тексты для Telegram/WhatsApp.
- `examples.ts` — **все пути к примерам на лендинге** (картинки, ролики, подписи).
- `server/` — telegram, gemini, token (HMAC), uploads; `client/` — api, compress, pixel, useNow.
- `rate-limit.ts` — простой лимитер в памяти (первая линия защиты).

## Компоненты лендинга (`src/components/landing/`)

- `Hero.tsx` + `HeroMedia.tsx` — главный экран; видео `hero.mp4` (телевизор оживает), запасной
  вариант — картинка `hero.jpg`.
- `Films.tsx` + `FilmCard.tsx` — вертикальные ролики. Правила плеера: без звука и по кругу,
  пока на экране; вне экрана — пауза; **звук только у одного ролика**; нажатие включает звук с
  начала, повторное — выключает; уход секции с экрана выключает звук. Полароид исходного фото
  в углу (`photo` в `FILMS`).
- `FromPhoto.tsx` — пары «фото → герой» вразбивку.
- `Gallery.tsx` — красная лента кадров. `Garland.tsx` — мигающая гирлянда.
- Все медиа имеют запасной нарисованный вариант (`ExampleImage`, `Placeholders`), если файла нет.

## Переменные окружения

Смотри `.env.example`. Секреты только в `.env.local` (в git не попадает). Никогда не
коммить токены и не вставлять их в код.

## Команды

```bash
npm install
npm run dev          # http://localhost:3000 (в сессии Claude — порт 3123)
npm test             # vitest, 49 тестов
npx tsc --noEmit && npx eslint src
npm run build
```

## Безопасность (что уже сделано)

HMAC-подпись заказов, проверка сигнатуры файлов при загрузке, rate limit, дневной лимит
AI-афиш, никакой оплаты на сайте (только QR), секреты в env.
