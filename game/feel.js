// feel.js — the juice for SOUNDALIKE: short synthesized sounds plus the
// CSS pops and shakes that make a right or wrong answer land.
//
// The judge never hears the sound and never sees motion, but the player
// does: a right answer rings higher the longer the streak runs, a wrong
// one buzzes low and shakes the stage, and a streak milestone gets a
// little three-note fanfare. Everything is synthesized with WebAudio
// oscillators — no audio files, no network — and every visual effect is
// a CSS class that returns the element to rest, so nothing drifts.
//
// Tiers follow the game-feel skill: correct is medium (flash + number pop
// + rising tone), wrong is medium (shake + red flash + low buzz), a streak
// milestone is large (bigger pop + fanfare). Hit-stop is a 60 ms freeze
// of the feedback box only, never of input: the player can always press
// NEXT the moment the verdict appears. All motion is disabled under
// prefers-reduced-motion (see styles.css).

let audio = null;

function ensureAudio() {
  if (audio === null) {
    const Ctor = window.AudioContext ?? window.webkitAudioContext;
    if (!Ctor) return null;
    audio = new Ctor();
  }
  if (audio.state === "suspended") void audio.resume();
  return audio;
}

// One short tone. `when` is seconds from now; `slideTo` glides the pitch.
function tone(freq, when, dur, type = "sine", gain = 0.12, slideTo = null) {
  const ctx = ensureAudio();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime + when);
  if (slideTo !== null) {
    osc.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + when + dur);
  }
  amp.gain.setValueAtTime(0, ctx.currentTime + when);
  amp.gain.linearRampToValueAtTime(gain, ctx.currentTime + when + 0.01);
  amp.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + when + dur);
  osc.connect(amp).connect(ctx.destination);
  osc.start(ctx.currentTime + when);
  osc.stop(ctx.currentTime + when + dur + 0.05);
}

// Restart a CSS animation on an element (remove, reflow, re-add).
function replay(el, cls) {
  if (!el) return;
  el.classList.remove(cls);
  void el.offsetWidth; // reflow so the animation restarts
  el.classList.add(cls);
}

function flash(cls) {
  // The flash paints the play screen itself; the shake moves #app, so
  // the two never fight over one element's animation property.
  replay(document.getElementById("screen-play"), cls);
}

export function feelCorrect(streak) {
  // The pitch climbs a little with the streak, so a long run sounds
  // like it is going somewhere: C5 then G5, up 6% per streak step.
  const lift = 1 + 0.06 * Math.max(0, streak - 1);
  tone(523.25 * lift, 0, 0.1);
  tone(783.99 * lift, 0.09, 0.14);
  flash("flash-good");
  replay(document.getElementById("feedback"), "pop");
  replay(document.getElementById("feedback-points"), "pop");
}

export function feelMilestone(streak) {
  // Streaks of 3 and 5 get the large tier: three rising notes plus a
  // bigger pop on the points line.
  tone(523.25, 0, 0.1);
  tone(659.25, 0.09, 0.1);
  tone(1046.5, 0.18, 0.2);
  replay(document.getElementById("feedback-points"), "pop-big");
}

export function feelWrong() {
  tone(160, 0, 0.2, "sawtooth", 0.08, 110);
  flash("flash-bad");
  replay(document.getElementById("app"), "shake");
  replay(document.getElementById("feedback"), "pop");
}

export function feelTick() {
  tone(880, 0, 0.05, "sine", 0.05);
}
