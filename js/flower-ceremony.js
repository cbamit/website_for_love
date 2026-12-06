/**
 * ============================================================================
 * SCENE 02 — THE FLOWER CEREMONY & BOTANICAL SVG ILLUSTRATIONS
 * ============================================================================
 */

import { CEREMONY_CONFIG, FLOWERS } from "../data/flowers.js";
import {
  AppState,
  prefersReducedMotion,
  registerSceneCleanup,
  showScene,
  updateState
} from "./app.js";

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
let svgUidCounter = 0;
let isAnimatingFlower = false;
let activeTimeouts = new Map();

function toBengaliTwoDigits(num) {
  const padded = String(num).padStart(2, "0");
  return padded
    .split("")
    .map((ch) => BN_DIGITS[Number(ch)] ?? ch)
    .join("");
}

function scheduleTimer(fn, ms) {
  const id = window.setTimeout(() => {
    activeTimeouts.delete(id);
    fn();
  }, ms);
  activeTimeouts.set(id, null);
  return id;
}

function clearPendingTimers() {
  activeTimeouts.forEach((resolveFn, id) => {
    window.clearTimeout(id);
    if (typeof resolveFn === "function") resolveFn();
  });
  activeTimeouts.clear();
}

function waitAnimationMs(ms) {
  return new Promise((resolve) => {
    const id = window.setTimeout(() => {
      activeTimeouts.delete(id);
      resolve();
    }, ms);
    activeTimeouts.set(id, resolve);
  });
}

function hasGsap() {
  return typeof window.gsap !== "undefined";
}

function nextUid() {
  svgUidCounter += 1;
  return svgUidCounter;
}

/**
 * Create a bespoke botanical SVG illustration (or custom image if configured)
 * for any flower in FLOWERS. Exported for reuse in Scene 03 Magical Garden
 * and the Surprise Ending.
 *
 * @param {typeof FLOWERS[number]} flower
 * @returns {HTMLElement | SVGSVGElement}
 */
