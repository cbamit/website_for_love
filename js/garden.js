/**
 * ============================================================================
 * SCENE 03 — MAGICAL 2D FANTASY GARDEN & BLOOM ANIMATIONS
 * ============================================================================
 */

import { CEREMONY_CONFIG, FLOWERS } from "../data/flowers.js";
import {
  AppState,
  prefersReducedMotion,
  registerSceneCleanup,
  showScene,
  subscribeState,
  unlockSections,
  updateState
} from "./app.js";
import { createMeadowFlowerNode, spawnBloomParticles } from "./flower-ceremony.js";

const LONG_PRESS_MS = 600;

let gardenDom = null;
let gardenBucket = null;
let lastFocusedBeforeEgg = null;
let gardenTimers = new Map();

function scheduleGardenTimer(fn, ms) {
  const id = window.setTimeout(() => {
    gardenTimers.delete(id);
    fn();
  }, ms);
  gardenTimers.set(id, null);
  return id;
}

function clearGardenTimers() {
  gardenTimers.forEach((resolveFn, id) => {
    window.clearTimeout(id);
    if (typeof resolveFn === "function") resolveFn();
  });
  gardenTimers.clear();
}

function waitGardenMs(ms) {
  return new Promise((resolve) => {
    const id = window.setTimeout(() => {
      gardenTimers.delete(id);
      resolve();
    }, ms);
    gardenTimers.set(id, resolve);
  });
}

function createGrassTuftSvg(variant = 0) {
  const colors = ["#497C70", "#5A9282", "#3D6A62"];
  const c1 = colors[variant % colors.length];
  const c2 = colors[(variant + 1) % colors.length];
  return `
    <svg width="34" height="32" viewBox="0 0 34 32" fill="none">
      <path d="M17 31 Q13 18 6 7 Q13 15 16 31 Z" fill="${c1}"/>
      <path d="M17 31 Q17 15 17 3 Q20 15 18 31 Z" fill="${c2}"/>
      <path d="M18 31 Q22 18 29 9 Q23 18 19 31 Z" fill="${c1}"/>
    </svg>
  `;
}

function createSmallPlantSvg(variant = 0) {
  const leafColor = variant % 2 === 0 ? "#679E8D" : "#77A99A";
  const accent = variant % 2 === 0 ? "#F4BFCB" : "#B4AFDC";
  return `
    <svg width="38" height="40" viewBox="0 0 38 40" fill="none">
      <path d="M19 39 V12" stroke="#4D7E71" stroke-width="2" stroke-linecap="round"/>
      <path d="M19 29 C12 27 8 22 10 18 C14 19 18 24 19 29 Z" fill="${leafColor}"/>
      <path d="M19 25 C26 23 30 18 28 14 C24 15 20 20 19 25 Z" fill="${leafColor}"/>
      <path d="M19 18 C14 15 12 10 15 7 C18 9 19 14 19 18 Z" fill="#82B6A6"/>
      <circle cx="19" cy="9" r="3" fill="${accent}" opacity="0.9"/>
    </svg>
  `;
}

function createButterflySvg(isPink = true) {
  const wing = isPink ? "#F4BFCB" : "#B4AFDC";
  const accent = isPink ? "#F7E9D8" : "#F4BFCB";
  return `
    <svg class="garden-butterfly__wings" viewBox="0 0 28 22" fill="none">
      <path d="M14 11 C9 2 2 4 3 10 C4 14 10 13 14 11 Z" fill="${wing}" opacity="0.92"/>
      <path d="M14 11 C19 2 26 4 25 10 C24 14 18 13 14 11 Z" fill="${wing}" opacity="0.92"/>
      <path d="M14 12 C10 14 6 19 9 20 C12 21 13 16 14 12 Z" fill="${accent}" opacity="0.86"/>
      <path d="M14 12 C18 14 22 19 19 20 C16 21 15 16 14 12 Z" fill="${accent}" opacity="0.86"/>
      <line x1="14" y1="6" x2="14" y2="17" stroke="#F5C982" stroke-width="1.3" stroke-linecap="round"/>
    </svg>
  `;
}

