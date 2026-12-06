/**
 * ============================================================================
 * AMU FOR HIMI — CORE APPLICATION STATE, SCENE ROUTER & ANIMATION ENGINE
 * ============================================================================
 */

import { initVerification } from "./verification.js";
import { initFlowerCeremony } from "./flower-ceremony.js";
import { initGarden } from "./garden.js";
import { initNavigation } from "./navigation.js";
import { initChapters } from "./chapters.js";
import { initSurprise } from "./surprise.js";

/**
 * Centralized Application State (single source of truth)
 */
export const AppState = {
  currentScene: "intro",
  verified: false,
  acceptedFlowers: [],
  gardenCompleted: false,
  storyCompleted: false,
  unlockedSections: ["intro"],
  surpriseUnlocked: false
};

const stateSubscribers = new Set();
const sceneCleanupMap = new Map();
let isTransitioning = false;
let activeStarBucket = null;

/**
 * Subscribe to centralized state changes.
 * @param {(state: typeof AppState) => void} listener
 * @returns {() => void} unsubscribe function
 */
export function subscribeState(listener) {
  stateSubscribers.add(listener);
  return () => stateSubscribers.delete(listener);
}

/**
 * Update centralized state immutably for array/boolean props and notify subscribers.
 * @param {Partial<typeof AppState>} patch
 */
export function updateState(patch) {
  Object.assign(AppState, patch);
  stateSubscribers.forEach((listener) => {
    try {
      listener(AppState);
    } catch (err) {
      console.error("[AppState] Subscriber error:", err);
    }
  });
}

/**
 * Merge newly unlocked section IDs into AppState.unlockedSections without duplicates.
 * @param {...string} sectionIds
 * @returns {string[]}
 */
export function unlockSections(...sectionIds) {
  const merged = new Set(AppState.unlockedSections);
  sectionIds.forEach((id) => merged.add(id));
  const next = Array.from(merged);
  updateState({ unlockedSections: next });
  return next;
}

/**
 * Register a cleanup callback for a specific scene ID (prevents listener/animation leaks).
 * @param {string} sceneId
 * @param {() => void} cleanupFn
 */
export function registerSceneCleanup(sceneId, cleanupFn) {
  if (!sceneCleanupMap.has(sceneId)) {
    sceneCleanupMap.set(sceneId, new Set());
  }
  sceneCleanupMap.get(sceneId).add(cleanupFn);
}

function runSceneCleanup(sceneId) {
  const callbacks = sceneCleanupMap.get(sceneId);
  if (!callbacks) return;
  callbacks.forEach((fn) => {
    try {
      fn();
    } catch (err) {
      console.error(`[Cleanup:${sceneId}]`, err);
    }
  });
  callbacks.clear();
}

/**
 * Check OS/browser reduced-motion preference dynamically.
 */
export function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function hasGsap() {
  return typeof window.gsap !== "undefined";
}

