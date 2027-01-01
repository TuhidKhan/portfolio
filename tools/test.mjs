import { chromium } from "playwright-core";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
const pages = process.argv.includes("--pages");
const server = pages
  ? await (
      await import("vite")
    ).preview({
      base: "/portfolio/",
      build: { outDir: "docs" },
      preview: { host: "127.0.0.1", port: 4188, strictPort: true },
    })
  : null;
const base = pages
  ? "http://127.0.0.1:4188/portfolio/"
  : pathToFileURL("dist/").href;
const browser = await chromium.launch({
  channel: process.env.BROWSER || "msedge",
  headless: true,
});
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.setDefaultTimeout(30000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  const go = (file) => page.goto(base + file + ".html");
  page.on("response", (r) => {
    if (r.status() >= 400 || (pages && !r.url().startsWith(base)))
      errors.push(r.url());
  });
  await page.goto(base + (pages ? "" : "index.html"));
  if (pages)
    assert.equal(
      await page.locator("link[rel=canonical]").getAttribute("href"),
      "https://tuhidkhan.github.io/portfolio/",
    );
  const click = (s) => page.locator(s).first().click();
  const email = page.locator("footer .footer-email");
  if (await email.count()) {
    const address = "mailto:" + (await email.innerText()).trim();
    assert.equal(await email.getAttribute("href"), address);
    for (const selector of [".photo .btn", ".hire"]) {
      if (selector === ".photo .btn" && !(await page.locator(selector).count())) continue;
      assert.equal((await page.locator(selector).first().getAttribute("href")).split("?")[0], address);
    }
  }
  for (const tab of await page.locator(".stack .tabs button").all()) {
    await tab.click();
    assert(await page.locator(".chips a").evaluateAll(async links => {
      await Promise.all(links.map(a => a.querySelector("img")?.decode()));
      return links.length > 0 && links.every(a => a.querySelector("svg,img"));
    }));
  }
  await click(".stack .tabs button");
  await page.evaluate(() => window.scrollTo({top:0,behavior:"instant"}));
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
  }
  await page.setViewportSize({ width: 375, height: 810 });
  await click("#menu");
  await click("nav a");

  globalThis.window = {};
  await import(
    pages ? "../docs/assets/js/content.js" : "../dist/assets/js/content.js"
  );
  const { profile, projects, phases, samples } = window;
  if (profile.kaggle) {
    const kaggle = page.locator('.hero a[aria-label="Kaggle"]');
    assert.equal(await kaggle.getAttribute("href"), profile.kaggle);
    assert(await kaggle.locator("svg path").count());
  }
  const list = profile.demoMode ? [...projects, ...samples] : projects;
  const featured = list.filter((x) => x.featured).slice(0, 3);
  if (featured.length) {
    await click(".thumb");
    await page.keyboard.press("ArrowRight");
    assert.equal(
      await page.innerText("dialog h3"),
      featured[1 % featured.length].title,
    );
    await page.keyboard.press("Escape");
  }
  await click("header button");
  assert.equal(await page.getAttribute("html", "data-theme"), "dark");
  await click(".ask");
  await click(".log button");
  if (featured.length) await page.locator(".result").first().waitFor();
  await page.keyboard.press("Escape");
  if (profile.linkedin)
    assert.equal(
      await page.getAttribute("#contact a[aria-label=LinkedIn]", "href"),
      profile.linkedin,
    );
  await click("#work .center");
  const count = () => page.locator("article").count();
  assert.equal(await count(), Math.min(list.length, 6));
  if (list.length > 6) {
    await click("button.center");
    assert.equal(await count(), Math.min(list.length, 12));
  }
  const example = list.find((x) => x.tags.length);
  if (example) {
    await page.locator(".tabs button").nth(example.phase).click();
    assert.equal(
      await count(),
      Math.min(6, list.filter((x) => x.phase === example.phase).length),
    );
    await page.fill("input", example.title);
    await page.selectOption("select", example.tags[0]);
    const matches = await count();
    assert(matches > 0);
    await click("article .link");
    await page.locator(".study").waitFor();
    await page.goBack();
    await page.locator("article").first().waitFor();
    assert.equal(await count(), matches);
    await click(".search button");
    assert.equal(await count(), Math.min(6, list.length));
  }
  await page.goto(base + "index.html" + "?view=projects");
  const counts = [await count()];
  while ((await page.locator("button.center").count()) && counts.length < 6) {
    await click("button.center");
    counts.push(await count());
  }
  assert.equal(await count(), projects.length);
  const rows = await page.locator("article").evaluateAll((items) =>
    items.map((a) => ({
      title: a.querySelector("h3").innerText,
      links: [...a.querySelectorAll("a")].map((l) => l.getAttribute("href")),
    })),
  );
  console.log(counts);
  for (const p of projects) {
    const row = rows.find((r) => r.title === p.title);
    assert(row, p.title);
    assert(row.links.includes(p.github), p.title);
    assert.deepEqual(
      row.links.filter((l) => l.startsWith("https:")).sort(),
      [p.github, p.demo].filter(Boolean).sort(),
      p.title,
    );
    assert(
      row.links.some(
        (l) => new URL(l, base).searchParams.get("project") === p.slug,
      ),
    );
  }
  for (const width of [375, 1366]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => document.fonts.ready);
    await page.locator("article img.art").evaluateAll(async (images) => {
      await Promise.all(
        images.map((img) => {
          img.loading = "eager";
          return img.decode();
        }),
      );
    });
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    const details = await page.locator("article").evaluateAll((nodes) =>
      nodes.map((n) => {
        const img = n.querySelector("img.art"),
          desc = n.querySelector("p");
        return [
          n.querySelector("h3").textContent,
          img?.naturalWidth,
          img?.naturalHeight,
          img?.alt,
          desc.textContent,
          desc.scrollHeight <= desc.clientHeight + 1,
        ];
      }),
    );
    for (const [title, w, h, alt, summary, unclipped] of details) {
      const item = projects.find((x) => x.title === title);
      if (item.image) assert(w && h && alt, title);
      assert.equal(summary, item.summary);
      assert(unclipped, title);
    }
    console.log(
      width,
      "px:",
      details.filter((x) => x[1] === 1600 && x[2] === 900).length,
      "1600x900 covers",
    );
    if (process.env.PORTFOLIO_QA) {
      await page.screenshot({
        path: process.env.PORTFOLIO_QA + "/gallery-" + width + ".png",
        fullPage: true,
      });
    }
    if (width === 375) await click("header button");
  }
  for (const p of projects) {
    await page
      .getByRole("button", { name: "Quick preview " + p.title, exact: true })
      .click();
    assert.equal(await page.innerText("dialog h3"), p.title);
    assert.equal(await page.textContent("dialog p"), p.summary);
    await page.keyboard.press("Escape");
  }
  await page.setViewportSize({ width: 375, height: 810 });

  console.log("Verified all card links");
  if (process.env.QA_REPORT)
    await (
      await import("node:fs/promises")
    ).writeFile(process.env.QA_REPORT, JSON.stringify(rows));

  await page.goto(base + "index.html?view=projects");
  for (let phase = 1; phase <= phases.length; phase++) {
    await page.locator(".tabs button").nth(phase).click();
    const expected = list.filter((p) => p.phase === phase);
    assert.equal(await count(), Math.min(6, expected.length));
    for (const title of await page.locator("article h3").allTextContents())
      assert(expected.some((p) => p.title === title));
  }
  console.log("All category filters passed");

  for (const file of window.projects) {
    await page.goto(base + "index.html" + "?project=" + file.slug);
    assert.equal(await page.innerText("h1"), file.title);
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
  }
  assert.deepEqual(errors, []);
  console.log(
    "8 widths, mobile interactions, project filters, browser back, all published studies and console passed",
  );
} finally {
  await browser.close();
  if (server) await server.close();
}
