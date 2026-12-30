#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import process from "node:process";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const publicDir = path.join(rootDir, "public");
const profileWebp = path.join(rootDir, "src/assets/images/profile.webp");

function encodeIco(pngBuffers) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngBuffers.length, 4);

  let offset = 6 + pngBuffers.length * 16;
  const entries = pngBuffers.map(({ size, data }) => {
    const dir = Buffer.alloc(16);
    dir.writeUInt8(size === 256 ? 0 : size, 0);
    dir.writeUInt8(size === 256 ? 0 : size, 1);
    dir.writeUInt8(0, 2);
    dir.writeUInt8(0, 3);
    dir.writeUInt16LE(1, 4);
    dir.writeUInt16LE(32, 6);
    dir.writeUInt32LE(data.length, 8);
    dir.writeUInt32LE(offset, 12);
    offset += data.length;
    return dir;
  });

  return Buffer.concat([header, ...entries, ...pngBuffers.map((p) => p.data)]);
}

function generateFaviconIco() {
  const tmp16 = path.join(os.tmpdir(), "portfolio-favicon-16.png");
  execFileSync("/usr/bin/sips", [
    "-z",
    "16",
    "16",
    "-s",
    "format",
    "png",
    path.join(publicDir, "icon.png"),
    "--out",
    tmp16,
  ]);
  const png16 = fs.readFileSync(tmp16);
  const png32 = fs.readFileSync(path.join(publicDir, "favicon-32x32.png"));
  fs.rmSync(tmp16, { force: true });

  const ico = encodeIco([
    { size: 16, data: png16 },
    { size: 32, data: png32 },
  ]);
  fs.writeFileSync(path.join(publicDir, "favicon.ico"), ico);
  console.log(`[assets] Wrote public/favicon.ico (${ico.length} bytes)`);
}

function buildOgSvg(profileDataUri) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <clipPath id="portraitClip">
      <rect x="776" y="115" width="344" height="344" rx="28" ry="28" />
    </clipPath>
  </defs>
  <rect width="1200" height="630" fill="#ffffff" />
  <rect x="0" y="0" width="1200" height="6" fill="#ff6b00" />
  <rect x="760" y="99" width="376" height="376" rx="34" fill="#f5f5f7" stroke="rgba(0,0,0,0.08)" stroke-width="1.5" />
  <image href="${profileDataUri}" x="776" y="115" width="344" height="344" preserveAspectRatio="xMidYMin slice" clip-path="url(#portraitClip)" />

  <text x="80" y="142" font-family="Helvetica Neue, Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="2" fill="#6e6e73">DEVELOPERLUCKY.IN</text>
  <text x="80" y="224" font-family="Helvetica Neue, Arial, sans-serif" font-size="70" font-weight="700" letter-spacing="-2" fill="#1d1d1f">Lucky Mourya</text>
  <text x="80" y="282" font-family="Helvetica Neue, Arial, sans-serif" font-size="29" font-weight="600" fill="#1d1d1f">Full-Stack &amp; Mobile Software Engineer</text>
  <text x="80" y="334" font-family="Helvetica Neue, Arial, sans-serif" font-size="21" font-weight="400" fill="#6e6e73">React Native (Expo) · React · Next.js · TypeScript</text>
  <text x="80" y="364" font-family="Helvetica Neue, Arial, sans-serif" font-size="21" font-weight="400" fill="#6e6e73">Django REST · NestJS · Spring Boot · AWS · AI Pipelines</text>

  <rect x="80" y="406" width="214" height="44" rx="22" fill="#f5f5f7" stroke="rgba(0,0,0,0.08)" />
  <text x="187" y="434" text-anchor="middle" font-family="Helvetica Neue, Arial, sans-serif" font-size="18" font-weight="600" fill="#1d1d1f">2.5+ Years Shipping</text>

  <rect x="308" y="406" width="246" height="44" rx="22" fill="#f5f5f7" stroke="rgba(0,0,0,0.08)" />
  <text x="431" y="434" text-anchor="middle" font-family="Helvetica Neue, Arial, sans-serif" font-size="18" font-weight="600" fill="#1d1d1f">15K+ Play Store Installs</text>

  <rect x="80" y="466" width="240" height="44" rx="22" fill="#f5f5f7" stroke="rgba(0,0,0,0.08)" />
  <text x="200" y="494" text-anchor="middle" font-family="Helvetica Neue, Arial, sans-serif" font-size="18" font-weight="600" fill="#1d1d1f">5.0 / 5 Upwork Verified</text>

  <rect x="334" y="466" width="260" height="44" rx="22" fill="#1d1d1f" />
  <text x="464" y="494" text-anchor="middle" font-family="Helvetica Neue, Arial, sans-serif" font-size="18" font-weight="600" fill="#ffffff">Indore · Remote Worldwide</text>

  <line x1="80" y1="548" x2="1120" y2="548" stroke="rgba(0,0,0,0.08)" stroke-width="1" />
  <text x="80" y="588" font-family="Helvetica Neue, Arial, sans-serif" font-size="20" font-weight="500" fill="#6e6e73">https://developerlucky.in</text>
  <text x="1120" y="588" text-anchor="end" font-family="Helvetica Neue, Arial, sans-serif" font-size="20" font-weight="500" fill="#6e6e73">luckymourya634@gmail.com</text>
