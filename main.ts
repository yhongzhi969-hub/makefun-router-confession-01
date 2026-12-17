// The router's confession: the outage is not a fault, it is a grudge.
// One sentence, deadpan, built on the movie-night buffering ritual:
// ignored all day, talked to only when the film stalls — so it stalls
// the film precisely when it finally has your attention.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession =
  "I don't die at midnight, I hold a grudge: you only talk to me " +
  "when the movie buffers, so now I buffer when you finally talk to me.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), confession, "utf8");
