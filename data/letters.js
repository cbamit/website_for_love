/**
 * ============================================================================
 * PERSONAL MESSAGES, LETTERS, CHAPTER CONTENT & SURPRISE DATA
 * ============================================================================
 * [EDIT HERE] Personalize the editable placeholders below.
 * Exact required UI copy from the experience specification is already preserved.
 */

export const SITE_IDENTITY = {
  titleBn: "অমুর মনে হিমি",
  subtitleEn: "A little world, created with countless feelings.",
  conceptEn: "Our Little Movie",
  coreThemeBn: "অমু এই ছোট্ট পৃথিবীটা শুধু হিমির জন্যই তৈরি করেছে।"
};

export const OPENING_SCENE = {
  messageEn: "A little something, from someone who thinks about you...",
  ctaEn: "Let's Begin ♡"
};

/**
 * NOTE ON PRIVACY:
 * This name check is a playful romantic gate for the interactive story experience,
 * NOT secure authentication. Do not put real secrets in client-side JavaScript.
 * For genuine privacy, protect the deployment at the server/hosting layer.
 */
export const IDENTITY_GATE = {
  promptBn: "এটা অমুর মন,\nযেকেউ ঢুকতে পারবে না।\nআগে বলো তুমি কে?",
  placeholderBn: "তোমার নাম লিখো...",
  submitButtonBn: "প্রবেশ করো",
  acceptedNames: ["Ador", "Mariya", "Camelia", "Frangipani", "Himi"],
  invalidMessageBn: "উহু! তোমাকে তো চেনা চেনা লাগছে না! আবার চেষ্টা করো।",
  validMessageBn: "ওহ! তোমাকে তো চেনা চেনা লাগছে! ভিতরে এসো।"
};

export const ABOUT_YOU_CHAPTER = {
  chapterLabelEn: "Chapter 02 — Little Things About You",
  titleBn: "তোমার ছোট ছোট জিনিসগুলো",
  introBn: "প্রতিটি কার্ডে টোকা দিয়ে দেখো — অমু তোমার কোন জিনিসটাতে বারবার মুগ্ধ হয়।",
  cards: [
    {
      id: "her-smile",
      labelEn: "Her Smile",
      titleBn: "তোমার হাসি",
      icon: "✨",
      // [EDIT HERE]
      messageBn: "[তোমার হাসি নিয়ে অমু যা বলতে চায় — এখানে নিজের কথা লিখো।]"
    },
    {
      id: "her-eyes",
      labelEn: "Her Eyes",
      titleBn: "তোমার চোখ",
      icon: "🌙",
      // [EDIT HERE]
      messageBn: "[তোমার চোখ নিয়ে অমু যা বলতে চায় — এখানে নিজের কথা লিখো।]"
    },
    {
      id: "her-habits",
      labelEn: "Her Little Habits",
      titleBn: "তোমার ছোট ছোট অভ্যাস",
      icon: "🌸",
      // [EDIT HERE]
      messageBn: "[তোমার মিষ্টি ছোট ছোট অভ্যাস নিয়ে এখানে নিজের কথা লিখো।]"
    },
    {
      id: "her-voice",
      labelEn: "Her Voice",
      titleBn: "তোমার কণ্ঠস্বর",
      icon: "🎵",
      // [EDIT HERE]
      messageBn: "[তোমার কণ্ঠস্বর ও কথা বলার ধরন নিয়ে এখানে নিজের কথা লিখো।]"
    },
    {
      id: "her-personality",
      labelEn: "Her Personality",
      titleBn: "তোমার ব্যক্তিত্ব",
      icon: "💫",
      // [EDIT HERE]
      messageBn: "[তোমার মন আর ব্যক্তিত্ব নিয়ে অমু যা অনুভব করে তা এখানে লিখো।]"
    },
    {
      id: "her-cute-moments",
      labelEn: "Her Cute Moments",
      titleBn: "তোমার কিউট মুহূর্তগুলো",
      icon: "🩷",
      // [EDIT HERE]
      messageBn: "[তোমার অভিমান বা আদুরে পাগলামি নিয়ে এখানে নিজের কথা লিখো।]"
    }
  ]
};

