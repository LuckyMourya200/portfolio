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

const ROOT_PLACEHOLDER = '<div id="root"></div>';

async function prerender() {
  const indexPath = path.join(distDir, "index.html");
  if (!fs.existsSync(indexPath)) {
    throw new Error("dist/index.html missing — run `vite build` first.");
  }

  const template = fs.readFileSync(indexPath, "utf8");
  if (!template.includes(ROOT_PLACEHOLDER)) {
    throw new Error(`Expected exact ${ROOT_PLACEHOLDER} in dist/index.html.`);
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

    const cleanAppHtml = appHtml.replace(
      /^(<link\s[^>]*rel="preload"[^>]*\/?>\s*)+/i,
      "",
    );
    const inlinedTemplate = template.replace(
      /<link\s+rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/g,
      (tag, cssHref) => {
        const cssPath = path.join(distDir, cssHref.replace(/^\//, ""));
        if (!fs.existsSync(cssPath)) return tag;
        const css = fs.readFileSync(cssPath, "utf8").trim();
        fs.rmSync(cssPath, { force: true });
        return `<style>${css}</style>`;
      },
    );
    const finalHtml = inlinedTemplate.replace(
      ROOT_PLACEHOLDER,
      () => `<div id="root">${cleanAppHtml}</div>`,
    );

    fs.writeFileSync(indexPath, finalHtml, "utf8");
    console.log(
      `[prerender] Wrote dist/index.html (${Buffer.byteLength(finalHtml, "utf8")} bytes)`,
    );
  } finally {
    fs.rmSync(ssrDir, { recursive: true, force: true });
  }
}

prerender().catch((err) => {
  console.error("[prerender] Failed:", err);
  process.exit(1);
});