</svg>`;
}

function buildIcon512Svg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="112" fill="#1d1d1f" />
  <text x="228" y="324" text-anchor="middle" font-family="Helvetica Neue, Arial, sans-serif" font-size="210" font-weight="700" letter-spacing="-10" fill="#ffffff">LM</text>
  <circle cx="416" cy="302" r="22" fill="#ff6b00" />
</svg>`;
}

function loadResvg() {
  const require = createRequire(import.meta.url);
  const npxNodeModules = (process.env.PATH || "")
    .split(path.delimiter)
    .filter((dir) => dir.endsWith(`${path.sep}node_modules${path.sep}.bin`))
    .map((dir) => path.dirname(dir));
  const searchPaths = [
    ...(process.env.NODE_PATH || "").split(path.delimiter).filter(Boolean),
    ...npxNodeModules,
    path.join(rootDir, "node_modules"),
  ];
  const resolved = require.resolve("@resvg/resvg-js", { paths: searchPaths });
  return require(resolved);
}

// Run via: npx --yes -p @resvg/resvg-js node scripts/generate-brand-assets.mjs
async function main() {
  generateFaviconIco();

  const tmpProfilePng = path.join(os.tmpdir(), "portfolio-profile.png");
  execFileSync("/usr/bin/sips", [
    "-s",
    "format",
    "png",
    profileWebp,
    "--out",
    tmpProfilePng,
  ]);
  const profileDataUri = `data:image/png;base64,${fs.readFileSync(tmpProfilePng).toString("base64")}`;
  fs.rmSync(tmpProfilePng, { force: true });

  const { Resvg } = loadResvg();

  const ogPng = new Resvg(buildOgSvg(profileDataUri), {
    fitTo: { mode: "width", value: 1200 },
    font: { loadSystemFonts: true },
  })
    .render()
    .asPng();
  fs.writeFileSync(path.join(publicDir, "og-card.png"), ogPng);
  console.log(`[assets] Wrote public/og-card.png (${ogPng.length} bytes)`);

  const icon512Png = new Resvg(buildIcon512Svg(), {
    fitTo: { mode: "width", value: 512 },
    font: { loadSystemFonts: true },
  })
    .render()
    .asPng();
  fs.writeFileSync(path.join(publicDir, "icon-512.png"), icon512Png);
  console.log(
    `[assets] Wrote public/icon-512.png (${icon512Png.length} bytes)`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
