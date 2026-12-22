// Twist prompts: a hand-written prompt plus a rule about the answer's spelling.
// Every answer is taken from the written lists, so each twist is known to be answerable.
const BANKS = typeof module !== "undefined" ? require("./bank.js") : { PROMPTS };
const TWIST_COUNT = 760, PER_BASE = 6;
// Prompts whose answers are phrases, numbers or commands make poor spelling puzzles.
const NO_TWIST = /big O|header|tip for|sign |help desk|the internet is down|cause of|problem|block or weaken|file extension|top-level|IP address|IPv6|version of|keyboard shortcut|keyboard key|status code|below 1024|Docker or|Git command|command|RAID|CPU model|graphics card|worst-password|TCP flag|unit used|error message|kill or damage|hand to a device|on a home router|OSI|Wi-Fi standard|cable or connector|sound, alert|airport|does or uses|keep private|you do in a spreadsheet|naming convention|Exception|physical security|colour or animal|boot or firmware|resolution/i;
const firstLetter = s => (s.replace(/^the\s+/i, "").match(/[a-z0-9]/i) || [""])[0].toLowerCase();
const isWord = s => /^[a-z]+$/i.test(s.trim());
const starts = c => s => firstLetter(s) === c, long = n => s => isWord(s) && s.trim().length === n;
const hash = s => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
const CAT_TERM = { Networking: "networking", Security: "cybersecurity", Hardware: "hardware", Software: "software", Programming: "programming", "Data and cloud": "data or cloud", "Computer science": "computer science", History: "tech history" };

const makeTwist = (id, cat, q, base, pool, test, rule) => {
  let answers = pool.filter(a => test(a.name)).map(a => ({ ...a }));
  // exactly one 100-point answer: the written one if it fits, else one of the rarest
  const top = Math.max(...answers.map(a => a.tier)), best = answers.filter(a => a.tier === top);
  const gem = best[hash(id) % best.length];
  answers.forEach(a => { if (a === gem) a.tier = 5; else if (a.tier === 5) a.tier = 4; });
  return { id, cat, q, answers, base, test, rule, twist: true };
};
const candidates = [];
const consider = (key, cat, q, base, pool, min) => {
  const rules = [];
  for (const c of "abcdefghijklmnopqrstuvwxyz") rules.push(["s" + c, starts(c), `starting with “${c.toUpperCase()}”`, `it has to start with “${c.toUpperCase()}”`]);
  if (base) for (let n = 4; n < 10; n++) rules.push(["l" + n, long(n), `one word with exactly ${n} letters`, `it has to be one word with exactly ${n} letters`]);
  for (const [k, test, text, rule] of rules) {
    const fit = pool.filter(a => test(a.name));
    if (fit.length < min || fit.length > pool.length * .6 || !fit.some(a => a.tier < 3)) continue;
    candidates.push({ n: Math.min(fit.length, 12) + fit.filter(a => a.tier < 3).length / 4, base: key, t: makeTwist(key + k, cat, `${q}, ${text}`, base, pool, test, rule) });
  }
};
const WRITTEN = BANKS.PROMPTS.slice();
for (const p of WRITTEN) if (!NO_TWIST.test(p.q)) consider("t" + p.id, p.cat, p.q, p, p.answers, 4);
for (const cat in CAT_TERM) {
  const by = new Map();
  for (const p of WRITTEN) if (p.cat === cat && !NO_TWIST.test(p.q)) for (const a of p.answers) {
    const k = a.keys[0], old = by.get(k);
    if (!old) by.set(k, { ...a, keys: [...a.keys] });
    else { old.tier = Math.min(old.tier, a.tier); old.keys = [...new Set([...old.keys, ...a.keys])]; }
  }
  consider("c" + Object.keys(CAT_TERM).indexOf(cat), cat, `Name any ${CAT_TERM[cat]} term, product or name`, null, [...by.values()], 12);
}
// widest choice of answers first, with a cap so no one topic takes over
const used = {};
const TWISTS = candidates.sort((a, b) => b.n - a.n || (a.t.id < b.t.id ? -1 : 1))
  .filter(c => { const cap = c.base[0] === "c" ? 26 : PER_BASE; return (used[c.base] = (used[c.base] || 0) + 1) <= cap; })
  .slice(0, TWIST_COUNT).map(c => c.t);
const BY_ID = new Map([...WRITTEN, ...candidates.map(c => c.t)].map(p => [p.id, p]));
if (typeof module !== "undefined") module.exports = { TWISTS, BY_ID, WRITTEN, candidates };
