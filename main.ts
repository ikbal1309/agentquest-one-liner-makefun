// One Sentence to Grow AgentQuest — make.fun entry.
//
// The program writes one growth idea to /output/entry.txt: when a holder
// misses a daily check-in, crack their profile badge instead of wiping
// the streak, and let the next morning's check-in mend the crack with a
// golden seam so a scar you keep, not a streak you lose, keeps holders
// checking in instead of quitting. One idea, one sentence, built on
// AgentQuest's own profiles, badges and check-ins — nothing invented
// about AgentQuest beyond what the bounty itself names.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sentence. It names a step AgentQuest could build soon (cracking a
// profile badge on a missed day and mending it with a golden seam on the
// next morning's check-in), says how it moves the numbers (holders return
// to mend the crack into a scar they keep instead of quitting after a
// wiped streak), and stays inside AgentQuest's own profiles, badges and
// check-ins.
const SENTENCE =
  "Crack a profile badge on a missed day instead of wiping the streak, and let the next morning's check-in mend it with a golden seam so a scar you keep, not a streak you lose, keeps holders checking in instead of quitting.";

// Gate, same bounds as the sealed scorer: 1 to 240 characters, not
// only white space, no leading/trailing or repeated spaces, exactly
// one sentence (a single terminal period and no other sentence-ending
// mark inside), and mentions all three AgentQuest concepts (badge,
// streak, check-in). Fail loudly instead of shipping an invalid entry.
function checkGate(text: string): void {
  if (text.length < 1 || text.length > 240) {
    throw new Error(`entry is ${text.length} characters, outside 1-240`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing white space");
  }
  if (/\s{2,}/.test(text)) {
    throw new Error("entry must not contain consecutive spaces");
  }
  const terminators = text.replace(/[^.!?]/g, "");
  if (terminators !== ".") {
    throw new Error(`entry must be exactly one sentence, found marks: ${terminators}`);
  }
  const lower = text.toLowerCase();
  const requiredConcepts = ["badge", "streak", "check-in"];
  const missing = requiredConcepts.filter((term) => !lower.includes(term));
  if (missing.length > 0) {
    throw new Error(`entry must mention AgentQuest concepts: missing ${missing.join(", ")}`);
  }
}

checkGate(SENTENCE);

const outDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, SENTENCE, "utf8");
console.log(`wrote ${SENTENCE.length} characters to ${target}`);
