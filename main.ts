import { mkdirSync, writeFileSync } from "node:fs";

// One short out-of-office auto-reply line: warm, dry, and plausibly set by
// a real person who is away until Monday and whose inbox is sunbathing too.
const line =
  "Out of office until Monday \u2014 my inbox went on holiday too, so expect a slow, sunburnt reply when I'm back.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
