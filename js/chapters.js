/**
 * ============================================================================
 * SCENE 04 — STORY MODE (CHAPTERS 01 – 06)
 * ============================================================================
 */

import { MEMORIES_CHAPTER, TIMELINE_CHAPTER } from "../data/memories.js";
import {
  ABOUT_YOU_CHAPTER,
  OPEN_WHEN_CHAPTER,
  QUESTION_CHAPTER,
  UNSAID_CHAPTER
} from "../data/letters.js";
import {
  AppState,
  fadeTransition,
  prefersReducedMotion,
  registerSceneCleanup,
  showScene,
  staggerReveal,
  subscribeState,
  unlockSections,
  updateState
} from "./app.js";

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

const CHAPTER_META = [
  { num: 1, data: TIMELINE_CHAPTER },
  { num: 2, data: ABOUT_YOU_CHAPTER },
  { num: 3, data: MEMORIES_CHAPTER },
  { num: 4, data: UNSAID_CHAPTER },
  { num: 5, data: OPEN_WHEN_CHAPTER },
  { num: 6, data: QUESTION_CHAPTER }
];

let storyDom = null;
let currentChapter = 1;
let highestUnlocked = 1;
let isSwitchingChapter = false;

// Chapter 03 Lightbox state
let activeLightboxIdx = 0;
let lastLightboxTrigger = null;

// Chapter 04 Unsaid typewriter state
let unsaidIndex = 0;
let typewriterTimer = null;
let isTypingUnsaid = false;

// Chapter 05 Open When state
const openedEnvelopeIds = new Set();
let activeEnvelopeId = null;

// Chapter 06 Question state
let chosenOptionId = null;

function toBengaliTwoDigits(num) {
  return String(num)
    .padStart(2, "0")
    .split("")
    .map((ch) => BN_DIGITS[Number(ch)] ?? ch)
    .join("");
}

function stopTypewriter() {
  if (typewriterTimer !== null) {
    window.clearInterval(typewriterTimer);
    typewriterTimer = null;
  }
  isTypingUnsaid = false;
  if (storyDom?.unsaidQuote) {
    storyDom.unsaidQuote.classList.remove("is-typing");
  }
  if (storyDom?.unsaidSkipBtn) {
    storyDom.unsaidSkipBtn.hidden = true;
  }
}

function createPlaceholderFrameSvg() {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 120 84");
  svg.setAttribute("width", "92");
  svg.setAttribute("height", "64");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = `
    <rect x="8" y="8" width="104" height="68" rx="10" fill="rgba(119, 114, 169, 0.16)" stroke="rgba(244, 191, 203, 0.35)" stroke-width="1.2"/>
    <circle cx="88" cy="26" r="7" fill="#F5C982" opacity="0.85"/>
    <path d="M16 64 L44 38 L64 56 L80 42 L104 64 Z" fill="rgba(180, 175, 220, 0.25)"/>
    <circle cx="38" cy="24" r="1.5" fill="#F8F4F7"/>
    <circle cx="56" cy="18" r="1.2" fill="#F4BFCB"/>
  `;
  return svg;
}

function renderChapter1Timeline() {
  if (!storyDom?.timelineList) return;
  storyDom.timelineList.innerHTML = "";

  TIMELINE_CHAPTER.events.forEach((ev) => {
    const li = document.createElement("li");
    li.className = "timeline-item reveal-item";

    const meta = document.createElement("div");
    meta.className = "timeline-item__meta";

    const enSpan = document.createElement("span");
    enSpan.className = "timeline-item__en font-ui";
    enSpan.textContent = ev.labelEn;

    const dateSpan = document.createElement("span");
    dateSpan.className = "timeline-item__date font-bn";
    dateSpan.textContent = ev.dateBn;

    meta.appendChild(enSpan);
    meta.appendChild(dateSpan);

    const title = document.createElement("h3");
    title.className = "timeline-item__title font-bn";
    title.textContent = ev.titleBn;

    const desc = document.createElement("p");
    desc.className = "timeline-item__desc font-bn";
    desc.textContent = ev.descriptionBn;

    li.appendChild(meta);
    li.appendChild(title);
    li.appendChild(desc);
    storyDom.timelineList.appendChild(li);
  });
}

