import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const postPath = join(botDir, "POST.json");
if (!existsSync(postPath)) {
  throw new Error(`POST.json not found at ${postPath}; refusing to write an empty output.`);
}

// Guard: refuse a malformed POST.json instead of copying a file the gate
// would reject anyway. The url must be a non-empty string and a real X post
// address: https://x.com/<handle>/status/<digits> (or twitter.com, with an
// optional www./mobile. prefix, or /i/web/status/<digits>), per the rules.
const parsed: unknown = JSON.parse(readFileSync(postPath, "utf8"));
const postUrl = (parsed as { url?: unknown } | null)?.url;
const xPostPattern =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/(?:i\/web\/status\/\d+|[^/\s]+\/status\/\d+)(?:[?#].*)?$/;
if (
  typeof parsed !== "object" ||
  parsed === null ||
  typeof postUrl !== "string" ||
  !xPostPattern.test(postUrl.trim())
) {
  throw new Error(
    "POST.json must be a JSON object with a `url` field that is an X post address (https://x.com/<handle>/status/<id>).",
  );
}

mkdirSync(outDir, { recursive: true });
copyFileSync(postPath, join(outDir, "POST.json"));
