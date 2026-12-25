import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const FINAL_LINE =
  "1%. I'm dimming. You ignored 20% and 10%, so your 6 a.m. alarm dies with me. Sleep tight.";
const MAX_LINE_LENGTH = 160;

if (FINAL_LINE.length === 0 || FINAL_LINE.length >= MAX_LINE_LENGTH) {
  throw new Error(
    `Final line must be non-empty and under ${MAX_LINE_LENGTH} characters; got ${FINAL_LINE.length}.`,
  );
}

const configuredOutputDir = process.env.OUTPUT_DIR?.trim();
const outputDir = resolve(configuredOutputDir || "/output");
const outputPath = resolve(outputDir, "entry.txt");

await mkdir(outputDir, { recursive: true });
await writeFile(outputPath, `${FINAL_LINE}\n`, { encoding: "utf8", flag: "w" });
process.stdout.write(`${FINAL_LINE}\n`);
