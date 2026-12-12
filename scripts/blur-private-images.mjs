// Makes the public, unreadable copies of the boarding passes.
// Originals live in _private/boarding (never deployed); the copies are
// pixelated to 24 blocks across and then blurred, so no text or barcode survives.
// Run from the project root: node scripts/blur-private-images.mjs
import sharp from "sharp";
import { readdirSync, mkdirSync } from "node:fs";

mkdirSync("public/boarding", { recursive: true });
for (const file of readdirSync("_private/boarding")) {
  const src = `_private/boarding/${file}`;
  const { width, height } = await sharp(src).metadata();
  const tiny = await sharp(src).resize({ width: 24 }).png().toBuffer();
  await sharp(tiny)
    .resize({ width, height, kernel: "nearest", fit: "fill" })
    .blur(14)
    .png({ compressionLevel: 9 })
    .toFile(`public/boarding/${file}`);
  console.log("blurred", file, width, height);
}
