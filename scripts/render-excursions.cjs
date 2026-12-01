const { readFileSync, writeFileSync } = require("node:fs");
const path = require("node:path");
const { runInNewContext } = require("node:vm");
const renderExcursion = require("../assets/js/excursion-page.js");

const root = path.resolve(__dirname, "..");
const context = { window: {} };
for (const file of ["data/excursions.js", "data/guides.js"]) {
  runInNewContext(readFileSync(path.join(root, file), "utf8"), context, { filename: file });
}

const { EXCURSIONS, GUIDES } = context.window;
const main = /(<main id="excursion-page">)[\s\S]*?(<\/main>)/;
for (const excursion of EXCURSIONS) {
  const file = path.join(root, `excursies/${excursion.slug}.html`);
  const html = readFileSync(file, "utf8");
  if (!main.test(html)) throw new Error(`Excursiecontainer ontbreekt in ${file}`);
  const guide = GUIDES.find((item) => item.id === excursion.guideId);
  const updated = html.replace(main, (_, open, close) =>
    `${open}\n    <!-- Gegenereerd met scripts/render-excursions.cjs -->\n${renderExcursion(excursion, guide).trimEnd()}\n  ${close}`
  );
  if (updated !== html) writeFileSync(file, updated);
}
