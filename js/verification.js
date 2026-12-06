/**
 * ============================================================================
 * SCENE 00 (CINEMATIC OPENING) & SCENE 01 (IDENTITY VERIFICATION GATE)
 * ============================================================================
 * Note: This is a playful romantic gate for the interactive story experience,
 * not secure authentication. No credentials or secrets are stored client-side.
 */

import { IDENTITY_GATE, OPENING_SCENE } from "../data/letters.js";
import {
  AppState,
  prefersReducedMotion,
  registerSceneCleanup,
  showScene,
  updateState
} from "./app.js";

/**
 * Normalize user input by trimming edges, stripping accidental extra spaces,
 * and lowercasing for case-insensitive matching.
 *
 * @param {string} rawInput
 * @returns {string}
 */
export function normalizeIdentityInput(rawInput) {
  if (typeof rawInput !== "string") return "";
  return rawInput.trim().replace(/\s+/g, "").toLowerCase();
}

/**
 * Validate whether the entered name matches one of the accepted names.
 *
 * @param {string} rawInput
 * @returns {{ valid: boolean, normalized: string, matchedName: string | null }}
 */
export function verifyIdentity(rawInput) {
  const normalized = normalizeIdentityInput(rawInput);
  if (!normalized) {
    return { valid: false, normalized: "", matchedName: null };
  }

  const matchedName =
    IDENTITY_GATE.acceptedNames.find(
      (accepted) => normalizeIdentityInput(accepted) === normalized
    ) || null;

  return {
    valid: Boolean(matchedName),
    normalized,
    matchedName
  };
}

function addUnlockedSections(...sectionIds) {
  const merged = new Set(AppState.unlockedSections);
  sectionIds.forEach((id) => merged.add(id));
  return Array.from(merged);
}

function syncCopyFromData(elements) {
  const { introQuote, beginBtn, headingEl, inputEl, submitBtn } = elements;

  if (introQuote && OPENING_SCENE.messageEn) {
    introQuote.textContent = OPENING_SCENE.messageEn;
  }

  if (beginBtn && OPENING_SCENE.ctaEn) {
    const labelText = OPENING_SCENE.ctaEn.replace("♡", "").trim();
    beginBtn.textContent = `${labelText} `;
    const heartSpan = document.createElement("span");
    heartSpan.className = "heart-accent";
    heartSpan.setAttribute("aria-hidden", "true");
    heartSpan.textContent = "♡";
    beginBtn.appendChild(heartSpan);
  }

  if (headingEl && IDENTITY_GATE.promptBn) {
    const lines = IDENTITY_GATE.promptBn.split("\n");
    if (lines.length === 3) {
      headingEl.textContent = "";
      lines.forEach((line, index) => {
        const span = document.createElement("span");
        span.className = index === lines.length - 1 ? "gate-prompt__question" : "gate-prompt__line";
        span.textContent = line;
        headingEl.appendChild(span);
      });
    }
  }

  if (inputEl && IDENTITY_GATE.placeholderBn) {
    inputEl.setAttribute("placeholder", IDENTITY_GATE.placeholderBn);
  }

  if (submitBtn && IDENTITY_GATE.submitButtonBn) {
    submitBtn.textContent = IDENTITY_GATE.submitButtonBn;
  }
}

export function initVerification() {
  const introQuote = document.getElementById("intro-title");
  const beginBtn = document.getElementById("begin-btn");
  const gateCard = document.getElementById("gate-card");
  const headingEl = document.getElementById("verification-heading");
  const formEl = document.getElementById("verification-form");
  const inputEl = document.getElementById("identity-input");
  const submitBtn = document.getElementById("identity-submit");
  const feedbackEl = document.getElementById("verification-feedback");

  syncCopyFromData({ introQuote, beginBtn, headingEl, inputEl, submitBtn });

  let isOpeningTransition = false;
  let isSuccessTransition = false;
  let successTimerId = null;

  const clearFeedback = () => {
    if (feedbackEl) {
      feedbackEl.textContent = "";
      feedbackEl.classList.remove("is-visible", "gate-feedback--error", "gate-feedback--success");
    }
    if (inputEl) {
      inputEl.removeAttribute("aria-invalid");
    }
    if (gateCard) {
      gateCard.classList.remove("is-error", "is-shaking", "is-verified");
    }
  };

  const resetGateTransientState = () => {
    if (successTimerId !== null) {
      window.clearTimeout(successTimerId);
      successTimerId = null;
    }
    isSuccessTransition = false;
    if (submitBtn) submitBtn.disabled = false;
    if (inputEl) inputEl.readOnly = false;
  };

  if (beginBtn) {
    beginBtn.addEventListener("click", async () => {
      if (isOpeningTransition) return;
      isOpeningTransition = true;
      beginBtn.disabled = true;

      try {
        updateState({
          unlockedSections: addUnlockedSections("intro", "verification")
        });

        await showScene("verification", {
          zoomOut: true,
          durationMs: 850,
          focusMain: false
        });

        if (inputEl && !prefersReducedMotion()) {
          window.setTimeout(() => inputEl.focus({ preventScroll: true }), 120);
        } else if (inputEl) {
          inputEl.focus({ preventScroll: true });
        }
      } finally {
        isOpeningTransition = false;
        beginBtn.disabled = false;
      }
    });
  }

  if (inputEl) {
    inputEl.addEventListener("input", () => {
      if (!isSuccessTransition) {
        clearFeedback();
      }
    });
  }

  if (formEl && inputEl) {
    formEl.addEventListener("submit", (event) => {
      event.preventDefault();
      if (isSuccessTransition) return;

      const result = verifyIdentity(inputEl.value);

      if (!result.valid) {
        if (feedbackEl) {
          feedbackEl.textContent = IDENTITY_GATE.invalidMessageBn;
          feedbackEl.classList.remove("gate-feedback--success");
          feedbackEl.classList.add("gate-feedback--error", "is-visible");
        }
        inputEl.setAttribute("aria-invalid", "true");

        if (gateCard) {
          gateCard.classList.remove("is-verified", "is-shaking");
          gateCard.classList.add("is-error");
          if (!prefersReducedMotion()) {
            void gateCard.offsetWidth;
            gateCard.classList.add("is-shaking");
          }
        }

        inputEl.focus({ preventScroll: true });
        return;
      }

      // Valid identity accepted — celebrate & transition into Flower Ceremony
      isSuccessTransition = true;
      if (submitBtn) submitBtn.disabled = true;
      inputEl.readOnly = true;
      inputEl.removeAttribute("aria-invalid");

      if (gateCard) {
        gateCard.classList.remove("is-error", "is-shaking");
        gateCard.classList.add("is-verified");
      }

      if (feedbackEl) {
        feedbackEl.textContent = IDENTITY_GATE.validMessageBn;
        feedbackEl.classList.remove("gate-feedback--error");
        feedbackEl.classList.add("gate-feedback--success", "is-visible");
      }

      updateState({
        verified: true,
        unlockedSections: addUnlockedSections("intro", "verification", "ceremony")
      });

      registerSceneCleanup("verification", resetGateTransientState);

      const holdMs = prefersReducedMotion() ? 350 : 1250;
      successTimerId = window.setTimeout(async () => {
        successTimerId = null;
        await showScene("ceremony", { durationMs: 850 });
        resetGateTransientState();
      }, holdMs);
    });
  }
}
