import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const postFile = join(repoDir, "POST.json");
const outputFile = join(outputDir, "POST.json");

mkdirSync(outputDir, { recursive: true });
copyFileSync(postFile, outputFile);