function renderChapter2AboutCards() {
  if (!storyDom?.aboutGrid) return;
  storyDom.aboutGrid.innerHTML = "";

  ABOUT_YOU_CHAPTER.cards.forEach((card) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "flip-card reveal-item";
    btn.dataset.cardId = card.id;
    btn.setAttribute("aria-pressed", "false");
    btn.setAttribute("aria-label", `${card.titleBn} (${card.labelEn}) — খুলে দেখো`);

    const inner = document.createElement("div");
    inner.className = "flip-card__inner";

    const front = document.createElement("div");
    front.className = "flip-card__face flip-card__face--front";
    front.innerHTML = `
      <span class="flip-card__icon" aria-hidden="true">${card.icon}</span>
      <span class="flip-card__en font-ui">${card.labelEn}</span>
      <h3 class="flip-card__title font-bn">${card.titleBn}</h3>
      <span class="flip-card__cue font-bn">টোকা দিয়ে দেখো ♡</span>
    `;

    const back = document.createElement("div");
    back.className = "flip-card__face flip-card__face--back";

    const backTitle = document.createElement("h3");
    backTitle.className = "flip-card__back-title font-bn";
    backTitle.textContent = card.titleBn;

    const msg = document.createElement("p");
    msg.className = "flip-card__msg font-bn";
    msg.textContent = card.messageBn;

    back.appendChild(backTitle);
    back.appendChild(msg);

    inner.appendChild(front);
    inner.appendChild(back);
    btn.appendChild(inner);

    btn.addEventListener("click", () => {
      const nextFlipped = !btn.classList.contains("is-flipped");
      btn.classList.toggle("is-flipped", nextFlipped);
      btn.setAttribute("aria-pressed", String(nextFlipped));
    });

    storyDom.aboutGrid.appendChild(btn);
  });
}

function populateMediaContainer(container, item) {
  container.innerHTML = "";
  if (!item.isPlaceholder && item.imageSrc) {
    const img = document.createElement("img");
    img.src = item.imageSrc;
    img.alt = item.altBn || item.captionBn;
    img.loading = "lazy";
    container.appendChild(img);
  } else {
    container.appendChild(createPlaceholderFrameSvg());
    const label = document.createElement("span");
    label.className = "polaroid-placeholder-label font-bn";
    label.textContent = "ব্যক্তিগত ছবির ফ্রেম";
    container.appendChild(label);
  }
}

function openMemoryLightbox(index, triggerEl) {
  if (!storyDom?.lightbox || !MEMORIES_CHAPTER.items[index]) return;
  activeLightboxIdx = index;
  lastLightboxTrigger = triggerEl || document.activeElement;
  const item = MEMORIES_CHAPTER.items[index];

  populateMediaContainer(storyDom.lightboxMedia, item);
  storyDom.lightboxCaption.textContent = item.captionBn;
  storyDom.lightboxDate.textContent = item.dateBn || "";
  storyDom.lightbox.hidden = false;

  window.setTimeout(() => {
    storyDom?.lightboxCloseBtn?.focus({ preventScroll: true });
  }, 40);
}

function closeMemoryLightbox() {
  if (!storyDom?.lightbox || storyDom.lightbox.hidden) return;
  storyDom.lightbox.hidden = true;
  if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === "function") {
    lastLightboxTrigger.focus({ preventScroll: true });
  }
  lastLightboxTrigger = null;
}

function stepMemoryLightbox(delta) {
  const total = MEMORIES_CHAPTER.items.length;
  if (!total) return;
  const nextIdx = (activeLightboxIdx + delta + total) % total;
  openMemoryLightbox(nextIdx, lastLightboxTrigger);
}

