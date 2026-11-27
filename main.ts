import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Moist \u2014 it sounds like a sponge apologizing, and nobody has ever said it with a straight face.";

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
