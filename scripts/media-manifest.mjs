// Собирает список фото, видео и документов из public/ в src/generated/media.json.
// Запускается сам перед `npm run dev` и `npm run build`.
//  • свои JPG/PNG/WebP сжимаются в WebP (оригиналы не меняются);
//  • если своих файлов нет, берутся временные из public/images/placeholders.
import { existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, parse } from "node:path";
import sharp from "sharp";

const PUB = join(process.cwd(), "public");
const IMG = /\.(jpe?g|png|webp|avif)$/i;
const VID = /\.(mp4|webm|mov|m4v)$/i;
const DOC = /\.(pdf|docx?)$/i;
const OUT = "images/optimized";

const list = (dir, re) => {
  const abs = join(PUB, dir);
  if (!existsSync(abs)) return [];
  return readdirSync(abs)
    .filter((f) => !f.startsWith(".") && re.test(f))
    .sort((a, b) => a.localeCompare(b, "ru", { numeric: true }));
};

const warnHeic = (dir) => {
  for (const f of list(dir, /\.hei[cf]$/i)) console.warn(`⚠ ${dir}/${f}: HEIC не открывается в браузерах, сохраните фото как JPG`);
};

async function photo(dir, file, placeholder) {
  const src = join(PUB, dir, file);
  const name = `${dir.replace(/^images\//, "").replace(/\//g, "-")}-${parse(file).name.replace(/[^\p{L}\p{N}_-]+/gu, "_")}`;
  const out = { placeholder };
  for (const [key, width] of [["src", 1600], ["thumb", 720]]) {
    const rel = `${OUT}/${name}-${width}.webp`;
    const info = await sharp(src).rotate().resize({ width, height: width, fit: "inside", withoutEnlargement: true }).webp({ quality: 80 }).toFile(join(PUB, rel));
    out[key] = `/${rel}`;
    if (key === "src") Object.assign(out, { w: info.width, h: info.height });
  }
  return out;
}

async function slot(dir, name) {
  warnHeic(dir);
  for (const [d, ph] of [[dir, false], ["images/placeholders", true]]) {
    const file = list(d, IMG).find((f) => parse(f).name.toLowerCase() === name);
    if (file) return photo(d, file, ph);
  }
  throw new Error(`Нет изображения «${name}» ни в public/${dir}, ни в public/images/placeholders`);
}

async function album(cat) {
  const own = `images/gallery/${cat}`;
  warnHeic(own);
  const files = list(own, IMG);
  const dir = files.length ? own : `images/placeholders/gallery/${cat}`;
  const photos = [];
  for (const f of list(dir, IMG)) photos.push(await photo(dir, f, !files.length));
  return photos;
}

rmSync(join(PUB, OUT), { recursive: true, force: true });
mkdirSync(join(PUB, OUT), { recursive: true });
mkdirSync(join(process.cwd(), "src/generated"), { recursive: true });

const url = (dir, f) => `/${dir}/${encodeURIComponent(f)}`;
const videos = list("videos", VID);
const isMain = (f) => parse(f).name.toLowerCase() === "main-page2";
const media = {
  hero: await slot("images/hero", "main-page"),
  aboutMain: await slot("images/about", "about-main"),
  aboutSmall: await slot("images/about", "about-small"),
  // public/videos/main-page2.mp4 — видео в разделе «Біз туралы» с кнопкой звука
  aboutVideo: videos.filter(isMain).map((f) => url("videos", f))[0] ?? null,
  speech: await slot("images/clubs", "speech"),
  dance: await slot("images/clubs", "dance"),
  gallery: { rooms: await album("rooms"), lessons: await album("lessons"), events: await album("events") },
  videos: videos.filter((f) => !isMain(f)).map((f) => url("videos", f)),
  documents: list("documents", DOC).map((f) => ({
    src: url("documents", f),
    title: parse(f).name.replace(/[_]+/g, " "),
    ext: parse(f).ext.slice(1).toUpperCase(),
    kb: Math.max(1, Math.round(statSync(join(PUB, "documents", f)).size / 1024)),
  })),
};
writeFileSync(join(process.cwd(), "src/generated/media.json"), JSON.stringify(media, null, 2) + "\n");
console.log(`Медиа: фото ${Object.values(media.gallery).flat().length}, видео ${media.videos.length}, документы ${media.documents.length}`);
