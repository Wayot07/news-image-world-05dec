// entry: validate entry.png and copy it to $MAKEFUN_OUTPUT_DIR/entry.png.
//
// The image is drawn in advance (see draw.py, kept out of the repository);
// this program only checks the file against the competition's gate rules
// and copies it, so both grading runs write identical bytes.
// Node 22 standard library only; no network, no dependencies.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const PNG_MAGIC = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);
const MAX_BYTES = 1048576; // 1 MiB
const MAX_DIMENSION = 1024;

function fail(message: string): never {
  process.stderr.write(`error: ${message}\n`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  fail("MAKEFUN_OUTPUT_DIR is not set");
}

const entryPath = fileURLToPath(new URL("./entry.png", import.meta.url));
let data: Buffer;
try {
  data = readFileSync(entryPath);
} catch {
  fail(`cannot read ${entryPath}`);
}

if (data.length > MAX_BYTES) {
  fail(`entry.png is ${data.length} bytes, over the 1 MiB limit`);
}
if (data.length < 33 || !data.subarray(0, 8).equals(PNG_MAGIC)) {
  fail("entry.png is not a PNG file (bad magic bytes)");
}
// First chunk must be IHDR: 4-byte length (13), 4-byte type "IHDR",
// then width (4 bytes BE) and height (4 bytes BE).
if (data.readUInt32BE(8) !== 13 || data.subarray(12, 16).toString("ascii") !== "IHDR") {
  fail("entry.png has no IHDR chunk");
}
const width = data.readUInt32BE(16);
const height = data.readUInt32BE(20);
if (width === 0 || height === 0 || width > MAX_DIMENSION || height > MAX_DIMENSION) {
  fail(`entry.png is ${width}x${height}, over the 1024x1024 limit`);
}
// A whole PNG ends with the IEND chunk: 4-byte length (0), type "IEND",
// 4-byte CRC.
if (
  data.length < 12 ||
  data.readUInt32BE(data.length - 12) !== 0 ||
  data.subarray(data.length - 8, data.length - 4).toString("ascii") !== "IEND"
) {
  fail("entry.png has no IEND chunk");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.png");
writeFileSync(outPath, data);

const copied = readFileSync(outPath);
if (!copied.equals(data) || copied.length !== data.length) {
  fail("copied entry.png differs from the source");
}

const sha256 = createHash("sha256").update(data).digest("hex");
console.log(`entry.png: ${data.length} bytes, ${width}x${height}, sha256=${sha256}`);