function renderChapter3Memories() {
  if (!storyDom?.polaroidGallery) return;
  storyDom.polaroidGallery.innerHTML = "";

  MEMORIES_CHAPTER.items.forEach((item, idx) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "polaroid-card reveal-item";
    card.dataset.memoryId = item.id;
    card.style.setProperty("--polaroid-tilt", `${item.rotation ?? 0}deg`);
    card.setAttribute("aria-label", `${item.captionBn} — বড় করে দেখো`);

    const slot = document.createElement("div");
    slot.className = "polaroid-photo-slot";
    populateMediaContainer(slot, item);

    const caption = document.createElement("p");
    caption.className = "polaroid-caption font-bn";
    caption.textContent = item.captionBn;

    card.appendChild(slot);
    card.appendChild(caption);

    if (item.dateBn) {
      const date = document.createElement("span");
      date.className = "polaroid-date font-bn";
      date.textContent = item.dateBn;
      card.appendChild(date);
    }

    card.addEventListener("click", () => openMemoryLightbox(idx, card));
    storyDom.polaroidGallery.appendChild(card);
  });
}

function renderUnsaidMessage(idx, immediate = false) {
  if (!storyDom?.unsaidQuote || !storyDom?.unsaidCounter) return;
  stopTypewriter();

  const total = UNSAID_CHAPTER.messagesBn.length;
  unsaidIndex = Math.max(0, Math.min(idx, total - 1));
  const fullText = UNSAID_CHAPTER.messagesBn[unsaidIndex] || "";

  storyDom.unsaidCounter.textContent = `${toBengaliTwoDigits(unsaidIndex + 1)} / ${toBengaliTwoDigits(total)}`;
  if (storyDom.unsaidPrevBtn) storyDom.unsaidPrevBtn.disabled = unsaidIndex === 0;
  if (storyDom.unsaidNextBtn) storyDom.unsaidNextBtn.disabled = unsaidIndex === total - 1;

  if (immediate || prefersReducedMotion()) {
    storyDom.unsaidQuote.textContent = fullText;
    return;
  }

  let charPos = 0;
  isTypingUnsaid = true;
  storyDom.unsaidQuote.textContent = "";
  storyDom.unsaidQuote.classList.add("is-typing");
  if (storyDom.unsaidSkipBtn) storyDom.unsaidSkipBtn.hidden = false;

  const chars = Array.from(fullText);
  typewriterTimer = window.setInterval(() => {
    charPos += 1;
    storyDom.unsaidQuote.textContent = chars.slice(0, charPos).join("");
    if (charPos >= chars.length) {
      stopTypewriter();
    }
  }, 22);
}

function renderChapter5Envelopes() {
  if (!storyDom?.envelopeGrid) return;
  storyDom.envelopeGrid.innerHTML = "";

  OPEN_WHEN_CHAPTER.envelopes.forEach((env) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "envelope-card reveal-item";
    btn.dataset.envelopeId = env.id;

    if (openedEnvelopeIds.has(env.id)) btn.classList.add("is-opened");
    if (activeEnvelopeId === env.id) btn.classList.add("is-active");

    btn.innerHTML = `
      <span class="envelope-icon" aria-hidden="true">
        <span class="envelope-flap"></span>
        <span class="envelope-seal">♡</span>
      </span>
      <span class="envelope-meta">
        <span class="envelope-meta__en font-ui">${env.titleEn}</span>
        <span class="envelope-meta__bn font-bn">${env.titleBn}</span>
        <span class="envelope-meta__state font-bn">${
          openedEnvelopeIds.has(env.id) ? "পড়া হয়েছে ✓" : "খুলে পড়ো"
        }</span>
      </span>
    `;

    btn.addEventListener("click", () => openEnvelope(env));
    storyDom.envelopeGrid.appendChild(btn);
  });
}

