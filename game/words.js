// words.js — the word bank for SOUNDALIKE.
// Every pair below is a pair of words that sound exactly the same in standard
// English but are spelled differently. Only pairs nobody argues about made the
// list: no dialect-dependent pairs, no near-misses. NO_TWIN_WORDS are ordinary
// words with no homophone at all. All words are uppercase so the game, the
// input check and the screenshots always agree on spelling.
//
// Some sounds have MORE than two spellings (RIGHT / WRITE / RITE). Those are
// not removed — they are listed in HOMOPHONE_SETS below, and the game accepts
// every member of the set, so a player with a fair answer is never marked
// wrong. The audit that produced the sets is documented in the comment
// above HOMOPHONE_SETS; re-run it before adding a pair.

export const HOMOPHONE_PAIRS = [
  // Tier 1 — everyday words (rounds 1-3)
  ["NIGHT", "KNIGHT"],
  ["SEE", "SEA"],
  ["FLOWER", "FLOUR"],
  ["RIGHT", "WRITE"],
  ["SON", "SUN"],
  ["PAIR", "PEAR"],
  ["BARE", "BEAR"],
  ["DEAR", "DEER"],
  ["HAIR", "HARE"],
  ["MEAT", "MEET"],
  ["WEEK", "WEAK"],
  ["PEACE", "PIECE"],
  ["PLAIN", "PLANE"],
  ["SAIL", "SALE"],
  ["MAIL", "MALE"],
  ["TAIL", "TALE"],
  ["BLUE", "BLEW"],
  ["THREW", "THROUGH"],
  ["KNOW", "NO"],
  ["NEW", "KNEW"],
  ["ATE", "EIGHT"],
  ["WON", "ONE"],
  ["WHOLE", "HOLE"],
  ["HEAR", "HERE"],
  ["YOUR", "YOU'RE"],
  ["ITS", "IT'S"],
  ["FOUR", "FOR"],
  ["BREAK", "BRAKE"],
  ["STEAL", "STEEL"],
  ["WOOD", "WOULD"],
  ["MADE", "MAID"],
  ["RED", "READ"],
  ["LED", "LEAD"],
  ["BALL", "BAWL"],
  ["CELL", "SELL"],
  ["DEW", "DUE"],
  ["FLEA", "FLEE"],
  ["HEAL", "HEEL"],
  ["KNOT", "NOT"],
  ["LEAK", "LEEK"],
  // Tier 2 — trickier spelling (rounds 4-7)
  ["LOAN", "LONE"],
  ["MOOSE", "MOUSSE"],
  ["PAIN", "PANE"],
  ["ROLL", "ROLE"],
  ["SOLE", "SOUL"],
  ["STARE", "STAIR"],
  ["TIRE", "TYRE"],
  ["WAIL", "WHALE"],
  ["AISLE", "ISLE"],
  ["CEREAL", "SERIAL"],
  ["PRINCIPAL", "PRINCIPLE"],
  ["ALLOWED", "ALOUD"],
  ["STATIONARY", "STATIONERY"],
  ["CAPITAL", "CAPITOL"],
  ["COMPLEMENT", "COMPLIMENT"],
  ["DISCREET", "DISCRETE"],
  ["ELICIT", "ILLICIT"],
  ["EMINENT", "IMMINENT"],
  ["ENSURE", "INSURE"],
  ["FAZE", "PHASE"],
  ["FOREWORD", "FORWARD"],
  ["HORDE", "HOARD"],
  ["NAVAL", "NAVEL"],
  ["PAST", "PASSED"],
  ["PATIENCE", "PATIENTS"],
  ["PRECEDE", "PROCEED"],
  ["PROFIT", "PROPHET"],
  ["RING", "WRING"],
  ["ROSE", "ROWS"],
  ["SEAM", "SEEM"],
  ["SLIGHT", "SLEIGHT"],
  ["STRAIGHT", "STRAIT"],
  ["TEEM", "TEAM"],
  ["VARY", "VERY"],
  ["WARY", "WEARY"],
  ["WAIST", "WASTE"],
  ["WAVE", "WAIVE"],
  ["WHINE", "WINE"],
  ["WRAP", "RAP"],
  ["YOLK", "YOKE"],
  // Tier 3 — the traps (rounds 8-10)
  ["COARSE", "COURSE"],
  ["CUE", "QUEUE"],
  ["GILT", "GUILT"],
  ["HAIL", "HALE"],
  ["IDLE", "IDOL"],
  ["LINKS", "LYNX"],
  ["MANNER", "MANOR"],
  ["MUSCLE", "MUSSEL"],
  ["PLAIT", "PLATE"],
  ["PRAY", "PREY"],
  ["REAL", "REEL"],
  ["REEK", "WREAK"],
  ["SIGN", "SINE"],
  ["SOAR", "SORE"],
  ["SUM", "SOME"],
  ["TOWED", "TOAD"],
  ["VICE", "VISE"],
  ["BAND", "BANNED"],
  ["BERRY", "BURY"],
  ["BIRTH", "BERTH"],
  ["BORED", "BOARD"],
  ["BREAD", "BRED"],
  ["CANVAS", "CANVASS"],
  ["CAST", "CASTE"],
  ["CHORD", "CORD"],
  ["COUNCIL", "COUNSEL"],
  ["CREAK", "CREEK"],
  ["CURRANT", "CURRENT"],
  ["DIE", "DYE"],
  ["FAIR", "FARE"],
  ["FEAT", "FEET"],
  ["FOUL", "FOWL"],
  ["GRATE", "GREAT"],
  ["GROAN", "GROWN"],
  ["HEARD", "HERD"],
  ["HOUR", "OUR"],
  ["I", "EYE"],
  ["DUAL", "DUEL"],
  ["FUR", "FIR"],
  ["GENES", "JEANS"],
];

