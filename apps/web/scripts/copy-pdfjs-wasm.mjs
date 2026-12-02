// pdf.js decodes JPEG 2000 and JBIG2 images (used in some past papers) with wasm files it loads
// at run time from `wasmUrl`. Copy the installed version's files to public/ before dev and build.
import { cpSync, mkdirSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const src = join(dirname(createRequire(import.meta.url).resolve("pdfjs-dist/package.json")), "wasm");
const dest = join(import.meta.dirname, "..", "public", "pdfjs", "wasm");
mkdirSync(dest, { recursive: true });
for (const f of readdirSync(src)) if (/\.(wasm|js)$/.test(f)) cpSync(join(src, f), join(dest, f));