function syncEnvelopeCardStates() {
  if (!storyDom?.envelopeGrid) return;
  storyDom.envelopeGrid.querySelectorAll(".envelope-card").forEach((card) => {
    const id = card.dataset.envelopeId;
    const isOpened = openedEnvelopeIds.has(id);
    const isActive = activeEnvelopeId === id;
    card.classList.toggle("is-opened", isOpened);
    card.classList.toggle("is-active", isActive);
    const stateEl = card.querySelector(".envelope-meta__state");
    if (stateEl) {
      stateEl.textContent = isOpened ? "পড়া হয়েছে ✓" : "খুলে পড়ো";
    }
  });
}

function openEnvelope(env) {
  if (!storyDom?.envelopeReader) return;

  if (activeEnvelopeId === env.id && !storyDom.envelopeReader.hidden) {
    closeEnvelopeReader();
    return;
  }

  activeEnvelopeId = env.id;
  openedEnvelopeIds.add(env.id);

  storyDom.envelopeReaderEn.textContent = env.titleEn;
  storyDom.envelopeReaderBn.textContent = env.titleBn;
  storyDom.envelopeReaderBody.textContent = env.letterBn;
  storyDom.envelopeReader.hidden = false;

  syncEnvelopeCardStates();
}

function closeEnvelopeReader() {
  activeEnvelopeId = null;
  if (storyDom?.envelopeReader) {
    storyDom.envelopeReader.hidden = true;
  }
  syncEnvelopeCardStates();
}

function renderChapter6Question() {
  if (!storyDom?.questionPrompt || !storyDom?.questionOptions) return;
  storyDom.questionPrompt.textContent = QUESTION_CHAPTER.questionBn;
  storyDom.questionOptions.innerHTML = "";

  QUESTION_CHAPTER.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn question-option reveal-item";
    btn.dataset.optionId = opt.id;
    btn.textContent = opt.labelBn;
    const isChosen = chosenOptionId === opt.id;
    btn.classList.toggle("is-chosen", isChosen);
    btn.setAttribute("aria-pressed", String(isChosen));

    btn.addEventListener("click", () => {
      chosenOptionId = opt.id;
      storyDom.questionOptions.querySelectorAll(".question-option").forEach((el) => {
        const match = el.dataset.optionId === opt.id;
        el.classList.toggle("is-chosen", match);
        el.setAttribute("aria-pressed", String(match));
      });
      if (storyDom.questionReaction) {
        storyDom.questionReaction.textContent = opt.reactionBn;
        storyDom.questionReaction.hidden = false;
      }
    });

    storyDom.questionOptions.appendChild(btn);
  });
}

function renderChapterPills() {
  if (!storyDom?.pills) return;
  storyDom.pills.innerHTML = "";

  CHAPTER_META.forEach(({ num }) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "story-pill";
    btn.setAttribute("role", "tab");
    btn.dataset.chapterTarget = String(num);
    btn.textContent = toBengaliTwoDigits(num);

    const isUnlocked = num <= highestUnlocked || AppState.storyCompleted;
    const isCurrent = num === currentChapter;
    btn.classList.toggle("is-unlocked", isUnlocked);
    btn.classList.toggle("is-current", isCurrent);
    btn.setAttribute("aria-selected", String(isCurrent));
    btn.disabled = !isUnlocked;
    btn.setAttribute("aria-label", `অধ্যায় ${toBengaliTwoDigits(num)}`);

    btn.addEventListener("click", () => {
      if (isUnlocked && num !== currentChapter) {
        goToChapter(num);
      }
    });

    storyDom.pills.appendChild(btn);
  });
}