function populateGardenAtmosphere(force = false) {
  if (!gardenDom) return;
  const isDesktop = window.innerWidth >= 768;
  const bucket = isDesktop ? "desktop" : "mobile";
  if (!force && gardenBucket === bucket) return;
  gardenBucket = bucket;

  const { floraLayer, fireflyLayer, butterflyLayer, motesLayer } = gardenDom;
  const reduced = prefersReducedMotion();

  if (floraLayer) {
    floraLayer.innerHTML = "";
    const floraFrag = document.createDocumentFragment();
    const grassCount = isDesktop ? 16 : 9;
    const plantCount = isDesktop ? 7 : 4;
    const blossomCount = isDesktop ? 14 : 8;

    for (let i = 0; i < grassCount; i++) {
      const tuft = document.createElement("div");
      tuft.className = "garden-grass-tuft";
      const x = 6 + ((i * 90) / Math.max(1, grassCount - 1));
      const y = 66 + ((i * 19) % 24);
      tuft.style.left = `${x.toFixed(1)}%`;
      tuft.style.top = `${y}%`;
      tuft.style.setProperty("--sway-dur", `${4.4 + (i % 4) * 0.7}s`);
      tuft.style.setProperty("--sway-delay", `${(i % 5) * 0.35}s`);
      tuft.innerHTML = createGrassTuftSvg(i);
      floraFrag.appendChild(tuft);
    }

    for (let j = 0; j < plantCount; j++) {
      const plant = document.createElement("div");
      plant.className = "garden-small-plant";
      const x = 10 + ((j * 80) / Math.max(1, plantCount - 1));
      const y = 78 + (j % 2) * 8;
      plant.style.left = `${x.toFixed(1)}%`;
      plant.style.top = `${y}%`;
      plant.style.setProperty("--sway-dur", `${5.6 + (j % 3) * 0.8}s`);
      plant.style.setProperty("--sway-delay", `${j * 0.4}s`);
      plant.innerHTML = createSmallPlantSvg(j);
      floraFrag.appendChild(plant);
    }

    const blossomColors = ["#F4BFCB", "#B4AFDC", "#F7E9D8"];
    for (let k = 0; k < blossomCount; k++) {
      const dot = document.createElement("span");
      dot.className = "garden-micro-blossom";
      dot.style.left = `${(k * 29 + 7) % 92 + 4}%`;
      dot.style.top = `${62 + ((k * 13) % 26)}%`;
      dot.style.backgroundColor = blossomColors[k % blossomColors.length];
      dot.style.animationDelay = `${(k * 0.45).toFixed(1)}s`;
      floraFrag.appendChild(dot);
    }

    floraLayer.appendChild(floraFrag);
  }

  if (fireflyLayer) {
    fireflyLayer.innerHTML = "";
    const ffFrag = document.createDocumentFragment();
    const fireflyCount = isDesktop ? 16 : 8;
    for (let f = 0; f < fireflyCount; f++) {
      const ff = document.createElement("span");
      ff.className = "garden-firefly";
      ff.style.left = `${(f * 31 + 9) % 88 + 6}%`;
      ff.style.top = `${(f * 23 + 22) % 64 + 18}%`;
      ff.style.setProperty("--ff-dur", `${6.5 + (f % 4) * 1.6}s`);
      ff.style.setProperty("--ff-delay", `${(f * 0.5).toFixed(1)}s`);
      ffFrag.appendChild(ff);
    }
    fireflyLayer.appendChild(ffFrag);
  }

  if (butterflyLayer) {
    butterflyLayer.innerHTML = "";
    const bfFrag = document.createDocumentFragment();
    const bfSpots = isDesktop
      ? [
          { x: 24, y: 42, pink: true, dur: 11, delay: 0 },
          { x: 64, y: 38, pink: false, dur: 13.5, delay: 1.8 },
          { x: 46, y: 50, pink: true, dur: 12, delay: 0.9 }
        ]
      : [
          { x: 24, y: 44, pink: true, dur: 11, delay: 0 },
          { x: 68, y: 42, pink: false, dur: 13, delay: 1.5 }
        ];

    bfSpots.forEach((spot) => {
      const bf = document.createElement("div");
      bf.className = "garden-butterfly";
      bf.style.left = `${spot.x}%`;
      bf.style.top = `${spot.y}%`;
      bf.style.setProperty("--bf-dur", `${spot.dur}s`);
      bf.style.setProperty("--bf-delay", `${spot.delay}s`);
      bf.innerHTML = createButterflySvg(spot.pink);
      bfFrag.appendChild(bf);
    });
    butterflyLayer.appendChild(bfFrag);
  }

  if (motesLayer) {
    motesLayer.innerHTML = "";
    if (!reduced) {
      const moteFrag = document.createDocumentFragment();
      const moteCount = isDesktop ? 14 : 7;
      for (let m = 0; m < moteCount; m++) {
        const mote = document.createElement("span");
        mote.className = "garden-mote";
        const size = 4 + (m % 3) * 2;
        mote.style.width = `${size}px`;
        mote.style.height = `${size}px`;
        mote.style.left = `${(m * 37 + 12) % 86 + 7}%`;
        mote.style.top = `${(m * 29 + 18) % 68 + 14}%`;
        mote.style.setProperty("--mote-dur", `${8.5 + (m % 4) * 2}s`);
        mote.style.setProperty("--mote-delay", `${(m * 0.6).toFixed(1)}s`);
        moteFrag.appendChild(mote);
      }
      motesLayer.appendChild(moteFrag);
    }
  }
}

