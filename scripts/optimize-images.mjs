import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const IMAGES_DIR = path.resolve("public/images");
const OUTPUT_DIR = path.join(IMAGES_DIR, "generated");
const SOURCE_DIRS = [
  "exterior",
  "interior",
  "pool",
  "central_living",
  "leisure",
  "rooms",
  "site",
];
const SOURCE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png"]);
const WIDTHS = [160, 480, 960, 1440, 2000];
const FORMATS = [
  {
    ext: "avif",
    encode: (image, width) =>
      image.avif({ quality: width <= 160 ? 48 : 52, effort: 4 }),
  },
  {
    ext: "webp",
    encode: (image, width) =>
      image.webp({ quality: width <= 160 ? 68 : 76, effort: 4 }),
  },
  {
    ext: "jpg",
    encode: (image, width) =>
      image.jpeg({ quality: width <= 160 ? 76 : 82, mozjpeg: true }),
  },
];

async function isCurrent(source, output) {
  try {
    const [sourceStats, outputStats] = await Promise.all([
      stat(source),
      stat(output),
    ]);
    return outputStats.mtimeMs >= sourceStats.mtimeMs;
  } catch {
    return false;
  }
}

async function listSources(dir) {
  try {
    const entries = await readdir(dir, { withFileTypes: true });
    return entries.filter(
      (entry) =>
        entry.isFile() &&
        !entry.name.startsWith(".") &&
        SOURCE_EXTENSIONS.has(path.extname(entry.name).toLowerCase())
    );
  } catch {
    return [];
  }
}

async function run() {
  const started = Date.now();
  let written = 0;
  let skipped = 0;

  for (const sourceDir of SOURCE_DIRS) {
    const absoluteSourceDir = path.join(IMAGES_DIR, sourceDir);
    const entries = await listSources(absoluteSourceDir);
    const outputDir = path.join(OUTPUT_DIR, sourceDir);
    await mkdir(outputDir, { recursive: true });

    for (const entry of entries) {
      const source = path.join(absoluteSourceDir, entry.name);
      const sourceName = path.basename(entry.name, path.extname(entry.name));

      for (const width of WIDTHS) {
        for (const format of FORMATS) {
          const output = path.join(
            outputDir,
            `${sourceName}-${width}w.${format.ext}`
          );

          if (await isCurrent(source, output)) {
            skipped += 1;
            continue;
          }

          await format
            .encode(
              sharp(source)
                .rotate()
                .resize({ width, fit: "inside" }),
              width
            )
            .toFile(output);
          written += 1;
        }
      }
    }
  }

  const seconds = ((Date.now() - started) / 1000).toFixed(1);
  console.log(
    `Image variants ready: ${written} written, ${skipped} skipped in ${seconds}s`
  );
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
