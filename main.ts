import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry I'm late — my neighbor's goat stole my only clean shirt, wore it better than me, and ransomed it back for exactly one banana.";

function writeEntry(): void {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", entry + "\n", "utf8");
  } catch {
    const fallbackDir = join(process.cwd(), "output");
    mkdirSync(fallbackDir, { recursive: true });
    writeFileSync(join(fallbackDir, "entry.txt"), entry + "\n", "utf8");
  }
}

writeEntry();
