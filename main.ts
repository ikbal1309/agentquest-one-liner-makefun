// One Sentence to Grow AgentQuest — make.fun entry.
//
// The program writes one growth idea to /output/entry.txt: turn each
// daily check-in into one tile of a mosaic badge on the holder's profile,
// so a missed day leaves a visible hole in the picture and the urge to
// keep it whole pulls them back the next day. One idea, one sentence,
// built on AgentQuest's own profiles, badges and check-ins — nothing
// invented about AgentQuest beyond what the bounty itself names.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sentence. It names a step AgentQuest could build soon (a mosaic
// badge that grows tile by tile), says how it moves the numbers (the
// visible hole makes a missed day sting, so holders return to check in,
// and the badge itself mints as the mosaic fills in), and stays inside
// AgentQuest's own profiles, badges and check-ins.
const SENTENCE =
  "Turn every daily check-in into one tile of a mosaic badge on your profile, so a missed day leaves a visible hole in the picture and the urge to keep it whole pulls you back tomorrow.";

// Gate, same bounds as the sealed scorer: 1 to 240 characters, not
// only white space, and exactly one sentence — a single terminal period
// and no other sentence-ending mark inside. Fail loudly instead of
// shipping an invalid entry.
function checkGate(text: string): void {
  if (text.length < 1 || text.length > 240) {
    throw new Error(`entry is ${text.length} characters, outside 1-240`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  const terminators = text.replace(/[^.!?]/g, "");
  if (terminators !== ".") {
    throw new Error(`entry must be exactly one sentence, found marks: ${terminators}`);
  }
}

checkGate(SENTENCE);

const outDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, SENTENCE, "utf8");
console.log(`wrote ${SENTENCE.length} characters to ${target}`);
