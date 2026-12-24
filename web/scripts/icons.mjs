// PNG ikony pro web i PWA hry z brand/ikona.svg.
// Použití: npm run icons -w web
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import { colors } from "../design/tokens.ts";

const root = fileURLToPath(new URL("../../", import.meta.url));
const icon = await readFile(`${root}web/public/brand/ikona.svg`, "utf8");

const browser = await chromium.launch();
const page = await browser.newPage();
for (const [size, path] of [
  [180, "web/public/apple-touch-icon.png"],
  [180, "minihra/public/apple-touch-icon.png"],
  [512, "minihra/public/icon-maskable.png"],
  [512, "minihra/public/icon-512.png"],
  [192, "minihra/public/icon-192.png"],
]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(
    `<style>*{margin:0}body{background:${colors.yellow}}svg{display:block;width:100vw}</style>${icon}`,
  );
  await page.screenshot({ path: root + path });
}
await browser.close();
