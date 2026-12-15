// Free local version of make-demos: Krea 2 Turbo (mflux) for stills, LTX-2.3 (ltx-2-mlx) for video with sound.
// Uses the models already installed for ~/Desktop/ai-money-video. Slow (minutes per clip) but costs nothing.
// Usage: node scripts/make-demos-local.mjs [--force] [--only=film-1,hero.jpg] [--seconds=5]

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, rmSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { FILMS, IMAGES } from "./demos/prompts.mjs";

const TOOLS = process.env.AI_TOOLS_DIR || join(homedir(), "Desktop/ai-money-video/tools");
const MODELS = join(TOOLS, "ext/models");
const KREA = join(homedir(), ".local/bin/mflux-generate-krea2");
const LTX = join(TOOLS, "ext/ltx-2-mlx/.venv/bin/ltx-2-mlx");
const OUT = join(process.cwd(), "public", "examples");
const TMP = join(OUT, ".work");

const arg = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split("=")[1];
const force = process.argv.includes("--force");
const only = new Set((arg("only") ?? "").split(",").filter(Boolean));
const seconds = Number(arg("seconds") ?? 5);

for (const bin of [KREA, LTX]) {
  if (!existsSync(bin)) {
    console.error(`Не найден ${bin}. Укажите папку с инструментами в AI_TOOLS_DIR.`);
    process.exit(1);
  }
}
mkdirSync(TMP, { recursive: true });

const SIZES = { "4:3": [1152, 864], "1:1": [1024, 1024], "4:5": [896, 1120], "9:16": [768, 1344] };
const wanted = (file) => (only.size === 0 || only.has(file) || only.has(file.replace(/\.\w+$/, ""))) && (force || !existsSync(join(OUT, file)));
const run = (cmd, args) => execFileSync(cmd, args, { stdio: ["ignore", "ignore", "pipe"] });

function still(file, aspect, prompt) {
  const [width, height] = SIZES[aspect];
  const png = join(TMP, file.replace(/\.jpg$/, ".png"));
  run(KREA, ["--model", "mflux-community/krea-2-turbo-mflux-q8", "--base-model", "krea-2", "--width", String(width), "--height", String(height), "--seed", "7", "--prompt", prompt, "--output", png]);
  run("ffmpeg", ["-y", "-loglevel", "error", "-i", png, "-q:v", "3", join(OUT, file)]);
}

function film(name, motion) {
  // LTX needs 8k+1 frames at 24 fps.
  const frames = Math.ceil((seconds * 24) / 8) * 8 + 1;
  const raw = join(TMP, `${name}.mp4`);
  run(LTX, ["generate", "--model", join(MODELS, "ltx-2.3-mlx-q4"), "--gemma", join(MODELS, "gemma-3-12b-it-4bit"), "--distilled", "--low-ram", "--image", join(OUT, `${name}.jpg`), "-H", "896", "-W", "512", "-f", String(frames), "--frame-rate", "24", "--seed", "7", "-p", motion, "-o", raw]);
  run("ffmpeg", ["-y", "-loglevel", "error", "-i", raw, "-vf", "scale=720:1260:flags=lanczos", "-c:v", "libx264", "-crf", "24", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", join(OUT, `${name}.mp4`)]);
}

function step(label, fn) {
  const t0 = Date.now();
  process.stdout.write(`• ${label} … `);
  try {
    fn();
    console.log(`готово за ${Math.round((Date.now() - t0) / 1000)} с`);
  } catch (e) {
    console.log("ОШИБКА");
    console.error(String(e.stderr ?? e.message).slice(-800));
    process.exitCode = 1;
  }
}

for (const f of FILMS) {
  if (wanted(`${f.name}.jpg`)) step(`${f.name}.jpg`, () => still(`${f.name}.jpg`, "9:16", f.cover));
  if (wanted(`${f.name}.mp4`) && existsSync(join(OUT, `${f.name}.jpg`))) step(`${f.name}.mp4 (${seconds} с)`, () => film(f.name, f.motion));
}
for (const [file, aspect, prompt] of IMAGES) {
  if (wanted(file)) step(file, () => still(file, aspect, prompt));
}
if (only.size === 0) rmSync(TMP, { recursive: true, force: true });
console.log(`\nФайлы в ${OUT}`);
