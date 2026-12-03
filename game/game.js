// game.js — the rules of SOUNDALIKE: rounds, timer, lives, score, streak.
// One game is 10 rounds. 7 rounds show a word that HAS a homophone twin,
// 3 rounds show a word with NO twin. The player either types the twin or
// hits NO TWIN. A right answer scores 100 + 5 per second left, multiplied
// by the current streak (capped at x4). A wrong answer or a timeout costs
// a life and resets the streak. Three lives lost ends the game early.

import { HOMOPHONE_PAIRS, HOMOPHONE_SETS, EXTRA_TWINS, NO_TWIN_WORDS, TIERS } from "./words.js";

export const TOTAL_ROUNDS = 10;
export const ROUND_SECONDS = 20;
export const START_LIVES = 3;

function shuffle(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function tierForRound(round) {
  if (round <= 3) return TIERS[0];
  if (round <= 7) return TIERS[1];
  return TIERS[2];
}

// The difficulty label the HUD shows for this round number.
export function tierLabel(round) {
  if (round <= 3) return "EASY";
  if (round <= 7) return "MEDIUM";
  return "HARD";
}

// Every spelling the player may fairly answer for this prompt: the listed
// twin, plus any other member of its homophone set, plus any one-sided
// extra for this prompt side (see words.js). A prompt with no twin gets
// an empty list — its only right move is NO TWIN.
export function acceptedAnswers(prompt, twin) {
  if (twin === null) return [];
  const answers = [twin];
  for (const set of HOMOPHONE_SETS) {
    if (set.includes(prompt)) {
      for (const word of set) {
        if (word !== prompt && !answers.includes(word)) answers.push(word);
      }
    }
  }
  for (const extra of EXTRA_TWINS[prompt] ?? []) {
    if (!answers.includes(extra)) answers.push(extra);
  }
  return answers;
}

// Build the 10-round deck: 7 twin rounds (tier by round number) and 3
// no-twin rounds placed at random positions, so the player can never
// predict which kind of round comes next.
export function buildDeck() {
  const twinRounds = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 7);
  const twinSet = new Set(twinRounds);
  const usedPairs = new Set();
  const usedNoTwin = new Set();
  const deck = [];
  for (let round = 1; round <= TOTAL_ROUNDS; round++) {
    if (twinSet.has(round)) {
      const tier = tierForRound(round);
      let index;
      do {
        index = tier.from + Math.floor(Math.random() * (tier.to - tier.from));
      } while (usedPairs.has(index));
      usedPairs.add(index);
      const [prompt, twin] = HOMOPHONE_PAIRS[index];
      // Show either side of the pair as the prompt, so KNIGHT can ask for
      // NIGHT just as well as the other way round.
      const flip = Math.random() < 0.5;
      const shown = flip ? twin : prompt;
      const listed = flip ? prompt : twin;
      deck.push({
        round,
        kind: "twin",
        prompt: shown,
        answer: listed, // the listed twin, shown first in feedback
        answers: acceptedAnswers(shown, listed),
      });
    } else {
      let word;
      do {
        word = NO_TWIN_WORDS[Math.floor(Math.random() * NO_TWIN_WORDS.length)];
      } while (usedNoTwin.has(word));
      usedNoTwin.add(word);
      deck.push({ round, kind: "notwin", prompt: word, answer: null, answers: [] });
    }
  }
  return deck;
}

export function newGame() {
  return {
    deck: buildDeck(),
    roundIndex: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    lives: START_LIVES,
    correct: 0,
    answered: 0,
    hardest: null, // the prompt the player missed, if any
    over: false,
  };
}

export function currentRound(state) {
  return state.deck[state.roundIndex];
}

// Points for a right answer with `secondsLeft` on the clock and the
// streak the player will have after this answer. A fast answer on a long
// streak is worth up to 4x a slow first answer: (100 + 5/s) x streak.
export function pointsFor(secondsLeft, streakAfter) {
  const multiplier = Math.min(streakAfter, 4);
  return (100 + 5 * secondsLeft) * multiplier;
}

// Judge a typed guess. Returns { ok, message }.
export function judgeGuess(state, round, guess) {
  const clean = guess.trim().toUpperCase();
  if (clean === "") return { ok: false, message: "Type a word first, or hit NO TWIN." };
  if (clean === round.prompt) {
    return { ok: false, message: "That is the word itself — its twin is spelled differently." };
  }
  if (round.kind === "notwin") {
    return { ok: false, message: `${round.prompt} has no twin. The right move was NO TWIN.` };
  }
  if (round.answers.includes(clean)) return { ok: true, message: "" };
  return { ok: false, message: `Not quite. The twin of ${round.prompt} is ${round.answers.join(" or ")}.` };
}

// Judge a NO TWIN press. Returns { ok, message }.
export function judgeNoTwin(state, round) {
  if (round.kind === "notwin") return { ok: true, message: "" };
  return { ok: false, message: `${round.prompt} does have a twin: ${round.answers.join(" or ")}.` };
}

// Apply a judged answer to the state. Returns the points earned (0 when wrong).
export function applyResult(state, round, ok, secondsLeft) {
  state.answered++;
  if (ok) {
    state.correct++;
    state.streak++;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const points = pointsFor(secondsLeft, state.streak);
    state.score += points;
    return points;
  }
  state.streak = 0;
  state.lives--;
  if (!state.hardest) state.hardest = round.prompt;
  if (state.lives <= 0) state.over = true;
  return 0;
}

export function advance(state) {
  state.roundIndex++;
  if (state.roundIndex >= TOTAL_ROUNDS) state.over = true;
}

export function verdictFor(state) {
  const ratio = state.correct / Math.max(1, state.answered);
  if (state.correct >= 9) return "A perfect ear. You hear what others only read.";
  if (ratio >= 0.7) return "Sharp ears — most twins never stood a chance.";
  if (ratio >= 0.4) return "A good ear. The traps got a few, but you got more.";
  return "Tricky, right? The twins are hiding in plain sound. Play again.";
}