function waitMs(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

/**
 * Reusable global fade transition between an outgoing element and an incoming element.
 * Uses GSAP when available and falls back gracefully to CSS classes / instant switch for reduced motion.
 *
 * @param {HTMLElement | null} outEl
 * @param {HTMLElement | null} inEl
 * @param {{ durationMs?: number, zoomOut?: boolean }} [options]
 */
export async function fadeTransition(outEl, inEl, options = {}) {
  const reduced = prefersReducedMotion();
  const durationSec = reduced ? 0.08 : (options.durationMs ?? 750) / 1000;
  const zoomOut = Boolean(options.zoomOut) && !reduced;

  if (outEl && outEl !== inEl) {
    if (hasGsap() && !reduced) {
      await new Promise((resolve) => {
        window.gsap.killTweensOf(outEl);
        window.gsap.to(outEl, {
          opacity: 0,
          scale: zoomOut ? 1.055 : 0.99,
          duration: durationSec * 0.65,
          ease: "power2.inOut",
          onComplete: resolve
        });
      });
    } else {
      outEl.classList.remove("is-active");
      outEl.classList.add(zoomOut ? "is-zooming-out" : "is-exiting");
      await waitMs(reduced ? 50 : Math.round((options.durationMs ?? 750) * 0.6));
      outEl.classList.remove("is-exiting", "is-zooming-out");
    }

    outEl.hidden = true;
    outEl.setAttribute("aria-hidden", "true");
    if (hasGsap()) {
      window.gsap.set(outEl, { clearProps: "opacity,transform" });
    }
  }

  if (inEl) {
    inEl.hidden = false;
    inEl.removeAttribute("aria-hidden");

    if (hasGsap() && !reduced) {
      window.gsap.killTweensOf(inEl);
      window.gsap.fromTo(
        inEl,
        { opacity: 0, y: 12, scale: 0.992 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: durationSec,
          ease: "power3.out",
          clearProps: "transform"
        }
      );
    } else {
      inEl.classList.add("is-entering");
      // Force reflow before switching class for CSS transition
      void inEl.offsetWidth;
      inEl.classList.remove("is-entering");
      inEl.classList.add("is-active");
    }
  }
}

/**
 * Reusable staggered reveal for child elements inside a container.
 * @param {HTMLElement} container
 * @param {string} selector
 * @param {{ delaySec?: number, staggerSec?: number, durationSec?: number }} [options]
 */
export function staggerReveal(container, selector = ".reveal-item", options = {}) {
  if (!container) return;
  const items = Array.from(container.querySelectorAll(selector));
  if (!items.length) return;

  const reduced = prefersReducedMotion();
  if (reduced) {
    items.forEach((el) => {
      el.classList.add("is-visible");
      el.style.opacity = "1";
      el.style.transform = "none";
    });
    return;
  }

  if (hasGsap()) {
    window.gsap.fromTo(
      items,
      { opacity: 0, y: 14 },
      {
        opacity: 1,
        y: 0,
        duration: options.durationSec ?? 0.65,
        stagger: options.staggerSec ?? 0.1,
        delay: options.delaySec ?? 0,
        ease: "power3.out",
        clearProps: "transform",
        onComplete: () => {
          items.forEach((el) => el.classList.add("is-visible"));
        }
      }
    );
  } else {
    items.forEach((el, index) => {
      const delayMs = ((options.delaySec ?? 0) + index * (options.staggerSec ?? 0.08)) * 1000;
      window.setTimeout(() => {
        el.classList.add("is-visible");
      }, delayMs);
    });
  }
}

/**
 * Transition to a scene by its `data-scene` identifier.
 * @param {string} sceneId
 * @param {{ zoomOut?: boolean, durationMs?: number, focusMain?: boolean }} [options]
 */
export async function showScene(sceneId, options = {}) {
  if (isTransitioning || AppState.currentScene === sceneId) {
    return false;
  }

  const nextScene = document.querySelector(`.scene[data-scene="${sceneId}"]`);
  if (!nextScene) {
    console.warn(`[showScene] Unknown scene: "${sceneId}"`);
    return false;
  }

  const currentSceneEl = document.querySelector(`.scene[data-scene="${AppState.currentScene}"]`);
  isTransitioning = true;

  try {
    runSceneCleanup(AppState.currentScene);
    await fadeTransition(currentSceneEl, nextScene, options);
    updateState({ currentScene: sceneId });
    syncSceneSwitcherPills(sceneId);

    // Ensure revealed items inside newly opened scene are visible
    staggerReveal(nextScene, ".reveal-item", { staggerSec: 0.08 });

    if (options.focusMain !== false) {
      const heading = nextScene.querySelector("h1, h2");
      if (heading) {
        heading.setAttribute("tabindex", "-1");
        heading.focus({ preventScroll: true });
      }
    }
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    return true;
  } finally {
    isTransitioning = false;
  }
}

function syncSceneSwitcherPills(activeId) {
  const pills = document.querySelectorAll(".scene-pill-bar [data-goto-scene]");
  pills.forEach((btn) => {
    const isMatch = btn.getAttribute("data-goto-scene") === activeId;
    btn.setAttribute("aria-pressed", String(isMatch));
  });
}

/**
 * Adaptive Ambient Starfield & Floating Particles (lightweight on mobile, richer on desktop).
 */
export function initAmbientStage() {
  const starLayer = document.getElementById("starfield-layer");
  if (!starLayer) return;

  const isDesktop = window.innerWidth >= 768;
  const bucket = isDesktop ? "desktop" : "mobile";
  if (activeStarBucket === bucket && starLayer.childElementCount > 0) return;

  activeStarBucket = bucket;
  starLayer.innerHTML = "";

  const reduced = prefersReducedMotion();
  const starCount = isDesktop ? 32 : 16;
  const particleCount = reduced ? 0 : isDesktop ? 10 : 5;

  const fragment = document.createDocumentFragment();

  for (let i = 0; i < starCount; i++) {
    const star = document.createElement("span");
    star.className = "ambient-star";
    const size = (i % 3 === 0 ? 2.5 : 1.6);
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${(i * 37 + 11) % 97}%`;
    star.style.top = `${(i * 53 + 7) % 94}%`;
    star.style.setProperty("--star-dur", `${3.2 + (i % 5) * 0.85}s`);
    star.style.setProperty("--star-delay", `${(i % 7) * 0.4}s`);
    fragment.appendChild(star);
  }

  for (let j = 0; j < particleCount; j++) {
    const particle = document.createElement("span");
    particle.className = "ambient-particle";
    const size = 4 + (j % 3) * 2;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${(j * 43 + 15) % 92}%`;
    particle.style.top = `${(j * 61 + 19) % 88}%`;
    particle.style.setProperty("--particle-dur", `${7 + (j % 4) * 2.2}s`);
    particle.style.setProperty("--particle-delay", `${j * 0.45}s`);
    fragment.appendChild(particle);
  }

  starLayer.appendChild(fragment);
}

/**
 * 5-Step Initial Loading Sequence (Section 3 of spec):
 * 1. Black screen -> 2. Background fade-in -> 3. Decorative stars/orbs
 * -> 4. Headings & text -> 5. Interactive controls
 */
async function runBootSequence() {
  const curtain = document.getElementById("boot-curtain");
  const ambient = document.getElementById("ambient-stage");
  const introScene = document.getElementById("scene-intro");
  const reduced = prefersReducedMotion();

  if (reduced) {
    if (curtain) curtain.classList.add("is-cleared");
    staggerReveal(introScene, ".reveal-item");
    return;
  }

  // Brief hold on black curtain before fading into background (~1.9s total cinematic opening)
  await waitMs(160);

  if (hasGsap()) {
    const tl = window.gsap.timeline({ defaults: { ease: "power2.out" } });
    if (curtain) {
      tl.to(curtain, {
        opacity: 0,
        duration: 1.0,
        onComplete: () => curtain.classList.add("is-cleared")
      });
    }
    if (ambient) {
      tl.fromTo(ambient, { opacity: 0 }, { opacity: 1, duration: 0.9 }, "-=0.65");
    }
    if (introScene) {
      const textItems = introScene.querySelectorAll('[data-boot-step="text"]');
      const controlItems = introScene.querySelectorAll('[data-boot-step="controls"]');

      tl.fromTo(
        textItems,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.78,
          stagger: 0.16,
          onComplete: () => textItems.forEach((el) => el.classList.add("is-visible"))
        },
        "-=0.4"
      );

      tl.fromTo(
        controlItems,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.12,
          onComplete: () => controlItems.forEach((el) => el.classList.add("is-visible"))
        },
        "-=0.28"
      );
    }
  } else {
    if (curtain) {
      curtain.style.transition = "opacity 900ms ease";
      curtain.style.opacity = "0";
      window.setTimeout(() => curtain.classList.add("is-cleared"), 920);
    }
    if (ambient) {
      ambient.style.opacity = "0";
      ambient.style.transition = "opacity 900ms ease";
      window.setTimeout(() => {
        ambient.style.opacity = "1";
      }, 180);
    }
    await waitMs(480);
    staggerReveal(introScene, '[data-boot-step="text"]', { staggerSec: 0.16 });
    await waitMs(520);
    staggerReveal(introScene, '[data-boot-step="controls"]', { staggerSec: 0.12 });
  }
}

