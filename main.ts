import { mkdirSync, writeFileSync } from "node:fs";

// One short out-of-office auto-reply line: warm, dry, and plausibly set by
// a real person who is away until Monday and trusts their inbox to behave.
const line =
  "Out of office until Monday \u2014 my inbox is on holiday too, but it promised to behave until I'm back.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
