// One-off generator: scopes Tailwind's preflight to the draft1/draft2 themes.
// Usage: node scope-preflight.mjs <preflight.css> <out.css>
import fs from "node:fs";

const [src, out] = process.argv.slice(2);
let css = fs.readFileSync(src, "utf8");

// Drop comments, inline --theme() fallbacks (the output is not compiled with Tailwind's theme).
css = css.replace(/\/\*[\s\S]*?\*\//g, "");
css = css.replace(/--theme\(\s*--[\w-]+\s*,\s*([^()]*?)\s*\)/g, (_, fallback) => fallback.replace(/\s+/g, " ").trim());

function transformSelector(sel) {
  const s = sel.trim();
  if (s === "html" || s === ":host") return "&";
  return `& ${s}`;
}

function parse(text) {
  const nodes = [];
  let i = 0;
  while (i < text.length) {
    while (i < text.length && /\s/.test(text[i])) i++;
    if (i >= text.length) break;
    const open = text.indexOf("{", i);
    if (open === -1) break;
    const header = text.slice(i, open).trim();
    let depth = 1;
    let j = open + 1;
    while (j < text.length && depth > 0) {
      if (text[j] === "{") depth++;
      else if (text[j] === "}") depth--;
      j++;
    }
    const body = text.slice(open + 1, j - 1);
    nodes.push({ header, body });
    i = j;
  }
  return nodes;
}

function emit(nodes, indent) {
  let res = "";
  for (const { header, body } of nodes) {
    if (header.startsWith("@")) {
      res += `${indent}${header.replace(/\s+/g, " ")} {\n${emit(parse(body), indent + "  ")}${indent}}\n`;
    } else {
      const selectors = header.split(/,(?![^()]*\))/).map(transformSelector).join(`,\n${indent}`);
      const decls = body
        .split(";")
        .map((d) => d.trim())
        .filter(Boolean)
        .map((d) => `${indent}  ${d.replace(/\s+/g, " ")};`)
        .join("\n");
      res += `${indent}${selectors} {\n${decls}\n${indent}}\n`;
    }
  }
  return res;
}

const wrapped = `/* Generated from tailwindcss/preflight.css and scoped to the draft1/draft2 themes. */\n:root:is([data-theme="draft1"], [data-theme="draft2"]) {\n${emit(parse(css), "  ")}}\n`;
fs.writeFileSync(out, wrapped);
console.log("wrote", out, wrapped.length, "bytes");
