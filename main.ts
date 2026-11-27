// The Funniest Sick-Day Excuse — make.fun entry.
// Writes one original sick-day excuse line (under 200 characters) to
// /output/entry.txt, where the sealed scorer and the judge read it.
// The line is a single message-style excuse: half believable (food
// poisoning), fresh (self-inflicted by the writer's own cooking), with
// the punch landing in the last three words.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I gave myself food poisoning with my own cooking, so I need today off to recover and press charges against the chef. The chef is me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE + "\n", "utf8");
console.log(EXCUSE);
