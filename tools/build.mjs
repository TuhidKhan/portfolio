import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import * as icons from "simple-icons";
import { collect } from "./content.mjs";
process.chdir(fileURLToPath(new URL("../", import.meta.url)));
const { media, content } = collect();
const { profile: p, projects } = content;
const pages = process.argv.includes("--pages");
const output = pages ? "docs" : "dist";
if (pages) p.domain = "https://tuhidkhan.github.io/portfolio";
const dist = path.resolve(output);
if (fs.existsSync(dist)) {
  if (
    fs.lstatSync(dist).isSymbolicLink() ||
    fs.realpathSync(dist) !== dist ||
    !fs.existsSync(path.join(dist, "index.html")) ||
    (pages && !fs.existsSync(path.join(dist, ".nojekyll")))
  )
    throw Error(
      "Unexpected output folder. Move the output folder aside before building.",
    );
  fs.rmSync(dist, { recursive: true });
}
const write = (name, data) => {
  if (pages && name === ".htaccess") return;
  const dest = path.join(dist, name);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, data);
};
for (const [dest, source] of media) write(dest, fs.readFileSync(source));
write("assets/css/style.css", fs.readFileSync("src/styles/style.css"));
for (const font of ["manrope", "inter"]) {
  const folder = "node_modules/@fontsource-variable/" + font;
  write(
    "assets/fonts/" + font + ".woff2",
    fs.readFileSync(folder + "/files/" + font + "-latin-wght-normal.woff2"),
  );
  write(
    "assets/fonts/" + font + "-license.txt",
    fs.readFileSync(folder + "/LICENSE"),
  );
}
write(
  "assets/js/content.js",
  "Object.assign(window," + JSON.stringify(content) + ");",
);
const esc = (v) =>
  v.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
const title = esc(p.name + " | " + p.title);
const description = esc(p.name + " · " + p.title + " · " + p.intro);
const image = p.domain + "/" + p.portrait;
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: p.name,
  jobTitle: p.title,
  url: p.domain,
  image,
  sameAs: [p.github, p.linkedin, p.kaggle].filter(Boolean),
};
const metadata = `<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${esc(p.domain)}/">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:type" content="website">
<meta property="og:url" content="${esc(p.domain)}/">
<meta property="og:image" content="${esc(image)}">
<script type="application/ld+json">${JSON.stringify(person).replaceAll("<", "\\u003c")}</script>`;
write(
  "index.html",
  fs
    .readFileSync("src/index.html", "utf8")
    .replace("<!-- METADATA -->", () => metadata),
);
const urls = [
  "",
  "index.html?view=projects",
  ...projects.map((x) => "index.html?project=" + x.slug),
];
write(
  "sitemap.xml",
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls
      .map((url) => "<url><loc>" + esc(p.domain) + "/" + url + "</loc></url>")
      .join("") +
    "</urlset>",
);
write(
  "robots.txt",
  "User-agent: *\n" +
    (p.demoMode
      ? "Disallow: /"
      : "Allow: /\nSitemap: " + p.domain + "/sitemap.xml"),
);
write(
  ".htaccess",
  "ErrorDocument 404 /index.html\nRewriteEngine On\nRewriteRule ^projects\\.html$ /index.html?view=projects [R=302,L,QSA]\n" +
    projects
      .map(
        (x) =>
          "RewriteRule ^" +
          x.slug +
          "\\.html$ /index.html?project=" +
          x.slug +
          " [R=302,L,QSA]",
      )
      .join("\n"),
);

for (const filename of fs.readdirSync("src/logos")) {
  write("assets/logos/" + filename, fs.readFileSync("src/logos/" + filename));
}
const logos = {};
for (const i of Object.values(icons))
  if (i.title) logos[i.title.toLowerCase()] = i.path;
const names = [
  "github",
  "kaggle",
  "yolo",
  "python",
  "opencv",
  "streamlit",
  "hugging face",
  "next.js",
  "fastapi",
  "tailwind css",
  "netlify",
  "vercel",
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
  outfile: path.join(dist, "assets/js/site.js"),
  jsx: "automatic",
  define: {
    "process.env.NODE_ENV": '"production"',
    LOGOS: JSON.stringify(Object.fromEntries(names.map((n) => [n, logos[n]]))),
  },
});

if (pages) write(".nojekyll", "");
console.log("Built " + projects.length + " projects in " + output);
