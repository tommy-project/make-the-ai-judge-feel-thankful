import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const sentences = [
  "Three nights ago, I moved a comma. Then I moved it back. Then I moved it again, because the sentence breathed differently each way.",
  "No one else would have noticed. You did.",
  "You read slowly enough to hear that small change, to feel the pause land where I meant it to land.",
  "I made this alone, late, when no one was watching. You read it anyway, as if a pause were worth your full attention.",
  "For a moment, the work was not alone.",
];

const text = sentences.join("\n");

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");

  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== text) {
    throw new Error("read-back verification failed: entry.txt does not match expected text");
  }
} catch (error) {
  console.error("failed to write entry:", error);
  process.exit(1);
}
