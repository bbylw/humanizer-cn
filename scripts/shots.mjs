/* 无头截图验收：明/暗 × 首页/各栏目 × 桌面/移动 */
import { createRequire } from "node:module";
const require = createRequire(
  "C:/Users/bbylw/Desktop/net/scripts/shots.mjs",
);
const path =
  process.env.PW_PATH ||
  "C:/Users/bbylw/AppData/Local/npm-cache/_npx/2bf7f25197c22677/node_modules/playwright";
const { chromium } = require(path);

const BASE = "http://localhost:4173/";
const OUT = "C:/Users/bbylw/Desktop/net/humanizer-cn/shots";

const browser = await chromium.launch({ channel: "chrome" });

async function shot(name, { width = 1440, height = 900, hash = "", dark = false, mob = false, click = "" }) {
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: mob ? 2 : 1,
    colorScheme: dark ? "dark" : "light",
  });
  const page = await ctx.newPage();
  await page.addInitScript((d) => {
    if (d) localStorage.setItem("humanizer-cn-theme", "dark");
    else localStorage.setItem("humanizer-cn-theme", "light");
  }, dark);
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  if (click) {
    await page.click(click);
    await page.waitForTimeout(600);
  }
  if (hash) {
    await page.evaluate((h) => {
      document.documentElement.style.scrollBehavior = "auto";
      document.getElementById(h)?.scrollIntoView({ block: "start" });
    }, hash);
    await page.waitForTimeout(400);
  }
  await page.screenshot({ path: `${OUT}/${name}.png` });
  await ctx.close();
  console.log("shot:", name);
}

await shot("01-hero-light", {});
await shot("02-hero-dark", { dark: true });
await shot("03-how-light", { hash: "how" });
await shot("04-patterns-dark", { hash: "patterns", dark: true });
await shot("05-patterns-style-light", { hash: "g-style" });
await shot("06-example-dark", { hash: "example", dark: true });
await shot("07-example-after-light", { hash: "example", click: 'button[aria-pressed="false"]' });
await shot("08-install-versions-dark", { hash: "install", dark: true });
await shot("09-versions-open-light", { hash: "history", click: "button[aria-expanded]" });
await shot("10-mobile-hero", { width: 390, height: 844, mob: true });
await shot("11-mobile-patterns-dark", { width: 390, height: 844, hash: "g-content", dark: true, mob: true });
await shot("12-footer-light", { hash: "top", click: "" });

await browser.close();
