import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");
const viteBin = path.join(rootDir, "node_modules", "vite", "bin", "vite.js");

const PRELOAD_MARKER = "<!--prerender-hero-preload-->";
const ROOT_PLACEHOLDER = '<div id="root"></div>';

function extractHeroPreloadHref(html) {
  const match = html.match(/<img[^>]+src="(\/assets\/profile[^"]+\.webp)"/i);
  if (match) return match[1];
  const assetsDir = path.join(distDir, "assets");
  if (!fs.existsSync(assetsDir)) return null;
  const fallback = fs
    .readdirSync(assetsDir)
    .find((f) => /^profile-[A-Za-z0-9_-]+\.webp$/.test(f));
  return fallback ? `/assets/${fallback}` : null;
}

async function prerender() {
  const indexPath = path.join(distDir, "index.html");
  if (!fs.existsSync(indexPath)) {
    throw new Error("dist/index.html missing — run `vite build` first.");
  }

  const template = fs.readFileSync(indexPath, "utf8");
  if (!template.includes(ROOT_PLACEHOLDER)) {
    throw new Error(`Expected exact ${ROOT_PLACEHOLDER} in dist/index.html.`);
  }
  if (!template.includes(PRELOAD_MARKER)) {
    throw new Error(`Expected ${PRELOAD_MARKER} marker in dist/index.html.`);
  }

  try {
    execFileSync(
      process.execPath,
      [
        viteBin,
        "build",
        "--ssr",
        "src/entry-server.jsx",
        "--outDir",
        "dist-ssr",
      ],
      { cwd: rootDir, stdio: "inherit" },
    );

    const { render } = await import(
      pathToFileURL(path.join(ssrDir, "entry-server.js")).href
    );
    const appHtml = render();
    if (!appHtml || appHtml.trim().length < 500) {
      throw new Error("Prerender produced unexpectedly short HTML.");
    }

    const heroHref = extractHeroPreloadHref(appHtml);
    if (!heroHref) {
      throw new Error(
        "Could not locate hashed hero profile WebP in rendered HTML.",
      );
    }
    const diskAsset = path.join(distDir, heroHref.replace(/^\//, ""));
    if (!fs.existsSync(diskAsset)) {
      throw new Error(
        `SSR/client asset hash mismatch: ${heroHref} missing in dist/.`,
      );
    }

    const cleanAppHtml = appHtml.replace(
      /^(<link\s[^>]*rel="preload"[^>]*\/?>\s*)+/i,
      "",
    );
    const preloadTag = `<link rel="preload" as="image" href="${heroHref}" type="image/webp" fetchpriority="high" />`;
    const finalHtml = template
      .replace(PRELOAD_MARKER, preloadTag)
      .replace(ROOT_PLACEHOLDER, `<div id="root">${cleanAppHtml}</div>`);

    fs.writeFileSync(indexPath, finalHtml, "utf8");
    console.log(
      `[prerender] Wrote dist/index.html (${Buffer.byteLength(finalHtml, "utf8")} bytes, preload: ${heroHref})`,
    );
  } finally {
    fs.rmSync(ssrDir, { recursive: true, force: true });
  }
}

prerender().catch((err) => {
  console.error("[prerender] Failed:", err);
  process.exit(1);
});
