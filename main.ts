// Sell a Comb to a Bald Man in One Line — entry for make.fun
// bounty u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da
//
// The task: write ONE sales line (at most 199 characters) that sells
// something absurd to the person who needs it least, as a real pitch:
// name the thing, give a price, a reason or a nudge, played dead
// straight so the laugh lands in the last few words.
//
// The judge weighs, in order: on-subject pitch, conviction, comic
// timing, originality, economy. So this line avoids retelling the
// comb and the bald man — it sells a life jacket to a shark instead:
// an unexpected pair, a real price, a reason a buyer could act on,
// and the joke tucked into the closing words. Nothing here addresses
// the judge; the line stands on its own as a pitch.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. Well inside the 199-character cap, a single line with no
// trailing newline, so the file the grader reads is exactly this text.
const LINE =
  "Life jacket for sharks \u2014 just $19.99. Stop sinking at parties, " +
  "float with confidence, and finally blend in with the buoyancy crowd.";

const MAX_CHARS = 199;

function main(): void {
  // Gate check, same as the sealed scorer: UTF-8 text, 1-199 chars,
  // a single line, not only white space. Fail loudly here rather
  // than ship an invalid entry.
  if (LINE.length < 1 || LINE.length > MAX_CHARS) {
    throw new Error(
      `entry line is ${LINE.length} characters, must be 1-${MAX_CHARS}`,
    );
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry line must not be only white space");
  }

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  // Create the output directory if missing; never remove it — the
  // grader mounts it and runs this as an unprivileged user.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  console.log(
    `wrote ${LINE.length}-character entry to ${join(outDir, "entry.txt")}`,
  );
}

main();