function bindFoundationControls() {
  document.addEventListener("click", (event) => {
    const targetBtn = event.target.closest("[data-goto-scene]");
    if (!targetBtn) return;
    const destination = targetBtn.getAttribute("data-goto-scene");
    if (destination) {
      showScene(destination);
    }
  });

  const statusEl = document.getElementById("viewport-status");
  const updateViewportLabel = () => {
    if (!statusEl) return;
    const width = window.innerWidth;
    let tier = "Large Desktop (1440px+)";
    if (width <= 360) tier = "Small Mobile (<=360px)";
    else if (width <= 480) tier = "Standard Mobile (361-480px)";
    else if (width <= 767) tier = "Large Mobile (481-767px)";
    else if (width <= 1023) tier = "Tablet (768-1023px)";
    else if (width <= 1439) tier = "Desktop (1024-1439px)";

    statusEl.textContent = `Phase 1 Foundation Ready • Breakpoint: ${tier} (${width}px)`;
  };

  updateViewportLabel();

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      initAmbientStage();
      updateViewportLabel();
    }, 180);
  });
}

function bootstrap() {
  if (hasGsap() && typeof window.ScrollTrigger !== "undefined") {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }

  initAmbientStage();
  bindFoundationControls();

  // Initialize module scaffolds cleanly for upcoming phases
  initVerification();
  initFlowerCeremony();
  initGarden();
  initChapters();
  initNavigation();
  initSurprise();

  runBootSequence();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrap, { once: true });
} else {
  bootstrap();
}