function showFlowerToast(flower) {
  if (!gardenDom?.toast) return;
  const note = (flower.optionalNoteBn || "").trim();
  const isDefaultPlaceholder = note.startsWith("[");
  const displayMsg = note && !isDefaultPlaceholder ? `${flower.nameBn}: ${note}` : `${flower.nameBn} — ${flower.messageBn}`;

  gardenDom.toast.textContent = displayMsg;
  gardenDom.toast.hidden = false;

  if (gardenDom.flowersLayer) {
    gardenDom.flowersLayer.querySelectorAll(".meadow-flower-node").forEach((n) => {
      n.classList.toggle("is-selected", n.dataset.flowerId === flower.id);
    });
  }
}

function openEasterEgg(triggerEl) {
  if (!gardenDom?.easterEggDialog || !gardenDom?.easterEggText) return;
  lastFocusedBeforeEgg = triggerEl || document.activeElement;
  gardenDom.easterEggText.textContent = CEREMONY_CONFIG.easterEggMessageBn;
  gardenDom.easterEggDialog.hidden = false;

  if (gardenDom.flowersLayer && triggerEl) {
    const spot = window.innerWidth >= 768 ? 50 : 56;
    const rose = FLOWERS.find((f) => f.easterEggTarget);
    const roseSpot = rose?.gardenSpot?.[window.innerWidth >= 768 ? "desktop" : "mobile"];
    spawnBloomParticles(
      gardenDom.flowersLayer,
      roseSpot?.x ?? spot,
      (roseSpot?.y ?? 62) - 6,
      rose?.palette
    );
  }

  scheduleGardenTimer(() => {
    gardenDom?.easterEggClose?.focus({ preventScroll: true });
  }, 50);
}

function closeEasterEgg() {
  if (!gardenDom?.easterEggDialog) return;
  gardenDom.easterEggDialog.hidden = true;
  if (lastFocusedBeforeEgg && typeof lastFocusedBeforeEgg.focus === "function") {
    lastFocusedBeforeEgg.focus({ preventScroll: true });
  }
  lastFocusedBeforeEgg = null;
}

