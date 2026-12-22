/**
 * shoot-previews — capture a real screenshot of every project's live site.
 *
 *   npm run shoot-previews            # capture all projects
 *   npm run shoot-previews -- aure    # capture only slugs matching "aure"
 *
 * Reads the project list from lib/data.ts (single source of truth), so you
 * never maintain URLs twice. Saves optimized PNGs to public/previews/<slug>.png.
 * Failures (timeout, site down) are logged and skipped — the app falls back to
 * each project's `image` until a successful shot exists.
 */
import { chromium, type Browser } from "playwright";
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { projects } from "../lib/data";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(ROOT, "public", "previews");

// Consistent desktop viewport for every capture.
const VIEWPORT = { width: 1440, height: 900 };
const NAV_TIMEOUT = 45_000; // ms before we give up on a page
const SETTLE_MS = 2_500; // extra wait after load for fonts/animations

// Optional CLI filter: only shoot slugs containing any of these substrings.
const filters = process.argv.slice(2).map((s) => s.toLowerCase());
const webProjects = projects.filter((p) => p.kind === "web");
const targets = filters.length
  ? webProjects.filter((p) =>
      filters.some(
        (f) => p.slug.toLowerCase().includes(f) || p.title.toLowerCase().includes(f),
      ),
    )
  : webProjects;

async function shoot(browser: Browser, p: (typeof projects)[number]) {
  const page = await browser.newPage({
    viewport: VIEWPORT,
    deviceScaleFactor: 2, // crisp on retina
  });
  try {
    const response = await page.goto(p.href, { waitUntil: "load", timeout: NAV_TIMEOUT });
    if (!response?.ok()) {
      throw new Error(`Preview URL returned HTTP ${response?.status() ?? "unknown"}`);
    }
    // Best-effort: wait for network to go quiet, but don't fail if it never does.
    await page.waitForLoadState("networkidle", { timeout: 12_000 }).catch(() => {});
    // Dismiss anything that grabbed focus, then let fonts/hero animations settle.
    await page.keyboard.press("Escape").catch(() => {});
    await page.waitForTimeout(SETTLE_MS);

    // Capture the above-the-fold landing view (consistent crop across projects).
    const raw = await page.screenshot({ type: "png", fullPage: false });

    // Optimize: resize to a sane width and re-encode.
    const optimized = await sharp(raw)
      .resize({ width: 1600, withoutEnlargement: true })
      .png({ quality: 80, compressionLevel: 9 })
      .toBuffer();

    const outPath = path.join(OUT_DIR, `${p.slug}.png`);
    await sharp(optimized).toFile(outPath);
    const kb = Math.round(optimized.length / 1024);
    return { slug: p.slug, ok: true as const, kb };
  } catch (err) {
    return {
      slug: p.slug,
      ok: false as const,
      error: err instanceof Error ? err.message.split("\n")[0] : String(err),
    };
  } finally {
    await page.close();
  }
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  console.log(
    `\n📸  Shooting ${targets.length} preview${targets.length === 1 ? "" : "s"} ` +
      `at ${VIEWPORT.width}×${VIEWPORT.height} → public/previews/\n`,
  );

  const browser = await chromium.launch();
  const results: Array<Awaited<ReturnType<typeof shoot>>> = [];
  try {
    // Sequential keeps memory low and output readable; 10 sites is quick enough.
    for (const p of targets) {
      process.stdout.write(`  • ${p.slug} … `);
      const r = await shoot(browser, p);
      results.push(r);
      console.log(r.ok ? `✓ ${r.kb} KB` : `✗ ${r.error}`);
    }
  } finally {
    await browser.close();
  }

  const ok = results.filter((r) => r.ok);
  const failed = results.filter((r) => !r.ok);
  console.log(`\n✅  ${ok.length} captured` + (failed.length ? `,  ❌  ${failed.length} failed` : ""));
  if (failed.length) {
    console.log("   Failed (kept fallback image):");
    for (const f of failed) console.log(`     - ${f.slug}: ${"error" in f ? f.error : ""}`);
    // Non-zero exit so CI notices, but the files we did capture are saved.
    process.exitCode = 1;
  }
  console.log("");
}

main();
