/**
 * ============================================================================
 * FLOWER CEREMONY & MAGICAL GARDEN DATA
 * ============================================================================
 * [EDIT HERE] You may customize each flower's personal note, image path, or
 * garden coordinates below. Keep the 11-flower order intact unless adjusting
 * the progress counter (০১ / ১১ .. ১১ / ১১).
 */

export const CEREMONY_CONFIG = {
  greetingBn: "আমার মনে হিমিকে উম্মাহহহহ্ 😘",
  subtitleEn: "Scene 02 — The Flower Ceremony",
  totalBn: "১১",
  completionHeadingBn: "দেখো, তোমার জন্য একটা ছোট্ট বাগান বানিয়ে ফেললাম!",
  completionButtonBn: "আমার বাগানটা দেখি ♡",
  easterEggMessageBn: "সব ফুল তো তোমাকে দিলাম, এবার নিজের যত্নটাও একটু নিও।"
};

export const FLOWERS = [
  {
    id: "kathgolap",
    order: 1,
    bnNumber: "০১",
    nameBn: "কাঠগোলাপ",
    nameEn: "Frangipani",
    messageBn: "এই নাও তোমার জন্য কাঠগোলাপ।",
    buttonLabelBn: "গ্রহণ করো 🌸",
    // [EDIT HERE] Optional personal note shown beneath the main flower message:
    optionalNoteBn: "[ঐচ্ছিক ব্যক্তিগত নোট: এখানে কাঠগোলাপ নিয়ে তোমার নিজের একটি ছোট্ট কথা লিখতে পারো।]",
    // Optional custom image override (leave null to use the bespoke SVG botanical illustration)
    customImageSrc: null,
    imageAltBn: "সাদা ও সোনালি কেন্দ্রের কাঠগোলাপ ফুল",
    gardenSpot: {
      desktop: { x: 10, y: 73, scale: 0.98, tilt: -6 },
      mobile: { x: 10, y: 73, scale: 0.84, tilt: -5 }
    },
    palette: {
      petalPrimary: "#F8F4F7",
      petalSecondary: "#F7E9D8",
      center: "#F5C982",
      glow: "rgba(245, 201, 130, 0.45)"
    },
    easterEggTarget: false
  },
  {
    id: "camellia",
    order: 2,
    bnNumber: "০২",
    nameBn: "ক্যামেলিয়া",
    nameEn: "Camellia",
    messageBn: "এই নাও তোমার জন্য ক্যামেলিয়া।",
    buttonLabelBn: "গ্রহণ করো 🌸",
    // [EDIT HERE]
    optionalNoteBn: "তুমি জানো আমার পছন্দের ফুল কি? তুমি, মিস ক্যামেলিয়া।",
    customImageSrc: null,
    imageAltBn: "কোমল গোলাপি ক্যামেলিয়া ফুল",
    gardenSpot: {
      desktop: { x: 16, y: 62, scale: 0.96, tilt: 4 },
      mobile: { x: 16, y: 62, scale: 0.82, tilt: 3 }
    },
    palette: {
      petalPrimary: "#F4BFCB",
      petalSecondary: "#E99CB0",
      center: "#F5C982",
      glow: "rgba(244, 191, 203, 0.48)"
    },
    easterEggTarget: false
  },
  {
    id: "bhringaraj",
    order: 3,
    bnNumber: "০৩",
    nameBn: "ভৃঙ্গরাজ",
    nameEn: "Bhringaraj",
    messageBn: "এই নাও তোমার জন্য ভৃঙ্গরাজ।",
    buttonLabelBn: "গ্রহণ করো 🌸",
    // [EDIT HERE]
    optionalNoteBn: "[ঐচ্ছিক ব্যক্তিগত নোট: এখানে ভৃঙ্গরাজ নিয়ে তোমার নিজের একটি ছোট্ট কথা লিখতে পারো।]",
    customImageSrc: null,
    imageAltBn: "স্নিগ্ধ সাদা ও ল্যাভেন্ডার আভায় ভৃঙ্গরাজ ফুল",
    gardenSpot: {
      desktop: { x: 84, y: 62, scale: 0.94, tilt: -4 },
      mobile: { x: 84, y: 62, scale: 0.82, tilt: -4 }
    },
    palette: {
      petalPrimary: "#F8F4F7",
      petalSecondary: "#C5BFE0",
      center: "#F5C982",
      glow: "rgba(197, 191, 224, 0.45)"
    },
    easterEggTarget: false
  },
  {
    id: "beli",
    order: 4,
    bnNumber: "০৪",
    nameBn: "বেলি",
    nameEn: "Beli Jasmine",
    messageBn: "এই নাও তোমার জন্য বেলি।",
    buttonLabelBn: "গ্রহণ করো 🌸",
    // [EDIT HERE]
    optionalNoteBn: "তোমার আশেপাশে যে স্নিগ্ধ ঘ্রাণটা পাই, বেলি তার প্রতীক",
    customImageSrc: null,
    imageAltBn: "সাদা শুভ্র বেলি ফুল",
    gardenSpot: {
      desktop: { x: 90, y: 73, scale: 0.94, tilt: 6 },
      mobile: { x: 90, y: 73, scale: 0.82, tilt: 5 }
    },
    palette: {
      petalPrimary: "#F8F4F7",
      petalSecondary: "#F7E9D8",
      center: "#F4BFCB",
      glow: "rgba(247, 233, 216, 0.45)"
    },
    easterEggTarget: false
  },
  {
    id: "golap",
    order: 5,
    bnNumber: "০৫",
    nameBn: "গোলাপ",
    nameEn: "Rose",
    messageBn: "এই নাও তোমার জন্য গোলাপ।",
    buttonLabelBn: "গ্রহণ করো 🌸",
    // [EDIT HERE]
    optionalNoteBn: "[ঐচ্ছিক ব্যক্তিগত নোট: এখানে গোলাপ নিয়ে তোমার নিজের একটি ছোট্ট কথা লিখতে পারো।]",
    customImageSrc: null,
    imageAltBn: "নরম ব্লাশ গোলাপি রঙের গোলাপ ফুল",
    gardenSpot: {
      desktop: { x: 50, y: 58, scale: 1.08, tilt: 0 },
      mobile: { x: 50, y: 58, scale: 0.92, tilt: 0 }
    },
    palette: {
      petalPrimary: "#F4BFCB",
      petalSecondary: "#D9829C",
      center: "#F5C982",
      glow: "rgba(244, 191, 203, 0.55)"
    },
    // Long-pressing this special flower in the Magical Garden reveals the hidden care note
    easterEggTarget: true
  },
  {
    id: "shiuli",
    order: 6,
    bnNumber: "০৬",
    nameBn: "শিউলি",
    nameEn: "Shiuli",
    messageBn: "এই নাও তোমার জন্য শিউলি।",
    buttonLabelBn: "গ্রহণ করো 🌸",
    // [EDIT HERE]
    optionalNoteBn: "[ঐচ্ছিক ব্যক্তিগত নোট: এখানে শিউলি ফুল নিয়ে তোমার নিজের একটি ছোট্ট কথা লিখতে পারো।]",
    customImageSrc: null,
    imageAltBn: "সাদা পাপড়ি ও কমলা-সোনালি ডাঁটার শিউলি ফুল",
    gardenSpot: {
      desktop: { x: 25, y: 74, scale: 0.94, tilt: -7 },
      mobile: { x: 25, y: 74, scale: 0.82, tilt: -6 }
    },
    palette: {
      petalPrimary: "#F8F4F7",
      petalSecondary: "#F7E9D8",
      center: "#F5A76C",
      glow: "rgba(245, 201, 130, 0.45)"
    },
    easterEggTarget: false
  },
  {
    id: "poddo",
    order: 7,
    bnNumber: "০৭",
    nameBn: "পদ্ম",
    nameEn: "Lotus",
    messageBn: "এই নাও তোমার জন্য পদ্ম।",
    buttonLabelBn: "গ্রহণ করো 🌸",
    // [EDIT HERE]
    optionalNoteBn: "[ঐচ্ছিক ব্যক্তিগত নোট: এখানে পদ্ম ফুল নিয়ে তোমার নিজের একটি ছোট্ট কথা লিখতে পারো।]",
    customImageSrc: null,
    imageAltBn: "স্নিগ্ধ গোলাপি পাপড়ির পদ্ম ফুল",
    gardenSpot: {
      desktop: { x: 33, y: 59, scale: 1.0, tilt: -3 },
      mobile: { x: 33, y: 59, scale: 0.84, tilt: -3 }
    },
    palette: {
      petalPrimary: "#FAD8E2",
      petalSecondary: "#F4BFCB",
      center: "#F5C982",
      glow: "rgba(244, 191, 203, 0.5)"
    },
    easterEggTarget: false
  },
  {
    id: "aparajita",
    order: 8,
    bnNumber: "০৮",
    nameBn: "অপরাজিতা",
    nameEn: "Butterfly Pea",
    messageBn: "এই নাও তোমার জন্য অপরাজিতা।",
    buttonLabelBn: "গ্রহণ করো 🌸",
    // [EDIT HERE]
    optionalNoteBn: "[ঐচ্ছিক ব্যক্তিগত নোট: এখানে অপরাজিতা নিয়ে তোমার নিজের একটি ছোট্ট কথা লিখতে পারো।]",
    customImageSrc: null,
    imageAltBn: "নীলচে-ল্যাভেন্ডার রঙের অপরাজিতা ফুল",
    gardenSpot: {
      desktop: { x: 67, y: 59, scale: 0.96, tilt: 4 },
      mobile: { x: 67, y: 59, scale: 0.84, tilt: 4 }
    },
    palette: {
      petalPrimary: "#8D87CC",
      petalSecondary: "#B4AFDC",
      center: "#F7E9D8",
      glow: "rgba(180, 175, 220, 0.52)"
    },
    easterEggTarget: false
  },
  {
    id: "gandharaj",
    order: 9,
    bnNumber: "০৯",
    nameBn: "গন্ধরাজ",
    nameEn: "Gardenia",
    messageBn: "এই নাও তোমার জন্য গন্ধরাজ।",
    buttonLabelBn: "গ্রহণ করো 🌸",
    // [EDIT HERE]
    optionalNoteBn: "[ঐচ্ছিক ব্যক্তিগত নোট: এখানে গন্ধরাজ নিয়ে তোমার নিজের একটি ছোট্ট কথা লিখতে পারো।]",
    customImageSrc: null,
    imageAltBn: "সাদা শুভ্র সুগন্ধি গন্ধরাজ ফুল",
    gardenSpot: {
      desktop: { x: 41, y: 72, scale: 0.96, tilt: -3 },
      mobile: { x: 41, y: 72, scale: 0.82, tilt: -3 }
    },
    palette: {
      petalPrimary: "#F8F4F7",
      petalSecondary: "#F7E9D8",
      center: "#F5C982",
      glow: "rgba(247, 233, 216, 0.48)"
    },
    easterEggTarget: false
  },
  {
    id: "rajanigandha",
    order: 10,
    bnNumber: "১০",
    nameBn: "রজনীগন্ধা",
    nameEn: "Tuberose",
    messageBn: "এই নাও তোমার জন্য রজনীগন্ধা।",
    buttonLabelBn: "গ্রহণ করো 🌸",
    // [EDIT HERE]
    optionalNoteBn: "[ঐচ্ছিক ব্যক্তিগত নোট: এখানে রজনীগন্ধা নিয়ে তোমার নিজের একটি ছোট্ট কথা লিখতে পারো।]",
    customImageSrc: null,
    imageAltBn: "শুভ্র তারা-পাপড়ির রজনীগন্ধা ফুল",
    gardenSpot: {
      desktop: { x: 59, y: 72, scale: 0.96, tilt: 4 },
      mobile: { x: 59, y: 72, scale: 0.82, tilt: 4 }
    },
    palette: {
      petalPrimary: "#F8F4F7",
      petalSecondary: "#F4BFCB",
      center: "#F5C982",
      glow: "rgba(248, 244, 247, 0.48)"
    },
    easterEggTarget: false
  },
  {
    id: "kodom",
    order: 11,
    bnNumber: "১১",
    nameBn: "কদম",
    nameEn: "Kadamba",
    messageBn: "এই নাও তোমার জন্য কদম।",
    buttonLabelBn: "গ্রহণ করো 🌸",
    // [EDIT HERE]
    optionalNoteBn: "[ঐচ্ছিক ব্যক্তিগত নোট: এখানে কদম ফুল নিয়ে তোমার নিজের একটি ছোট্ট কথা লিখতে পারো।]",
    customImageSrc: null,
    imageAltBn: "সোনালি-সাদা গোল কদম ফুল",
    gardenSpot: {
      desktop: { x: 75, y: 74, scale: 0.98, tilt: 5 },
      mobile: { x: 75, y: 74, scale: 0.84, tilt: 5 }
    },
    palette: {
      petalPrimary: "#F5C982",
      petalSecondary: "#F7E9D8",
      center: "#E6A953",
      glow: "rgba(245, 201, 130, 0.52)"
    },
    easterEggTarget: false
  }
];