export function createFlowerVisual(flower) {
  if (flower.customImageSrc) {
    const img = document.createElement("img");
    img.src = flower.customImageSrc;
    img.alt = flower.imageAltBn || flower.nameBn;
    img.loading = "lazy";
    return img;
  }

  const uid = nextUid();
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 120 120");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", flower.imageAltBn || flower.nameBn);

  const p1 = flower.palette?.petalPrimary || "#F8F4F7";
  const p2 = flower.palette?.petalSecondary || "#F4BFCB";
  const centerColor = flower.palette?.center || "#F5C982";

  if (flower.id === "kathgolap") {
    // 5 creamy spiral Frangipani petals with sunlit golden center
    svg.innerHTML = `
      <defs>
        <radialGradient id="kg-${uid}" cx="50%" cy="78%" r="72%">
          <stop offset="0%" stop-color="${centerColor}"/>
          <stop offset="36%" stop-color="${p2}"/>
          <stop offset="100%" stop-color="${p1}"/>
        </radialGradient>
      </defs>
      <g transform="translate(60,60)">
        ${[0, 72, 144, 216, 288]
          .map(
            (deg) => `
          <g transform="rotate(${deg})">
            <path d="M0,-4 C-14,-14 -17,-42 0,-48 C15,-42 13,-14 0,-4 Z"
              fill="url(#kg-${uid})" stroke="rgba(255,255,255,0.55)" stroke-width="0.9"/>
          </g>`
          )
          .join("")}
        <circle cx="0" cy="0" r="8.5" fill="${centerColor}"/>
        <circle cx="0" cy="0" r="4.2" fill="#E9AE55"/>
      </g>
    `;
    return svg;
  }

  if (flower.id === "camellia") {
    // Layered romantic Camellia petals with golden stamen dots
    svg.innerHTML = `
      <defs>
        <radialGradient id="cm-${uid}" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stop-color="#FCE4EA"/>
          <stop offset="60%" stop-color="${p1}"/>
          <stop offset="100%" stop-color="${p2}"/>
        </radialGradient>
      </defs>
      <g transform="translate(60,60)">
        ${[0, 45, 90, 135, 180, 225, 270, 315]
          .map(
            (deg) => `
          <ellipse cx="0" cy="-27" rx="16" ry="22" transform="rotate(${deg})"
            fill="url(#cm-${uid})" stroke="rgba(255,255,255,0.4)" stroke-width="0.8"/>`
          )
          .join("")}
        ${[22, 82, 142, 202, 262, 322]
          .map(
            (deg) => `
          <ellipse cx="0" cy="-16" rx="12" ry="15" transform="rotate(${deg})"
            fill="${p1}" stroke="rgba(255,255,255,0.45)" stroke-width="0.8"/>`
          )
          .join("")}
        <circle cx="0" cy="0" r="8" fill="${centerColor}" opacity="0.92"/>
        ${[0, 60, 120, 180, 240, 300]
          .map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const cx = Math.cos(rad) * 10;
            const cy = Math.sin(rad) * 10;
            return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="2" fill="#FFF3D2"/>`;
          })
          .join("")}
      </g>
    `;
    return svg;
  }

  if (flower.id === "bhringaraj") {
    // Delicate starry Bhringaraj with slender ray petals & golden floret center
    svg.innerHTML = `
      <defs>
        <linearGradient id="bh-${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="${p1}"/>
          <stop offset="100%" stop-color="${p2}"/>
        </linearGradient>
      </defs>
      <g transform="translate(60,60)">
        ${Array.from({ length: 14 })
          .map((_, idx) => {
            const deg = idx * (360 / 14);
            return `<ellipse cx="0" cy="-30" rx="6.2" ry="20" transform="rotate(${deg.toFixed(1)})"
              fill="url(#bh-${uid})" stroke="rgba(255,255,255,0.45)" stroke-width="0.6"/>`;
          })
          .join("")}
        <circle cx="0" cy="0" r="14" fill="${centerColor}"/>
        <circle cx="0" cy="0" r="9.5" fill="#E3AE54"/>
        <circle cx="-3" cy="-3" r="1.6" fill="#FFF4D8"/>
        <circle cx="3.5" cy="-2" r="1.4" fill="#FFF4D8"/>
        <circle cx="0" cy="4" r="1.5" fill="#FFF4D8"/>
      </g>
    `;
    return svg;
  }

  if (flower.id === "beli") {
    // Double-layered fragrant white Beli Jasmine star petals
    svg.innerHTML = `
      <defs>
        <radialGradient id="bl-${uid}" cx="50%" cy="50%" r="65%">
          <stop offset="0%" stop-color="${p2}"/>
          <stop offset="100%" stop-color="${p1}"/>
        </radialGradient>
      </defs>
      <g transform="translate(60,60)">
        ${[0, 45, 90, 135, 180, 225, 270, 315]
          .map(
            (deg) => `
          <path d="M0,-6 C-9,-18 -10,-36 0,-46 C10,-36 9,-18 0,-6 Z" transform="rotate(${deg})"
            fill="url(#bl-${uid})" stroke="rgba(247,233,216,0.7)" stroke-width="0.8"/>`
          )
          .join("")}
        ${[22.5, 82.5, 142.5, 202.5, 262.5, 322.5]
          .map(
            (deg) => `
          <path d="M0,-4 C-6,-13 -7,-25 0,-32 C7,-25 6,-13 0,-4 Z" transform="rotate(${deg})"
            fill="#FFFFFF" opacity="0.92"/>`
          )
          .join("")}
        <circle cx="0" cy="0" r="6.5" fill="${centerColor}"/>
        <circle cx="0" cy="0" r="3.2" fill="#F5C982"/>
      </g>
    `;
    return svg;
  }

  if (flower.id === "golap") {
    // Lush sculpted Blush Rose with spiral inner petals
    svg.innerHTML = `
      <defs>
        <radialGradient id="gl-${uid}" cx="45%" cy="40%" r="60%">
          <stop offset="0%" stop-color="#FDE8EE"/>
          <stop offset="55%" stop-color="${p1}"/>
          <stop offset="100%" stop-color="${p2}"/>
        </radialGradient>
      </defs>
      <g transform="translate(60,60)">
        ${[0, 60, 120, 180, 240, 300]
          .map(
            (deg) => `
          <path d="M-20,-10 C-26,-36 26,-36 20,-10 C15,4 -15,4 -20,-10 Z" transform="rotate(${deg}) translate(0,-14)"
            fill="url(#gl-${uid})" stroke="rgba(255,255,255,0.4)" stroke-width="0.8"/>`
          )
          .join("")}
        ${[30, 102, 174, 246, 318]
          .map(
            (deg) => `
          <path d="M-15,-6 C-18,-26 18,-26 15,-6 C11,4 -11,4 -15,-6 Z" transform="rotate(${deg}) translate(0,-8)"
            fill="${p1}" stroke="rgba(255,255,255,0.45)" stroke-width="0.8"/>`
          )
          .join("")}
        <circle cx="0" cy="0" r="11" fill="${p2}"/>
        <path d="M-6,1 C-6,-7 7,-7 6,1 C5,7 -4,6 -2,1 C-1,-2 3,-1 2,2"
          fill="none" stroke="#FDE8EE" stroke-width="2" stroke-linecap="round"/>
      </g>
    `;
    return svg;
  }

  if (flower.id === "poddo") {
    // Layered serene Lotus petals rising into a golden heart
    svg.innerHTML = `
      <defs>
        <linearGradient id="pd-${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FFF5F8"/>
          <stop offset="100%" stop-color="${p2}"/>
        </linearGradient>
      </defs>
      <g transform="translate(60,64)">
        ${[-42, 42]
          .map(
            (deg) => `
          <path d="M0,12 C-16,-6 -16,-32 0,-42 C16,-32 16,-6 0,12 Z" transform="rotate(${deg})"
            fill="${p2}" opacity="0.88" stroke="rgba(255,255,255,0.45)" stroke-width="0.8"/>`
          )
          .join("")}
        ${[-22, 22]
          .map(
            (deg) => `
          <path d="M0,10 C-14,-8 -14,-36 0,-48 C14,-36 14,-8 0,10 Z" transform="rotate(${deg})"
            fill="url(#pd-${uid})" stroke="rgba(255,255,255,0.5)" stroke-width="0.8"/>`
          )
          .join("")}
        <path d="M0,10 C-14,-12 -12,-38 0,-52 C12,-38 14,-12 0,10 Z"
          fill="url(#pd-${uid})" stroke="rgba(255,255,255,0.65)" stroke-width="0.9"/>
        <ellipse cx="0" cy="4" rx="10" ry="5" fill="${centerColor}" opacity="0.92"/>
      </g>
    `;
    return svg;
  }

  if (flower.id === "aparajita") {
    // Twilight-lavender Butterfly Pea blossom with creamy golden throat
    svg.innerHTML = `
      <defs>
        <radialGradient id="ap-${uid}" cx="50%" cy="62%" r="68%">
          <stop offset="0%" stop-color="${p2}"/>
          <stop offset="65%" stop-color="${p1}"/>
          <stop offset="100%" stop-color="#5B5598"/>
        </radialGradient>
      </defs>
      <g transform="translate(60,60)">
        <path d="M0,10 C-36,4 -42,-36 0,-44 C42,-36 36,4 0,10 Z"
          fill="url(#ap-${uid})" stroke="rgba(255,255,255,0.45)" stroke-width="0.9"/>
        <path d="M-4,6 C-26,18 -24,40 -4,38 C4,36 4,18 -4,6 Z"
          fill="${p1}" opacity="0.9" stroke="rgba(255,255,255,0.35)" stroke-width="0.8"/>
        <path d="M4,6 C26,18 24,40 4,38 C-4,36 -4,18 4,6 Z"
          fill="${p1}" opacity="0.9" stroke="rgba(255,255,255,0.35)" stroke-width="0.8"/>
        <ellipse cx="0" cy="-4" rx="11" ry="14" fill="${centerColor}" opacity="0.92"/>
        <circle cx="0" cy="-2" r="4.5" fill="#F5C982"/>
      </g>
    `;
    return svg;
  }

  if (flower.id === "gandharaj") {
    // Creamy swirling Gardenia blossom with soft outer guard petals
    svg.innerHTML = `
      <defs>
        <radialGradient id="gd-${uid}" cx="50%" cy="50%" r="62%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="70%" stop-color="${p1}"/>
          <stop offset="100%" stop-color="${p2}"/>
        </radialGradient>
      </defs>
      <g transform="translate(60,60)">
        ${[0, 60, 120, 180, 240, 300]
          .map(
            (deg) => `
          <path d="M0,-6 C-22,-18 -24,-42 -2,-46 C18,-42 20,-18 0,-6 Z" transform="rotate(${deg})"
            fill="url(#gd-${uid})" stroke="rgba(247,233,216,0.65)" stroke-width="0.8"/>`
          )
          .join("")}
        ${[30, 102, 174, 246, 318]
          .map(
            (deg) => `
          <path d="M0,-4 C-14,-12 -14,-28 0,-30 C13,-28 13,-12 0,-4 Z" transform="rotate(${deg})"
            fill="#FFFFFF" opacity="0.95" stroke="rgba(247,233,216,0.6)" stroke-width="0.7"/>`
          )
          .join("")}
        <circle cx="0" cy="0" r="6" fill="${centerColor}" opacity="0.85"/>
      </g>
    `;
    return svg;
  }

  if (flower.id === "rajanigandha") {
    // Night-blooming Tuberose 6-pointed ivory star floret with blush-tipped glow
    svg.innerHTML = `
      <defs>
        <linearGradient id="rj-${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="${p2}"/>
          <stop offset="45%" stop-color="${p1}"/>
          <stop offset="100%" stop-color="#FFFFFF"/>
        </linearGradient>
      </defs>
      <g transform="translate(60,60)">
        ${[0, 60, 120, 180, 240, 300]
          .map(
            (deg) => `
          <path d="M0,-4 C-11,-14 -12,-36 0,-47 C12,-36 11,-14 0,-4 Z" transform="rotate(${deg})"
            fill="url(#rj-${uid})" stroke="rgba(255,255,255,0.6)" stroke-width="0.8"/>`
          )
          .join("")}
        <circle cx="0" cy="0" r="7.5" fill="${centerColor}" opacity="0.92"/>
        <circle cx="0" cy="0" r="3.4" fill="#FFF7DF"/>
      </g>
    `;
    return svg;
  }

  if (flower.id === "kodom") {
    // Iconic spherical golden-cream Kadamba blossom with radiating floret tips
    svg.innerHTML = `
      <defs>
        <radialGradient id="kd-${uid}" cx="40%" cy="38%" r="60%">
          <stop offset="0%" stop-color="#FFF2CC"/>
          <stop offset="65%" stop-color="${p1}"/>
          <stop offset="100%" stop-color="${centerColor}"/>
        </radialGradient>
      </defs>
      <g transform="translate(60,60)">
        ${Array.from({ length: 18 })
          .map((_, idx) => {
            const deg = idx * 20;
            const rad = (deg * Math.PI) / 180;
            const x2 = Math.cos(rad) * 40;
            const y2 = Math.sin(rad) * 40;
            return `
              <line x1="0" y1="0" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${p2}" stroke-width="1.6" stroke-linecap="round"/>
              <circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="2.7" fill="#FFF7E2"/>
            `;
          })
          .join("")}
        <circle cx="0" cy="0" r="24" fill="url(#kd-${uid})" stroke="rgba(255,247,226,0.55)" stroke-width="1"/>
        <circle cx="-6" cy="-7" r="2.2" fill="#FFF7E2" opacity="0.85"/>
        <circle cx="7" cy="-4" r="2" fill="#FFF7E2" opacity="0.85"/>
        <circle cx="-3" cy="8" r="2.1" fill="#FFF7E2" opacity="0.85"/>
      </g>
    `;
    return svg;
  }

  // Default / Shiuli (Night-flowering Jasmine) — white pinwheel petals + iconic coral-orange center
  svg.innerHTML = `
    <defs>
      <radialGradient id="sh-${uid}" cx="50%" cy="50%" r="55%">
        <stop offset="0%" stop-color="#FFE0C6"/>
        <stop offset="100%" stop-color="${p1}"/>
      </radialGradient>
    </defs>
    <g transform="translate(60,60)">
      ${[0, 60, 120, 180, 240, 300]
        .map(
          (deg) => `
        <path d="M0,-6 C-12,-14 -18,-36 -4,-44 C3,-47 4,-40 7,-42 C16,-34 11,-14 0,-6 Z"
          transform="rotate(${deg})"
          fill="url(#sh-${uid})" stroke="rgba(255,255,255,0.55)" stroke-width="0.8"/>`
        )
        .join("")}
      <circle cx="0" cy="0" r="10.5" fill="${centerColor}"/>
      <circle cx="0" cy="0" r="5.2" fill="#E36D40"/>
    </g>
  `;
  return svg;
}

function getNextPendingIndex() {
  return FLOWERS.findIndex((flower) => !AppState.acceptedFlowers.includes(flower.id));
}

export function spawnBloomParticles(container, xPct, yPct, palette) {
  if (prefersReducedMotion()) return;

  const colors = [
    palette?.petalPrimary || "#F8F4F7",
    palette?.petalSecondary || "#F4BFCB",
    palette?.center || "#F5C982",
    "#F5C982"
  ];

  const count = window.innerWidth >= 768 ? 12 : 8;
  for (let i = 0; i < count; i++) {
    const particle = document.createElement("span");
    particle.className = "bloom-particle";
    const angle = (i / count) * Math.PI * 2 + (i % 2) * 0.22;
    const distance = 22 + (i % 3) * 14;
    const px = Math.cos(angle) * distance;
    const py = Math.sin(angle) * distance - 8;

    particle.style.left = `${xPct}%`;
    particle.style.top = `${yPct}%`;
    particle.style.background = colors[i % colors.length];
    particle.style.setProperty("--px", `${px.toFixed(1)}px`);
    particle.style.setProperty("--py", `${py.toFixed(1)}px`);
    container.appendChild(particle);

    scheduleTimer(() => particle.remove(), 860);
  }
}

export function createMeadowFlowerNode(flower, options = true) {
  const opts = typeof options === "boolean" ? { animateBloom: options } : options;
  const { animateBloom = true, interactive = false, swayDelaySec = 0 } = opts;

  const node = document.createElement(interactive ? "button" : "div");
  if (interactive) {
    node.type = "button";
    node.className = "meadow-flower-node meadow-flower-node--interactive";
    node.setAttribute("aria-label", `${flower.nameBn} (${flower.nameEn}) — ছুঁয়ে দেখো`);
  } else {
    node.className = "meadow-flower-node";
  }
  node.dataset.flowerId = flower.id;
  if (flower.easterEggTarget) {
    node.dataset.easterEggTarget = "true";
  }

  const desktop = flower.gardenSpot?.desktop || { x: 50, y: 68, scale: 1, tilt: 0 };
  const mobile = flower.gardenSpot?.mobile || desktop;

  node.style.setProperty("--spot-x-mobile", `${mobile.x}%`);
  node.style.setProperty("--spot-y-mobile", `${mobile.y}%`);
  node.style.setProperty("--scale-mobile", String(mobile.scale ?? 0.9));
  node.style.setProperty("--tilt-mobile", `${mobile.tilt ?? 0}deg`);

  node.style.setProperty("--spot-x-desktop", `${desktop.x}%`);
  node.style.setProperty("--spot-y-desktop", `${desktop.y}%`);
  node.style.setProperty("--scale-desktop", String(desktop.scale ?? 1));
  node.style.setProperty("--tilt-desktop", `${desktop.tilt ?? 0}deg`);
  node.style.setProperty("--flower-glow", flower.palette?.glow || "rgba(244, 191, 203, 0.45)");

  const stem = document.createElement("span");
  stem.className = "meadow-flower-stem";
  stem.setAttribute("aria-hidden", "true");

  const head = document.createElement("div");
  head.className = "meadow-flower-head";
  if (swayDelaySec) {
    head.style.animationDelay = `${swayDelaySec}s`;
  }
  head.appendChild(createFlowerVisual(flower));

  node.appendChild(stem);
  node.appendChild(head);

  if (animateBloom && !prefersReducedMotion()) {
    node.classList.add("is-blooming");
    const ring = document.createElement("span");
    ring.className = "bloom-ring-fx";
    ring.setAttribute("aria-hidden", "true");
    node.appendChild(ring);

    scheduleTimer(() => {
      node.classList.remove("is-blooming");
      node.classList.add("is-settled");
      ring.remove();
    }, 760);
  } else {
    node.classList.add("is-settled");
  }

  return node;
}

function addMeadowSparkles(sparkleLayer, flowerIndex) {
  if (!sparkleLayer || prefersReducedMotion()) return;

  const positions = [
    { x: 14, y: 34 },
    { x: 30, y: 24 },
    { x: 46, y: 36 },
    { x: 64, y: 28 },
    { x: 82, y: 38 },
    { x: 22, y: 50 },
    { x: 39, y: 44 },
    { x: 56, y: 48 },
    { x: 74, y: 46 },
    { x: 88, y: 52 },
    { x: 50, y: 30 }
  ];

  const pos = positions[flowerIndex % positions.length];
  const sparkle = document.createElement("span");
  sparkle.className = "meadow-sparkle";
  sparkle.style.left = `${pos.x}%`;
  sparkle.style.top = `${pos.y}%`;
  sparkle.style.animationDelay = `${(flowerIndex * 0.4).toFixed(1)}s`;
  sparkleLayer.appendChild(sparkle);
}

function addUnlockedSections(...sectionIds) {
  const merged = new Set(AppState.unlockedSections);
  sectionIds.forEach((id) => merged.add(id));
  return Array.from(merged);
}

let ceremonyDom = null;

function renderProgressDots(activeIndex) {
  if (!ceremonyDom?.progressDots) return;
  const dots = ceremonyDom.progressDots;
  dots.innerHTML = "";

  FLOWERS.forEach((flower, idx) => {
    const dot = document.createElement("span");
    dot.className = "ceremony-progress__dot";
    const accepted = AppState.acceptedFlowers.includes(flower.id);
    if (accepted) {
      dot.classList.add("is-done");
    } else if (idx === activeIndex) {
      dot.classList.add("is-current");
    }
    dots.appendChild(dot);
  });
}

function renderActiveFlowerUI(flower, index, options = {}) {
  const { keepLocked = false } = options;
  if (!ceremonyDom) return;
  const {
    progressText,
    flowerStage,
    flowerArt,
    flowerEn,
    flowerName,
    flowerMsg,
    flowerNote,
    receiveBtn
  } = ceremonyDom;

  if (progressText) {
    progressText.textContent = `${flower.bnNumber || toBengaliTwoDigits(index + 1)} / ${CEREMONY_CONFIG.totalBn}`;
  }
  renderProgressDots(index);

  if (flowerStage) {
    flowerStage.style.setProperty("--flower-glow", flower.palette?.glow || "rgba(244, 191, 203, 0.45)");
  }

  if (flowerArt) {
    flowerArt.innerHTML = "";
    flowerArt.style.opacity = "1";
    flowerArt.appendChild(createFlowerVisual(flower));
  }

  if (flowerEn) flowerEn.textContent = flower.nameEn;
  if (flowerName) flowerName.textContent = flower.nameBn;
  if (flowerMsg) flowerMsg.textContent = flower.messageBn;

  if (flowerNote) {
    const note = (flower.optionalNoteBn || "").trim();
    if (note) {
      flowerNote.textContent = note;
      flowerNote.hidden = false;
    } else {
      flowerNote.textContent = "";
      flowerNote.hidden = true;
    }
  }

  if (receiveBtn) {
    receiveBtn.textContent = flower.buttonLabelBn;
    receiveBtn.dataset.flowerId = flower.id;
    if (!keepLocked) {
      receiveBtn.disabled = false;
      receiveBtn.removeAttribute("aria-busy");
    }
  }
}

function updateMeadowStatus() {
  if (!ceremonyDom?.meadowPreview || !ceremonyDom?.meadowStatus) return;
  const count = AppState.acceptedFlowers.length;
  ceremonyDom.meadowPreview.setAttribute("data-bloom-count", String(count));

  if (count === 0) {
    ceremonyDom.meadowStatus.textContent = "প্রতিটি ফুল গ্রহণের সাথে সাথে বাগানে ফুটে উঠবে...";
  } else if (count < FLOWERS.length) {
    ceremonyDom.meadowStatus.textContent = `${toBengaliTwoDigits(count)}টি ফুল তোমার বাগানে ফুটে উঠেছে 🌸`;
  } else {
    ceremonyDom.meadowStatus.textContent = "সবগুলো ফুল তোমার বাগানে ফুটে উঠেছে ✨";
  }
}

function showCeremonyCompletionView() {
  if (!ceremonyDom) return;
  const { activeView, completeView, progressText, completeHeading, gardenBtn } = ceremonyDom;

  if (progressText) {
    progressText.textContent = `${CEREMONY_CONFIG.totalBn} / ${CEREMONY_CONFIG.totalBn}`;
  }
  renderProgressDots(FLOWERS.length);

  if (completeHeading) {
    completeHeading.textContent = CEREMONY_CONFIG.completionHeadingBn;
  }
  if (gardenBtn) {
    gardenBtn.textContent = CEREMONY_CONFIG.completionButtonBn;
  }

  if (activeView) activeView.hidden = true;
  if (completeView) {
    completeView.hidden = false;
    if (hasGsap() && !prefersReducedMotion()) {
      window.gsap.fromTo(
        completeView,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" }
      );
    }
  }
}

async function animateFlowerToGarden(flower, flowerIndex) {
  if (!ceremonyDom) return;
  const { flowerArt, meadowFlowers, meadowSparkles } = ceremonyDom;
  const reduced = prefersReducedMotion();

  const isDesktop = window.innerWidth >= 768;
  const spot = isDesktop
    ? flower.gardenSpot?.desktop || { x: 50, y: 65 }
    : flower.gardenSpot?.mobile || { x: 50, y: 68 };

  let flyingClone = null;

  if (!reduced && flowerArt && meadowFlowers) {
    const startRect = flowerArt.getBoundingClientRect();
    const meadowRect = meadowFlowers.getBoundingClientRect();

    if (startRect.width > 0 && meadowRect.width > 0) {
      const targetX = meadowRect.left + (meadowRect.width * spot.x) / 100;
      const targetY = meadowRect.top + (meadowRect.height * spot.y) / 100 - 16;

      const deltaX = targetX - (startRect.left + startRect.width / 2);
      const deltaY = targetY - (startRect.top + startRect.height / 2);

      flyingClone = document.createElement("div");
      flyingClone.className = "flying-flower-clone";
      flyingClone.style.left = `${startRect.left}px`;
      flyingClone.style.top = `${startRect.top}px`;
      flyingClone.style.width = `${startRect.width}px`;
      flyingClone.style.height = `${startRect.height}px`;
      flyingClone.appendChild(createFlowerVisual(flower));
      document.body.appendChild(flyingClone);

      flowerArt.style.opacity = "0.18";

      if (hasGsap()) {
        await new Promise((resolve) => {
          window.gsap.to(flyingClone, {
            x: deltaX,
            y: deltaY,
            scale: 0.46,
            rotation: (spot.tilt ?? 0) * 1.4,
            duration: 0.72,
            ease: "power2.inOut",
            onComplete: resolve
          });
        });
      } else {
        flyingClone.style.transition = "transform 680ms cubic-bezier(0.22, 1, 0.36, 1), opacity 680ms ease";
        void flyingClone.offsetWidth;
        flyingClone.style.transform = `translate3d(${deltaX}px, ${deltaY}px, 0) scale(0.46)`;
        await waitAnimationMs(690);
      }

      flyingClone.remove();
    }
  } else if (flowerArt) {
    flowerArt.style.opacity = "0.25";
    await waitAnimationMs(100);
  }

  // Bloom flower in its unique garden coordinate and emit particles
  if (meadowFlowers) {
    const existing = meadowFlowers.querySelector(`[data-flower-id="${flower.id}"]`);
    if (!existing) {
      const node = createMeadowFlowerNode(flower, true);
      meadowFlowers.appendChild(node);
      spawnBloomParticles(meadowFlowers, spot.x, spot.y - 6, flower.palette);
    }
  }

  addMeadowSparkles(meadowSparkles, flowerIndex);

  await waitAnimationMs(reduced ? 120 : 520);
}

/**
 * Receive a single flower in strict sequence, animate it to the garden,
 * emit bloom particles, update state, and advance only after completion.
 *
 * @param {string} flowerId
 * @returns {Promise<boolean>}
 */
export async function receiveFlower(flowerId) {
  if (isAnimatingFlower) return false;

  const nextIdx = getNextPendingIndex();
  if (nextIdx === -1) return false;

  const expectedFlower = FLOWERS[nextIdx];
  if (flowerId && flowerId !== expectedFlower.id) {
    return false;
  }

  if (AppState.acceptedFlowers.includes(expectedFlower.id)) {
    return false;
  }

  isAnimatingFlower = true;
  registerSceneCleanup("ceremony", () => {
    clearPendingTimers();
    document.querySelectorAll(".flying-flower-clone").forEach((el) => el.remove());
    if (ceremonyDom?.activeView) {
      ceremonyDom.activeView.style.opacity = "1";
      ceremonyDom.activeView.style.transform = "none";
    }
    isAnimatingFlower = false;
  });
  if (ceremonyDom?.receiveBtn) {
    ceremonyDom.receiveBtn.disabled = true;
    ceremonyDom.receiveBtn.setAttribute("aria-busy", "true");
  }

  try {
    await animateFlowerToGarden(expectedFlower, nextIdx);

    const updatedFlowers = [...AppState.acceptedFlowers, expectedFlower.id];
    updateState({
      acceptedFlowers: updatedFlowers,
      gardenCompleted: updatedFlowers.length === FLOWERS.length
    });
    updateMeadowStatus();

    const upcomingIdx = getNextPendingIndex();
    const reduced = prefersReducedMotion();

    if (upcomingIdx !== -1) {
      const activeView = ceremonyDom?.activeView;
      if (activeView && !reduced) {
        activeView.style.opacity = "0";
        activeView.style.transform = "translateY(8px)";
        await waitAnimationMs(240);
      }

      renderActiveFlowerUI(FLOWERS[upcomingIdx], upcomingIdx, { keepLocked: true });

      if (activeView && !reduced) {
        activeView.style.opacity = "1";
        activeView.style.transform = "translateY(0)";
        await waitAnimationMs(280);
      }
    } else {
      await waitAnimationMs(reduced ? 100 : 280);
      showCeremonyCompletionView();
    }

    return true;
  } finally {
    isAnimatingFlower = false;
    if (ceremonyDom?.receiveBtn && getNextPendingIndex() !== -1) {
      ceremonyDom.receiveBtn.disabled = false;
      ceremonyDom.receiveBtn.removeAttribute("aria-busy");
    }
  }
}

function hydrateExistingGardenFlowers() {
  if (!ceremonyDom?.meadowFlowers) return;
  ceremonyDom.meadowFlowers.innerHTML = "";
  if (ceremonyDom.meadowSparkles) {
    ceremonyDom.meadowSparkles.innerHTML = "";
  }

  AppState.acceptedFlowers.forEach((flowerId, idx) => {
    const flower = FLOWERS.find((f) => f.id === flowerId);
    if (!flower) return;
    ceremonyDom.meadowFlowers.appendChild(createMeadowFlowerNode(flower, false));
    addMeadowSparkles(ceremonyDom.meadowSparkles, idx);
  });

  updateMeadowStatus();
}

export function initFlowerCeremony() {
  ceremonyDom = {
    greetingEl: document.getElementById("ceremony-heading"),
    progressText: document.getElementById("ceremony-progress-text"),
    progressDots: document.getElementById("ceremony-progress-dots"),
    activeView: document.getElementById("ceremony-active-view"),
    completeView: document.getElementById("ceremony-complete-view"),
    completeHeading: document.getElementById("ceremony-complete-heading"),
    flowerStage: document.getElementById("ceremony-flower-stage"),
    flowerArt: document.getElementById("ceremony-flower-art"),
    flowerEn: document.getElementById("ceremony-flower-en"),
    flowerName: document.getElementById("ceremony-flower-name"),
    flowerMsg: document.getElementById("ceremony-flower-msg"),
    flowerNote: document.getElementById("ceremony-flower-note"),
    receiveBtn: document.getElementById("ceremony-receive-btn"),
    gardenBtn: document.getElementById("ceremony-garden-btn"),
    meadowPreview: document.getElementById("ceremony-garden-preview"),
    meadowSparkles: document.getElementById("ceremony-meadow-sparkles"),
    meadowFlowers: document.getElementById("ceremony-meadow-flowers"),
    meadowStatus: document.getElementById("ceremony-meadow-status")
  };

  if (ceremonyDom.greetingEl && CEREMONY_CONFIG.greetingBn) {
    ceremonyDom.greetingEl.textContent = CEREMONY_CONFIG.greetingBn;
  }

  hydrateExistingGardenFlowers();

  const nextIdx = getNextPendingIndex();
  if (nextIdx === -1) {
    showCeremonyCompletionView();
  } else {
    renderActiveFlowerUI(FLOWERS[nextIdx], nextIdx);
  }

  if (ceremonyDom.receiveBtn) {
    ceremonyDom.receiveBtn.addEventListener("click", () => {
      const targetId = ceremonyDom.receiveBtn.dataset.flowerId;
      receiveFlower(targetId);
    });
  }

  if (ceremonyDom.gardenBtn) {
    let isOpeningGarden = false;
    ceremonyDom.gardenBtn.addEventListener("click", async () => {
      if (isOpeningGarden) return;
      isOpeningGarden = true;
      ceremonyDom.gardenBtn.disabled = true;

      try {
        updateState({
          unlockedSections: addUnlockedSections("intro", "verification", "ceremony", "garden")
        });
        await showScene("garden", { durationMs: 850 });
      } finally {
        isOpeningGarden = false;
        ceremonyDom.gardenBtn.disabled = false;
      }
    });
  }

  registerSceneCleanup("ceremony", () => {
    clearPendingTimers();
    document.querySelectorAll(".flying-flower-clone").forEach((el) => el.remove());
    isAnimatingFlower = false;
  });
}
