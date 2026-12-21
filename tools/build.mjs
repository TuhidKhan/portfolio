import fs from "node:fs";
import { build } from "esbuild";
import * as icons from "simple-icons";
globalThis.window = {};
for (const name of ["profile", "projects", "sections", "samples"])
  await import("../assets/js/" + name + ".js");
const { profile, projects } = window;
if (new Set(projects.map((x) => x.slug)).size !== projects.length)
  throw Error("Duplicate project slug");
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
  entryPoints: ["src/main.tsx"],
  bundle: true,
  minify: true,
  format: "iife",
  target: "es2020",
  outfile: "assets/js/site.js",
  jsx: "automatic",
  define: {
    "process.env.NODE_ENV": '"production"',
    LOGOS: JSON.stringify(Object.fromEntries(names.map((n) => [n, logos[n]]))),
  },
});

const urls = [
  "",
  "index.html?view=projects",
  ...projects
    .filter((a) => a.verified)
    .map((a) => "index.html?project=" + encodeURIComponent(a.slug)),
];
fs.writeFileSync(
  "sitemap.xml",
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls
      .map((url) => "<url><loc>" + profile.domain + "/" + url + "</loc></url>")
      .join("") +
    "</urlset>",
);
fs.mkdirSync("dist", { recursive: true });
for (const file of [
  "index.html",
  "assets",
  ".htaccess",
  "robots.txt",
  "sitemap.xml",
])
  fs.cpSync(file, "dist/" + file, { recursive: true });
console.log("Website ready in dist. " + projects.length + " projects.");
