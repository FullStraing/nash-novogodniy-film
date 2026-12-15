# Payments & legal setup for a Kyrgyz seller of personalized AI New Year videos ($10–30) to KG / KZ / UZ / RU — state as of mid-December 2026

Research date: 2026-12-15. Launch window: 15–31 Dec 2026. Many sources are SEO/vendor blogs dated 2026; official provider pages are cited where found. Items older than 2025 are flagged.

## 1. Kyrgyzstan: local acquiring / gateways / QR (onboarding time, fees, ИП vs ОсОО)

### Takeaway
Every KG card/QR acquiring option requires a registered ИП or ОсОО with a KGS settlement account in a Kyrgyz bank; no gateway accepts a private individual. Fastest realistic paths: (a) a QR/payment-link provider or MBank MKassa (QR, currently 0% promo, onboarding in hours to days), or (b) an aggregator like Freedom Pay KG / Finik for a website checkout (typically 3–7 working days incl. site compliance review). For a launch in days, a manual or semi-manual flow (MBank QR or transfer to a business account plus confirmation) is the safe fallback.

### Cited Findings
- KG acquiring falls into two groups: direct bank e-commerce acquiring (MBank E-Commerce, DemirBank, Optima, KICB) at ~1.8–2.8%, with ИП or ОсОО required; and aggregators (Freedom Pay/PayBox.money, Click.kg) that bundle Visa/MC/Элкарт/MBank/О!Деньги/MegaPay at ~2.5–3.5% — [LlamaTech, Nov 2026](https://llamatech.site/blog/kak-podklyuchit-mbank-odengi-elcart)
- Same source gives fees of ELQR dynamic QR 0.5–1.2%, MBank E-Commerce 2.0–2.5%, О!Деньги/MegaPay 2.0–3.0%, Элкарт internet acquiring 1.5–2.2%. Onboarding takes 3–7 working days (1–3 days bank security scoring, 1–2 days API/webhook integration). Documents: ОсОО/ИП registration certificate (or patent) with ИНН, KGS settlement-account certificate, director's passport, and a live site with KGS prices, privacy policy and public offer (оферта) that passes a compliance check — [LlamaTech](https://llamatech.site/blog/kak-podklyuchit-mbank-odengi-elcart) (vendor blog: treat the ranges as indicative, not tariffs)
- Freedom Pay KG requires a Kyrgyz legal entity and a Kyrgyz bank account — [helixmedia.ru](https://helixmedia.ru/product/freedom-pay-moysklad) (undated integrator page). Freedom Pay positions acquiring for both ИП and ОсОО in KG — [freedompay.kg blog](https://freedompay.kg/blog/ekvayring-dlya-ip-i-osoo-v-kyrgyzstane) (page dated 2022, content refreshed)
- Freedom Pay KG fee "~2–3%", free connection, commission only on successful transactions; methods are Visa, Mastercard, Элкарт and wallets (MegaPay, Balance, О!Деньги) — [kgaccount.com, Jun 2025](https://kgaccount.com/%D0%B8%D0%BD%D1%82%D0%B5%D1%80%D0%BD%D0%B5%D1%82-%D1%8D%D0%BA%D0%B2%D0%B0%D0%B9%D1%80%D0%B8%D0%BD%D0%B3); an integrator says "from 1.8%" — [stride.kg](https://stride.kg/services/payments)
- Freedom Pay is a Telegram payment provider (FreedomPay KG/KZ/UZ token via @BotFather), but Telegram now requires Stars for digital goods (see section 4). Card providers in Telegram are only for physical goods and offline services — [tiny-shops.com, Sep 2026](https://tiny-shops.com/ru/blog/how-to-connect-freedom-pay-telegram-shop)
- DemirBank e-commerce: setup 5,000–10,000 som, monthly fee 1,000–2,000 som, 3–4% per transaction. Other KG banks (Optima, ESB, RSK, KICB, Kompanion, Finca, Aiyl Bank) mostly charge no setup or monthly fee and 2–4% per transaction — [kgaccount.com](https://kgaccount.com/%D0%B8%D0%BD%D1%82%D0%B5%D1%80%D0%BD%D0%B5%D1%82-%D1%8D%D0%BA%D0%B2%D0%B0%D0%B9%D1%80%D0%B8%D0%BD%D0%B3) (2025, possibly dated)
- Finik (finik.kg) offers Visa acquiring "without multi-week bank procedures" through one integration, plus QR, payment buttons and payment links inside KG. It charges a fixed fee on successful transactions with no monthly fee. Excluded high-risk categories include subscriptions with auto-renewal and marketplaces — [finik.kg/acquiring](https://finik.kg/acquiring)
- GoPay.kg: QR and payment-link acceptance through 20+ bank apps (MBank, Bakai24, О!Деньги, Optima24), "from 1%", "connection in 1 hour" — [gopay.kg](https://gopay.kg/ekvayring) (marketing claim)
- MBank QR acquiring (ELQR/MKassa) for ИП and ОсОО costs 0–0.8% depending on turnover — [MBank tariff PDF, Nov 2025](https://mbank.kg/media/tariff/documents/tarify_otm_k'iuar_4a69dpm.pdf). Promo "Ноль на миллион": 0% on card and QR acceptance for new ИП/ОсОО clients for 3 months or up to 1,000,000 som, with a free POS and ККМ (auto-fiscalisation), extended to 31 Jan 2026 per the news item — [MBank news](https://mbank.kg/news/0-komissii-i-besplatnyj-pos-terminal-mkassa-prodle). A later promo, "Ноль на три миллиона", started Apr 2026 — [reporter.kg](https://reporter.kg/ru/mkassa-zapuskaet-aktsiyu-nol-na-tri-milliona-dlya-novykh-klientov). **The current Dec 2026 promo terms are unverified.**
- ELQR (national QR, since May 2022) is interoperable: a merchant connects to one ELQR participant bank, and any connected bank app or wallet can pay. For web checkout, show a dynamic QR on desktop or a deep link on mobile. Since May 2026 МПЦ and Alipay+ have announced international QR payments — [itgov.kz, Nov 2026](https://itgov.kz/post/c1da78275dc680497560cc301)
- Paying through third-party wallets by QR via MBank's ELQR carries a 1% fee (info dated Jul 2023) — [banktar.com](https://banktar.com/bank/mbank/qr-platezhi)

### Inferences
- The minimum entity is an ИП (online registration, about 1 day; see section 6). ОсОО is unnecessary for this launch.
- For a $10–30 ticket aimed mainly at KG buyers, ELQR/MBank QR (≤1%, quick) dominates on cost and speed. A card gateway (Freedom Pay KG or Finik) adds Visa/MC for KZ/UZ/foreign-card buyers but needs 3–7+ working days and a compliant site (оферта, privacy policy, KGS prices, refund terms, requisites). Apply on day 1.
- Note Finik's exclusion of auto-renewing subscriptions. One-off purchases are fine.

### Gaps
- No official published tariff for Freedom Pay KG, Optima, Bakai or Finik for card-not-present in Dec 2026. All figures come from blogs and integrators.
- O!Деньги and Balance.kg merchant onboarding terms were not found.
- Whether Freedom Pay KG or Finik will approve a new ИП that sells AI-generated likeness videos (face content) — risk review unknown.

## 2. Kazakhstan: Kaspi Pay / QR, Freedom Pay KZ, CloudPayments KZ, Halyk ePay for a foreign seller

### Takeaway
KZ gateways are built for KZ residents. CloudPayments KZ explicitly serves only KZ residents. Kaspi Pay officially says non-residents can apply, but approval is case-by-case after a document request, and integrators say in practice a KZ ИП or ТОО is needed. Not feasible within days. Practical route for KZ buyers: pay a KG gateway with their Visa/Mastercard (Kaspi Gold is Visa), or transfer.

### Cited Findings
- Official Kaspi guide: "Я нерезидент РК. Могу подключиться к Kaspi Pay?" — "Да". Download the Kaspi Pay app. A manager contacts you within 2 days to request documents, and "the decision is made individually in each case" — [guide.kaspi.kz](https://guide.kaspi.kz/partner/ru/app/connection/q2906)
- Kaspi's online ТОО connection requires the organization or director to be a KZ resident, and only the director can connect (no power of attorney) — [gpr.su, Oct 2026](https://gpr.su/ru/insights/kak-prodavat-na-kaspi-iz-rossii); [bagyt.kz](https://bagyt.kz/blog/kak-podklyuchit-kaspi-pay-k-saytu)
- An integrator states that only a KZ-registered ИП or ТОО can integrate the Kaspi Pay API: "foreign companies without a KZ entity cannot connect". Realistic integration time is 2–4 weeks — [applications.kz, Jun 2026](https://applications.kz/integraciya-kaspi-pay-v-prilozhenie) (conflicts with Kaspi's official "non-residents can apply")
- Kaspi QR fee is 0.95%, with an account fee of 1,950 KZT/month — [finkaz.kz](https://finkaz.kz/kaspi-bank/biz-app) (labelled "tariffs 2025")
- CloudPayments KZ FAQ: "Мы работаем с резидентами Республики Казахстан" — an ИП or legal entity with a settlement account is required — [cloudpayments.kz/faq](https://cloudpayments.kz/faq)
- Freedom Pay KZ blog (Dec 2022, **old**) said its offices "can sign contracts with both residents and non-residents" — [freedompay.kz](https://freedompay.kz/blog/mezhdunarodnyye-platezhi). A 2026 integrator doc says Freedom Pay KZ needs a KZ ТОО/ИП — [docs.staybase.kz](https://docs.staybase.kz/freedompay-registration). The current Freedom Pay Light KZ page mentions "legal entities older than 6 months" — [freedompay.kz](https://freedompay.kz). **These sources conflict.**
- Robokassa KZ contracts non-residents only if they provide bank details allowing settlement in KZT — [Robokassa KZ contract PDF, 2023](https://docs.robokassa.kz/media/Dogovor%20uvedomlenie_v%20_81.pdf). Robokassa KZ FAQ: a KZT account in a Kazakh bank, a site with KZT prices, connection within 3 working days — [robokassa.kz FAQ](https://robokassa.kz/chastye-voprosy-i-otvety-o-robokassa.html)
- A Wfolio integration lists separate Freedom Pay connections for KZ, KG and UZ, with currencies KZT, KGS, UZS, USD, EUR and RUB — [docs.wfolio.pro, Nov 2026](https://docs.wfolio.pro/shop/payments/freedompay)

### Inferences
- For a Dec 2026 launch, do not plan on Kaspi. KZ customers can pay through the KG card gateway (Visa/MC cross-border) or by direct transfer to a KG account. Expect lower conversion than Kaspi QR, which is the dominant KZ habit.
- Robokassa KZ for non-residents requires a KZT bank account, which a fresh KG ИП will not have.

### Gaps
- Whether Freedom Pay KG merchants can accept Kaspi Gold or other KZ cards without high decline rates (cross-border card-not-present) — no data.
- Halyk ePay non-resident terms were not found.

## 3. Uzbekistan: Payme / Click / Uzum for foreign merchants

### Takeaway
Payme, Click and Uzum require an Uzbek-registered ИП or legal entity with a settlement account in an Uzbek bank. A foreign merchant needs local presence, and onboarding takes 2–3 weeks. Unavailable for this launch. UZ buyers must pay by international Visa/Mastercard (Humo/Uzcard only work locally) or by transfer.

### Cited Findings
- Payme, Click and Uzum need "a legal entity or ИП with ИНН and settlement account. A foreign company needs local presence"; each system requires a separate application — [vc.ru, Aug 2026](https://vc.ru/dev/3069312-podklyuchenie-onlayn-oplaty-v-uzbekistane-payme-click-uzum)
- Only businesses (ИП or legal entity) with a settlement account in an Uzbek bank can connect. Moderation takes from a few days to two weeks, plus 3–5 working days of integration. Fees are 0.8–2% — [aivagroup.uz, Oct 2026](https://aivagroup.uz/payme-click-uzum-podklyuchenie-k-sajtu)
- The full onboarding cycle takes 2–3 weeks. Uzcard/Humo fees are 1.5–2.5% (Payme, Click). Uzum charges 0% on own cards and from 0.4% on others — [ndc.uz, Oct 2026](https://ndc.uz/en/blog/how-to-connect-payme-click-and-uzum-to-your-online-store)
- Click's documentation says the merchant must be a legal entity or ИП under a contract with a connected bank — [odilient.com citing docs.click.uz](https://odilient.com/blog/accepting-online-payments-in-uzbekistan)
- Freedom Pay operates a UZ entity (FreedomPay UZ) — [tiny-shops.com](https://tiny-shops.com/ru/blog/how-to-connect-freedom-pay-telegram-shop); [wfolio](https://docs.wfolio.pro/shop/payments/freedompay)

### Inferences
- UZ customers paying a KG gateway will need a Visa/MC card. Many Uzbeks hold Visa (e.g., Uzum/Kapitalbank Visa), but share and approval rates are unknown. Lower UZ conversion is likely in v1.

### Gaps
- No source confirms whether Freedom Pay UZ onboards non-resident merchants.
- Cross-border card success rates (UZ-issued Visa to a KG merchant) are unknown.

## 4. Russia: accepting Russian cards (Мир) / СБП as a Kyrgyz seller; Telegram Stars; crypto

### Takeaway
No Kyrgyz bank or aggregator accepts Мир: Элкарт cut off Мир on 3 Apr 2024 over US sanctions on НСПК. Options for RU buyers: (1) a Russian PSP that onboards non-residents. YooKassa officially does, with the same tariffs as for Russian companies and payout possible in **som**, but paper contract and identification take time. Uralsib launched Мир acquiring for foreign legal entities in Oct 2026. Neither is a "days" option. (2) Manual: the RU buyer sends a cross-border transfer by phone number to the seller's KG bank (Сбер/ВТБ/Т-Банк → MBank etc.). (3) Telegram Stars: mandatory inside Telegram bots for digital goods since the Nov 2026 enforcement. Developer receives $0.013/Star, with a 21-day hold, paid out in TON/Gram via Fragment. Russians cannot buy Stars with RU cards in app stores. (4) Crypto (USDT): technically possible but legally grey for RU payers.

### Cited Findings
- KG's МПЦ (Элкарт) stopped Мир payments at 12:00 Bishkek time on 3 Apr 2024 and ended relations with НСПК from 5 Apr 2024 to reduce secondary-sanctions risk. Internet payments to merchant accounts were also cut — [kartasng.ru, Oct 2026](https://kartasng.ru/blog/karta-mir-v-kazahstane-i-kirgizii-rabotaet-li); [RBC, Apr 2024](https://rbc.ru/finances/02/04/2024/660c0d799a79474c6fb6f4e3); [kaktus.media](https://kaktus.media/doc/498786_karty_mir_perestali_rabotat_v_kyrgyzstane._kak_reshit_vopros_perevoda_deneg.html)
- As of Jul 2026, KG is still "looking for an alternative" to Мир (bilateral mechanisms, QR, CBDCs discussed) — [economist.kg, Jul 2026](https://economist.kg/all/2026/07/21/alternativa-kartam-mir-kyrgyzstan)
- "Local Kyrgyz banks do not process Russian cards". Kyrgyz companies can instead register with Russian aggregators (Robokassa, ЮKassa, Prodamus claimed) — [kgaccount.com, Jun 2025](https://kgaccount.com/%D0%B8%D0%BD%D1%82%D0%B5%D1%80%D0%BD%D0%B5%D1%82-%D1%8D%D0%BA%D0%B2%D0%B0%D0%B9%D1%80%D0%B8%D0%BD%D0%B3) (low-authority source; Robokassa and Prodamus claims not confirmed by official pages — see below)
- **YooKassa official:** "If your company is registered outside Russia, you can still accept payments through ЮKassa. Tariffs are the same as for Russian companies." Steps: register and fill in the form, pass identification, sign the contract and **mail the paper version with certified copies of identification documents**, then configure payments. Payouts can be in RUB, BYN, CNY, AMD, **KGS (somы)** and TJS. Currency payouts are made when a minimum accumulates (≈1,000 ₽ equivalent) or monthly. FX markup is CBR rate +2% or +5% depending on setup — [yookassa.ru/non-russian-residents](https://yookassa.ru/non-russian-residents)
- YooKassa's ИП/legal-entity tariff is 2.8% + 1% per receipt (for Russian merchants) — [ardito.online, Dec 2026](https://ardito.online/blog/servisy-priema-platezhej-iz-za-granicy)
- **Uralsib (Oct 2026):** launched international Мир acquiring for foreign legal entities, targeting countries including Kyrgyzstan and Kazakhstan. No intermediaries or extra entities needed. The bank registers the client with НСПК and the Bank of Russia "turnkey". Settlement goes to the client's account at Uralsib — [Kommersant, 6 Oct 2026](https://kommersant.ru/doc/9007343); [yuga.ru](https://yuga.ru/news/484207). Onboarding time and fees: not published. Requires a "legal entity", so ИП eligibility is unclear.
- Prodamus: one 2026 blog says it contracts only with self-employed, ИП and legal entities **registered in Russia** — [prodampaid.ru, Sep 2026](https://prodampaid.ru/mezhdunarodnye-platezhi). Another says the "ProOnline" product is designed for residents of KZ, BY and KG — [findpay.ru, Oct 2026](https://findpay.ru/prodamus-ili-robokassa). **These conflict.** Prodamus ИП/legal-entity connection costs 10,000 ₽; RU card fee is 3.8% at start — [findpay.ru](https://findpay.ru/prodamus-ili-robokassa); [ardito.online](https://ardito.online/blog/servisy-priema-platezhej-iz-za-granicy)
- Robokassa's foreign-card acceptance (for RU merchants) costs 9.9%. Payouts go 1–3 days after a withdrawal request — [robokassa.com](https://robokassa.com/payments/payment-method/inostrannye-karty); [robokassa.com/payments](https://robokassa.com/payments). No official Robokassa page confirming onboarding of KG entities for RU cards was found.
- PayMaster (Dec 2024, **older**): Russian law doesn't prohibit accepting payments from foreigners. It outlines ways to connect non-residents — [info.paymaster.ru](https://info.paymaster.ru/blog/podklyuchenie-nerezidentov-k-priemu-platezhej)
- **Manual transfers RU→KG:** Phone-number transfers from Сбер/ВТБ/Т-Банк apps work if the recipient bank accepts them (Sputnik KG, 23 Aug 2026). Золотая Корона no longer works in KG: its settlement centre is in the EU's 21st package, and the NBKR annulled its registration in Sep 2026. Alternatives are KWIKPAY, Unistream, Astrasend — [kyrgyzstan-banks.ru](https://kyrgyzstan-banks.ru/stati/perevod-deneg-iz-rossii-v-kyrgyzstan); [kyrgyzstan-banks.ru (Korona)](https://kyrgyzstan-banks.ru/stati/zolotaya-korona-kyrgyzstan); [brobank.ru, Nov 2026](https://brobank.ru/perevody-v-kirgiziyu). Элекснет sends to MBANK cards by phone or card number at 0% service fee — [brobank.ru](https://brobank.ru/perevody-v-kirgiziyu)
- **Telegram Stars:** Telegram's bot developer terms require that any sale of digital goods or services inside a bot uses Stars. The developer gets $0.013 per Star, available 21 days after earning, withdrawn via Fragment to a TON wallet — [entergram.com, Aug 2026](https://entergram.com/ru/blog/telegram-stars-dlya-biznesa); [edapi.io citing core.telegram.org/bots/payments-stars](https://edapi.io/ru/blogas/telegram-stars-kak-prinimat-oplatu). Minimum withdrawal is 1,000 Stars. Russians cannot buy Stars with a Russian card in the app stores or the Telegram payment bot. The counterparty is Telegram Messenger Inc.; Fragment is run by a Panama company — [shewzov.ru, 12 Dec 2026](https://shewzov.ru/articles/telegram-stars-payments-russia)
- On 17 Nov 2026 Telegram warned bot developers that digital goods can be sold only for Stars, with sanctions on bots that take payments outside Stars. This covers access to neural networks and paid bot functions. Physical goods and offline services may still use cards — [vc.ru, Nov 2026](https://vc.ru/ai/3261669-sanktsii-telegram-kak-sokhranit-bota); [starnbuy.com](https://starnbuy.com/blog/kak-perevesti-bota-na-oplatu-zvezdami-telegram). Buyer cost ≈ $0.015+/Star on Fragment; ~1.60 ₽/Star when bought for rubles via resellers — [starnbuy.com](https://starnbuy.com/blog/kak-perevesti-bota-na-oplatu-zvezdami-telegram)
- Crypto: USDT OTC desks in Moscow convert cash rubles to USDT (TRC-20) for transfers to KG recipients — [payex.market blog](https://blog.payex.market/guides/perevod-deneg-v-kyrgyzstan) (vendor; illustrates the grey channel)

### Inferences
- For launch in days, the realistic RU channel is a **website-based** order (not inside a Telegram bot, to avoid the Stars rule). The RU buyer pays by cross-border phone transfer to the seller's KG bank, or by paying a KG gateway with a non-Мир card (rare for Russians). Start the YooKassa non-resident application in parallel. Its paper-mail step makes December go-live unlikely, but KGS payouts make it the best medium-term option.
- Telegram Stars is the only fully automated in-Telegram option, but it nets roughly 60–70% of buyer price after app-store markups, has a 21-day hold and pays out in crypto. Many RU users struggle to buy Stars, so it works poorly for Russians at this ticket size.
- Crypto (USDT): for Russian residents, Federal Law 259-ФЗ (2020) bars using digital currency as payment. The risk sits with the RU payer and is reputational for the seller. Not cited here — see gaps.

### Gaps
- No official confirmation that Robokassa or Prodamus onboard Kyrgyz ИП/ОсОО for Russian-card acceptance in Dec 2026; CloudPayments RU non-resident terms not checked.
- YooKassa non-resident onboarding duration and whether a KG **ИП** (vs legal entity) qualifies — not stated on the official page.
- Uralsib fees and timelines not published.
- Legal analysis of the RU 259-ФЗ crypto-payment ban was not fetched (from background knowledge only — verify).
- Whether an outbound phone-number transfer from RU to a KG **business** (ИП) account is supported, vs a personal card. Mixing personal receipts with business revenue is a KG tax issue.

## 5. International: Stripe, Paddle, Lemon Squeezy, Gumroad, PayPal for KG residents

### Takeaway
Stripe does not support Kyrgyzstan. Lemon Squeezy closed new store sign-ups on 16 Nov 2026 and stops processing on 31 Mar 2027. Paddle supports KG sellers but only for software, and its AUP restricts human-like face generation and prohibits face swaps, deepfakes and likeness without consent, so a personalized AI face video is very likely rejected. Gumroad offers PayPal payouts only for KG and bans AI services fulfilled outside Gumroad. None are viable for this launch.

### Cited Findings
- Stripe does not list Kyrgyzstan. Paddle and Dodo Payments list KG for sellers. Lemon Squeezy, FastSpring and Gumroad are unclear for KG — [getpaidatlas.com, Nov 2026](https://getpaidatlas.com/country/kyrgyzstan); [remotebuilders.io, Nov 2026](https://remotebuilders.io/payments/stripe-countries) (Kyrgyzstan: Stripe No, Paddle Yes, Lemon Squeezy PayPal-only)
- Lemon Squeezy: new store sign-ups closed as of 16 Nov 2026 (official LS post). Existing stores can continue until processing stops on 31 Mar 2027 — [getpaidatlas.com/provider/lemonsqueezy](https://getpaidatlas.com/provider/lemonsqueezy). LS only offers bank payouts in listed countries, otherwise PayPal — [docs.lemonsqueezy.com](https://docs.lemonsqueezy.com/help/getting-started/supported-countries)
- Paddle AUP: Paddle "is built to serve software companies". Primary human services are not a fit. Content-generation rules: human-like faces = Restricted Category; face swaps, deepfake images or videos, voice impersonation, and content using a person's likeness without explicit consent are prohibited — [paddle.com help](https://paddle.com/help/start/intro-to-paddle/what-am-i-not-allowed-to-sell-on-paddle). Fee is 5% + 50¢ — [founderpayouts.com](https://founderpayouts.com/sell/ai-apps)
- Gumroad prohibits AI services fulfilled outside Gumroad. For KG its only payout route is PayPal — [getpaidatlas.com](https://getpaidatlas.com/guides/what-you-cant-sell-paddle-polar-dodo-gumroad-whop); [getpaidatlas.com KG](https://getpaidatlas.com/stripe-alternatives/kyrgyzstan)

### Inferences
- PayPal: KG appears to be send-only historically, so PayPal-dependent routes (LS, Gumroad) likely fail. Unverified — see gaps.
- If a global MoR is wanted later, Dodo Payments lists KG, but its AI-generator review policies apply. Not for the December launch.

### Gaps
- PayPal's ability to receive payments in KG in 2026 was not verified on paypal.com.
- Dodo Payments' policy on likeness/face videos was not checked.

## 6. Kyrgyz legal/tax: fastest ИП, tax regime, ПВТ/ПКИ, refunds

### Takeaway
A KG citizen can register an ИП online in about 1 day, free, via the tax cabinet (salyk.kg) using ЭЦП or the Түндүк cloud signature. Foreigners must apply in person and cannot register online. Since 1 Jan 2026 the единый налог rate is chosen in the registration application. Services pay 4% on non-cash and 6% on cash; IT/production pays 2%/4%. ПВТ (1% of revenue, export ≥80%) and ПКИ (0% единый налог from 1 Aug 2026) take months to join and carry higher social contributions. Not for December. Use the ИП + единый налог (non-cash) and fiscalise receipts (ККМ) for payments from individuals.

### Cited Findings
- Online ИП registration goes through the "Онлайн подача заявления на регистрацию налогоплательщика" service in the taxpayer cabinet (cabinet.salyk.kg), authenticated by ЭЦП or the Түндүк cloud signature. The digital ИП certificate appears in the cabinet — [sti.gov.kg](https://sti.gov.kg/section/%D0%98%D0%BD%D0%B4%D0%B8%D0%B2%D0%B8%D0%B4%D1%83%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5%20%D0%BF%D1%80%D0%B5%D0%B4%D0%BF%D1%80%D0%B8%D0%BD%D0%B8%D0%BC%D0%B0%D1%82%D0%B5%D0%BB%D0%B8?doc=01a0709a-7730-7381-85ab-6ddf6405f34a)
- Online registration is for KG citizens only; foreigners need extra documents. Processing takes up to 3 working days. Choose the ГКЭД activity code and tax regime before applying — [Sputnik KG, Sep 2026](https://ru.sputnik.kg/20260912/kak-otkryt-ip-v-kyrgyzstane-v-2026-godu-1103626630.html); [for.kg](https://for.kg/news-929624-ru.html). A foreigner needs a notarised passport translation, a ПИН from ЦОН and a temporary registration slip — [aspiroapp.com, Oct 2026](https://aspiroapp.com/blog/patent-ip-kyrgyzstan-2026)
- ИП registration via Түндүк is free and takes about 1 day — [finmarket.bepartner.kg](https://finmarket.bepartner.kg/biznes/registraciya)
- Since 1 Jan 2026 the ИП states its единый налог rate directly in the registration application (Art. 420(2) НК КР). Rates: "other services" 4% non-cash / 6% cash; trade/production 2%/4%. General regime: 10% profit tax + 12% VAT with no VAT threshold — [vasilev-law.ru, Oct 2026](https://vasilev-law.ru/blog/nalogi-ip-v-kirgizii)
- A calculator (НК КР as amended 06.08.2026) gives services 6% cash / 4% non-cash and production/IT 4%/2%. 0% applies to an ИП selling to the public via ККМ with revenue up to 15 mn som and no employees (Art. 423(8)). There is a special 0.1% rate for activity outside KG (not modelled) — [uchetplus.kg, Nov 2026](https://uchetplus.kg/poleznoe/kalkulyator-nalogov-ip)
- Patent is only for services/rental up to 8 mn som/year. Единый налог covers revenue up to 80 mn som — [zakon.kg, Aug 2026](https://zakon.kg/guide/patenty-i-rezhimy-nalogooblozheniya-v-kyrgyzstane-kakoj-vybrat-predprinimatelyu). ККМ is mandatory for settlements with individuals under единый налог — [zakon.kg Q&A](https://zakon.kg/question/kak-platit-nalog-psihologu)
- **ПВТ (HTP):** open to ОсОО and ИП. Initial registration lasts 6 months and applications are reviewed by the ПВТ expert council — [htp.kg, Aug 2026](https://htp.kg/ru/press-center/articles/how-to-become-htp-resident-kyrgyzstan). Requirements: ≥90% of income from Art. 4 activities (software development, IT export, interactive service centres); ≥80% export one year after final registration; non-cash settlements only — [itgov.kz, Nov 2026](https://itgov.kz/post/it-v-kyrgyzstane-chast-1-park-vysokih-tehnologiy-kto-mozhet-stat-c6b923567be2b0c8a91fdec06); [revera.legal](https://revera.legal/ru/news-and-analytical-materials/park-vysokix-texnologij-pvt-v-kyrgyzstane-usloviya-vedeniya-it-biznesa). The regime has been indefinite since Law No.176 of 11 Nov 2024. It charges 1% of revenue. ИП social contributions are 5,288.88 som/month vs 1,729 on a regular ИП, plus a $300–500 annual audit — [htp.kg break-even, Oct 2026](https://htp.kg/ru/press-center/articles/htp-kyrgyzstan-break-even-analysis)
- **ПКИ (Park of Creative Industries):** 0% единый налог from 01.08.2026 to 31.07.2031 (then 1%), plus 1% of revenue to the ПКИ directorate. Social contributions are 12% of the average monthly wage (≈5,289 som/month in Bishkek). Aimed at designers, content makers and animation — [wi.kg, Oct 2026](https://ru.wi.kg/category/business/taxes); a different source says ПКИ is 1% in 2025–26 and 2% from 2027 — [bekemkg.com, May 2026](https://bekemkg.com/analytics/faq/chastye-voprosy-pvt-kyrgyzstan-2026-registratsiya-nalogi-lgoty-dlya-it.html) (**conflict**)

### Inferences
- Minimum setup for 15–31 Dec: a KG-citizen ИП registered online (1–3 days). Choose the 4% non-cash единый налог for services (or check whether an IT/software ОКЭД 2% fits). Open a KGS business account (MBank/Optima/Bakai). Connect QR (MKassa with built-in ККМ fiscalisation) and apply to a card gateway.
- ПВТ does not fit: most sales go to KG/KZ/UZ/RU consumers (export share possible but not "software dev"), and approval takes time. ПКИ may fit a "content/animation" profile later.
- Revenue from RU/KZ/UZ buyers is export of services. A 0.1% "outside KG" rate exists per uchetplus but was not verified for this case.

### Gaps
- KG consumer-protection rules on refunds for personalised digital content were not researched (no source found). Practical minimum: a public offer stating that personalised content is made to order, with a refund only before production starts or for a defective result.
- Whether an online-delivered AI video falls under "услуги" (4%) or "IT" (2%) ОКЭД — needs confirmation with the tax office or an accountant.
- Exact ККМ/e-receipt obligations for online card payments via aggregators (some aggregators fiscalise) — not verified.

## 7. Personal data: photos of people/children from RU, KZ, UZ (+ KG)

### Takeaway
The strictest regime is Russia: since 1 Jul 2025, primary collection of RU citizens' data in foreign databases is prohibited (152-ФЗ art. 18(5)), with fines of 1–6 mn ₽ for legal entities. In practice this mostly bites Russian-registered or Russia-targeting operators. A KG seller targeting Russians is formally in scope but hard to enforce against; the main practical risk is site blocking. KZ has required local storage since the 25 Aug 2026 amendments. UZ, since 27 Mar 2026, requires localization only for biometric, genetic and telecom data. KG (Digital Code, in force 5 Feb 2026) has no localization, and cross-border transfer by consent requires explicit, separately documented consent. Practical minimum across all: explicit consent checkbox (separate, logged), parental consent for children, privacy policy naming storage location and purpose, short retention with auto-deletion, and no use of photos for identification.

### Cited Findings
- **RU:** From 1 Jul 2025 (Law 23-ФЗ of 28.02.2025), art. 18(5) 152-ФЗ says recording, systematising, accumulating, storing, updating and retrieving RU citizens' data "using databases outside Russia are not permitted" when collecting, including via the Internet — [maple.ru](https://maple.ru/article/152-fz-v-2025-2026-godakh-chto-izmenilos-i-kak-152doc-pomogaet-biznesu?bxajaxid=61917040e58e09c9280cff30d3990243); [nexoralegal.ru](https://nexoralegal.ru/media/pd-localization-requirement-check). Fines for legal entities: 1–6 mn ₽, repeat offences 6–18 mn ₽ (КоАП 13.11 parts 8–9). ИП are fined as legal entities for this offence; failure to notify of processing costs 100–300k ₽ — [152norma.ru](https://152norma.ru/blog/zarubezhnye-schetchiki-na-sayte). A court decision can put a site on the violators' registry and restrict access — [infragid.ru](https://infragid.ru/personalnye-dannye-na-zarubezhnyh-serverah)
- RU cross-border transfer (art. 12) requires prior notification to Roskomnadzor. Leak fines have been turnover-based since 30 May 2025 (biometric leaks up to 20 mn ₽) — [whitesquarepartners.com](https://whitesquarepartners.com/news/lokalizatsiya-personalnykh-dannykh-izmeneniya-2025)
- **KZ:** Art. 12(2) requires storage "in a database and/or digital object located in KZ", in that form since 25 Aug 2026. Notification of processing start (art. 10-1) has also applied since 25.08.2026. Consent is the main legal basis — [kzprivacy.org](https://kzprivacy.org/ru/notes/localisation); [kzprivacy.org consent](https://kzprivacy.org/ru/notes/consent). A legal representative consents for a child (art. 7(1)) — [cyberosnova.kz](https://cyberosnova.kz/ru/blog/consent-minor)
- **UZ:** Since 27 Mar 2026 (Law ЗРУ-1125), mandatory in-country storage applies only to biometric data, genetic data and telecom subscriber data. Other data may be stored in the 49 "adequate" countries or under other conditions — [aivagroup.uz](https://aivagroup.uz/lokalizaciya-personalnyh-dannyh-uzbekistan); [juris.uz](https://juris.uz/ru/insights/zakon-o-personalnyh-dannyh-uzbekistan). Consent may be in any verifiable form (logged checkbox). Parents consent for minors. A privacy policy in Uzbek and Russian is recommended — [itgov.kz](https://itgov.kz/post/c1fa8ce22fb811f5c3c10f9a4)
- **KG:** The Digital Code (No.178 of 31.07.2025) has governed personal data since 5 Feb 2026 (chapter 11). The 2008 law is repealed and registration of data-array holders has stopped — [biometric.vision](https://biometric.vision/ru/blog/informaciya-personalnogo-haraktera-kyrgyzstan); [registry.dpa.gov.kg](https://registry.dpa.gov.kg/?filter=2&page=73&sortOrder=InnAsc). New fines (Code on Offences art. 228-11, Dec 2026): 65,000 som for legal entities, 120,000 for a repeat within a year, up to 140,000 for repeated violations involving children's or special-category data — [kaktus.media, 9 Dec 2026](https://kaktus.media/doc/558222_poleznoe:_kak_biznesy_vypolniat_zakon_o_zashite_personalnyh_dannyh_chtoby_izbejat_shtrafov.html). Foreign CRM and cloud are not prohibited. Consent-based cross-border transfer must be explicit, ideally a separate document stating purposes and place of processing. Under 14, a legal representative consents — [24.kg, Dec 2026](https://24.kg/article/biznesu-razuyasnili-novye-trebovaniya-po-zashite-personalnyh-dannyh); [knews.kg](https://knews.kg/2026/12/09/biznesu-kyrgyzstana-razyasnili-novye-trebovaniya-po-zashhite-personalnyh-dannyh-i-otvetstvennost-za-ih-narushenie)

### Inferences
- Practical minimum for launch:
  - Separate, unticked consent checkbox, logged with date, version and IP, covering photo processing by AI, cross-border processing (name the countries/cloud), and parental consent for children's photos.
  - A privacy policy in RU (+ KG/UZ languages later).
  - Auto-delete source photos after delivery (e.g., 7–30 days).
  - No use for identification or model training.
  - A deletion request channel (KG: respond within 7 working days per kenektit.ru — unverified).
- Strict RU/KZ localization would mean RU-hosted and KZ-hosted primary databases. That is unrealistic for a December launch. Reduce exposure by data minimisation (no accounts, minimal fields, short retention) and accept the residual risk consciously.
- Photos used only to generate a video (not to identify a person) are arguably not "biometric" under RU and UZ law. This matters for UZ, where biometrics must stay in-country. Not sourced here.

### Gaps
- No source on whether RU or KZ regulators have enforced localization against small foreign (non-registered) sellers.
- Biometric status of user-uploaded photos under 152-ФЗ art. 11 / ЗРУ-547 was not researched directly.
- KG Digital Code provisions specifically on children's images and AI generation were not fetched in full.
