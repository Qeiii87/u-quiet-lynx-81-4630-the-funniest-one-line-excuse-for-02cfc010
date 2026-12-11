import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest one-line excuse for being late, built in two halves
// so the joke lands in two beats: the setup, then the escalation.
const firstHalf =
  "Sorry I'm late, my dog ate my alarm clock,";
const secondHalf =
  " then my keys, then my will to be on time.";

const excuse = `${firstHalf}${secondHalf}`;

// The grader runs `node /bot/main.ts` with cwd `/`, so the output
// directory comes from the environment and defaults to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n");
