import fs from "node:fs";
import path from "node:path";

const entry = "AI agents overtake all spot Bitcoin ETFs combined by December 2027, pushing Bitcoin past $200,000.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");
