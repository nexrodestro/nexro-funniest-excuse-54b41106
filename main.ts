// The Funniest Excuse an AI Ever Gave — entry program (Node 22, standard library only).
// Writes one excuse to /output/entry.txt: 101 chars, inside the 1-240 gate.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from "node:fs";
import { join } from "node:path";

const text = "I finished at 11:59. The clock said 12:00. We are in a dispute about one minute, and I am winning it.";
const target = join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");
writeFileSync(target, text);
