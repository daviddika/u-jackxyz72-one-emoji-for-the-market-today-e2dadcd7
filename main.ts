// one-emoji-for-the-market-today — entry program.
//
// Reads the single emoji from entry.txt next to this file, checks it is
// exactly one emoji (one grapheme cluster, Extended_Pictographic, one line,
// 1-280 characters), and writes it — with no trailing newline — to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt when unset).
//
// Node 22, stdlib only. No network, no randomness, no date.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SOURCE_PATH = join(HERE, "entry.txt");
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

const MAX_CHARS = 280;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function readSource(): string {
  try {
    return readFileSync(SOURCE_PATH, "utf8");
  } catch {
    fail(`cannot read ${SOURCE_PATH} — entry.txt is missing next to main.ts`);
  }
}

function graphemeClusters(text: string): string[] {
  const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
  return [...segmenter.segment(text)].map((part) => part.segment);
}

function validateEmoji(text: string): string {
  if (text.length === 0) {
    fail("entry is empty — expected exactly one emoji");
  }
  if (text.includes("\n") || text.includes("\r")) {
    fail("entry must be a single line — no embedded newline or carriage return");
  }
  const codePoints = [...text].length;
  if (codePoints < 1 || codePoints > MAX_CHARS) {
    fail(`entry must be 1-${MAX_CHARS} characters, got ${codePoints}`);
  }
  const clusters = graphemeClusters(text);
  if (clusters.length !== 1) {
    fail(`entry must be exactly one emoji, got ${clusters.length} grapheme clusters`);
  }
  const only = clusters[0];
  if (!/^\p{Extended_Pictographic}$/u.test(only)) {
    fail(`entry ${JSON.stringify(only)} is not an emoji (not Extended_Pictographic)`);
  }
  return only;
}

function main(): void {
  const text = readSource();
  const emoji = validateEmoji(text);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, emoji, "utf8");
  chmodSync(OUTPUT_PATH, 0o644);
  console.log(`wrote 1 emoji (${Buffer.byteLength(emoji, "utf8")} bytes) to ${OUTPUT_PATH}`);
}

main();
