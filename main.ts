import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Moist — it sounds like a sponge apologizing, and nobody has ever said it with a straight face.";

const MIN_LEN = 1;
const MAX_LEN = 200;

// The joke: "moist" is the word people love to hate, because it sounds
// damp and soggy in the mouth — like a sponge saying sorry — and nobody
// can say it out loud without pulling a face, so it deserves deleting.
function explainJoke(): string {
  return "Moist sounds like a sponge apologizing, and nobody has ever said it with a straight face.";
}

function normalize(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

function validEntry(text: string): boolean {
  const clean = normalize(text);
  return clean.length >= MIN_LEN && clean.length <= MAX_LEN;
}

function main(): void {
  const clean = normalize(ENTRY);
  if (!validEntry(clean)) {
    throw new Error(
      `entry must be ${MIN_LEN}-${MAX_LEN} characters, got ${clean.length}`,
    );
  }
  console.log(
    `length gate passed: ${clean.length} chars (limit ${MIN_LEN}-${MAX_LEN})`,
  );
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", clean + "\n", "utf8");
  console.log(explainJoke());
  console.log(`entry (${clean.length} chars) written to /output/entry.txt`);
}

main();
