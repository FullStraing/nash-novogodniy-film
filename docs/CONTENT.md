# Примеры для сайта: как делаются картинки и ролики

Все люди в примерах **вымышленные** (сгенерированы), на сайте это написано. Использовать
медиа с сайта конкурента или фото реальных клиентов без письменного разрешения нельзя.

## Где лежат файлы

`public/examples/`. Пути и подписи — в `src/lib/examples.ts`. Нет файла — сайт рисует заглушку.

| Файл | Что это | Источник во Flow |
|---|---|---|
| `hero.jpg` | Главная 16:9: семья на диване смотрит себя по ТВ | Family watching TV on sofa (16:9) |
| `hero.mp4` | То же, но картинка на ТВ движется (`scripts/make-hero.sh`) | — |
| `before-1.jpg` / `after-1.jpg` | Айгерим и Бакыт: фото → каток на Ала-Тоо | Couple smiling in snowy park / Couple ice-skating under glowing… |
| `before-3.jpg` / `after-3.jpg` | Мээрим и Данияр: фото на кухне → балкон, фейерверк | Couple laughing in apartment kitchen / Couple celebrating New Year |
| `before-4.jpg` / `after-4.jpg` | Мама и Алина: селфи → лепят боорсоки | Mother and daughter hugging / Mother and daughter baking boorsok |
| `before-5.jpg` / `after-5.jpg` | Семья Асановых: у дастархана → бенгальские огни во дворе | Family posing at festive table / Family holding sparklers in snow |
| `after-2.jpg` | Бабушка и Аяз Ата в юрте (только в ленте кадров) | Grandmother receiving gift from man |
| `film-5.mp4/.jpg` | Ролик: пара на балконе, 8 с, без речи | Man hugging woman on balcony (Veo 3.1 Lite) |
| `film-2.mp4/.jpg` | Ролик: пара на катке, 8 с | (старый ролик) |
| `film-6.jpg`, `film-7.jpg` | Обложки будущих роликов (мама+дочь, вся семья). **Видео ещё нет** | — |
| `still-1..6.jpg` | Лента кадров 4:3 (вырезаны из after-картинок) | — |

## Google Flow (flow.google.com) — основной бесплатный инструмент

- Вход в аккаунт Google делает **владелец** сам. Проект во Flow: «Dec 15 - 14:15».
- **Картинки** (Nano Banana 3) — **0 кредитов**, можно сколько угодно.
- **Видео**: 50 кредитов в день, обновляются ежедневно в **14:16** по местному времени.
  Veo 3.1 Lite 720p 8 с = 10 кредитов (лучшее качество); Omni 1.2 Flash 360p 8 с = 8 кредитов.
  Одновременно идут ~2 генерации; если отправить больше, промпты теряются.
- **Режим «Frames»**: стартовый кадр = готовая мультяшная картинка → ролик сохраняет лица.
- **Фото как референс** («+» → выбрать картинку) → мультяшная версия узнаваема.
- Промпты с **маленькими детьми молча отклоняются** — писать подростков/взрослых.
- **Скачать файл может только владелец** (⋮ → Download, сохраняет в ~/Downloads). Прямые
  ссылки `flow.google.com/asb/...` требуют авторизации (curl → 403), fetch из страницы
  заблокирован. Схема работы: ИИ генерирует → владелец сохраняет → ИИ раскладывает.

### Правила промптов

- Стиль: «Warm, high-quality 3D animated family-feature style … candle-warm golden light,
  festive Kyrgyz red and gold palette. No text or logos.»
- Для фото «до»: «Realistic smartphone photo … candid everyday photo».
- Для «после»: «Turn the people in the attached photo into … characters that stay clearly
  recognisable: same faces, hair, clothes, skin tones».
- **Для видео — без речи:** «No dialogue, no speech, no voice-over, no singing; only soft warm
  orchestral music…». Причина: AI-озвучка на русском ставит неправильные ударения в именах
  (жалоба владельца). Голос, если нужен, делать отдельно и проверять на слух.
- В центре — семья и отношения, Аяз Ата — максимум второстепенно.

### Промпты, которыми сделаны текущие примеры

Пара на балконе (картинка, референс — фото пары на кухне):
> Vertical shot. Turn the couple in the attached photo into warm, high-quality 3D animated
> family-feature characters that stay clearly recognisable … A romantic New Year's Eve moment on
> the balcony of their Bishkek apartment at midnight: he wraps a warm blanket around her
> shoulders, she holds a sparkler, they look into each other's eyes and smile, fireworks burst
> over the city lights and the snowy Ala-Too mountains…

Видео из неё (Frames, Veo 3.1 Lite, 9:16):
> Smooth, cinematic 3D animated family-feature scene, high quality character animation. On their
> balcony at midnight the man gently wraps the blanket tighter around the woman's shoulders and
> hugs her from behind; she turns her head to him, laughs softly … No dialogue, no speech…

Мама и дочь: «…bake boorsok together and laugh, the daughter playfully dabs a little flour on her
mother's nose…». Семья: «…stand together in the snowy courtyard of their home, holding
sparklers and hugging, … fireworks bursting above the roofs and the snowy mountains…».

## Обработка файлов (ffmpeg)

```bash
# ролик: сжать для сайта
ffmpeg -i in.mp4 -c:v libx264 -crf 25 -preset slow -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart film-N.mp4
ffmpeg -ss 1 -i film-N.mp4 -frames:v 1 -q:v 3 film-N.jpg          # обложка
# фото «до» → квадрат для полароида (0.45 = где по высоте лица)
ffmpeg -i in.jpg -vf "crop=iw:iw:0:(ih-iw)*0.45,scale=600:600" -q:v 4 before-N.jpg
# «после» → 4:5
ffmpeg -i in.jpg -vf "crop=iw:iw*5/4:0:(ih-iw*5/4)*0.5,scale=800:-2" -q:v 4 after-N.jpg
# кадр ленты 4:3
ffmpeg -i in.jpg -vf "crop=iw:iw*3/4:0:(ih-iw*3/4)*0.5,scale=960:720" -q:v 4 still-N.jpg
```

`scripts/make-hero.sh [clip.mp4]` — собирает `hero.mp4`: подставляет ролик в экран телевизора
по 4 углам (заданы в начале скрипта для текущего `hero.jpg`), без аргумента — медленный наезд
на то, что уже на экране. **Если меняется `hero.jpg`, углы надо измерить заново.**

## Другие способы генерации

- `npm run demos` (`scripts/make-demos.mjs`) — через Gemini API (Interactions API,
  `gemini-omni-1.2-flash`, ~$0.07/с). Нужен платный ключ в `.env.local`. **Ключа пока нет.**
  Veo в Gemini API отключён 22.10.2026.
- `scripts/make-demos-local.mjs` — локально на Mac владельца (M5, 24 ГБ): Krea2 через mflux +
  LTX-2.3 (`~/Desktop/ai-money-video/tools`). **Проверено: слишком медленно** — за 30 минут не
  сделал даже одну картинку. Не использовать для срочных задач.
- Найденные локальные модели: ltx-2.3-mlx-q4, gemma-3-12b-it-4bit, krea-2-turbo-mflux-q8,
  faster-whisper, HTDemucs (кэш HF, пакета demucs нет), qwen3-embedding.
