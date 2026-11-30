#!/usr/bin/env node
/**
 * Groups each file's imports under section banners that match `import/order`
 * in eslint.config.mjs. Run after `npm run lint:fix`, which reorders imports but
 * does not move banners.
 *
 * Run: npm run format:imports  (or node scripts/apply-import-banners.mjs [paths...])
 */

import fs from "node:fs";
import { builtinModules } from "node:module";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");

const SKIP_DIRS = new Set([
  "node_modules",
  "public",
  "coverage",
  "design-captures",
]);
const SKIP_PATHS = new Set();
const SKIP_FILES = new Set([path.join(ROOT, "next-env.d.ts")]);

const IMPORT_HEADERS = {
  react: "// ** React Imports",
  thirdParty: "// ** Third-Party Imports",
  apis: "// ** APIs, Custom Components, Hooks, Utils, etc.",
  module: "// ** Module Imports",
  local: "// ** Local Imports",
  styles: "// ** Styles",
};

const ORDER = ["react", "thirdParty", "apis", "module", "local", "styles"];

const HEADER_SET = new Set(Object.values(IMPORT_HEADERS));

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    if (name.startsWith(".") || SKIP_DIRS.has(name)) continue;
    const full = path.join(dir, name);
    if (SKIP_PATHS.has(full) || SKIP_FILES.has(full)) continue;
    const st = fs.statSync(full);
    if (st.isDirectory()) walk(full, out);
    else if (/\.(ts|tsx)$/.test(name)) out.push(full);
  }
  return out;
}

function isReactImport(source) {
  return (
    source === "react" ||
    source.startsWith("react/") ||
    source === "react-dom" ||
    source.startsWith("react-dom/") ||
    source === "next" ||
    source.startsWith("next/")
  );
}

function isBuiltinImport(source) {
  return source.startsWith("node:") || builtinModules.includes(source);
}

function isStyleImport(source) {
  return /\.(css|scss)(\?.*)?$/.test(source);
}

function classifyImport(source) {
  if (isStyleImport(source)) return "styles";
  if (source.startsWith("@/")) return "apis";
  if (source.startsWith("./")) return "local";
  if (source.startsWith(".")) return "module";
  if (isReactImport(source)) return "react";
  return "thirdParty";
}

function parseImportSource(statementLines) {
  const joined = statementLines.join("\n");
  const fromMatch = joined.match(/from\s+["']([^"']+)["']/);
  if (fromMatch) return fromMatch[1];
  const sideEffect = joined.match(/import\s+["']([^"']+)["']/);
  return sideEffect ? sideEffect[1] : null;
}

function isImportStatementStart(line) {
  const t = line.trimStart();
  return (
    t.startsWith("import ") || (t.startsWith("export ") && t.includes(" from "))
  );
}

function isPreambleLine(line) {
  const t = line.trim();
  if (t === "" || HEADER_SET.has(t)) return false;
  return /^["']use (client|server)["'];?$/.test(t) || t.startsWith("//");
}

function splitPreamble(lines) {
  let i = 0;
  const preamble = [];
  while (i < lines.length) {
    const t = lines[i].trim();
    if (HEADER_SET.has(t)) {
      i += 1;
      continue;
    }
    if (isPreambleLine(lines[i])) {
      preamble.push(lines[i]);
      i += 1;
      continue;
    }
    if (t === "" && preamble.length > 0) {
      i += 1;
      continue;
    }
    break;
  }
  return { preamble, bodyStart: i };
}

function extractImportStatements(lines, start) {
  const statements = [];
  let i = start;
  while (i < lines.length) {
    const t = lines[i].trim();
    if (t === "" || HEADER_SET.has(t)) {
      i += 1;
      continue;
    }
    if (!isImportStatementStart(lines[i])) break;

    const stmt = [];
    while (i < lines.length) {
      const trimmed = lines[i].trim();
      if (trimmed === "" || HEADER_SET.has(trimmed)) break;
      if (stmt.length > 0 && isImportStatementStart(lines[i])) break;
      stmt.push(lines[i]);
      i += 1;
      const last = stmt[stmt.length - 1].trim();
      if (/from\s+["'][^"']+["']\s*;?\s*$/.test(last)) break;
      if (/^import\s+["'][^"']+["']\s*;?\s*$/.test(stmt.join("\n").trim())) {
        break;
      }
    }
    if (stmt.length === 0) break;
    statements.push(stmt);
  }
  return { statements, restStart: i };
}

function formatImports(content) {
  const lines = content.split("\n");
  const { preamble, bodyStart } = splitPreamble(lines);
  const { statements, restStart } = extractImportStatements(lines, bodyStart);
  if (statements.length === 0) return content;

  const buckets = Object.fromEntries(ORDER.map((key) => [key, []]));
  for (const stmt of statements) {
    const source = parseImportSource(stmt);
    buckets[source ? classifyImport(source) : "thirdParty"].push(stmt);
  }

  const formatted = [];
  if (preamble.length > 0) formatted.push(...preamble, "");
  for (const key of ORDER) {
    if (buckets[key].length === 0) continue;
    formatted.push(IMPORT_HEADERS[key]);
    const group = buckets[key];
    const builtins = group.filter((stmt) =>
      isBuiltinImport(parseImportSource(stmt) ?? "")
    );
    const others = group.filter((stmt) => !builtins.includes(stmt));
    for (const stmt of builtins) formatted.push(...stmt);
    if (builtins.length > 0 && others.length > 0) formatted.push("");
    for (const stmt of others) formatted.push(...stmt);
    formatted.push("");
  }

  const rest = lines.slice(restStart);
  while (rest.length > 0 && rest[0].trim() === "") rest.shift();
  return [...formatted, ...rest].join("\n");
}

function processFile(filePath) {
  const original = fs.readFileSync(filePath, "utf8");
  let content = formatImports(original).replace(/\n{3,}/g, "\n\n");
  if (!content.endsWith("\n")) content += "\n";
  if (content === original) return false;
  fs.writeFileSync(filePath, content);
  return true;
}

const targets = process.argv.slice(2).filter((arg) => !arg.startsWith("-"));
const files =
  targets.length > 0
    ? targets
        .map((target) => path.resolve(target))
        .filter((file) => /\.(ts|tsx)$/.test(file))
        .filter(
          (file) =>
            !SKIP_FILES.has(file) &&
            ![...SKIP_PATHS].some((skip) => file.startsWith(skip + path.sep))
        )
    : walk(ROOT);

let changed = 0;
for (const file of files) {
  if (processFile(file)) changed += 1;
}
console.log(`apply-import-banners: updated ${changed} / ${files.length} files`);
