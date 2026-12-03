# SOUNDALIKE — Twin or No Twin?

[![SOUNDALIKE](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/bee6en9/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/bee6en9/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A word game about **sound, not spelling**. A word appears — type the word
that sounds exactly the same but is spelled differently. Some words have
no twin at all: when you are sure, hit **NO TWIN** instead of typing.

## How to play

1. A word appears (for example `NIGHT`). Type its twin (`KNIGHT`) and press `Enter`.
2. Some words have **no twin**. Press the purple **NO TWIN** button (or `N`) instead of typing.
3. **10 rounds**, 20 seconds each, **3 lives**. Right answers build your
   streak — a streak multiplies your points (up to ×4).

## Rules in short

- A typed twin must be spelled differently from the prompt word.
- Claiming NO TWIN on a word that has a twin is wrong; typing a twin for a
  word that has none is wrong.
- A wrong answer or a timeout costs one life and resets the streak.
- 120 curated twin pairs in 3 difficulty tiers, plus 63 words with no twin,
  shuffled every game. Some sounds have more than two spellings (RIGHT /
  WRITE / RITE) — every fair spelling counts as a right answer.

## Play it

No install, no network. Serve the `game/` folder with any static server and
open `index.html` in desktop Chrome:

```sh
cd game && python3 -m http.server 8080
# open http://localhost:8080
```

## Files

- `game/index.html` — screens (how-to-play, play, game over) and HUD
- `game/styles.css` — the look: dark stage, giant prompt word
- `game/words.js` — the word bank: 120 homophone pairs + 63 no-twin words
- `game/game.js` — rounds, timer, lives, score, streak
- `game/feedback.js` — correct/wrong banners and the end screen
- `game/feel.js` — synthesized sound (WebAudio) + flash/shake/pop juice
- `game/main.js` — bootstrap, input wiring, demo states for screenshots
- `main.ts` — hands the entry in (copies `game/` + `screenshots/`, writes `dossier.json`)
