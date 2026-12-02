// Quote-Tweet HanifF entry for make.fun (program/v1, Node 22, standard library only).
//
// The job of this program is deliberately small: it copies POST.json from the
// repository root into the output directory, where the house gate reads it.
// The entry itself is the X post named in POST.json - a quote-tweet of
// HanifF_28's post (https://x.com/HanifF_28/status/2128073829348266378) posted
// from @Aairdropp_Id with the picture image.png attached. The house reads the
// post's likes, reposts and quotes from X; nothing this program writes about
// the post is scored, and the house overwrites /output/post.counts.json with
// its own reading after this program runs.
//
// Paths are built from this file's own location (import.meta.url) and from
// MAKEFUN_OUTPUT_DIR, never from the process working directory, because the
// grader runs the program from another directory. The copy is byte-for-byte
// and deterministic: two runs write identical bytes to /output/POST.json.

import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const SOURCE = join(REPO_ROOT, 'POST.json');
const TARGET = join(OUTPUT_DIR, 'POST.json');

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(SOURCE, TARGET);
} catch (err) {
  console.error(`POST.json could not be copied from ${SOURCE}: ${(err as Error).message}`);
  process.exit(1);
}

console.log(`POST.json copied to ${TARGET}`);
