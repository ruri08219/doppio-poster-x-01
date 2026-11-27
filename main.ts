import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const postPath = join(botDir, "POST.json");
if (!existsSync(postPath)) {
  throw new Error(`POST.json not found at ${postPath}; refusing to write an empty output.`);
}

// Guard: refuse a malformed POST.json instead of copying a file the gate
// would reject anyway. The url must be a non-empty string.
const parsed: unknown = JSON.parse(readFileSync(postPath, "utf8"));
if (
  typeof parsed !== "object" ||
  parsed === null ||
  typeof (parsed as { url?: unknown }).url !== "string" ||
  ((parsed as { url: string }).url.trim().length === 0)
) {
  throw new Error("POST.json must be a JSON object with a non-empty string `url` field.");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(postPath, join(outDir, "POST.json"));
