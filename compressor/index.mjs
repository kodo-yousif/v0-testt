import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp'];

// ─────────────────────────────────────────────
// Get directory from CLI args
// npm run compress "C:/asd/asd"
// node compress.js ./images
// ─────────────────────────────────────────────
const inputPath = process.argv[2];
const DIR = inputPath ? path.resolve(inputPath) : process.cwd();

if (!fs.existsSync(DIR)) {
  console.error(`❌ Path does not exist: ${DIR}`);
  process.exit(1);
}

if (!fs.statSync(DIR).isDirectory()) {
  console.error(`❌ Path is not a directory: ${DIR}`);
  process.exit(1);
}

async function convertToAvif(filePath) {
  const ext = path.extname(filePath);
  const base = path.basename(filePath, ext);
  const dir = path.dirname(filePath);

  const outputPath = path.join(dir, `${base}.avif`);

  try {
    await sharp(filePath)
      .ensureAlpha()
      .toColourspace('srgb')
      .avif({
        quality: 60,
        effort: 9,
      })
      .toFile(outputPath);

    console.log(`✔ ${base}${ext} → ${base}.avif`);
  } catch (err) {
    console.error(`✖ Failed: ${filePath}`);
    console.error(err.message);
  }
}

async function scanDirectory(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      await scanDirectory(fullPath); // 🔁 recurse
    } else {
      const ext = path.extname(entry.name).toLowerCase();
      if (IMAGE_EXTENSIONS.includes(ext)) {
        await convertToAvif(fullPath);
      }
    }
  }
}

async function run() {
  await scanDirectory(DIR);
  console.log('✅ All images (including nested folders) converted to AVIF');
}

run();