function attachFlowerInteractions(node, flower) {
  let holdTimer = null;
  let longPressTriggered = false;

  const cancelHold = () => {
    if (holdTimer !== null) {
      window.clearTimeout(holdTimer);
      gardenTimers.delete(holdTimer);
      holdTimer = null;
    }
    node.classList.remove("is-holding");
  };

  node.addEventListener("contextmenu", (e) => {
    e.preventDefault();
  });

  node.addEventListener("pointerdown", (e) => {
    if (e.button && e.button !== 0) return;
    longPressTriggered = false;

    if (flower.easterEggTarget) {
      node.classList.add("is-holding");
      holdTimer = window.setTimeout(() => {
        gardenTimers.delete(holdTimer);
        holdTimer = null;
        longPressTriggered = true;
        node.classList.remove("is-holding");
        openEasterEgg(node);
      }, LONG_PRESS_MS);
      gardenTimers.set(holdTimer, null);
    }
  });

  node.addEventListener("pointerup", cancelHold);
  node.addEventListener("pointercancel", cancelHold);
  node.addEventListener("pointerleave", cancelHold);

  node.addEventListener("click", (e) => {
    if (longPressTriggered) {
      e.preventDefault();
      longPressTriggered = false;
      return;
    }
    showFlowerToast(flower);
    bloomFlower(flower.id, { withRing: true });
  });

  node.addEventListener("keydown", (e) => {
    if (flower.easterEggTarget && e.shiftKey && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      openEasterEgg(node);
    }
  });
}

function getGardenFlowerList() {
  if (AppState.acceptedFlowers.length > 0) {
    return FLOWERS.filter((f) => AppState.acceptedFlowers.includes(f.id));
  }
  return FLOWERS;
}

function renderGardenFlowers(animateWave = false) {
  if (!gardenDom?.flowersLayer) return;
  gardenDom.flowersLayer.innerHTML = "";

  const flowersToShow = getGardenFlowerList();
  flowersToShow.forEach((flower, idx) => {
    const node = createMeadowFlowerNode(flower, {
      animateBloom: animateWave,
      interactive: true,
      swayDelaySec: Number((idx * 0.45).toFixed(2))
    });
    attachFlowerInteractions(node, flower);
    gardenDom.flowersLayer.appendChild(node);
  });
}

/**
 * Animate a specific flower blooming at its unique coordinate in the Magical Garden.
 * @param {string} flowerId
 * @param {{ withRing?: boolean }} [options]
 * @returns {boolean}
 */
export function bloomFlower(flowerId, options = {}) {
  if (!gardenDom?.flowersLayer) return false;
  const flower = FLOWERS.find((f) => f.id === flowerId);
  if (!flower) return false;

  let node = gardenDom.flowersLayer.querySelector(`[data-flower-id="${flower.id}"]`);
  if (!node) {
    node = createMeadowFlowerNode(flower, {
      animateBloom: true,
      interactive: true,
      swayDelaySec: (flower.order || 1) * 0.4
    });
    attachFlowerInteractions(node, flower);
    gardenDom.flowersLayer.appendChild(node);
  } else if (!prefersReducedMotion()) {
    node.classList.remove("is-settled", "is-blooming");
    void node.offsetWidth;
    node.classList.add("is-blooming");
    if (options.withRing) {
      const ring = document.createElement("span");
      ring.className = "bloom-ring-fx";
      ring.setAttribute("aria-hidden", "true");
      node.appendChild(ring);
      scheduleGardenTimer(() => ring.remove(), 740);
    }
    scheduleGardenTimer(() => {
      node.classList.remove("is-blooming");
      node.classList.add("is-settled");
    }, 700);
  }

  const isDesktop = window.innerWidth >= 768;
  const spot = isDesktop
    ? flower.gardenSpot?.desktop || { x: 50, y: 68 }
    : flower.gardenSpot?.mobile || { x: 50, y: 68 };
  spawnBloomParticles(gardenDom.flowersLayer, spot.x, spot.y - 6, flower.palette);
  return true;
}

