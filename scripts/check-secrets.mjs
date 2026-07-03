#!/usr/bin/env node
/**
 * Scans source, scripts, docs, and config for secrets that must never be
 * committed: API keys, webhook URLs, Apps Script deployment IDs, tokens.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, resolve, extname, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const scanDirs = ["src", "scripts", "tests", "docs"];
const scanFiles = ["index.html", "vite.config.js", "package.json", ".env.example", "README.md"];
const textExtensions = new Set([".js", ".jsx", ".mjs", ".css", ".html", ".md", ".json", ".csv", ".txt", ".example", ".svg", ""]);

const patterns = [
  [/AKIA[0-9A-Z]{16}/, "AWS access key"],
  [/AIza[0-9A-Za-z_-]{35}/, "Google API key"],
  [/sk-[A-Za-z0-9]{20,}/, "secret API key (sk-…)"],
  [/sk_live_[A-Za-z0-9]+/, "Stripe live key"],
  [/hooks\.slack\.com\/services\//, "Slack webhook URL"],
  [/script\.google\.com\/macros\/s\/AKfycb[\w-]+/, "Apps Script deployment URL"],
  [/-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----/, "private key block"],
  [/ghp_[A-Za-z0-9]{36}/, "GitHub personal access token"],
  [/xox[baprs]-[A-Za-z0-9-]{10,}/, "Slack token"],
  [/eyJhbGciOi[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}/, "JWT token"],
  [/(password|passwd|api[_-]?key|secret)\s*[:=]\s*["'][^"']{8,}["']/i, "hardcoded credential assignment"],
];

const findings = [];

function scan(path) {
  const stats = statSync(path);
  if (stats.isDirectory()) {
    for (const entry of readdirSync(path)) {
      if (entry === "node_modules" || entry.startsWith(".")) continue;
      scan(join(path, entry));
    }
    return;
  }
  if (!textExtensions.has(extname(path))) return;
  const content = readFileSync(path, "utf8");
  for (const [pattern, label] of patterns) {
    const match = content.match(pattern);
    if (match) {
      findings.push(`${path.replace(root + "/", "")}: possible ${label} (“${match[0].slice(0, 24)}…”)`);
    }
  }
}

for (const dir of scanDirs) {
  try {
    scan(join(root, dir));
  } catch {
    // directory may not exist yet
  }
}
for (const file of scanFiles) {
  try {
    scan(join(root, file));
  } catch {
    // optional file
  }
}

if (findings.length) {
  console.error(`✗ Secret scan flagged ${findings.length} item(s):`);
  for (const finding of findings) console.error(`  - ${finding}`);
  process.exit(1);
}

console.log("✓ Secret scan passed: no keys, tokens, webhook URLs, or deployment IDs in source.");
