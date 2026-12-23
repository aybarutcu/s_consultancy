// Generates public/og/{lang}.png (1200×630 link-preview images) with headless Chrome.
// Run after changing the hero title or eyebrow: node scripts/gen-og.mjs
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const chrome =
  process.env.CHROME_PATH ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const root = process.cwd();
const tmp = mkdtempSync(join(tmpdir(), "og-"));
const logo = readFileSync("brand/logo/bshm-logo.svg", "utf8");
const font = (w) => pathToFileURL(join(root, `docs/services/fonts/lato-${w}.woff2`)).href;
// Google's Lato has no ş/ğ/İ, so the Turkish image uses Avenir Next (macOS) throughout.
const face = (w) => `@font-face{font-family:Lato;font-weight:${w};src:url(${font(w)})}`;

mkdirSync("public/og", { recursive: true });
for (const lang of ["ja", "en", "de", "tr"]) {
  const src = readFileSync(`src/dictionaries/${lang}.ts`, "utf8");
  const hero = src.slice(src.indexOf("hero: {"));
  const pick = (k) => JSON.parse(hero.match(new RegExp(`\\b${k}:\\s*("(?:[^"\\\\]|\\\\.)*")`))[1]);
  const html = `<!doctype html><html lang="${lang}"><meta charset="utf-8"><style>
${face(700)}${face(900)}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#fff;color:#071D4E;font-family:${lang === "tr" ? '"Avenir Next"' : "Lato"},"Hiragino Sans","Noto Sans JP",sans-serif;position:relative;overflow:hidden}
.logo svg{height:84px;position:absolute;left:72px;top:60px}
.eye{position:absolute;left:80px;top:204px;font-size:23px;font-weight:700;letter-spacing:.2em;color:#C42A15}
h1{position:absolute;left:78px;top:246px;width:1040px;font-weight:900;font-size:76px;line-height:1.12;letter-spacing:-.02em;word-break:keep-all;text-wrap:balance}
.url{position:absolute;left:80px;bottom:52px;font-size:28px;font-weight:700}
.art{position:absolute;right:0;bottom:0}
</style><div class="logo">${logo}</div><p class="eye">${pick("eyebrow")}</p><h1>${pick("title")}</h1>
<svg class="art" width="700" height="250" viewBox="0 0 700 250"><circle cx="560" cy="120" r="82" fill="#E6321C"/>
<path d="M150 250C270 225 350 150 400 92Q424 80 448 92C500 150 580 225 700 246V250Z" fill="#D6DBE6"/>
<path d="M366 131Q386 110 400 92Q424 80 448 92Q464 112 484 131L462 124L446 138L426 122L406 138L388 124Z" fill="#F1F3F8"/></svg>
<p class="url">bshm.eu</p>
<div style="position:absolute;left:0;right:0;bottom:0;height:12px;background:#071D4E"></div></html>`;
  const file = join(tmp, `${lang}.html`);
  writeFileSync(file, html);
  execFileSync(chrome, [
    "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
    "--window-size=1200,630", "--virtual-time-budget=3000",
    `--screenshot=${join(root, `public/og/${lang}.png`)}`, pathToFileURL(file).href,
  ], { stdio: "ignore" });
  console.log(`public/og/${lang}.png`);
}
