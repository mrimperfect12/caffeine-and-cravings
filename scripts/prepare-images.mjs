import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const out = "public/images";
await mkdir(out, { recursive: true });

// Open Graph card: the lit shopfront signboard, cropped above the black frame.
await sharp(`${out}/cafe-front.webp`)
  .extract({ left: 0, top: 62, width: 1080, height: 567 })
  .resize(1200, 630)
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(`${out}/og-caffeine-and-cravings.jpg`);

// Keep the four source photos in a web-friendly range.
for (const name of ["cafe-front", "coffee-cup", "blue-cooler", "menu-board"]) {
  const meta = await sharp(`${out}/${name}.webp`).metadata();
  if (meta.width > 1200) {
    await sharp(`${out}/${name}.webp`)
      .resize({ width: 1200, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(`${out}/${name}.optimised.webp`);
    console.log(name, "resized");
  }
}

console.log("done");
