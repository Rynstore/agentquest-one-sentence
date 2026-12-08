// One Sentence to Grow AgentQuest (Node 22, standard library only).
// The program writes one sentence — a single, concrete growth idea for
// AgentQuest, tied to its badges and daily check-in loop — to
// /output/entry.txt. Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const sentence =
  'Show a 7-day check-in progress bar on every AgentQuest profile that mints a limited badge on day seven, so players check in daily to finish the bar and earn the badge.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

// Gate check (matches the competition rules): one sentence, 1–240 chars.
if (sentence.length < 1 || sentence.length > 240 || sentence.split('.').filter(Boolean).length !== 1) {
  throw new Error(`Sentence must be one sentence of 1-240 characters, got ${sentence.length} chars.`);
}
writeFileSync(join(out, 'entry.txt'), sentence, 'utf8');
console.log(`Wrote ${sentence.length}-character sentence to ${join(out, 'entry.txt')}`);
