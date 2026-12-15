import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry I'm late — my neighbor's goat got into my laundry and I had to negotiate for my only clean shirt, which it was wearing better than me.";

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
