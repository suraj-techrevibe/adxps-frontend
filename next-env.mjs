import fs from "fs";
import path from "path";

/**
 * Make the monorepo-root public environment variables available to every app.
 * Next.js normally resolves env files relative to the app directory, while
 * this workspace keeps the shared .env files at the repository root.
 */
export function loadPublicEnv(frontendRoot) {
  const publicEnv = {};

  for (const filename of [".env", ".env.local"]) {
    const filenamePath = path.join(frontendRoot, filename);

    if (!fs.existsSync(filenamePath)) {
      continue;
    }

    for (const line of fs.readFileSync(filenamePath, "utf8").split(/\r?\n/)) {
      const match = line.match(/^\s*(NEXT_PUBLIC_[A-Z0-9_]+)\s*=\s*(.*?)\s*$/);

      if (!match) {
        continue;
      }

      let value = match[2];
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }

      publicEnv[match[1]] = value;
    }
  }

  // Explicit process variables retain the usual highest precedence.
  for (const key of Object.keys(publicEnv)) {
    if (process.env[key] !== undefined) {
      publicEnv[key] = process.env[key];
    }
  }

  return publicEnv;
}
