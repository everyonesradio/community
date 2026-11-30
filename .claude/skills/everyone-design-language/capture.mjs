#!/usr/bin/env node
// Screenshots Everyone routes in both themes at desktop and phone width.
// Usage: LABEL=before node .claude/skills/everyone-design-language/capture.mjs
// Env: BASE (default http://localhost:3000), ROUTES=/,/products, THEMES=light,dark, LABEL
import { mkdir } from "node:fs/promises";
import { createRequire } from "node:module";

// require() also finds a globally installed Playwright, which ESM imports skip.
let chromium;
try {
  ({ chromium } = createRequire(import.meta.url)("playwright"));
} catch {
  console.error(
    "Playwright not found. Run: npm i -D playwright && npx playwright install chromium"
  );
  process.exit(1);
}

const BASE = process.env.BASE ?? "http://localhost:3000";
const LABEL = process.env.LABEL ?? "capture";
const ROUTES = (
  process.env.ROUTES ??
  "/,/products,/products/fan-sync,/music-apis,/events,/notes,/about,/mission,/services,/roadmap"
).split(",");
const THEMES = (process.env.THEMES ?? "light,dark").split(",");
const SIZES = {
  desktop: { width: 1440, height: 900 },
  phone: { width: 390, height: 844 },
};

const browser = await chromium.launch();
const problems = [];

for (const theme of THEMES) {
  for (const [device, viewport] of Object.entries(SIZES)) {
    const ctx = await browser.newContext({ viewport, colorScheme: theme });
    const page = await ctx.newPage();
    page.on("pageerror", (e) =>
      problems.push(`${theme}/${device} ${page.url()}: ${e.message}`)
    );
    const dir = `design-captures/${LABEL}/${theme}/${device}`;
    await mkdir(dir, { recursive: true });
    for (const route of ROUTES) {
      await page.goto(BASE + route, { waitUntil: "networkidle" });
      await page.waitForTimeout(1200);
      const name = route === "/" ? "home" : route.slice(1).replaceAll("/", "_");
      await page.screenshot({ path: `${dir}/${name}.png`, fullPage: true });
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth
      );
      if (overflow > 0)
        problems.push(
          `${theme}/${device} ${route}: scrolls sideways by ${overflow}px`
        );
    }
    await ctx.close();
  }
}

await browser.close();
console.log(`Saved to design-captures/${LABEL}/`);
if (problems.length) {
  console.log("\nProblems:\n" + problems.map((p) => `- ${p}`).join("\n"));
  process.exitCode = 1;
}
