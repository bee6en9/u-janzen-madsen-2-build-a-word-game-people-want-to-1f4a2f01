// main.js — bootstrap and wiring for SOUNDALIKE.
// Owns the screens, the HUD, the 20-second timer and every button and key.
// The rules themselves live in game.js, the words in words.js, the
// verdicts in feedback.js — this file only connects them to the page.
//
// Demo mode (for the maker's own screenshots only): open the page with
// ?demo=round to freeze a round in progress, ?demo=correct to freeze the
// feedback after a right answer, ?demo=correct-notwin to freeze the
// feedback after a right NO TWIN, ?demo=wrong to freeze the feedback
// after a wrong answer, or ?demo=end to freeze the final screen.

import {
  TOTAL_ROUNDS,
  ROUND_SECONDS,
  newGame,
  currentRound,
  tierLabel,
  judgeGuess,
  judgeNoTwin,
  applyResult,
  advance,
} from "./game.js";
import { showFeedback, hideFeedback, showEnd } from "./feedback.js";
import { feelCorrect, feelMilestone, feelWrong } from "./feel.js";

const $ = (id) => document.getElementById(id);

let state = null;
let secondsLeft = ROUND_SECONDS;
let timerId = null;
let waiting = false; // true while feedback is on screen

function show(id) {
  for (const screen of ["screen-start", "screen-play", "screen-end"]) {
    $(screen).classList.toggle("hidden", screen !== id);
  }
}

function renderHud() {
  const round = currentRound(state);
  $("hud-round").textContent = `${round.round}/${TOTAL_ROUNDS}`;
  $("hud-score").textContent = state.score.toLocaleString("en-US");
  $("hud-streak").textContent = `×${Math.max(1, state.streak)}`;
  $("hud-lives").textContent = "♥".repeat(Math.max(0, state.lives)) + "♡".repeat(Math.max(0, 3 - state.lives));
  // Progress dots: past rounds filled, the current one lit, the rest dim.
  const dots = $("round-dots");
  if (dots.childElementCount !== TOTAL_ROUNDS) {
    dots.replaceChildren(
      ...Array.from({ length: TOTAL_ROUNDS }, () => {
        const dot = document.createElement("span");
        dot.className = "dot";
        return dot;
      }),
    );
  }
  for (const [i, dot] of [...dots.children].entries()) {
    dot.classList.toggle("done", i < state.roundIndex);
    dot.classList.toggle("current", i === state.roundIndex);
  }
  // The tier being played right now, so the difficulty climb is visible.
  // Colour-coded per tier (EASY green, MEDIUM yellow, HARD red) so the
  // climb reads at a glance even on a thumbnail contact sheet.
  const tier = tierLabel(round.round);
  $("tier-label").textContent = `TIER: ${tier}`;
  const tierClass = tier === "EASY" ? "tier-easy" : tier === "MEDIUM" ? "tier-medium" : "tier-hard";
  for (const el of [$("tier-label"), $("timer-fill")]) {
    el.classList.remove("tier-easy", "tier-medium", "tier-hard");
    el.classList.add(tierClass);
  }
  renderTime();
}

function renderTime() {
  $("hud-time").textContent = String(secondsLeft);
  $("hud-time").classList.toggle("low", secondsLeft <= 5);
  $("timer-fill").style.width = `${(secondsLeft / ROUND_SECONDS) * 100}%`;
  $("timer-fill").classList.toggle("low", secondsLeft <= 5);
}

function startTimer() {
  stopTimer();
  timerId = setInterval(() => {
    secondsLeft--;
    renderTime();
    if (secondsLeft <= 0) {
      stopTimer();
      // The timeout line must not claim a twin exists on a no-twin round.
      const round = currentRound(state);
      resolveRound(
        false,
        "Time ran out!",
        round.kind === "notwin"
          ? `${round.prompt} has no twin — the right move was NO TWIN.`
          : `The twin of ${round.prompt} was waiting.`,
      );
    }
  }, 1000);
}

function stopTimer() {
  if (timerId !== null) clearInterval(timerId);
  timerId = null;
}

function renderRound() {
  const round = currentRound(state);
  secondsLeft = ROUND_SECONDS;
  waiting = false;
  hideFeedback();
  $("prompt-word").textContent = round.prompt;
  // The hint is branched on the KIND of round, never on its number: the
  // no-twin rounds are placed at random, so a number-based hint lied
  // whenever one landed in rounds 1-3. A twin round always gets the twin
  // hint; a no-twin round always gets the warning.
  $("prompt-hint").textContent =
    round.kind === "notwin"
      ? "Careful — some words here have no twin at all."
      : round.round <= 7
        ? "It has a twin somewhere. Find it."
        : "Trap round. Trust your ear, not your spelling.";
  $("answer").value = "";
  $("answer").focus();
  renderHud();
  startTimer();
}

// Settle one round: score it, show the verdict, and wait for NEXT.
function resolveRound(ok, title, detail) {
  if (waiting) return;
  waiting = true;
  stopTimer();
  const round = currentRound(state);
  const points = applyResult(state, round, ok, secondsLeft);
  // A twin round can have more than one fair answer (RIGHT → WRITE or
  // RITE); the verdict names every spelling the game would have accepted.
  const fullDetail = ok
    ? round.kind === "notwin"
      ? "" // pressNoTwin fills in the no-twin line below
      : `${round.prompt} &rarr; <b>${round.answers.join(" or ")}</b> — same sound, different spelling.`
    : detail;
  if (ok) {
    feelCorrect(state.streak);
    if (state.streak === 3 || state.streak === 5) feelMilestone(state.streak);
  } else {
    feelWrong();
  }
  showFeedback({
    ok,
    title: ok ? "CORRECT!" : title,
    detail: fullDetail,
    points,
    streak: state.streak,
  });
  renderHud();
}

