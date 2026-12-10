// Boost entry for make.fun's "Boost make.fun's newest posts on X" bounty.
//
// The entry itself is four quote posts on X: each one answers a different
// recent post of @makefunai, carries make.fun (or the @makefunai tag) and one
// of this account's play codes, and is listed in POSTS.json at the root of
// this repository. Nothing about the score lives here — the house reads the
// posts and their counts straight from X.
//
// What this program does is deliberately tiny: it reads POSTS.json out of the
// repository and writes those exact same bytes into the output directory, so
// the run is byte-for-byte repeatable. It uses only the Node standard
// library, touches no network, and reads no clock, so two runs always agree.
//
// Run it the way the kit's starter instructions describe:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Where the repository lives in the grader, and where output goes. The two
// environment variables let a local run point at this checkout instead.
const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(botDir, "POSTS.json");
const targetPath = join(outputDir, "POSTS.json");

// Read the list as raw bytes so the copy is exact, then parse it once just
// to prove it is the shape the bounty asks for: an object with a "posts"
// array of post addresses. A malformed list fails loudly instead of being
// copied on silently. An empty list is refused the same way: the bounty
// takes one to four posts, and an entry naming none is no entry at all.
const bytes = readFileSync(sourcePath);
const parsed = JSON.parse(bytes.toString("utf8")) as unknown;
if (
  typeof parsed !== "object" ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  console.error(`POSTS.json in ${botDir} has no "posts" list`);
  process.exit(1);
}
const posts = (parsed as { posts: unknown[] }).posts;
if (posts.length === 0 || posts.length > 4) {
  console.error(`POSTS.json in ${botDir} must list 1 to 4 posts`);
  process.exit(1);
}

// The write below copies the bytes read above, untouched: no re-encoding,
// no trailing newline added, no sorting. That is what makes the two runs
// agree byte for byte — the program never invents content, it only moves it.
mkdirSync(outputDir, { recursive: true });
writeFileSync(targetPath, bytes);