/**
 * Expand the garden to full screen, gently animate all flowers in sequence,
 * and play the moonlit completion effect.
 */
export async function completeGarden() {
  if (!gardenDom?.stage) return;

  gardenDom.stage.classList.add("garden-stage--fullscreen", "is-expanded");
  if (!AppState.gardenCompleted && AppState.acceptedFlowers.length === FLOWERS.length) {
    updateState({ gardenCompleted: true });
  }

  populateGardenAtmosphere();
  renderGardenFlowers(false);

  if (gardenDom.completionFx && !prefersReducedMotion()) {
    gardenDom.completionFx.classList.remove("is-playing");
    void gardenDom.completionFx.offsetWidth;
    gardenDom.completionFx.classList.add("is-playing");
  }

  const flowers = getGardenFlowerList();
  const reduced = prefersReducedMotion();
  for (let i = 0; i < flowers.length; i++) {
    if (AppState.currentScene !== "garden") break;
    bloomFlower(flowers[i].id, { withRing: !reduced });
    if (!reduced) {
      await waitGardenMs(140);
    }
  }
}

function enterGardenScene() {
  registerSceneCleanup("garden", () => {
    clearGardenTimers();
    closeEasterEgg();
    if (gardenDom?.completionFx) {
      gardenDom.completionFx.classList.remove("is-playing");
    }
  });
  completeGarden();
}

export function initGarden() {
  gardenDom = {
    stage: document.getElementById("magical-garden-stage"),
    floraLayer: document.getElementById("garden-flora-layer"),
    flowersLayer: document.getElementById("garden-flowers-layer"),
    fireflyLayer: document.getElementById("garden-firefly-layer"),
    butterflyLayer: document.getElementById("garden-butterfly-layer"),
    motesLayer: document.getElementById("garden-motes-layer"),
    completionFx: document.getElementById("garden-completion-fx"),
    toast: document.getElementById("garden-flower-toast"),
    storyBtn: document.getElementById("garden-story-btn"),
    easterEggDialog: document.getElementById("garden-easter-egg"),
    easterEggText: document.getElementById("easter-egg-message"),
    easterEggClose: document.getElementById("easter-egg-close")
  };

  populateGardenAtmosphere(true);
  renderGardenFlowers(false);

  if (gardenDom.easterEggClose) {
    gardenDom.easterEggClose.addEventListener("click", closeEasterEgg);
  }

  if (gardenDom.easterEggDialog) {
    gardenDom.easterEggDialog.addEventListener("click", (e) => {
      if (e.target === gardenDom.easterEggDialog) {
        closeEasterEgg();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && gardenDom?.easterEggDialog && !gardenDom.easterEggDialog.hidden) {
      closeEasterEgg();
    }
  });

  if (gardenDom.storyBtn) {
    let isNavigating = false;
    gardenDom.storyBtn.addEventListener("click", async () => {
      if (isNavigating) return;
      isNavigating = true;
      gardenDom.storyBtn.disabled = true;
      try {
        unlockSections("intro", "verification", "ceremony", "garden", "story");
        await showScene("story", { durationMs: 850 });
      } finally {
        isNavigating = false;
        gardenDom.storyBtn.disabled = false;
      }
    });
  }

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      populateGardenAtmosphere();
    }, 200);
  });

  let prevScene = AppState.currentScene;
  subscribeState((state) => {
    if (state.currentScene === "garden" && prevScene !== "garden") {
      prevScene = "garden";
      enterGardenScene();
    } else if (state.currentScene !== "garden") {
      prevScene = state.currentScene;
    }
  });
}
