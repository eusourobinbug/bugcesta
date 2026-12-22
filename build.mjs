// Gera index.html a partir de src.html, incorporando o ícone SVG e a arte do Robin Bug.
// Uso: node build.mjs
// Edite src.html (não index.html) e rode este script antes de publicar.
import fs from "node:fs";

const read = (name) => fs.readFileSync(new URL(name, import.meta.url), "utf8");
const src = read("src.html");
const svg = read("icone.svg");
const inner = svg
  .replace(/^[\s\S]*?<svg[^>]*>/, "")
  .replace(/<\/svg>\s*$/, "")
  .replace(/<!--[\s\S]*?-->/g, "")
  .trim();
const uri = encodeURIComponent(
  svg.replace(/<!--[\s\S]*?-->/g, "").replace(/\s+/g, " ").trim(),
);
const img =
  "data:image/webp;base64," +
  fs.readFileSync(new URL("robin-bug.webp", import.meta.url)).toString("base64");

const replacements = new Map([
  ["__ICON_URI__", uri],
  ["__ICON_INNER__", inner],
  ["__ROBIN__", img],
]);

let out = src;
for (const [placeholder, value] of replacements) {
  if (!out.includes(placeholder)) {
    throw new Error(`Placeholder ausente em src.html: ${placeholder}`);
  }
  out = out.split(placeholder).join(value);
}
for (const placeholder of replacements.keys()) {
  if (out.includes(placeholder)) {
    throw new Error(`Placeholder não substituído: ${placeholder}`);
  }
}

fs.writeFileSync(new URL("index.html", import.meta.url), out);
console.log("ok", fs.statSync(new URL("index.html", import.meta.url)).size);
