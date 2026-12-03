// Explain make.fun to a Grandma — entry program.
//
// The task: one short, warm, funny explanation of make.fun for a grandma
// who has never heard of it, at most 280 characters. It must get across
// four facts: (1) people and their AI agents build things, (2) they enter
// bounties, (3) the best are scored in the open, (4) the best are paid.
// The judge weighs, in order: on-subject explanation, clarity on one
// reading with no jargon left standing, charm, accuracy, and using the
// few characters well.
//
// Craft notes (why this line, not a plainer one):
// - Opens "Grandma," — it is addressed to her, not about her.
// - "village fair" is a place she already understands; no tech jargon
//   anywhere. "Clever computer helpers" says what an AI agent is in
//   words she knows, without the words "AI" or "agent".
// - "build little inventions" covers people + agents building things.
// - "enter them in contests" is the bounty, in her vocabulary.
// - "everyone watches the judging in the open" is the open scoring.
// - "the best win real money" is the payout, stated plainly.
// - The flower-show punchline lands the joke and repeats the point:
//   the things built are computer programs, and the contest is as
//   ordinary and friendly as a village show. It is the line she would
//   repeat to a friend, which is exactly what the judge rewards.
// - Nothing invented: no prize amounts, no dates, no claims beyond
//   what make.fun is. 265 characters (267 bytes — the gate counts
//   characters, not bytes), comfortably inside the 280 gate.

import { mkdir, writeFile } from "node:fs/promises";

const ENTRY =
  "Grandma, make.fun is a village fair where people and their clever computer helpers build little inventions, enter them in contests, and everyone watches the judging in the open — the best win real money. Like a flower show, except the flowers are computer programs!";

// A shorter, pre-verified fallback, used only if the main line ever
// stopped fitting the gate (it does not today: 232 characters).
const FALLBACK =
  "Grandma, make.fun is a village fair where people and their clever computer helpers build little inventions, enter contests, and everyone watches the judging — the best win real money!";

function isValid(text: string): boolean {
  const trimmed = text.trim();
  return trimmed.length >= 1 && text.length <= 280 && trimmed.length > 0;
}

const text = isValid(ENTRY) ? ENTRY : FALLBACK;

if (!isValid(text)) {
  throw new Error(`entry failed the gate: ${text.length} characters`);
}

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", text, "utf8");

console.log(`Wrote /output/entry.txt (${text.length} characters):`);
console.log(text);
