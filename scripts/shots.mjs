/* 无头截图验收：红笔修订版 · 明/暗 × 各栏目 × 交互态 × 移动 */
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

async function shot(name, { width = 1440, height = 900, hash = "", dark = false, mob = false, click = "", full = false }) {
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
  await page.waitForTimeout(2600); // 等 hero 划除动画播完
  if (click) {
    await page.click(click);
    await page.waitForTimeout(700);
  }
  if (hash) {
    await page.evaluate((h) => {
      document.documentElement.style.scrollBehavior = "auto";
      document.getElementById(h)?.scrollIntoView({ block: "start" });
    }, hash);
    await page.waitForTimeout(500);
  }
  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: full });
  await ctx.close();
  console.log("shot:", name);
}

await shot("01-hero-light", {});
await shot("02-hero-dark", { dark: true });
await shot("03-how-light", { hash: "how" });
await shot("04-usage-dark", { hash: "usage", dark: true });
await shot("05-patterns-light", { hash: "patterns" });
await shot("06-patterns-style-dark", { hash: "patterns", dark: true, click: 'button[role="tab"]:has-text("风格模式")' });
await shot("07-example-light", { hash: "example" });
await shot("08-example-sheets-dark", { hash: "example", dark: true });
await shot("09-install-light", { hash: "install" });
await shot("10-versions-open-dark", { hash: "history", dark: true, click: "button[aria-expanded]" });
await shot("11-mobile-hero", { width: 390, height: 844, mob: true });
await shot("12-mobile-patterns-dark", { width: 390, height: 844, hash: "patterns", dark: true, mob: true });

await browser.close();