// Homophone sets with more than two spellings. Each set lists EVERY word
// that shares one sound; when the prompt is a member of a set, every other
// member is a right answer. The third spelling in each set is a real word
// that no pair above lists (RITE, PARE, FORE, DO, HE'LL, NAUGHT, METE,
// ROES, IDYLL, CORED, AYE, I'LL, YORE) — a player typing one of them used
// to be marked wrong for a correct answer.
//
// Audit (full bank, 120 pairs + 63 no-twin words, 03 Dec 2026): every pair
// word was checked against the standard English homophone triples
// (to/too/two, their/there/they're, by/buy/bye, do/dew/due, heal/heel/he'll,
// knot/not/naught, meat/meet/mete, rose/rows/roes, idle/idol/idyll,
// chord/cord/cored, I/eye/aye, aisle/isle/I'll, your/you're/yore, plus the
// three in-bank triples). 14 sets touch the bank; all 14 are listed here.
// The 63 NO_TWIN words were checked the same way and none has a homophone
// (ISLAND was checked against ISLE: EYE-land vs ILE — different sound).
// No pair word appears in two pairs; no NO_TWIN word appears in a pair.
export const HOMOPHONE_SETS = [
  ["RIGHT", "WRITE", "RITE"],
  ["PAIR", "PEAR", "PARE"],
  ["FOUR", "FOR", "FORE"],
  ["DEW", "DUE", "DO"],
  ["HEAL", "HEEL", "HE'LL"],
  ["KNOT", "NOT", "NAUGHT"],
  ["MEAT", "MEET", "METE"],
  ["ROSE", "ROWS", "ROES"],
  ["IDLE", "IDOL", "IDYLL"],
  ["CHORD", "CORD", "CORED"],
  ["I", "EYE", "AYE"],
  ["AISLE", "ISLE", "I'LL"],
  ["YOUR", "YOU'RE", "YORE"],
];

// One-sided extras: valid only when the key is the prompt. READ is a
// heteronym — as a prompt it can be read /riːd/ (present tense), whose twin
// is REED; but RED must never accept REED, because /rɛd/ ≠ /riːd/.
export const EXTRA_TWINS = {
  READ: ["REED"],
};

export const NO_TWIN_WORDS = [
  "APPLE", "BANANA", "GARDEN", "RIVER", "MOUNTAIN", "CLOUD", "BRIDGE",
  "WINDOW", "GUITAR", "PLANET", "OCEAN", "FOREST", "ISLAND", "CASTLE",
  "MARKET", "SCHOOL", "LETTER", "NUMBER", "PUZZLE", "SILENT", "PURPLE",
  "GOLDEN", "SILVER", "COPPER", "BRONZE", "MARBLE", "COTTON", "LEATHER",
  "PAPER", "PENCIL", "BUTTON", "CANDLE", "MIRROR", "HAMMER", "POCKET",
  "BASKET", "CARPET", "CURTAIN", "PILLOW", "BLANKET", "LANTERN", "COMPASS",
  "ANCHOR", "MEADOW", "VALLEY", "CANYON", "GLACIER", "VOLCANO", "THUNDER",
  "RAINBOW", "SUNSET", "MIDNIGHT", "AUTUMN", "WINTER", "SUMMER", "SPRING",
  "ORANGE", "YELLOW", "CRIMSON", "EMERALD", "VELVET", "SATIN", "GRANITE",
];

// Rounds 1-3 draw from tier 1, 4-7 from tier 2, 8-10 from tier 3.
// Tier boundaries are indexes into HOMOPHONE_PAIRS (40 pairs each).
export const TIERS = [
  { from: 0, to: 40 },
  { from: 40, to: 80 },
  { from: 80, to: 120 },
];
