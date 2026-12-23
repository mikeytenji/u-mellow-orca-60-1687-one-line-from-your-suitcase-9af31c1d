import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

const line = `Security knew everything inside me in four minutes. You've been home six days and still call me "later."`;

const envDir = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = envDir ? (isAbsolute(envDir) ? envDir : join(process.cwd(), envDir)) : "/output";

if (line.length < 1 || line.length > 160) throw new Error("line length out of range");
if (line.trim().length === 0) throw new Error("line is whitespace only");
if (line !== line.trim()) throw new Error("line has surrounding whitespace");
if (line.includes(String.fromCharCode(10)) || line.includes(String.fromCharCode(13))) throw new Error("line must be a single line");
for (const ch of line) { const n = ch.codePointAt(0) as number; if ((n < 32 && n !== 9) || n === 127) throw new Error("line has control characters"); }

const target = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(target, line + String.fromCharCode(10), "utf8");
