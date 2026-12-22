// PNG ikony pro web i PWA hry z brand/ikona-ctverec.svg a favicon.svg.
// Použití: npm run icons -w web
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const root = fileURLToPath(new URL("../../", import.meta.url));
const square = await readFile(`${root}web/public/brand/ikona-ctverec.svg`, "utf8");
const round = await readFile(`${root}web/public/favicon.svg`, "utf8");

const browser = await chromium.launch();
const page = await browser.newPage();
for (const [svg, size, path] of [
  [square, 180, "web/public/apple-touch-icon.png"],
  [square, 180, "minihra/public/apple-touch-icon.png"],
  [square, 512, "minihra/public/icon-maskable.png"],
  [round, 512, "minihra/public/icon-512.png"],
  [round, 192, "minihra/public/icon-192.png"],
]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>*{margin:0}svg{display:block;width:100vw}</style>${svg}`);
  await page.screenshot({ path: root + path, omitBackground: true });
}
await browser.close();
