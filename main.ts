// The Gardener Denies Everything — one-image entry.
// Reads the committed artwork (entry.jpg, 1024x1024) and writes it to
// /output/entry.png, validating the 1 MiB cap before writing.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const art = readFileSync(join(here, "entry.jpg"));

if (art.length < 1 || art.length > 1024 * 1024) {
  throw new Error(`entry image ${art.length} bytes outside 1..1MiB`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.png", art);
console.log(`wrote /output/entry.png (${art.length} bytes)`);
