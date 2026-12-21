import fs from "node:fs";
import { build } from "esbuild";
import { profile as p, projects } from "./data.mjs";
import * as icons from "simple-icons";
const dir = p.demoMode ? "preview" : "dist";
fs.mkdirSync(dir, { recursive: true });
const write = (file, s) => fs.writeFileSync(dir + "/" + file, s);
fs.cpSync("assets", dir + "/assets", { recursive: true });
for (const name of ["inter", "manrope"]) {
  const src = "node_modules/@fontsource-variable/" + name;
  fs.copyFileSync(
    src + "/files/" + name + "-latin-wght-normal.woff2",
    dir + "/" + name + ".woff2",
  );
  fs.copyFileSync(src + "/LICENSE", dir + "/" + name + "-license.txt");
}
const logos = {};
for (const i of Object.values(icons))
  if (i.title) logos[i.title.toLowerCase()] = i.path;
const names = [
  "github",
  "python",
  "opencv",
  "streamlit",
  "hugging face",
  "next.js",
  "fastapi",
  "tailwind css",
  "netlify",
  "ffmpeg",
  "node.js",
  "google gemini",
];
await build({
  entryPoints: ["app.tsx"],
  bundle: true,
  minify: true,
  format: "iife",
  target: "es2020",
  outfile: dir + "/site.js",
  jsx: "automatic",
  define: {
    "process.env.NODE_ENV": '"production"',
    LOGOS: JSON.stringify(Object.fromEntries(names.map((n) => [n, logos[n]]))),
  },
});
fs.copyFileSync("style.css", dir + "/style.css");
write(
  "tk.svg",
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#345beb"/><path d="M9 18H31M20 18V46M37 18V46M55 18L37 32L55 46" stroke="white" stroke-width="5" fill="none"/></svg>',
);
const urls = [];
const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
function page(file, title, desc) {
  const url = p.domain + "/" + (file === "index.html" ? "" : file);
  if (file !== "404.html") urls.push(url);
  const base = file === "404.html" ? '<base href="/">' : "";
  write(
    file,
    `<!doctype html><html lang="en"><head>${base}<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
${p.demoMode || base ? '<meta name="robots" content="noindex">' : '<link rel="canonical" href="' + url + '">'}
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="website"><meta property="og:url" content="${url}"><meta property="og:image" content="${p.domain}/${p.portrait}">
<link rel="icon" href="tk.svg"><link rel="stylesheet" href="style.css">
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "Person", name: p.name, jobTitle: p.title, url: p.domain, image: p.domain + "/" + p.portrait, sameAs: [p.github, p.linkedin].filter(Boolean) })}</script>
<script>try{document.documentElement.dataset.theme=localStorage.theme||'light'}catch{}</script></head><body><div id="root"></div><noscript>Enable JavaScript to browse this portfolio.</noscript><script src="site.js"></script></body></html>`,
  );
}
page(
  "index.html",
  p.name + " | " + p.title,
  p.name +
    " · " +
    p.title +
    " · Explore computer vision and generative AI applications.",
);
page(
  "projects.html",
  "All projects | " + p.name,
  "Search projects by category, title and technology.",
);
for (const item of projects)
  page(item.slug + ".html", item.title + " | " + p.name, item.summary);
page("404.html", "Page not found | " + p.name, "Return to the portfolio.");
write(
  "robots.txt",
  p.demoMode
    ? "User-agent: *\nDisallow: /"
    : "User-agent: *\nAllow: /\nSitemap: " + p.domain + "/sitemap.xml",
);
write(
  "sitemap.xml",
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls.map((url) => "<url><loc>" + url + "</loc></url>").join("") +
    "</urlset>",
);
write(".htaccess", "ErrorDocument 404 /404.html\n");
console.log(dir, projects.length, "projects");
