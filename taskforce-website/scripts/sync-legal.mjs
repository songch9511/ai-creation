// Copies the published legal documents from their single source,
// Taskforce-new/docs/legal, into content/legal. The website only renders them.
//
//   node scripts/sync-legal.mjs            copy
//   node scripts/sync-legal.mjs --check    exit 1 if content/legal is out of date
//
// The source folder defaults to ../../../Taskforce-new/docs/legal (a sibling
// checkout of this repository). Override it with TASKFORCE_LEGAL_DIR.
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const website = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = resolve(
  process.env.TASKFORCE_LEGAL_DIR || join(website, "../../../Taskforce-new/docs/legal"),
);
const target = join(website, "content/legal");
// Published versions that were replaced stay readable (privacy policy section 17): source archive/*.md.
const archived = existsSync(join(source, "archive"))
  ? readdirSync(join(source, "archive")).filter((file) => file.endsWith(".md")).map((file) => `archive/${file}`)
  : [];
const files = ["privacy.en.md", "privacy.ko.md", "terms.en.md", "terms.ko.md", ...archived];
mkdirSync(join(target, "archive"), { recursive: true });
const check = process.argv.includes("--check");

let stale = 0;
for (const file of files) {
  const from = join(source, file);
  if (!existsSync(from)) {
    console.error(`Missing ${from}. Set TASKFORCE_LEGAL_DIR to Taskforce-new/docs/legal.`);
    process.exit(1);
  }
  const to = join(target, file);
  const same = existsSync(to) && readFileSync(from).equals(readFileSync(to));
  if (check) {
    if (!same) {
      console.error(`${file} differs from ${from}`);
      stale++;
    }
  } else if (!same) {
    copyFileSync(from, to);
    console.log(`Updated ${file}`);
  }
}
if (check && stale) process.exit(1);
console.log(check ? "content/legal matches the source." : "content/legal is up to date.");