export const UNSAID_CHAPTER = {
  chapterLabelEn: "Chapter 04 — Things I Never Said",
  titleBn: "না বলা কিছু কথা",
  introBn: "কিছু অনুভূতি মুখে বলার চেয়ে নীরবে পড়ে নেওয়াই সুন্দর।",
  // [EDIT HERE] Replace with your genuine personal lines:
  messagesBn: [
    "[না বলা কথা ০১ — এখানে তোমার মনের প্রথম না-বলা কথাটি লিখো।]",
    "[না বলা কথা ০২ — এখানে আরও একটি অনুভূতির কথা লিখো।]",
    "[না বলা কথা ০৩ — এখানে হিমির প্রতি তোমার কৃতজ্ঞতা বা ভালোবাসার কথা লিখো।]",
    "[না বলা কথা ০৪ — এখানে শেষ নীরব বার্তাটি লিখো।]"
  ]
};

export const OPEN_WHEN_CHAPTER = {
  chapterLabelEn: "Chapter 05 — Open When...",
  titleBn: "যখন যেমন মনে হবে...",
  introBn: "প্রতিটি খামের ভেতর শুধু তোমার জন্য একটা করে চিঠি রাখা আছে।",
  envelopes: [
    {
      id: "miss-me",
      titleEn: "Open when you miss me.",
      titleBn: "যখন আমাকে খুব মিস করবে",
      // [EDIT HERE]
      letterBn: "[প্রিয় হিমি, যখন আমাকে মিস করবে তখন এই চিঠিটা পড়ো — এখানে নিজের চিঠি লিখো।]"
    },
    {
      id: "sad",
      titleEn: "Open when you're sad.",
      titleBn: "যখন মনটা খারাপ থাকবে",
      // [EDIT HERE]
      letterBn: "[মন খারাপ হলে মনে রেখো আমি সবসময় তোমার পাশে আছি — এখানে নিজের চিঠি লিখো।]"
    },
    {
      id: "angry",
      titleEn: "Open when you're angry.",
      titleBn: "যখন আমার ওপর রাগ হবে",
      // [EDIT HERE]
      letterBn: "[রাগ করে থাকলে এই চিঠিটা খুলে একটু হাসো — এখানে নিজের চিঠি লিখো।]"
    },
    {
      id: "cant-sleep",
      titleEn: "Open when you can't sleep.",
      titleBn: "যখন রাতে ঘুম আসবে না",
      // [EDIT HERE]
      letterBn: "[রাত গভীর হলে চোখ বন্ধ করে শান্ত হও — এখানে নিজের চিঠি লিখো।]"
    },
    {
      id: "need-hug",
      titleEn: "Open when you need a hug.",
      titleBn: "যখন একটু জড়িয়ে ধরতে ইচ্ছে করবে",
      // [EDIT HERE]
      letterBn: "[দূর থেকে হলেও এই শব্দগুলোর ভেতর একটা উষ্ণ আলিঙ্গন রইল — এখানে নিজের চিঠি লিখো।]"
    }
  ]
};

export const QUESTION_CHAPTER = {
  chapterLabelEn: "Chapter 06 — A Question for You",
  titleBn: "তোমার জন্য ছোট্ট একটা প্রশ্ন",
  questionBn: "আমুর কোন ব্যাপারটা তোমার সবচেয়ে বেশি ভালো লাগে?",
  options: [
    {
      id: "talkative",
      labelBn: "তার বকবকানি",
      // [EDIT HERE]
      reactionBn: "হাহা! আর সেই বকবকানি শুধু তোমার সামনেই তো এত জমে ওঠে!"
    },
    {
      id: "craziness",
      labelBn: "তার পাগলামি",
      // [EDIT HERE]
      reactionBn: "সত্যি? তোমার হাসি দেখার জন্যই তো যত পাগলামি!"
    },
    {
      id: "love",
      labelBn: "তার ভালোবাসা",
      // [EDIT HERE]
      reactionBn: "আর সেই ভালোবাসাটা প্রতিদিন একটু একটু করে শুধু তোমার নামেই বাড়ে।"
    },
    {
      id: "all",
      labelBn: "সবগুলোই! ❤️",
      // [EDIT HERE]
      reactionBn: "একদম ঠিক উত্তর! তবে সত্যি বলতে, তোমার 'সবগুলো'ই তো অমুর পৃথিবী।"
    }
  ]
};