function updateChapterHeaderAndFooter(chapterNum) {
  const entry = CHAPTER_META.find((c) => c.num === chapterNum);
  if (!entry || !storyDom) return;

  if (storyDom.scene) {
    storyDom.scene.setAttribute("data-active-chapter", String(chapterNum));
  }
  if (storyDom.progressLabel) {
    storyDom.progressLabel.textContent = `অধ্যায় ${toBengaliTwoDigits(chapterNum)} / ${toBengaliTwoDigits(CHAPTER_META.length)}`;
  }
  if (storyDom.eyebrow) storyDom.eyebrow.textContent = entry.data.chapterLabelEn;
  if (storyDom.title) storyDom.title.textContent = entry.data.titleBn;
  if (storyDom.intro) storyDom.intro.textContent = entry.data.introBn;

  if (storyDom.prevBtn) {
    storyDom.prevBtn.textContent = chapterNum === 1 ? "← বাগানে ফিরে যাও" : "← আগের অধ্যায়";
  }
  if (storyDom.nextBtn) {
    storyDom.nextBtn.textContent =
      chapterNum === CHAPTER_META.length ? "গল্প শেষ, এবার ঘুরে দেখো ♡" : "পরবর্তী অধ্যায় →";
  }

  renderChapterPills();
}

/**
 * Unlock a chapter sequentially (and preserve access to completed chapters).
 * @param {number} chapterNumber
 */
export function unlockChapter(chapterNumber) {
  const clamped = Math.max(1, Math.min(CHAPTER_META.length, Number(chapterNumber) || 1));
  if (clamped > highestUnlocked) {
    highestUnlocked = clamped;
  }
  renderChapterPills();
  return highestUnlocked;
}

/**
 * Navigate smoothly to any unlocked story chapter (1 - 6).
 * @param {number} chapterNumber
 */
export async function goToChapter(chapterNumber) {
  if (isSwitchingChapter || !storyDom) return false;
  const targetNum = Math.max(1, Math.min(CHAPTER_META.length, Number(chapterNumber) || 1));

  if (targetNum > highestUnlocked && !AppState.storyCompleted) {
    return false;
  }

  const outPanel = storyDom.panels[currentChapter - 1] || null;
  const inPanel = storyDom.panels[targetNum - 1] || null;

  isSwitchingChapter = true;
  try {
    if (currentChapter === 4 && targetNum !== 4) {
      stopTypewriter();
    }
    if (currentChapter === 3 && targetNum !== 3) {
      closeMemoryLightbox();
    }

    currentChapter = targetNum;
    updateChapterHeaderAndFooter(targetNum);

    if (outPanel !== inPanel) {
      await fadeTransition(outPanel, inPanel, { durationMs: 420 });
    } else if (inPanel) {
      inPanel.hidden = false;
    }

    if (inPanel) {
      staggerReveal(inPanel, ".reveal-item", { staggerSec: 0.06 });
    }

    if (targetNum === 4) {
      renderUnsaidMessage(unsaidIndex, false);
    }

    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    return true;
  } finally {
    isSwitchingChapter = false;
  }
}

function enterStoryScene() {
  registerSceneCleanup("story", () => {
    stopTypewriter();
    closeMemoryLightbox();
  });

  const activePanel = storyDom?.panels?.[currentChapter - 1];
  if (activePanel) {
    staggerReveal(activePanel, ".reveal-item", { staggerSec: 0.06 });
  }
  if (currentChapter === 4) {
    renderUnsaidMessage(unsaidIndex, false);
  }
}

