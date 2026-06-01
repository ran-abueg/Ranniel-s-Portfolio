/**
 * make-reel — build an autoplay/loop showreel video from the project
 * screenshots using FFmpeg.
 *
 *   npm run make-reel
 *
 * Reads the project order from lib/data.ts, normalizes each screenshot to a
 * consistent 16:10 frame on the brand background, crossfades between them, and
 * writes public/reel.mp4 (H.264, muted, web-optimized) + public/reel-poster.jpg.
 * Re-run after `npm run shoot-previews` to refresh the reel.
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { projects } from "../lib/data";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PUB = path.join(ROOT, "public");
const OUT = path.join(PUB, "reel.mp4");
const POSTER = path.join(PUB, "reel-poster.jpg");

// Look — tuned to the design system.
const W = 1280;
const H = 800; // 16:10, matches the browser-frame aspect on the site
const D = 2.0; // seconds each screenshot is held
const T = 0.7; // crossfade duration
const FPS = 30;
const BG = "0x0A0A0A"; // --bg

// Resolve the screenshots in project order (only ones that exist).
const frames = projects
  .map((p) => path.join(PUB, "previews", `${p.slug}.png`))
  .filter((f) => existsSync(f));

if (frames.length < 2) {
  console.error(`Need at least 2 screenshots in public/previews — found ${frames.length}. Run "npm run shoot-previews" first.`);
  process.exit(1);
}

// Build the filter graph: normalize each input, then chain xfade crossfades.
const norm = frames
  .map(
    (_, i) =>
      `[${i}:v]scale=${W}:${H}:force_original_aspect_ratio=decrease,` +
      `pad=${W}:${H}:(ow-iw)/2:(oh-ih)/2:color=${BG},setsar=1,fps=${FPS},format=yuv420p[v${i}]`,
  )
  .join(";");

const xfades: string[] = [];
let prev = "v0";
for (let k = 1; k < frames.length; k++) {
  const out = k === frames.length - 1 ? "vout" : `x${k}`;
  const offset = (k * (D - T)).toFixed(3); // transition start time
  xfades.push(`[${prev}][v${k}]xfade=transition=fade:duration=${T}:offset=${offset}[${out}]`);
  prev = out;
}
const filter = `${norm};${xfades.join(";")}`;

// Inputs: each image looped for D seconds.
const inputs: string[] = [];
for (const f of frames) inputs.push("-loop", "1", "-t", String(D), "-i", f);

const args = [
  "-y",
  ...inputs,
  "-filter_complex",
  filter,
  "-map",
  "[vout]",
  "-r",
  String(FPS),
  "-c:v",
  "libx264",
  "-pix_fmt",
  "yuv420p",
  "-preset",
  "medium",
  "-crf",
  "23",
  "-movflags",
  "+faststart",
  "-an", // muted — no audio track at all
  OUT,
];

mkdirSync(PUB, { recursive: true });
const total = (frames.length * D - (frames.length - 1) * T).toFixed(1);
console.log(`\n🎬  Building reel from ${frames.length} screenshots → public/reel.mp4 (~${total}s, ${W}x${H})\n`);

const run = spawnSync("ffmpeg", args, { stdio: ["ignore", "ignore", "inherit"] });
if (run.status !== 0) {
  console.error("FFmpeg failed (is it installed and on PATH?).");
  process.exit(run.status ?? 1);
}

// Poster = first frame of the reel.
spawnSync("ffmpeg", ["-y", "-i", OUT, "-frames:v", "1", "-q:v", "3", POSTER], {
  stdio: ["ignore", "ignore", "inherit"],
});

console.log("\n✅  Wrote public/reel.mp4 + public/reel-poster.jpg\n");
