#!/usr/bin/env node
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontendRoot = path.resolve(__dirname, "..");

const args = new Set(process.argv.slice(2));
const force = args.has("--force");
const strict = args.has("--strict");

function parseEnvFile(filePath) {
  const entries = new Map();
  if (!fs.existsSync(filePath)) return entries;

  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;

    const key = trimmed.slice(0, eqIndex).trim();
    let value = trimmed.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (key) {
      entries.set(key, value);
    }
  }
  return entries;
}

function getTargets() {
  const targets = [{ name: "root", dir: frontendRoot }];
  const appsDir = path.join(frontendRoot, "apps");

  if (fs.existsSync(appsDir)) {
    const appNames = fs
      .readdirSync(appsDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort();

    for (const appName of appNames) {
      targets.push({
        name: `apps/${appName}`,
        dir: path.join(appsDir, appName),
      });
    }
  }

  return targets;
}

function resolveBackendUrl(targets) {
  if (process.env.NEXT_PUBLIC_DOMAIN_API) {
    return process.env.NEXT_PUBLIC_DOMAIN_API;
  }

  const coreTarget = targets.find((t) => t.name === "apps/core");
  const searchOrder = [coreTarget, targets[0], ...targets.slice(1)].filter(
    Boolean
  );

  for (const target of searchOrder) {
    const localEnv = parseEnvFile(path.join(target.dir, ".env.local"));
    const url = localEnv.get("NEXT_PUBLIC_DOMAIN_API");
    if (url) return url;
  }

  return "http://localhost:8080/v1";
}

async function checkBackendReachability(backendUrl) {
  console.log(`\nChecking backend reachability: ${backendUrl}`);
  try {
    const response = await fetch(backendUrl, {
      method: "GET",
      signal: AbortSignal.timeout(4000),
    });
    console.log(
      `  [OK] Backend reachable at ${backendUrl} (HTTP ${response.status})`
    );
    return true;
  } catch (error) {
    const message =
      error instanceof Error ? error.message : String(error);
    console.warn(
      `  [WARN] Backend unreachable at ${backendUrl} (${message})`
    );
    console.warn(
      "         Start the backend server or update NEXT_PUBLIC_DOMAIN_API in .env.local."
    );
    return false;
  }
}

async function main() {
  const targets = getTargets();
  let hasIssues = false;

  console.log(`Preparing environment files for ${targets.length} targets...\n`);

  for (const target of targets) {
    const examplePath = path.join(target.dir, ".env.example");
    const localPath = path.join(target.dir, ".env.local");

    if (!fs.existsSync(examplePath)) {
      console.warn(`  [MISSING] ${target.name}: .env.example not found`);
      hasIssues = true;
      continue;
    }

    const existed = fs.existsSync(localPath);
    if (!existed || force) {
      fs.copyFileSync(examplePath, localPath);
      console.log(
        `  [${force && existed ? "OVERWROTE" : "CREATED"}] ${target.name}/.env.local`
      );
      continue;
    }

    const exampleEntries = parseEnvFile(examplePath);
    const localEntries = parseEnvFile(localPath);

    const missingKeys = [];
    const emptyKeys = [];

    for (const [key] of exampleEntries) {
      if (!localEntries.has(key)) {
        missingKeys.push(key);
      } else if (!localEntries.get(key)) {
        emptyKeys.push(key);
      }
    }

    if (missingKeys.length > 0) {
      const existingContent = fs.readFileSync(localPath, "utf8");
      const separator =
        existingContent.length > 0 && !existingContent.endsWith("\n")
          ? "\n"
          : "";
      const appendedLines = missingKeys.map(
        (key) => `${key}=${exampleEntries.get(key) ?? ""}`
      );
      fs.writeFileSync(
        localPath,
        `${existingContent}${separator}${appendedLines.join("\n")}\n`,
        "utf8"
      );

      for (const key of missingKeys) {
        if (!exampleEntries.get(key)) {
          emptyKeys.push(key);
        }
      }

      console.log(
        `  [UPDATED] ${target.name}/.env.local (added: ${missingKeys.join(", ")})`
      );
    }

    if (emptyKeys.length === 0) {
      if (missingKeys.length === 0) {
        console.log(`  [OK] ${target.name}/.env.local`);
      }
    } else {
      hasIssues = true;
      console.warn(
        `  [INCOMPLETE] ${target.name}/.env.local (empty: ${emptyKeys.join(", ")})`
      );
    }
  }

  const backendUrl = resolveBackendUrl(targets);
  const backendReachable = await checkBackendReachability(backendUrl);

  if (strict && (hasIssues || !backendReachable)) {
    process.exitCode = 1;
  }
}

main();
