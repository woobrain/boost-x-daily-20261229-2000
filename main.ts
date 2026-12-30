import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const playCode = "makefun-wave-willow-coyote";
const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ? resolve(process.env.MAKEFUN_BOT_DIR) : here;
const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const data = JSON.parse(raw) as { posts?: unknown };
const posts = Array.isArray(data.posts) ? data.posts : [];
const valid = posts.filter((p): p is string => typeof p === "string" && /^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(p));
if (valid.length < 1 || valid.length > 4 || valid.length !== posts.length) {
throw new Error("POSTS.json must list 1 to 4 X post URLs");
}
const result = { code: playCode, posts: valid };
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outDir) {
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "posts.json"), JSON.stringify(result, null, 2) + "\n");
}
console.log(JSON.stringify(result));