export const EXPLORE_DASHBOARD = {
  greetingBn: "এতক্ষণ তো আমার গল্প শুনলে, এবার নিজের ইচ্ছামতো ঘুরে দেখো!",
  cards: [
    { id: "garden", titleEn: "Our Garden", titleBn: "আমাদের বাগান", icon: "🌸" },
    { id: "memories", titleEn: "Memories", titleBn: "স্মৃতির ফ্রেম", icon: "🎞️" },
    { id: "letters", titleEn: "Secret Letters", titleBn: "গোপন চিঠি", icon: "💌" },
    { id: "about-you", titleEn: "About You", titleBn: "তোমার কথা", icon: "✨" },
    { id: "unsaid", titleEn: "Things I Never Said", titleBn: "না বলা কথা", icon: "🌙" },
    { id: "our-story", titleEn: "Our Story", titleBn: "আমাদের গল্প", icon: "📖" }
  ]
};

export const SPECIAL_FEATURES = {
  makeAWish: {
    titleEn: "Make a Wish",
    promptBn: "আকাশের দিকে তাকিয়ে মনে মনে একটা ইচ্ছে করো, তারপর স্ক্রিনে টোকা দাও ✨",
    wishRevealedBn: "[তারকা খসার পর প্রদর্শিত ব্যক্তিগত ইচ্ছে-বার্তা এখানে লিখো।]"
  },
  connectStars: {
    titleEn: "Connect the Stars",
    instructionBn: "আলোকিত তারাগুলো একটার পর একটা যুক্ত করে দেখো কী ফুটে ওঠে...",
    completionMessageBn: "দেখো, আমাদের গল্পটাও এমন কিছু ছোট ছোট মুহূর্ত দিয়ে তৈরি।"
  },
  soundtrack: {
    titleEn: "Our Little Soundtrack",
    /**
     * [EDIT HERE] Add licensed, public-domain, or original audio files to assets/audio/.
     * Audio never autoplays without explicit user interaction.
     */
    tracks: [
      {
        id: "lullaby-stars",
        titleBn: "তারাভরা রাতের সুর",
        titleEn: "Starlight Reverie (Built-in Ambient)",
        src: null // Null uses optional Web Audio gentle ambient chords when user presses Play
      }
    ]
  }
};

export const SURPRISE_ENDING = {
  teaserMessageBn: "তোমাকে তো অনেক কিছুই দিলাম... কিন্তু একটা জিনিস এখনো বাকি।",
  teaserButtonBn: "দেখতে চাই!",
  // [EDIT HERE] Customize the final surprise content:
  loveLetterTitleBn: "শুধু তোমার জন্য, হিমি",
  loveLetterBodyBn: "[এখানে শেষ সারপ্রাইজের মূল ভালোবাসার চিঠিটি লিখো।]",
  futurePromisesTitleBn: "সামনের দিনের কিছু প্রতিশ্রুতি",
  futurePromisesBn: [
    "[প্রতিশ্রুতি ০১ — এখানে তোমার নিজের একটি প্রতিশ্রুতি লিখো।]",
    "[প্রতিশ্রুতি ০২ — এখানে দ্বিতীয় প্রতিশ্রুতিটি লিখো।]",
    "[প্রতিশ্রুতি ০৩ — এখানে তৃতীয় প্রতিশ্রুতিটি লিখো।]"
  ],
  dedicationBn: "[এখানে ব্যক্তিগত উৎসর্গ বা ছোট্ট একটি কবিতা লিখো।]",
  optionalMediaNoteBn: null, // Optional path to a personal video or poem attachment
  finalLines: {
    line1En: "The End?",
    line2En: "Not really. ♡",
    line3En: "Some stories are too beautiful to end.",
    signatureBn: "ইতি, তোমার অমু। ❤️"
  }
};
