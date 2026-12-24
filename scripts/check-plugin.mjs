#!/usr/bin/env node
// Checks web-build-kit against the rules in AGENTS.md: plugin.json fields, skill names and descriptions, skill
// length, links between files, mcp.json server shapes, and no secrets. Exits 1 if anything fails.
// Run: node scripts/check-plugin.mjs
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
let problems = 0;
const fail = (msg) => { problems++; console.log("FAIL:", msg); };
const read = (p) => readFileSync(join(root, p), "utf8");

// plugin.json (Agent Plugins 1.0.0)
const plugin = JSON.parse(read("plugin.json"));
const ALLOWED = ["$schema", "name", "version", "description", "author", "homepage", "repository", "license",
  "keywords", "extensions"];
if (plugin.$schema !== "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json") fail("plugin.json: wrong $schema");
for (const key of Object.keys(plugin)) if (!ALLOWED.includes(key)) fail(`plugin.json: field not allowed: ${key}`);
if (!/^[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?$/.test(plugin.name ?? "") || plugin.name.length > 64 ||
  /--|\.\./.test(plugin.name)) fail("plugin.json: bad name");
if (!/^\d+\.\d+\.\d+$/.test(plugin.version ?? "")) fail("plugin.json: version must be MAJOR.MINOR.PATCH");
console.log(`plugin.json: ${plugin.name} ${plugin.version}`);

// mcp.json: only streamable-http with url, or stdio with command + args; no keys
const mcp = JSON.parse(read("mcp.json"));
for (const [name, s] of Object.entries(mcp.mcpServers ?? {})) {
  if (s.type === "streamable-http") {
    if (!/^https:\/\//.test(s.url ?? "")) fail(`mcp.json ${name}: streamable-http needs an https url`);
  } else if (s.type === "stdio") {
    if (typeof s.command !== "string" || /\s/.test(s.command)) fail(`mcp.json ${name}: stdio needs one command`);
    if (s.args && !Array.isArray(s.args)) fail(`mcp.json ${name}: args must be a list`);
  } else fail(`mcp.json ${name}: type must be streamable-http or stdio`);
  if (s.headers || s.env) fail(`mcp.json ${name}: no headers or env (keys never go in mcp.json)`);
}
console.log(`mcp.json: ${Object.keys(mcp.mcpServers ?? {}).length} servers`);

// Skills (Agent Skills format + AGENTS.md rules)
const skillsDir = join(root, "skills");
for (const dir of readdirSync(skillsDir).sort()) {
  const file = join(skillsDir, dir, "SKILL.md");
  if (!existsSync(file)) continue;
  const text = readFileSync(file, "utf8");
  const fm = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!fm) { fail(`${dir}: no frontmatter`); continue; }
  const field = (k) => (fm[1].match(new RegExp(`^${k}:\\s*(.*)$`, "m"))?.[1] ?? "").trim();
  const name = field("name"), desc = field("description");
  if (name !== dir) fail(`${dir}: name "${name}" must equal the folder name`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) || name.length > 64) fail(`${dir}: bad name`);
  if (desc.length < 1 || desc.length > 1024) fail(`${dir}: description is ${desc.length} characters (1-1024)`);
  const lines = text.split("\n").length;
  if (lines >= 500) fail(`${dir}: SKILL.md has ${lines} lines (keep under 500)`);
  console.log(`skill ${dir}: description ${desc.length} chars, ${lines} lines`);
}

// Markdown files: relative links point to files that exist; skills link only inside their own folder
const mdFiles = [];
const walk = (d) => {
  for (const e of readdirSync(d)) {
    if (e.startsWith(".") || e === "node_modules") continue;
    const p = join(d, e);
    if (statSync(p).isDirectory()) walk(p); else if (p.endsWith(".md")) mdFiles.push(p);
  }
};
walk(root);
for (const f of mdFiles) {
  const rel = relative(root, f);
  const text = readFileSync(f, "utf8").replace(/```[\s\S]*?```/g, "");
  for (const [, target] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^(https?:|mailto:|#)/.test(target)) continue;
    const path = target.split("#")[0].replace(/:\d+$/, "");
    if (!path) continue;
    const abs = join(dirname(f), path);
    if (!existsSync(abs)) fail(`${rel}: broken link ${target}`);
    if (rel.startsWith("skills/")) {
      const skillRoot = join(root, ...rel.split("/").slice(0, 2));
      if (!abs.startsWith(skillRoot)) fail(`${rel}: links outside its skill folder: ${target}`);
    }
  }
}
console.log(`links: ${mdFiles.length} markdown files checked`);

// No secrets anywhere
const SECRET = /(sk_live_|sk_test_|ghp_[A-Za-z0-9]{20}|gho_[A-Za-z0-9]{20}|github_pat_|xox[bp]-|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY|eyJhbGciOi[A-Za-z0-9_-]{20,})/;
const all = [];
const walkAll = (d) => {
  for (const e of readdirSync(d)) {
    if (e === ".git" || e === "node_modules") continue;
    const p = join(d, e);
    if (statSync(p).isDirectory()) walkAll(p); else all.push(p);
  }
};
walkAll(root);
for (const f of all) {
  if (relative(root, f) === "scripts/check-plugin.mjs") continue;
  if (SECRET.test(readFileSync(f, "utf8"))) fail(`${relative(root, f)}: looks like it contains a secret`);
}
console.log(`secrets: ${all.length} files scanned`);

console.log(problems ? `${problems} problem(s) found` : "ALL OK");
process.exit(problems ? 1 : 0);
