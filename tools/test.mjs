import { chromium } from "playwright-core";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  channel: process.env.BROWSER || "msedge",
  headless: true,
});
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.setDefaultTimeout(4000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  const go = (file) => page.goto(pathToFileURL("dist/" + file + ".html").href);
  await go("index");
  const click = (s) => page.locator(s).first().click();
  for (const width of [320, 375, 430, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 850 });
    await page.evaluate(() => document.fonts.ready);
    assert(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth <= innerWidth &&
          document.querySelector(".photo img").naturalWidth > 0,
      ),
      String(width),
    );
    if ([375, 1280].includes(width))
      await page.screenshot({ path: "../../work/home" + width + ".png" });
  }
  await page.setViewportSize({ width: 375, height: 810 });
  await click("#menu");
  await click("nav a");
  await click(".thumb");
  await page.keyboard.press("ArrowRight");
  assert.match(await page.innerText("dialog"), /Smart Parking/);
  await page.keyboard.press("Escape");
  await click("header button");
  assert.equal(await page.getAttribute("html", "data-theme"), "dark");
  await click(".ask");
  await click(".log button");
  await page.locator(".result").first().waitFor();
  await page.keyboard.press("Escape");
  assert.equal(
    await page.getAttribute("#contact a[aria-label=LinkedIn]", "href"),
    "https://www.linkedin.com/in/tuhid-khan/",
  );
  await click("#work .center");
  const count = () => page.locator("article").count();
  assert.equal(await count(), 6);
  await click("button.center");
  assert.equal(await count(), 8);
  await page.getByText("Generative AI", { exact: true }).first().click();
  assert.equal(await count(), 3);
  await page.fill("input", "law");
  assert.equal(await count(), 1);
  await page.selectOption("select", "Gemini");
  await click("article .link");
  await page.locator(".study").waitFor();
  await page.goBack();
  await page.locator("article").first().waitFor();
  assert.equal(await count(), 1);
  await click(".search button");
  assert.equal(await count(), 6);
  globalThis.window = {};
  await import("../assets/js/projects.js");
  for (const file of window.projects) {
    await page.goto(
      pathToFileURL("dist/index.html").href + "?project=" + file.slug,
    );
    assert.equal(await page.innerText("h1"), file.title);
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
  }
  assert.deepEqual(errors, []);
  console.log(
    "8 widths, mobile interactions, project filters, browser back, 8 studies and console passed",
  );
} finally {
  await browser.close();
}
