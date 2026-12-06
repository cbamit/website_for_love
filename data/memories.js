/**
 * ============================================================================
 * TIMELINE & PHOTO MEMORIES DATA (EDITABLE PLACEHOLDERS)
 * ============================================================================
 * IMPORTANT: No personal dates, memories, or photographs have been invented.
 * [EDIT HERE] Replace the placeholder titles, dates, captions, and image paths
 * below with your genuine memories before sharing privately with Himi.
 */

export const TIMELINE_CHAPTER = {
  chapterLabelEn: "Chapter 01 — How It All Started",
  titleBn: "গল্পের শুরুটা যেমন ছিল",
  introBn: "প্রতিটি সুন্দর গল্পেরই একটা ছোট্ট শুরু থাকে। নিচের প্রতিটি অধ্যায়ে আমাদের আসল মুহূর্তগুলো সাজানো থাকবে।",
  events: [
    {
      id: "first-encounter",
      labelEn: "The First Encounter",
      // [EDIT HERE] Insert the actual date & memory text:
      dateBn: "[তারিখ লিখো]",
      titleBn: "প্রথম দেখা",
      descriptionBn: "[এখানে প্রথম দেখার দিনটার কথা লিখো — কোথায়, কীভাবে, আর কেমন অনুভূতি হয়েছিল।]"
    },
    {
      id: "first-conversation",
      labelEn: "The First Conversation",
      // [EDIT HERE]
      dateBn: "[তারিখ লিখো]",
      titleBn: "প্রথম কথা বলা",
      descriptionBn: "[এখানে প্রথম কথোপকথনের ছোট্ট স্মৃতিটা লিখো।]"
    },
    {
      id: "first-smile",
      labelEn: "The First Smile",
      // [EDIT HERE]
      dateBn: "[তারিখ লিখো]",
      titleBn: "প্রথম হাসি",
      descriptionBn: "[এখানে সেই প্রথম হাসির মুহূর্তের কথা লিখো, যা মনে গেঁথে গিয়েছিল।]"
    },
    {
      id: "moment-realized",
      labelEn: "The Moment I Realized",
      // [EDIT HERE]
      dateBn: "[তারিখ লিখো]",
      titleBn: "যেদিন বুঝতে পারলাম",
      descriptionBn: "[এখানে লিখো কখন মনে হলো — এই মানুষটাই সবচেয়ে বিশেষ।]"
    },
    {
      id: "today",
      labelEn: "Today",
      // [EDIT HERE]
      dateBn: "[আজকের তারিখ / সময়]",
      titleBn: "আজ এবং প্রতিদিন",
      descriptionBn: "[এখানে আজকের অনুভূতি ও হিমির জন্য বর্তমানের ছোট্ট বার্তাটি লিখো।]"
    }
  ]
};

export const MEMORIES_CHAPTER = {
  chapterLabelEn: "Chapter 03 — Our Little Memories",
  titleBn: "আমাদের ছোট্ট স্মৃতির ফ্রেম",
  introBn: "কিছু মুহূর্ত সময়ের ফ্রেমে বাঁধা থাকে — পোলারয়েডের মতোই উষ্ণ ও অমলিন।",
  /**
   * [EDIT HERE] Add optimized .webp or .avif photos inside assets/images/memories/
   * and set `isPlaceholder: false` with `imageSrc: "./assets/images/memories/your-photo.webp"`.
   * While `isPlaceholder: true`, the gallery displays an illustrated empty Polaroid frame
   * so no stock photo can ever be mistaken for a real personal memory.
   */
  items: [
    {
      id: "memory-01",
      isPlaceholder: true,
      imageSrc: "",
      altBn: "স্মৃতি ০১ — ব্যক্তিগত ছবির জন্য নির্ধারিত পোলারয়েড ফ্রেম",
      captionBn: "[ছবি ০১-এর ক্যাপশন এখানে লিখো]",
      dateBn: "[তারিখ — ঐচ্ছিক]",
      rotation: -2.5
    },
    {
      id: "memory-02",
      isPlaceholder: true,
      imageSrc: "",
      altBn: "স্মৃতি ০২ — ব্যক্তিগত ছবির জন্য নির্ধারিত পোলারয়েড ফ্রেম",
      captionBn: "[ছবি ০২-এর ক্যাপশন এখানে লিখো]",
      dateBn: "[তারিখ — ঐচ্ছিক]",
      rotation: 2
    },
    {
      id: "memory-03",
      isPlaceholder: true,
      imageSrc: "",
      altBn: "স্মৃতি ০৩ — ব্যক্তিগত ছবির জন্য নির্ধারিত পোলারয়েড ফ্রেম",
      captionBn: "[ছবি ০৩-এর ক্যাপশন এখানে লিখো]",
      dateBn: "[তারিখ — ঐচ্ছিক]",
      rotation: -1.5
    },
    {
      id: "memory-04",
      isPlaceholder: true,
      imageSrc: "",
      altBn: "স্মৃতি ০৪ — ব্যক্তিগত ছবির জন্য নির্ধারিত পোলারয়েড ফ্রেম",
      captionBn: "[ছবি ০৪-এর ক্যাপশন এখানে লিখো]",
      dateBn: "[তারিখ — ঐচ্ছিক]",
      rotation: 3
    }
  ]
};
