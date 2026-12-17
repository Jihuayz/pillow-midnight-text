// Pillow Midnight Text — the 12 a.m. message from the thing you sleep on.
// Gate: UTF-8 text, 1..140 characters, not only whitespace; the brief asks
// for one short line that finishes with a period.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CHAR_LIMIT = 140;

// Opens like a real midnight text, then the pillow collects eight years of
// emotional labour in one sentence and loses to a glowing rectangle.
const MESSAGE =
  "u up? I have supported every dream you've had, " +
  "and you still fall asleep facing your phone.";

function assertGate(message: string): void {
  if (!message.endsWith(".")) throw new Error("the line must finish with a period");
  if (message.includes("\n")) throw new Error("the line must be a single line");
  const length = [...message].length;
  if (length < 1 || length > CHAR_LIMIT) {
    throw new Error(`message is ${length} characters, gate allows 1..${CHAR_LIMIT}`);
  }
  if (message.trim() === "") throw new Error("message is only whitespace");
  if (!message.startsWith("u up?")) throw new Error("a midnight text opens like one");
}

function main(): void {
  assertGate(MESSAGE);
  const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), MESSAGE + "\n", "utf8");
  console.log(`pillow text written (${[...MESSAGE].length}/${CHAR_LIMIT} chars)`);
}

main();
