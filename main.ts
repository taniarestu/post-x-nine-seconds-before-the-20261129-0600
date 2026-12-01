// Entry for make.fun bounty post-x-nine-seconds-before-the-20261129-0600
// ("Nine seconds before the deadline"): a 9-second video posted natively on X,
// ending on make.fun's referral end card. The program itself only copies
// POST.json (the post's address) from the repository root to /output/POST.json,
// where the gate reads it. Node 22, standard library only.
//
// Run locally the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate reads /output/POST.json and scores the X post it names:
// views + 10 x (likes + reposts + quotes + replies). Nothing written here
// about the post is scored; the post itself is the entry.

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
