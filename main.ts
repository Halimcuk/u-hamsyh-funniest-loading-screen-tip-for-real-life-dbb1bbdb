import { accessSync, constants, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Tip: Finish the leftover rice by Thursday, or it evolves in the fridge and gains a second health bar.";

const here = dirname(fileURLToPath(import.meta.url));

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) {
    mkdirSync(fromEnv, { recursive: true });
    return fromEnv;
  }
  if (existsSync("/output")) {
    try {
      accessSync("/output", constants.W_OK);
      return "/output";
    } catch {
      // Shared output exists but is not writable; fall through to local.
    }
  }
  const local = join(here, "output");
  mkdirSync(local, { recursive: true });
  return local;
}

// Bounty guardrails: one sentence, at most 25 words, single line.
const wordCount = line.trim().split(/\s+/).length;
if (wordCount > 25 || line.includes("\n")) {
  throw new Error(`entry line must be one line of at most 25 words, got ${wordCount}`);
}

const outputDir = resolveOutputDir();
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
