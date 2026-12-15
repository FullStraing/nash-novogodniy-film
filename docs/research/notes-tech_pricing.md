# Tech stack, per-order cost and consumer pricing: a personalized AI New Year family cartoon (RU/KZ/UZ/KG), as of 15 Dec 2026

FX used throughout (mid-Dec 2026): 1 USD = 82.79 RUB (CBR, 12.12.2026) — [rko.business](https://rko.business/kursy-valyut); 1 USD = 470.41 KZT, 1 KGS = 5.38 KZT, so 1 USD ≈ 87.4 KGS (derived), NBK 15.12.2026 — [airpress.kz](https://airpress.kz/economics/kurs-valyut-na-15-dekabrya-2026); 1 USD = 12,198.58 UZS (CBU 15.12.2026) — [goto.uz](https://goto.uz/c/kurs/p/kurs-15-dekabrya-2026).

## 0. Reference case: Joshua / "Unser Weihnachtsfilm" (what is being copied)

### Takeaway
Joshua's product is a one-time-purchase gift. The customer types the story and uploads photos, gets a free movie poster before paying, and receives the film within 24h of approving the script. Prices are €39.90 / €54.90 / €59.90 for 1:30 / 2:00 / 3:00. He sells only through Meta static ads, with a Claude agent running ads and support. Revenue was about $364K in about 3.5 weeks. The ~55% profit figure is self-reported and had not been checked when these notes were written.

### Cited Findings
- On 13 Dec: €39.90 for 1:30, €54.90 for 2 min, €59.90 for 3 min, one payment. Add-ons: a song in the credits, a picture-book PDF, a letter read aloud in the film. 14-day refund after delivery. Orders placed by 22 Dec arrive by Christmas Eve. Flow: story → photos → photos become characters → free poster → film within 24h of script approval — [antheia.win summary of AI Paid Me](https://antheia.win/en/posts/joshua-weihnachtsfilm-364480-christmas-movie-ads)
- TrustMRR showed $364,480 contest revenue on 13 Dec (#1 of 7,726). $203,115 on 11 Dec. He reported 55% profit after refunds, fees and ad spend, which organizers will review after 16 Dec — [antheia.win](https://antheia.win/en/posts/joshua-weihnachtsfilm-364480-christmas-movie-ads); [Marc Lou on X](https://x.com/marclou/status/2130681625792938227)
- Built for the Higgsfield / Marc Lou hackathon (16 Nov–16 Dec). "It runs 24/7 on its own Claude account. Checks my ads every hour, scales what works, handles support" (Mac mini) — [Joshua on X](https://x.com/joshiii999)
- About 610 Meta ads, most launched 5 Dec. Hook: "see your movie poster for free". Price anchor: €54.90 "instead of €109.90". Roughly $70 per order — [Jack Malinowski on X](https://x.com/jack_startup/status/2130474040078844332)
- A swipe file of 830 ads exists, with one ad per buyer type (couples, kids, grandparents, dog…) and emotional "tears" hooks — [paulvibe.com](https://paulvibe.com/joshua/swipe-file)
- Third-party estimates of generation cost: Gemini Omni Flash 1.2 at 720p ≈ $4.17–4.20 per minute; Seedance 2.5 at 720p ≈ $13.86–14 per minute — [Rubel on X](https://x.com/builtwithrubel/status/2130856045514047812); [LinkedIn post](https://linkedin.com/posts/andriykulak_a-guy-named-joshua-just-did-103k-in-a-few-activity-7536527996422336512-mEsT)
- Counter-example: a competitor selling a simpler $9 photo-to-Christmas-video spent >$1,000 and made back about $16 — [theweeklymoneymove](https://theweeklymoneymove.com/p/same-idea-different-price-christmas-movie)

### Inferences
- Joshua's actual model choice is not public. The "$4/min" Omni Flash figure is an outside guess. The 55% margin against a ~$70 order means about $31 of total cost per order (ads + COGS + fees + refunds).
- A low price ($9) failed against a $40–70 price. In this product a higher, emotional price plus the free-poster hook worked better than cheapness.

### Gaps
- His exact models, retry rates, QA process and per-order COGS were not published.

## 1. AI video and image APIs for consistent characters from user photos: prices and access from KG/RU

### Takeaway
Late-2026 720p video costs about $0.03–0.47 per second, depending on model and host. For this product the realistic workhorses are Kling 3.0 / 4.0, Gemini Omni Flash 1.2, MiniMax H3, Wan 3.0, and Seedance 2.5 via the Higgsfield API. For stills and characters, Nano Banana 2.1 / 3 costs about $0.034–0.04 per image and holds 4 characters from up to 14 references. fal.ai and the Higgsfield API are the simplest aggregators. A Kyrgyz foreign-currency Visa or Mastercard generally works. Russian cards do not. Some services (ElevenLabs, Seedance) block Russian IPs, so the operator should run the pipeline from Kyrgyzstan.

### Cited Findings: video models (USD per output second)
- **Kling 4.0** (released 28 Sep 2026): on fal, $0.157/s at 720p and $0.235/s at 1080p. Clips of 3–30 s, up to 15 references. Failed requests (5xx) are not billed — [fal Kling API guide](https://fal.ai/learn/tools/kling-api); [fal Kling 4 vs 3](https://fal.ai/learn/devs/kling-4-0-vs-kling-3-0). Kling's own preview price is $0.14 at 720p and $0.21 at 1080p — [kitcut.ai](https://kitcut.ai/blog/ai-video-generator-pricing)
- **Kling 3.0 Pro**: $0.112/s with audio off, $0.168/s with audio on, at 1080p. **Kling O3 Pro**: $0.112 / $0.14. Kling 3.0 Pro "keeps one face consistent through elements" — [fal Kling 4 vs 3](https://fal.ai/learn/devs/kling-4-0-vs-kling-3-0); [fal photoshoot guide](https://fal.ai/learn/tools/ai-image-to-video-generators-for-photoshoots). Kling Standard without sound is $0.084/s on Kling, fal and WaveSpeed; Replicate charges double ($0.168) — [dev.to price comparison, Nov 2026](https://dev.to/alex_uberllm/seedance-kling-and-veo-31-api-prices-per-second-compared-across-6-sellers-november-2026-287o)
- **Seedance 2.0 / 2.5** (ByteDance): fal Seedance 2.0 costs $0.3034/s at 720p and $0.682/s at 1080p. BytePlus direct costs $0.15/s and $0.37/s. Seedance 2.5 costs about $0.23/s at 720p on BytePlus and about $0.47/s on fal's US endpoint — [clipcost.site](https://clipcost.site/fal-vs-replicate-vs-direct-api); [fal I2V generators](https://fal.ai/learn/tools/ai-image-to-video-generators). Seedance 2.0 ranks top on the Artificial Analysis I2V leaderboard — [fal best I2V APIs](https://fal.ai/learn/tools/best-image-to-video-apis-2026)
- **Veo 3.1** (Google): $0.40/s with audio, $0.20/s silent. Fast tier $0.10–0.15/s. Lite tier $0.03–0.05/s at 720p. Veo 3.1 left the Gemini API on 22 Oct 2026, and fal was deprecating it on 17 Nov. Veo carries a SynthID watermark that cannot be removed — [kitcut.ai](https://kitcut.ai/blog/ai-video-generator-pricing); [dev.to](https://dev.to/alex_uberllm/seedance-kling-and-veo-31-api-prices-per-second-compared-across-6-sellers-november-2026-287o); [clipcost.site](https://clipcost.site/fal-vs-replicate-vs-direct-api)
- **Gemini Omni Flash 1.2**: $0.0819/s at 720p, $0.1229/s at 1080p, plus input tokens at $1.50 per million — [fal photoshoot guide](https://fal.ai/learn/tools/ai-image-to-video-generators-for-photoshoots)
- **MiniMax / Hailuo H3**: H3 Max $0.08/s at 768p and $0.16/s at 1080p. H3 Max Turbo $0.04/s at 768p and $0.08/s at 1080p — [fal fastest models](https://fal.ai/learn/tools/fastest-ai-video-generation-models); [fal I2V generators](https://fal.ai/learn/tools/ai-image-to-video-generators)
- **Others**: Wan 3.0 Prime $0.14/s at 720p on fal. Grok Imagine 1.5 $0.14/s at 720p. Happy Horse 1.1 $0.14/s at 720p (lip-sync in 7 languages). PixVerse v6 about $0.06/s. LTX-2.5 Fast $0.09/s at 720p — [fal photoshoot guide](https://fal.ai/learn/tools/ai-image-to-video-generators-for-photoshoots); [inferencehub](https://inferencehub.org/blog/cheapest-video-generation-api-2026)
- **Cost per finished minute, assuming 3× generation** (180 s generated per 60 s used): Kling 4.0 720p ≈ $28; Veo 3.1 Fast with audio ≈ $27; Wan 3.0 720p ≈ $13; Veo 3.1 Lite ≈ $9; MiniMax H3 768p via KIE ≈ $7 — [inferencehub](https://inferencehub.org/blog/cheapest-video-generation-api-2026)
- **Runway**: Gen-4.5 video costs 12 credits per second. Plans are Standard $15 / 625 credits, Pro $35 / 2,250, Max $95 / 9,500 — [Higgsfield vs Runway](https://higgsfield.ai/blog/higgsfield-soul-id-vs-runway-references)
- **Pika**: no current pricing found in this session.

### Cited Findings: Higgsfield
- **Higgsfield API** launched 16 Sep 2026. Prepaid USD, $5 minimum top-up, funds expire after 1 year, failed generations are free, 20 concurrent requests per key. Launch rates: Kling 2.6 $0.07/s, Seedance 2.5 $0.0738/s, Kling 3.0 $0.112/s, MiniMax H3 $0.13/s, Wan 3.0 $0.20/s, Soul 2 image $0.0032. Training a Soul ID via the API costs $2.50 per request — [makeinfluencer.ai](https://makeinfluencer.ai/guides/higgsfield-pricing-explained); [Higgsfield API blog](https://higgsfield.ai/blog/higgsfield-api); [Higgsfield n8n/Make blog](https://higgsfield.ai/blog/automate-ai-video-n8n-make)
- A later catalog snapshot lists Seedance 2.5 at $0.1177/s, Kling 4.0 at $0.1257/s, Kling 4.0 Flash at $0.063/s and Wan 3.0 at $0.0375/s, with no resolution stated. SDKs for Python and Node, a CLI, and an MCP server at mcp.higgsfield.ai (connects to Claude) — [vanja.io](https://vanja.io/higgsfield-ai). **Conflict:** this Wan 3.0 rate ($0.0375) differs from the launch table ($0.20), and the Seedance 2.5 rate differs too. Check the live console.
- Soul ID trains one person's face from 20–80 photos and costs 25 credits. Customers will not upload 20–80 photos, so reference-image methods (Nano Banana / Kling elements) suit this product better — [Higgsfield Soul ID vs Runway](https://higgsfield.ai/blog/higgsfield-soul-id-vs-runway-references)
- App plans: Starter $15/mo, Plus $49/mo ($39 billed yearly), Ultra $129/mo ($99 yearly). $1 = 20 credits. Higgsfield's own worked example (one avatar, two 5-second talking clips, 3 retries) cost about $19.66 — [Higgsfield n8n blog](https://higgsfield.ai/blog/automate-ai-video-n8n-make); [Higgsfield avatar guide](https://higgsfield.ai/blog/how-to-make-ai-avatar-2026)

### Cited Findings: image models (character sheets, keyframes, the free poster)
- **Nano Banana 2.1 / 3** (Gemini API): $0.0336 per 1K image, $0.0504 per 2K, $0.113 per 4K. Batch mode halves the price. Up to 14 references, consistency for 4 characters and 10 objects — [toolcolumn](https://toolcolumn.com/learn/nano-banana-3-vs-nano-banana-pro). On fal, Nano Banana 2.1 costs $0.0396 per 1K and an edit with one reference adds about $0.002 — [fal Nano Banana 2.1](https://fal.ai/nano-banana-2.1)
- **Nano Banana Pro**: $0.134 per 1K/2K image on Google, $0.15 on fal. Consistency for up to 5 people. Pro is being retired from Google Flow on 22 Dec — [fal docs](https://fal.ai/docs/model-api-reference/image-generation-api/nano-banana-pro); [toolcolumn](https://toolcolumn.com/learn/nano-banana-3-vs-nano-banana-pro)
- Cheaper resellers: BeatAPI charges a flat $0.016 per 1K image for Nano Banana 2.1, with references free. LaoZhang charges $0.055 for Nano Banana 2 — [beatapi.io](https://beatapi.io/blog/nano-banana-2-1-api-pricing); [laozhang](https://docs.laozhang.ai/en/api-capabilities/nano-banana2-image). These are lesser-known third parties, so reliability is unverified.

### Cited Findings: access and payment from Russia / Kyrgyzstan
- fal.ai accepts only foreign cards, not Russian ones. Billing is prepaid credits — [payment.habr.com](https://payment.habr.com/fal-ai); [polza.ai](https://polza.ai/alternatives/fal)
- Russian ruble resellers: **Polza.ai** sells Kling 3.0 Pro at 12 ₽/s (silent) or 18 ₽/s (audio) and Nano Banana Pro at 13.5 ₽ per image, payable by Russian card, SBP or invoice. **kie.ai** and **GenAPI** also take rubles — [polza.ai](https://polza.ai/alternatives/fal); [iiceh.ru](https://iiceh.ru/neyroseti/oplatit-podpisku-iz-rossii)
- Tested on 25 Nov 2026: Kling, Suno and Udio open directly from Russian IPs, but payment needs a foreign card. **ElevenLabs is closed to Russian IPs.** **Seedance's sign-in and generation are closed to Russia.** — [aigide.me](https://aigide.me/bez-vpn)
- Kling uses Stripe, which rejects Russian-bank BINs. Cards from banks in Kazakhstan, Armenia or **Kyrgyzstan** pass — [avo.cards](https://avo.cards/blog/kak-oplatit-kling-ai-iz-rossii-2026); [habr](https://habr.com/ru/amp/publications/1086526)
- Foreign virtual cards reported to work with fal.ai, Replicate, Kling, Higgsfield, ElevenLabs, Suno, the Claude API and others — [vc.ru](https://vc.ru/money/3260766-oplata-zarubezhnyh-neyrosetej-iz-rossii)

### Inferences
- For a founder in Kyrgyzstan: open fal.ai and/or a Higgsfield API account plus a Gemini API key, pay with a Kyrgyz USD Visa or Mastercard, and keep the servers outside Russia. That avoids the IP blocks on ElevenLabs and Seedance.
- Recommended default stack: Nano Banana 2.1 / 3 for turning photos into cartoon characters and for keyframes, at about $0.04 per image. Kling 3.0 Pro (audio off), Kling 4.0 Flash, Omni Flash 1.2 or Seedance 2.5 via the Higgsfield API for image-to-video, at about $0.06–0.16/s. Avoid Veo (deprecated in the Gemini API, plus a watermark) and fal-hosted Seedance (about 2× the BytePlus price).

### Gaps
- No independent benchmark found of how well each model keeps one specific customer's face in a 3D "Pixar-like" cartoon style over a 2-minute film. Test on 5–10 sample families before launch.
- No current Pika or Hailuo-direct pricing found. The Higgsfield catalog prices conflict between sources.

## 2. Voiceover TTS (RU/KK/UZ/KY) and AI music licensing

### Takeaway
ElevenLabs Eleven v3 and v4 officially support Russian, Kazakh, Uzbek and Kyrgyz. It is the only checked vendor that covers all four, but it blocks Russian IPs and needs a foreign card. Yandex SpeechKit covers Russian, Kazakh and Uzbek (Uzbek added in 2026) at negligible cost and takes Russian payment, but has **no Kyrgyz**. Narration costs well under $1 per film with either vendor. Suno paid plans give commercial rights only to songs downloaded within monthly caps (Pro 20, Premier 60, Platinum 120). So build a pre-made music library per language and mood rather than a new song per order.

### Cited Findings
- ElevenLabs Eleven v4: 90+ languages including Kazakh (kk), Kyrgyz (ky), Uzbek (uz) and Russian (ru). Eleven v3: 70+ languages including Kazakh, Kirghiz and Uzbek. Multilingual v2 covers only 29 languages; it has Russian but not KK/UZ/KY — [ElevenLabs models docs](https://elevenlabs.io/docs/overview/models?fresh=v4); [ElevenLabs language FAQ](https://elevenlabs.io/docs/help-center/other/what-languages-do-you-support)
- For newly added languages, ElevenLabs recommended recording an Instant Voice Clone in the target language, because Voice Library voices for them came later (v3 launch, 2025, older info) — [ElevenLabs LinkedIn](https://linkedin.com/posts/elevenlabs_eleven-v3-now-supports-text-to-speech-in-activity-7339325257104715778-JkSp)
- ElevenLabs plans: Free has no commercial license. Starter $6 (30k credits ≈ 30 min, commercial license). Creator $22 (121k ≈ 120 min). Pro $99 (600k). ElevenLabs does not accept Russian cards — [habr](https://habr.com/ru/articles/1107180)
- Yandex SpeechKit TTS: API v3 costs 0.1626 ₽ per request of up to 250 characters (LiveTTS 0.25 ₽); API v1 costs 1,342 ₽ per 1M characters. Voices exist for Kazakh (amira, madi, saule, zhanar) and Uzbek. No Kyrgyz is listed. Payable by Russian card or SBP, no VPN needed — [sevenrelay.tech](https://sevenrelay.tech/blog/yandex-speechkit); [Yandex Cloud voices](https://yandex.cloud/ru-kz/docs/speechkit/tts/voices); [vladimir-izhmukov blog](https://blog.vladimir-izhmukov.ru/guides/yandex-speechkit). The Kazakhstan region of Yandex Cloud charges 1.077 ₸ per v3 request — [Yandex Cloud pricing](https://yandex.cloud/ru-kz/docs/speechkit/pricing)
- Suno (Terms effective 3 Sep 2026, after the downloads-policy change): commercial use only for songs **downloaded** on a paid plan within the allowance. Pro $10/mo (20 downloads), Premier $30/mo (60), Platinum $120/mo (120). Rights are perpetual after download. Free-plan songs are non-commercial. Remixes are non-commercial on every tier. Suno does not warrant that copyright exists. Watermarks and metadata must not be removed — [yallemedia](https://yallemedia.com/suno-download-limits-explained); [soundverse](https://soundverse.ai/blog/article/can-i-use-suno-songs-commercially); [Suno blog](https://suno.com/blog/suno-updates-tos)
- Premier subscribers reportedly have no download limit inside Suno Studio. Extra downloads can be bought, but pack prices are not published — [askaiforit](https://askaiforit.com/blog/suno-vs-udio); [mubert](https://mubert.com/blog/suno-commercial-use-plans-downloads)
- Suno is reachable from Russia, but payment needs a foreign card — [aigide.me](https://aigide.me/bez-vpn)

### Inferences
- A 1.5–2 min narration is roughly 1,500–2,200 characters. Cost: ElevenLabs Creator about $0.3–0.5 including retakes; Yandex about 1–2 ₽.
- Kyrgyz narration requires ElevenLabs (or a local vendor). A native speaker should review Kyrgyz, Kazakh and Uzbek quality, since these are low-resource languages.
- Music: on Premier ($30), make about 40–60 tracks (New Year themes per language and mood), giving each track roughly $0.50 of commercial-use cost. For a paid "personal song with names" add-on, budget 1 Suno download per order. The cap (60–120 per month plus paid extras) limits scale, so price the add-on high.

### Gaps
- No pricing or quality data found for local Kyrgyz TTS (e.g., Ulut Soft) or Uzbek TTS (e.g., Aisha, Muxlisa). No independent quality test of ElevenLabs Kyrgyz.

## 3. Estimated cost per finished film, templating, and QA time

### Takeaway
For a 90-second base film, AI cost (COGS) runs about **$7–10** for a heavily templated version, about **$15–20** for a fully generated version on mid-price models, and **$30–40** on premium Kling 4.0 at 720p. Each of these assumes about 2× retries. Images, TTS, music and LLM add only about $1–3. Templating the non-face shots (sleigh, snowy city, Ded Moroz, fireworks) and generating only the family close-ups is the main cost lever.

### Cited Findings (inputs)
- Per-second rates and the 3×-generation finished-minute math are as in §1 — [inferencehub](https://inferencehub.org/blog/cheapest-video-generation-api-2026)
- fal does not bill failed 5xx requests. The Higgsfield API refunds failed generations — [fal Kling API](https://fal.ai/learn/tools/kling-api); [makeinfluencer.ai](https://makeinfluencer.ai/guides/higgsfield-pricing-explained)
- Nano Banana 2.1 / 3 costs about $0.034–0.04 per 1K image — [toolcolumn](https://toolcolumn.com/learn/nano-banana-3-vs-nano-banana-pro)
- Russian competitors already sell heavily templated products: a 4-minute fairy tale with Ded Moroz saying the child's name and the child's photos in a "magic book", from 290 ₽, ready in about 1 hour — [ai-moroz.ru](https://ai-moroz.ru); a "Lost Magic" cartoon with the child's name and photo from 1,290 ₽ — [novogodnee-priklyuchenie.ru](https://novogodnee-priklyuchenie.ru/digital)

### Inferences (worked estimate; my arithmetic, not sourced)
| Line item (90 s film, 720p) | Templated ("Template+") | Full-gen mid | Full-gen premium |
|---|---|---|---|
| Video seconds generated per order | ~35 s personalized × 2 retries = 70 s (other ~55 s reused) | 90 s × 2 = 180 s | 180 s |
| Rate | ~$0.08/s (Omni Flash 720p / H3 Max 1080p / Kling 3.0 silent ~$0.11) | ~$0.08/s | $0.157/s (Kling 4.0 720p) |
| Video cost | ≈ $5.6–7.8 | ≈ $14.4 | ≈ $28.3 |
| Character sheet + ~12–15 keyframes × 2 (Nano Banana 2.1) | ≈ $1.0 | ≈ $1.2 | ≈ $1.2 (or ≈ $4 on Pro) |
| Free poster (also made for non-buyers) | $0.04–0.15 per lead | same | same |
| TTS + music + LLM script | ≈ $0.5–1 | ≈ $0.5–1 | ≈ $0.5–1 |
| **COGS per film** | **≈ $7–10** | **≈ $16–17** | **≈ $30–34** |
- A 2-minute tier adds about 33% of the video cost. A 3-minute tier adds about 100%.
- Free-poster cost per **sale**: at 20–30% poster-to-purchase, about $0.15–0.75 per sale (Nano Banana 2.1, 1–4 variants). This is negligible.
- What to pre-template: (1) 6–10 fixed storylines per language and culture (e.g., Ded Moroz / Ayaz Ata / Qor bobo; a snowy Bishkek, Almaty or Tashkent night; dastarkhan + yolka; sleigh ride; fireworks). (2) Generic establishing shots, transitions, title and credits, pre-rendered once. (3) Music library. (4) A script template where an LLM only fills in names, facts and dedication. (5) Personalized shots are limited to 6–10 close-ups that need the family's faces.
- Payment-processor fees (3–10%, see §4) are likely to exceed the TTS and music cost combined.
- **Human QA time (estimate, no source found):** about 10–20 min per order to check likeness, artifacts, name pronunciation in the TTS, and the final render. It is higher for KK/UZ/KY narration without a native checker. One operator can QA roughly 25–40 films per day.
- Joshua promises 24h delivery. Model queue times run about 90 s median (Veo on Replicate) to about 4–5 min per Seedance clip — [kitcut.ai](https://kitcut.ai/blog/ai-video-generator-pricing); [fal I2V](https://fal.ai/learn/tools/ai-image-to-video-generators). fal starts at 2 concurrent requests, rising automatically to 40 as you buy credits — [kitcut.ai](https://kitcut.ai/blog/ai-video-generator-pricing). Higgsfield allows 20 concurrent per key — [makeinfluencer.ai](https://makeinfluencer.ai/guides/higgsfield-pricing-explained). Throughput is a concurrency problem, not a cost problem. Top up fal early to unlock concurrency before the 25–31 Dec peak.

### Gaps
- No public data on real-world retry rates for face consistency in cartoon style. The 2× factor is an assumption. inferencehub uses 3×.

## 4. Fastest build: site, order flow, payments, Claude automation

### Takeaway
The fastest path is a landing page (Tilda or a Claude-generated Next.js page on Vercel) plus a multi-step form: story, photos, language, tier. Then auto-generate the free poster, take payment, run a queue worker that calls the image, video, TTS and music APIs, put a human QA gate, and deliver by email or Telegram. Telegram works well for delivery and support. But Telegram's rules require Stars for digital goods sold inside bots, so take payment via a link to a payment page. Payments are the hardest part across 4 countries.

### Cited Findings
- Telegram bots: physical goods and services can use payment providers such as ЮKassa. **Digital goods inside Telegram must be sold for Stars.** Payment by link (card or SBP) works on any device — [noltis.ru](https://noltis.ru/blog/priem-oplat-telegram-bot-2026); [kodstudio.ru](https://kodstudio.ru/blog/telegram-bot-payments); [novo.kg](https://novo.kg/blog/online-payments)
- ЮKassa card fee is 2.8% plus 1% for receipts. Agency builds of a payment bot cost 90–150K ₽ and take 2–3 weeks. Too slow; build it yourself with Claude — [noltis.ru](https://noltis.ru/blog/priem-oplat-telegram-bot-2026)
- **Prodamus** accepts foreign payments in RUB, USD, EUR and KZT at a **10% fee (minimum 100 ₽)**, with built-in fiscalization. It also offers installments for Kazakhstan, Belarus and Kyrgyzstan — [Prodamus help](https://help.prodamus.ru/promokod)
- Robokassa: cards 3.3–3.9%, SBP 2.3–2.7% (promo terms) — [vc.ru](https://vc.ru/services/3306213-kak-prinimat-oplatu-v-telegram)
- Russian acquiring requires Russian legal status (ИП / ООО / самозанятый). ЮKassa has a guide for cross-border payments from Kyrgyzstan into Russia — [yookassa.ru](https://yookassa.ru/recipes/start-biznesa/kak-prinyat-oplatu-iz-kirgizii)
- Kyrgyzstan: bank internet-acquiring (MBank, DemirBank, Optima, KICB) at 1.8–2.8%, requiring an ОсОО or ИП. Aggregators (Freedom Pay / PayBox.money, Click.kg) at 2.5–3.5% cover Visa, Mastercard, Elcart, MBank and O!Dengi — [llamatech.site](https://llamatech.site/blog/kak-podklyuchit-mbank-odengi-elcart)
- Paydex-type gateways accept SBP and Russian cards without an ИП, paying out in USDT or RUB. This is a grey-zone option — [paydex.pro](https://paydex.pro/blog/priem-platezhey-v-telegram-bote)
- Joshua runs a Claude agent on a Mac mini 24/7 for hourly ad checks and scaling plus customer support — [Joshua on X](https://x.com/joshiii999). Higgsfield offers an MCP server and agent skills (Claude-compatible). fal exposes JS and Python clients — [vanja.io](https://vanja.io/higgsfield-ai); [fal Kling API](https://fal.ai/learn/tools/kling-api)

### Inferences
- Suggested 3–5 day build: Day 1, landing page and form (Next.js + Supabase storage, or Tilda + Zapier/Make), plus poster generation via Nano Banana. Day 2, payment links (KG: Freedom Pay or PayBox; KZ: Freedom Pay and possibly Kaspi; RU: Prodamus or a Russian-entity partner; UZ: see gaps). Day 3, pipeline worker: an LLM writes the script and shot list in the chosen language, then Nano Banana keyframes, Kling/Omni image-to-video, ElevenLabs/Yandex TTS, music from the library, and ffmpeg assembly with subtitles. Day 4, an admin QA page plus delivery by email or a Telegram bot (delivery only, no in-bot sale). Day 5, ads and creatives.
- Claude agent roles: script and shot-list writing in 4 languages, prompt generation per shot, automatic triage of artifacts (vision check before human QA), support replies in Telegram, and Meta / Telegram ad monitoring.

### Gaps
- Kaspi Pay merchant onboarding for a Kyrgyz seller, and Uzbek Payme/Click for non-residents, were not verified. Telegram Ads in Uzbekistan can be paid in UZS via Click or Payme through a reseller — [telegrad.uz](https://telegrad.uz/blog/telegram-reklama-vs-instagram-uzbekistan.html) — but merchant acceptance for a foreign seller was not checked.
- How the Russian legal requirement for 54-ФЗ receipts and the 152-ФЗ personal-data / cross-border rules for customer photos apply to a Kyrgyz seller was not researched. Flag for the legal researcher.

## 5. Pricing: local comparables, purchasing power, recommended tiers and margins

### Takeaway
The Russian market already has many cheap templated AI Ded Moroz greetings at 290–1,990 ₽ ($3.5–24), with custom or human work from 4,500 ₽ ($54). Average New Year gift budgets are about 11–16K ₽ per person or family in Russia. Uzbekistan and Kyrgyzstan have much lower incomes (average wage about $600 and $640, with lower medians). Recommended positioning is a premium "family film" clearly above template greetings but well below Joshua's EU prices:
- Russia ≈ $18–42
- Kazakhstan ≈ $21–42
- Uzbekistan / Kyrgyzstan ≈ $14–35

At these prices the product only works with templated COGS (about $7–10) and CPAs under about $10–12.

### Cited Findings: comparables (Russia, Dec 2026)
- pozdravus.ru AI Ded Moroz video with voice: 690 ₽ for one, 1,790 ₽ for three — [pozdravus.ru](https://pozdravus.ru/ded-moroz)
- ai-moroz.ru: from 290 ₽, 4-minute fairy tale with name and photos, usually ready within 1 hour — [ai-moroz.ru](https://ai-moroz.ru)
- pozdravlenie.store: 490 ₽ basic, 990 ₽ with the child's photo — [pozdravlenie.store](https://pozdravlenie.store/ceny)
- ii-photo.ru: 490 ₽ or 420 Telegram Stars, about 4 min generation, 20–30 s video — [ii-photo.ru](https://ii-photo.ru/ded-moroz-pozdravlenie)
- dedmoroznasvyazi.ru: 990 ₽ (letter reading), 1,990 ₽ with photo, delivered in 48h — [dedmoroznasvyazi.ru](https://dedmoroznasvyazi.ru)
- lepilovanimation.ru: 990 ₽ for 15 s of Ded Moroz in your own room, paid via Mir card or SBP — [lepilovanimation.ru](https://lepilovanimation.ru)
- novogodnee-priklyuchenie.ru personal cartoon: from 1,290 ₽ for one child, more for 2–3 children — [novogodnee-priklyuchenie.ru](https://novogodnee-priklyuchenie.ru/digital)
- Classic VideoDedMoroz (7–9 min, template): from 990–1,690 ₽ — [video-pozdravlenie-deda-moroza.ru](https://video-pozdravlenie-deda-moroza.ru); videopodarok24.ru from 749 ₽ — [videopodarok24.ru](https://videopodarok24.ru)
- xuxu.ru custom video from Ded Moroz: from 4,500 ₽ — [xuxu.ru](https://xuxu.ru/new-year/videopozdravlenie-ot-deda-moroza)

### Cited Findings: budgets and purchasing power
- **Russia:** Avito (10K respondents, Nov 2026) found an average gift budget of 11K ₽. 17% plan under 3K ₽; 23% 3–5K; 26% 5–10K; 16% 10–15K; 10% 15–30K; 7% over 30K. 20% plan to give gift certificates — [rb.ru](https://rb.ru/news/rossiyane-planiruyut-potratit-na-novogodnie-podarki-v-srednem-11-tys-90-pokupatelej-orientiruyutsya-na-skidki). Sunlight found 45K ₽ per family for New Year in total, 16K ₽ of it on gifts; Moscow 58K ₽ total — [rb.ru](https://rb.ru/news/rossiyane-gotovy-potratit-na-novyj-god-v-srednem-45-tys-na-semyu-tret-byudzheta-zajmut-podarki). National Lottery: 58% spend up to 10K ₽; 34% spend most on gifts for children — [RIA](https://ria.ru/20261213/rossijane-2138071317.html). Auchan: 38% spend up to 1K ₽ per gift, 33% up to 3K ₽ — [RIA](https://ria.ru/20261209/opros-2137145103.html). 43% would dress up or decorate specifically for social-media content — [rb.ru](https://rb.ru/news/rossiyane-gotovy-potratit-na-novyj-god-v-srednem-45-tys-na-semyu-tret-byudzheta-zajmut-podarki)
- **Kazakhstan:** Visa / Morning Consult (n=513, Sep–Oct 2026): 46% will spend the same as last year, 27% more; 94% adjusted habits because of rising costs; 61% will buy gifts online; 72% open to AI for gift choice — [standard.kz](https://standard.kz/ru/post/2026_12_bolee-70-kazaxstancev-gotovy-doverit-ii-vybor-novogodnix-podarkov-335). New Year is the costliest holiday in total gift spend for 27% of respondents — [kursiv.media](https://kz.kursiv.media/2026-12-15/chnv-samye-dorogie-podarki-kazahstanczy-daryat-ne-na-novyi-god-a-na-drugie-prazdniki). Average corporate gift-card value is 14,530 ₸ (≈ $31) — [zakon.kz](https://zakon.kz/press-relizy/6540789-na-95-vyrosli-prodazhi-podarochnykh-kart-zolotogo-yabloka-dlya-biznesa-k-novomu-godu). An Interfax figure of 15,240 ₸ per person for gifts is **outdated** (it compares with 2015 and uses an exchange rate of 336 ₸/$) — [interfax.kz](https://interfax.kz/?int_id=21&lang=rus&news_id=43317)
- **Uzbekistan:** average nominal wage 7.27M UZS (≈ $596) for Jan–Sep 2026; median 4.17M UZS (≈ $342); Tashkent median 6.79M — [kun.uz](https://kun.uz/en/news/2026/10/27/uzbekistans-average-monthly-wage-rises-18-to-uzs-727-million-while-median-pay-stands-at-uzs-417-million-58203); [tezkun.uz](https://tezkun.uz/en/economy/2026/10/27/average-salary-in-uzbekistan-for-9-months-of-651)
- **Kyrgyzstan:** average wage 56,273 KGS (≈ $644) for Jan–Oct 2026, up about 30% year on year. Per-capita monetary income is only 13,466 KGS per month (≈ $154) — [24.kg](https://24.kg/en/article/average-monthly-salary-in-kyrgyzstan-rises-to-56273-soms); [24.kg](https://24.kg/en/article/average-wages-rise-to-55500-soms-but-per-capita-income-remains-far-lower)

### Cited Findings: ad costs (for CPA)
- Instagram in Kazakhstan: CPM 170–250 ₸ (≈ $0.36–0.53), CPC 80–150 ₸, lead about 3,000–3,500 ₸ (≈ $6.4–7.4) — [mosaic.kz](https://mosaic.kz/tpost/skolko-stoit-target-instagram-tiktok-kazakhstan). **Conflicting** estimates: CPM $2–5 in Kazakhstan, about 20% above Uzbekistan — [aksanov.digital](https://aksanov.digital/blog/meta-ads/skolko-stoit-reklama); e-commerce lead 500–2,500 ₸ — [tfc.kz](https://tfc.kz/blog/kak-zakazat-target-reklamu-instagram-v-kazahstane)
- Meta in Uzbekistan: average CPM about $1.03 (lowest in December at $0.76); lead-form lead $2.05–2.42 — [brandon.uz](https://brandon.uz/blog/stoimost-reklamy-meta-uzbekistan-2026). CPC $0.50 on simple objectives, up to $4 on conversion objectives — [aksanov.digital](https://aksanov.digital/blog/meta-ads/skolko-stoit-reklama)
- Kyrgyzstan B2B CPM $1.50–3.00; lead forms work better than complex sites — [munamedia](https://munamedia.me/club/5s677j7vx1-targetirovannaya-reklama-v-sng-2026-stra)
- Telegram Ads CPM: Russia €1.33–2.68, CPC €0.22–0.42; Uzbekistan €0.20; Kazakhstan €1.09 — [adsly.pro](https://adsly.pro/ru/guides/telegram-ads-cpm-by-country)
- One source estimates Instagram CPC in Russia at $0.30–2.00 and CPA $5–50 — [101digital.uz](https://101digital.uz/ru/blog/targetirovannaya-reklama-uzbekistan)

### Recommended price points (my recommendation; tiers mirror Joshua's 1:30 / 2:00 / 3:00 lengths plus an anchor "old" price)
| Country | Short ~1:00–1:30 | Standard 2:00 (hero) | Premium 3:00 + song/letter | USD equivalent |
|---|---|---|---|---|
| Russia (₽) | 1,490 | 2,490 | 3,490 | ≈ $18 / $30 / $42 |
| Kazakhstan (₸) | 9,900 | 14,900 | 19,900 | ≈ $21 / $32 / $42 |
| Uzbekistan (UZS) | 179,000 | 279,000 | 399,000 | ≈ $15 / $23 / $33 |
| Kyrgyzstan (KGS) | 1,290 | 1,990 | 2,990 | ≈ $15 / $23 / $34 |
- Rationale: 2–5× the templated Ded Moroz greetings (490–1,990 ₽) to signal "a film starring your family", while staying within the 5–15K ₽ typical Russian gift budget. Kazakhstan is priced near the corporate gift-card average (14.5K ₸). Uzbekistan and Kyrgyzstan prices are roughly 4–6% of the median monthly wage. Use an anchor "instead of 2× price", as Joshua does. Suggested add-ons: personal song with names (+490 ₽ / +2,900 ₸ / +49K UZS / +390 KGS), extra character, 4K or vertical version, picture-book PDF.
- **Margin sketch (Standard tier, Template+ COGS ≈ $8, payment fee 3.5–10%):**
  - Russia: $30 − $8 − $1–3 fees − CPA. Break-even CPA ≈ $19–21. At an assumed CPA of $10–15 (Telegram / VK; Russian CPCs €0.2–0.4 at 2–3% click-to-purchase), profit ≈ $4–11 (15–35%).
  - Kazakhstan: $32 − $8 − $1 − CPA $6–10 ≈ $13–17 (40–50%).
  - Uzbekistan: $23 − $8 − $1 − CPA $3–6 ≈ $8–11 (35–48%).
  - Kyrgyzstan: similar to Uzbekistan.
  - With **full-gen mid COGS (≈ $16–17)**, Russian and Uzbek margins fall to about 0–20%. Keep the base tiers templated and use premium models only on the 3-minute tier.

### Inferences
- Kazakhstan likely offers the best unit economics: the highest price tolerance among the 3 Central Asian markets, cheap Meta inventory, and Instagram available. Russia is the largest market, but faces stronger cheap competition, higher ad costs, payment friction for a Kyrgyz seller, and Meta platform restrictions. Russian Meta restrictions are from general knowledge, not verified in this session.
- Higher AOV through add-ons and multi-recipient bundles ("film for grandparents + parents") matters more than the base price for absorbing CPA.

### Gaps
- No direct 2026 surveys found for average New Year gift spend in Uzbekistan or Kyrgyzstan, nor reliable 2026 per-person spend for Kazakhstan (Interfax's figure is outdated).
- No verified CPA (cost per purchase) data for this product category in any of the 4 countries. The CPAs above are estimates from CPC and lead benchmarks plus an assumed 2–3% conversion.
- The status of Meta / Instagram advertising toward Russian audiences in Dec 2026 was not verified in this session. It is commonly understood to be legally restricted; confirm before planning RU ads.