function nextRound() {
  if (!waiting) return;
  advance(state);
  if (state.over) {
    showEnd(state);
    return;
  }
  renderRound();
}

function submitGuess() {
  if (waiting || !state || state.over) return;
  const round = currentRound(state);
  const result = judgeGuess(state, round, $("answer").value);
  if (!result.ok && $("answer").value.trim() === "") {
    $("answer").focus();
    return;
  }
  resolveRound(result.ok, "WRONG", result.message);
}

function pressNoTwin() {
  if (waiting || !state || state.over) return;
  const round = currentRound(state);
  const result = judgeNoTwin(state, round);
  resolveRound(
    result.ok,
    "WRONG",
    result.message,
  );
  if (result.ok) {
    // A right NO TWIN still needs its own banner line.
    $("feedback-line").innerHTML =
      `<b>${round.prompt}</b> really has no twin. Well spotted.`;
  }
}

function startGame() {
  state = newGame();
  show("screen-play");
  renderRound();
}

// ---------- wiring ----------
$("btn-start").addEventListener("click", startGame);
$("btn-again").addEventListener("click", () => {
  show("screen-start");
  $("btn-start").focus();
});
$("btn-submit").addEventListener("click", submitGuess);
$("btn-notwin").addEventListener("click", pressNoTwin);
$("btn-next").addEventListener("click", nextRound);

$("answer").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    // Stop this Enter reaching the document handler AND cancel its
    // default action: one keystroke must not both submit the answer and
    // skip past the verdict. Without this, the document handler sees
    // waiting=true (set by submitGuess during the same event) and
    // advances at once — and the keydown's default action clicks the
    // newly focused NEXT button, advancing a second time. Keyboard
    // players never saw the feedback at all.
    event.stopPropagation();
    event.preventDefault();
    submitGuess();
  }
});

document.addEventListener("keydown", (event) => {
  if ($("screen-play").classList.contains("hidden")) return;
  if (event.key === "Enter" && waiting) nextRound();
  // N is the NO TWIN shortcut, but only while the answer box is empty:
  // with letters in it, N is just the next letter of the twin being typed.
  // One exception: when the twin itself starts with N (NAVAL → NAVEL),
  // the first N must still type, or the player could never answer it.
  if ((event.key === "n" || event.key === "N") && !waiting) {
    const round = currentRound(state);
    const twinStartsWithN =
      round.kind === "twin" && round.answers.some((a) => a.startsWith("N"));
    if ($("answer").value === "" && !twinStartsWithN) {
      event.preventDefault();
      pressNoTwin();
    }
  }
});

// ---------- demo mode: freeze a real state for screenshots ----------
function demoRound() {
  startGame();
  state.deck[3] = { round: 4, kind: "twin", prompt: "CEREAL", answer: "SERIAL", answers: ["SERIAL"] };
  state.roundIndex = 3;
  state.score = 420;
  state.streak = 2;
  state.bestStreak = 2;
  renderRound();
  stopTimer();
  secondsLeft = 14;
  renderTime();
  $("answer").value = "SER";
}

// Round 3, not round 1: the preset below (score 380, streak x2) is only
// reachable after two real rounds — R1 +180 (16s left) + R2 +200 (0s left)
// = 380, both right, streak x2. A right NO TWIN at 20s left then pays
// (100+5x20) x3 = +600, landing on 980 with streak x3. At round 1 the
// same numbers were impossible (max score after one round is 200).
function demoCorrectNotwin() {
  startGame();
  state.deck[2] = { round: 3, kind: "notwin", prompt: "SILVER", answer: null, answers: [] };
  state.roundIndex = 2;
  state.score = 380;
  state.streak = 2;
  state.bestStreak = 2;
  renderRound();
  stopTimer();
  pressNoTwin();
}

// Round 3, not round 1: the preset below is only reachable after two real
// rounds — R1 +120 (4s left) + R2 +300 (10s left, streak x2) = 420, both
// right, 3 lives intact. A wrong answer in round 3 then leaves the score
// at 420, resets the streak and costs one life (hearts go to 2).
// NOTE: the old preset (score 260, streak x2, 3 lives) was NOT reachable
// at round 3 either — two correct rounds score at least 100 + 200 = 300,
// so 260 with streak x2 and full lives could never happen. 420 is the
// same path demoRound() already uses, so it is proven reachable.
function demoWrong() {
  startGame();
  state.deck[2] = { round: 3, kind: "twin", prompt: "NIGHT", answer: "KNIGHT", answers: ["KNIGHT"] };
  state.roundIndex = 2;
  state.score = 420;
  state.streak = 2;
  state.bestStreak = 2;
  state.lives = 3;
  renderRound();
  stopTimer();
  $("answer").value = "NITE";
  submitGuess();
}

function demoCorrect() {
  demoRound();
  secondsLeft = 8;
  $("answer").value = "SERIAL";
  resolveRound(true, "CORRECT!", "");
}

function demoEnd() {
  show("screen-end");
  showEnd({
    score: 2140,
    correct: 8,
    answered: 10,
    bestStreak: 4,
    lives: 2,
    hardest: "STATIONARY",
  });
}

const demo = new URLSearchParams(location.search).get("demo");
if (demo === "round") demoRound();
else if (demo === "correct") demoCorrect();
else if (demo === "correct-notwin") demoCorrectNotwin();
else if (demo === "wrong") demoWrong();
else if (demo === "end") demoEnd();
