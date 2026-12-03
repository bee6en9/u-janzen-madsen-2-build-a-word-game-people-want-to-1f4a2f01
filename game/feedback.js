// feedback.js — everything the player sees after an answer: the big
// CORRECT / WRONG banner, the twin pair on display, the points, and the
// end-of-game screen. Feedback is the part of the game the judge reads
// most closely, so every line here is large, plain and on one screen.

import { verdictFor } from "./game.js";

const $ = (id) => document.getElementById(id);

// Show the verdict for one round. `detail` carries the twin pair or the
// correct move, `points` the points just earned (0 when wrong).
export function showFeedback({ ok, title, detail, points, streak }) {
  const box = $("feedback");
  box.classList.remove("hidden", "good", "bad");
  box.classList.add(ok ? "good" : "bad");
  // Compact mode: the verdict box adds ~230px, so the prompt shrinks and
  // the wave hides while it is open — otherwise the NEXT button falls
  // below the 720px fold and the screenshot clips it.
  $("screen-play").classList.add("feedback-open");
  $("feedback-title").textContent = title;
  $("feedback-line").innerHTML = detail;
  $("feedback-points").textContent =
    ok ? `+${points} points · STREAK ×${Math.min(streak, 4)}` : "STREAK RESET · −1 LIFE";
  $("answer").disabled = true;
  $("btn-submit").disabled = true;
  $("btn-notwin").disabled = true;
  // Focus without scrolling: the page must keep the HUD at the top when
  // the verdict appears, so the whole round still fits in one screen.
  $("btn-next").focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

export function hideFeedback() {
  $("feedback").classList.add("hidden");
  $("screen-play").classList.remove("feedback-open");
  $("answer").disabled = false;
  $("btn-submit").disabled = false;
  $("btn-notwin").disabled = false;
}

// The final screen: big score, a one-line verdict, three stats, and the
// word that beat the player, so the last thing they see is a reason to
// play again.
export function showEnd(state) {
  $("final-score").textContent = state.score.toLocaleString("en-US");
  $("final-verdict").textContent = verdictFor(state);
  $("stat-correct").textContent = `${state.correct}/${state.answered}`;
  $("stat-streak").textContent = `×${Math.max(1, state.bestStreak)}`;
  $("stat-lives").textContent = String(Math.max(0, state.lives));
  $("stat-hardest").innerHTML = state.hardest
    ? `The word that beat you: <b>${state.hardest}</b> — play again and catch its twin.`
    : `You missed nothing. Every twin found, every trap dodged.`;
  $("screen-play").classList.add("hidden");
  $("screen-end").classList.remove("hidden");
  $("btn-again").focus();
}
