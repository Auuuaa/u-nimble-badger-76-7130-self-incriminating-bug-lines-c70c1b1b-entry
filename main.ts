import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One self-incriminating bug-report subject line, written as entry.txt.
const line =
  "[BUG] App deleted my notes after I tapped Delete, confirmed Delete, then typed DELETE to confirm — please undo";

if (line.length > 280) {
  throw new Error(`Entry line is ${line.length} characters; maximum is 280.`);
}

const candidates: string[] = [];

if (process.env.MAKEFUN_OUTPUT_DIR) {
  candidates.push(join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt"));
}

candidates.push("/output/entry.txt");
candidates.push(join(dirname(fileURLToPath(import.meta.url)), "entry.txt"));

let written = false;

for (const target of candidates) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, line + "\n", "utf8");
    written = true;
    break;
  } catch {
    // Try the next permitted output location.
  }
}

if (!written) {
  throw new Error("Could not write entry.txt to any output location.");
}

console.log(line);
