import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "Restart required now: your 40 unsaved tabs, half-written message and will to live will not be saved. We chose this moment because you finally looked productive.";

/** Returns the target output directory when running in the grader or local test harness. */
function resolveOutputDir(): string | null {
  const configured = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  if (configured) {
    return configured;
  }
  return existsSync("/output") ? "/output" : null;
}

const outDir = resolveOutputDir();
if (outDir !== null) {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY_LINE, "utf8");
}

process.stdout.write(`${ENTRY_LINE}\n`);
