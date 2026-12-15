// Pravi smanjene WebP verzije slika iz public/ograde u public/opt/<širina>/.
// Pokreće se automatski pre "dev" i "build", pa Vercel Image Optimization nije potreban.
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

// Iste širine su navedene u next.config.ts (images) i lib/image-loader.ts
const WIDTHS = [384, 640, 1080, 1920];
const SOURCE = "public/ograde";
const OUTPUT = "public/opt";

const files = (await readdir(SOURCE)).filter((f) => /\.(jpe?g|png)$/i.test(f));

for (const width of WIDTHS) {
  await mkdir(path.join(OUTPUT, String(width)), { recursive: true });
}

let created = 0;
for (const file of files) {
  const input = path.join(SOURCE, file);
  const { mtimeMs } = await stat(input);

  for (const width of WIDTHS) {
    const output = path.join(OUTPUT, String(width), `${path.parse(file).name}.webp`);
    const existing = await stat(output).catch(() => null);
    if (existing && existing.mtimeMs >= mtimeMs) continue;

    await sharp(input)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 75 })
      .toFile(output);
    created++;
  }
}

console.log(`Slike: ${files.length} izvornih, ${created} novih WebP verzija.`);
