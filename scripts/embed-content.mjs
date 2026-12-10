import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const contentDir = path.join(root, "content");
const masterIndex = JSON.parse(
  fs.readFileSync(path.join(contentDir, "index", "curriculum-master-index.json"), "utf8")
);

const curricula = {};
for (const item of masterIndex.curriculumIndex) {
  const rel =
    item.filePath || `content/curriculum/${item.boardId}/${item.boardId}-${item.yearId}-curriculum.json`;
  const abs = path.join(root, rel);
  curricula[`${item.boardId}:${item.yearId}`] = JSON.parse(fs.readFileSync(abs, "utf8"));
}

const out = path.join(root, "content-embedded.json");
fs.writeFileSync(out, JSON.stringify({ masterIndex, curricula }));
const kb = Math.round(fs.statSync(out).size / 1024);
console.log(`embedded ${Object.keys(curricula).length} curricula into content-embedded.json (${kb} KB)`);
