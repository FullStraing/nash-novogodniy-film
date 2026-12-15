// Generates demo images and example films into public/examples/.
// Usage: node --env-file=.env.local scripts/make-demos.mjs [--force] [--only=films|images]
// Cost (Dec 2026): ~15 images + 4 × 10 s video at 720p ≈ $3–4 in total.

import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { generateImage, generateVideo } from "./demos/gemini.mjs";
import { FILMS, IMAGES, TRANSFORMS } from "./demos/prompts.mjs";

const OUT = join(process.cwd(), "public", "examples");
const force = process.argv.includes("--force");
const only = process.argv.find((a) => a.startsWith("--only="))?.split("=")[1];

if (!process.env.GEMINI_API_KEY) {
  console.error(
    "Нет GEMINI_API_KEY. Добавьте ключ из https://aistudio.google.com/apikey в .env.local (нужен платный Tier 1 для видео).",
  );
  process.exit(1);
}

mkdirSync(OUT, { recursive: true });

const ffmpeg = (...args) =>
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...args]);

function saveJpeg(bytes, file) {
  const tmp = join(OUT, `.${file}.src`);
  writeFileSync(tmp, bytes);
  ffmpeg("-i", tmp, "-q:v", "3", join(OUT, file));
  rmSync(tmp);
}

function saveWebVideo(bytes, file) {
  const tmp = join(OUT, `.${file}.src.mp4`);
  writeFileSync(tmp, bytes);
  // H.264 + faststart so it starts playing on mobile before fully downloaded; keeps the native audio.
  ffmpeg(
    "-i",
    tmp,
    "-c:v",
    "libx264",
    "-crf",
    "26",
    "-preset",
    "slow",
    "-pix_fmt",
    "yuv420p",
    "-c:a",
    "aac",
    "-b:a",
    "128k",
    "-movflags",
    "+faststart",
    join(OUT, file),
  );
  rmSync(tmp);
}

const todo = (file) => force || !existsSync(join(OUT, file));

async function step(label, fn) {
  process.stdout.write(`• ${label} … `);
  try {
    await fn();
    console.log("готово");
  } catch (e) {
    console.log("ОШИБКА");
    console.error(`  ${e.message}`);
    process.exitCode = 1;
  }
}

if (only !== "films") {
  for (const [file, aspectRatio, prompt] of IMAGES) {
    if (todo(file))
      await step(file, async () =>
        saveJpeg(await generateImage({ prompt, aspectRatio }), file),
      );
  }
  for (const [file, source, aspectRatio, prompt] of TRANSFORMS) {
    if (!todo(file) || !existsSync(join(OUT, source))) continue;
    const reference = {
      mime: "image/jpeg",
      bytes: readFileSync(join(OUT, source)),
    };
    await step(file, async () =>
      saveJpeg(await generateImage({ prompt, aspectRatio, reference }), file),
    );
  }
}

if (only !== "images") {
  for (const film of FILMS) {
    const cover = `${film.name}.jpg`;
    const video = `${film.name}.mp4`;
    if (todo(cover))
      await step(cover, async () =>
        saveJpeg(
          await generateImage({ prompt: film.cover, aspectRatio: "9:16" }),
          cover,
        ),
      );
    if (todo(video) && existsSync(join(OUT, cover))) {
      await step(`${video} (1–5 мин)`, async () =>
        saveWebVideo(
          await generateVideo({
            image: readFileSync(join(OUT, cover)),
            prompt: film.motion,
          }),
          video,
        ),
      );
    }
  }
}

console.log(`\nФайлы в ${OUT}`);
