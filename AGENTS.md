# Правила для ИИ-агентов (читать первым)

Проект: «Наш новогодний фильм» — персональные новогодние AI-мультфильмы по фото для
Кыргызстана. Владелец пишет по-русски — отвечай по-русски, коротко и по делу.

## Перед началом работы

1. Прочитай [docs/STATUS.md](docs/STATUS.md) — что готово, какие задачи открыты.
2. Прочитай последние записи [docs/WORKLOG.md](docs/WORKLOG.md) — что делали до тебя.
3. По задаче: [docs/BUSINESS.md](docs/BUSINESS.md) (идея, конкурент, цены),
   [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) (код), [docs/CONTENT.md](docs/CONTENT.md)
   (картинки и ролики, Google Flow).
4. Если работаешь параллельно с другим агентом — возьми задачу из STATUS.md и **сразу**
   отметь в WORKLOG.md, что взял её (кто, какая задача), чтобы не делать одно и то же.

## ОБЯЗАТЕЛЬНО: записывай, что делаешь

После **каждого значимого шага** (изменил код, сгенерировал медиа, принял решение, упёрся в
блокер) допиши запись **в конец** `docs/WORKLOG.md` по формату из начала файла: дата и время
(Бишкек), кто ты, задача, что сделано (файлы), проверки, что дальше. Закрыл задачу —
обнови `docs/STATUS.md`. Журнал коммить вместе с изменениями. Без записи работа считается
не сделанной.

## Правила работы

- Next.js здесь новой версии — перед кодом читай `node_modules/next/dist/docs/` (блок ниже).
- Перед коммитом: `npm test`, `npx tsc --noEmit`, `npx eslint src`, `npm run build`.
- Коммиты: `feat: …`, `fix: …`, `docs: …`, `chore: …`. Не пушь в `main` сломанную сборку.
- Секреты только в `.env.local` (не в git). Токены, номера карт, пароли в код и доки не писать.
- Не выдумывать отзывы, число заказов, рейтинги. Не брать медиа и тексты с сайта конкурента.
- Все люди в примерах вымышленные, на сайте это должно быть написано.
- В центре примеров — семья и отношения, Аяз Ата максимум второстепенно (решение владельца).
- В видео — без речи (AI-озвучка ставит неправильные ударения).
- Не тратить деньги владельца (платные API, реклама) без его явного «да». Кредиты Flow
  бесплатные, но их 50 в день — расходовать по списку из STATUS.md.
- Неизменяемые данные (immutability), маленькие файлы, валидация ввода через zod.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