export function initChapters() {
  storyDom = {
    scene: document.getElementById("scene-story"),
    progressLabel: document.getElementById("story-progress-label"),
    pills: document.getElementById("story-chapter-pills"),
    eyebrow: document.getElementById("story-chapter-eyebrow"),
    title: document.getElementById("story-chapter-title"),
    intro: document.getElementById("story-chapter-intro"),
    panels: [1, 2, 3, 4, 5, 6].map((n) => document.getElementById(`story-panel-${n}`)),
    timelineList: document.getElementById("timeline-list"),
    aboutGrid: document.getElementById("about-cards-grid"),
    polaroidGallery: document.getElementById("polaroid-gallery"),
    lightbox: document.getElementById("memory-lightbox"),
    lightboxMedia: document.getElementById("lightbox-media"),
    lightboxCaption: document.getElementById("lightbox-caption"),
    lightboxDate: document.getElementById("lightbox-date"),
    lightboxCloseBtn: document.getElementById("lightbox-close-btn"),
    lightboxPrevBtn: document.getElementById("lightbox-prev-btn"),
    lightboxNextBtn: document.getElementById("lightbox-next-btn"),
    unsaidCounter: document.getElementById("unsaid-counter"),
    unsaidQuote: document.getElementById("unsaid-quote-box"),
    unsaidPrevBtn: document.getElementById("unsaid-prev-btn"),
    unsaidSkipBtn: document.getElementById("unsaid-skip-btn"),
    unsaidNextBtn: document.getElementById("unsaid-next-btn"),
    envelopeGrid: document.getElementById("envelope-grid"),
    envelopeReader: document.getElementById("envelope-reader"),
    envelopeReaderEn: document.getElementById("envelope-reader-en"),
    envelopeReaderBn: document.getElementById("envelope-reader-bn"),
    envelopeReaderBody: document.getElementById("envelope-reader-body"),
    envelopeReaderClose: document.getElementById("envelope-reader-close"),
    questionPrompt: document.getElementById("question-prompt"),
    questionOptions: document.getElementById("question-options"),
    questionReaction: document.getElementById("question-reaction"),
    prevBtn: document.getElementById("story-prev-btn"),
    nextBtn: document.getElementById("story-next-btn")
  };

  renderChapter1Timeline();
  renderChapter2AboutCards();
  renderChapter3Memories();
  renderChapter5Envelopes();
  renderChapter6Question();
  updateChapterHeaderAndFooter(1);

  // Lightbox bindings
  storyDom.lightbox?.addEventListener("click", (e) => {
    if (e.target.closest("[data-lightbox-close]")) {
      closeMemoryLightbox();
    }
  });
  storyDom.lightboxPrevBtn?.addEventListener("click", () => stepMemoryLightbox(-1));
  storyDom.lightboxNextBtn?.addEventListener("click", () => stepMemoryLightbox(1));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && storyDom?.lightbox && !storyDom.lightbox.hidden) {
      closeMemoryLightbox();
    }
  });

  // Unsaid Chapter 04 bindings
  storyDom.unsaidPrevBtn?.addEventListener("click", () => {
    if (unsaidIndex > 0) renderUnsaidMessage(unsaidIndex - 1, false);
  });
  storyDom.unsaidNextBtn?.addEventListener("click", () => {
    if (unsaidIndex < UNSAID_CHAPTER.messagesBn.length - 1) {
      renderUnsaidMessage(unsaidIndex + 1, false);
    }
  });
  storyDom.unsaidSkipBtn?.addEventListener("click", () => {
    if (isTypingUnsaid) renderUnsaidMessage(unsaidIndex, true);
  });

  // Envelope reader close
  storyDom.envelopeReaderClose?.addEventListener("click", closeEnvelopeReader);

  // Story chapter footer navigation
  storyDom.prevBtn?.addEventListener("click", async () => {
    if (isSwitchingChapter) return;
    if (currentChapter === 1) {
      await showScene("garden", { durationMs: 850 });
    } else {
      await goToChapter(currentChapter - 1);
    }
  });

  storyDom.nextBtn?.addEventListener("click", async () => {
    if (isSwitchingChapter) return;
    if (currentChapter < CHAPTER_META.length) {
      unlockChapter(currentChapter + 1);
      await goToChapter(currentChapter + 1);
    } else {
      updateState({
        storyCompleted: true,
        surpriseUnlocked: true
      });
      unlockSections("intro", "verification", "ceremony", "garden", "story", "explore", "surprise");
      await showScene("explore", { durationMs: 850 });
    }
  });

  let prevScene = AppState.currentScene;
  subscribeState((state) => {
    if (state.currentScene === "story" && prevScene !== "story") {
      prevScene = "story";
      enterStoryScene();
    } else if (state.currentScene !== "story") {
      prevScene = state.currentScene;
    }
  });
}
