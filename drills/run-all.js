// Runs every drill in tier folders and prints a scoreboard.
// Run: node drills/run-all.js   (or: npm test)

const { readdirSync } = require("node:fs");
const { join } = require("node:path");
const { spawnSync } = require("node:child_process");

const root = __dirname;
const tiers = readdirSync(root).filter((d) => d.startsWith("tier")).sort();

const results = [];

for (const tier of tiers) {
  const files = readdirSync(join(root, tier)).filter((f) => f.endsWith(".js")).sort();
  for (const file of files) {
    const run = spawnSync(process.execPath, [join(root, tier, file)], { encoding: "utf8" });
    const match = run.stdout.match(/(\d+)\/(\d+) passed/);
    const score = match ? `${match[1]}/${match[2]}` : "error";
    const green = run.status === 0 && match && match[1] === match[2];
    results.push({ tier, file, score, green, output: run.stdout + run.stderr });
  }
}

const only = process.argv[2];
for (const r of results) {
  if (only && !r.file.includes(only)) continue;
  console.log(`${r.green ? "[x]" : "[ ]"} ${`${r.tier}/${r.file}`.padEnd(48)} ${r.score}`);
}

const done = results.filter((r) => r.green).length;
console.log(`\n${done}/${results.length} drills fully passing`);
console.log("Run one drill for details: node drills/<tier>/<file>.js");
