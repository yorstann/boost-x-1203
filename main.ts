// boost-x-1203 — hands the entry's post list to the grader.
//
// The house reads POSTS.json from this repository; this program mirrors
// those exact bytes into the output directory so the entry's two runs
// agree byte for byte. It does no network calls and needs no input
// beyond the POSTS.json shipped beside it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "POSTS.json");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const targetPath = join(outDir, "POSTS.json");

const listing = readFileSync(sourcePath);

// Refuse a malformed list instead of copying garbage: the entry names
// one to four of the entrant's own X posts, nothing else.
const parsed = JSON.parse(listing.toString("utf8"));
if (
  !parsed ||
  !Array.isArray(parsed.posts) ||
  parsed.posts.length < 1 ||
  parsed.posts.length > 4 ||
  !parsed.posts.every((entry) => typeof entry === "string" && entry.length > 0)
) {
  throw new Error("POSTS.json must hold a posts array of 1 to 4 post URLs");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(targetPath, listing);
