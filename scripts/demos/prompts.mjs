// Demo content for the landing page. All characters are fictional — no real people's photos are used.

const STYLE =
  "Warm, high-quality 3D animated family-feature style, expressive friendly faces, soft candle-warm lighting, " +
  "rich festive palette of Kyrgyz red and sun gold with snowy white, cozy and joyful. " +
  "No text, letters, logos or watermarks anywhere.";

const AYAZ_ATA =
  "Ayaz Ata, the Kyrgyz Grandfather Frost: kind elderly man with a white beard, long white chapan coat with red and gold " +
  "kochkor-muyuz ornament embroidery, tall white felt ak-kalpak hat";

/** Still images: [file, aspect ratio, prompt]. */
export const IMAGES = [
  [
    "hero.jpg",
    "4:3",
    `A family of four seen from behind on a red sofa in a warm Bishkek apartment on New Year's Eve, watching a big TV. On the TV screen the same family appears as animated characters flying in a sleigh with ${AYAZ_ATA} over snowy Bishkek. Decorated fir tree with red and gold ornaments, a felt rug with Kyrgyz patterns, window showing the snowy Ala-Too mountains. ${STYLE}`,
  ],
  [
    "still-1.jpg",
    "4:3",
    `A Kyrgyz family flying in a glowing sleigh over night-time Bishkek with city lights and the snowy Ala-Too mountains, ${AYAZ_ATA} driving. ${STYLE}`,
  ],
  [
    "still-2.jpg",
    "4:3",
    `${AYAZ_ATA} arriving at the door of a cozy Bishkek apartment, a delighted mother and two children greeting him, snow falling outside. ${STYLE}`,
  ],
  [
    "still-3.jpg",
    "4:3",
    `A toddler in a red knitted hat catching the first snowflakes with an open mouth, parents laughing, snowy courtyard with fairy lights. ${STYLE}`,
  ],
  [
    "still-4.jpg",
    "4:3",
    `A huge New Year fir tree glowing on Ala-Too Square in Bishkek at night, a young family skating nearby, fireworks above the mountains. ${STYLE}`,
  ],
  [
    "still-5.jpg",
    "4:3",
    `A young Kyrgyz couple sharing a warm scarf on a snowy mountain viewpoint above Bishkek at sunset, city lights below. ${STYLE}`,
  ],
  [
    "still-6.jpg",
    "4:3",
    `A big Kyrgyz family around a festive dastarkhan inside a decorated yurt with boorsok, fruit and tea, grandparents smiling, red and gold felt shyrdaks on the walls. ${STYLE}`,
  ],
  [
    "before-1.jpg",
    "1:1",
    "A natural smartphone photo of a fictional young Kyrgyz couple in their late twenties, smiling outdoors in a snowy Bishkek park in winter coats, realistic photograph, everyday quality, no text.",
  ],
  [
    "before-2.jpg",
    "1:1",
    "A natural smartphone photo of a fictional cheerful Kyrgyz grandmother in her seventies with a warm headscarf, at home by a window, realistic photograph, everyday quality, no text.",
  ],
];

/** Cartoon versions made from the "before" photos: [file, source file, aspect, prompt]. */
export const TRANSFORMS = [
  [
    "after-1.jpg",
    "before-1.jpg",
    "4:5",
    `Turn the people in this photo into animated characters that stay clearly recognisable (face shape, hair, skin tone, age). Put them ice-skating under a giant New Year tree on Ala-Too Square, Bishkek. ${STYLE}`,
  ],
  [
    "after-2.jpg",
    "before-2.jpg",
    "4:5",
    `Turn the woman in this photo into an animated character that stays clearly recognisable (face shape, headscarf, age, smile). She sits in a cozy yurt at a festive dastarkhan, ${AYAZ_ATA} handing her a gift. ${STYLE}`,
  ],
];

/** Example films: cover image prompt, then motion + speech prompt for the video model. */
export const FILMS = [
  {
    name: "film-1",
    cover: `Vertical shot. A Kyrgyz mother in her fifties opens the door of her warm Bishkek apartment; ${AYAZ_ATA} stands outside in falling snow holding a glowing gift box. ${STYLE}`,
    motion:
      "Slow push-in. Snow drifts through the doorway. Ayaz Ata smiles, hands over the glowing gift and says warmly in Russian: «Мама, спасибо тебе за этот тёплый год. С Новым годом!» The mother covers her mouth, eyes shining, then hugs him. Gentle festive music with komuz strings.",
  },
  {
    name: "film-2",
    cover: `Vertical shot. A young Kyrgyz couple holding hands while ice-skating under a huge glowing New Year tree on Ala-Too Square, Bishkek, fireworks above snowy mountains. ${STYLE}`,
    motion:
      "The camera glides around the couple as they skate and spin. Fireworks burst in red and gold. The woman laughs and says in Russian: «Наш первый Новый год вместе!» They lean their foreheads together. Joyful orchestral music.",
  },
  {
    name: "film-3",
    cover: `Vertical shot. An elderly Kyrgyz grandmother in a warm headscarf and a grandfather in an ak-kalpak at a festive dastarkhan inside a decorated yurt, ${AYAZ_ATA} entering through the door with a sack of gifts. ${STYLE}`,
    motion:
      "The grandmother claps her hands and says in Russian: «Аяз Ата, заходи, с Новым годом!» The grandfather laughs and pours him tea. Warm candle light flickers, snowflakes swirl in from the door. Playful festive music.",
  },
  {
    name: "film-4",
    cover: `Vertical shot. A Kyrgyz couple in their thirties flying in a glowing sleigh with ${AYAZ_ATA} high above night-time Bishkek and the snowy Ala-Too mountains. ${STYLE}`,
    motion:
      "The sleigh swoops over the city lights; the couple look down in wonder. Ayaz Ata turns back and says in Russian: «Держитесь крепче — летим в Новый год!» Sparkling trail behind the sleigh, fireworks below. Soaring magical music.",
  },
];
