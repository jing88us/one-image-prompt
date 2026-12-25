// One Image Prompt That Always Works
//
// Line one is a reusable image-generation prompt, at most 140 characters,
// that can be pointed at many different subjects: a person, a dog, a
// bicycle, a shopfront. It fixes the things image models usually get
// wrong and leaves the subject free. The wet street and soft grey light
// give every subject the same believable ground and even, shadowless
// exposure, so nothing floats and nothing blows out. "Candid 35mm photo"
// sets the camera and the register without a single quality word.
//
// Line two names the one concrete visual detail the prompt forces: one
// red umbrella passing behind the subject. A single saturated accent in
// a grey scene is the oldest trick in street photography — it gives the
// eye a second point to land on, proves the scene is a real place with
// other people in it, and makes any subject look found rather than posed.
//
// The gate caps the whole entry.txt at 140 characters, so the two lines
// together (with their newlines) stay under it. The guards below also
// keep the {subject} slot in place, since reuse is the whole point.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const prompt =
  "{subject} on a wet street after rain, soft grey light, one red umbrella passing behind, candid 35mm photo";
const detail = "one red umbrella passing behind";

const entry = prompt + "\n" + detail + "\n";

if (prompt.length > 140) {
  throw new Error(`prompt is ${prompt.length} characters, over the 140 limit`);
}
if (entry.length > 140) {
  throw new Error(`entry is ${entry.length} characters, over the 140 gate`);
}
if (prompt.includes("\n") || detail.includes("\n")) {
  throw new Error("entry must be exactly two lines");
}
if (!prompt.includes("{subject}") || detail.trim().length === 0) {
  throw new Error("prompt must keep its {subject} slot and name a detail");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(entry + `(${prompt.length}/140 prompt, ${entry.length}/140 entry)`);
