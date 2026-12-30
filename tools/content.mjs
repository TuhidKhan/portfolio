import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

// The initial WebP exports are snapshots of the built-in scalable illustrations.
// Keep rendering the original SVG until the owner replaces a cover.
const stockCovers = {
  "04061af8c388ed8e15dbe75521c906dd64d4b766c7930c8c4876af526b920668":
    "ai-ad-maker",
  "109cf52e01509d4fa0de8db0beaec61d0e13af73e0b2c2cb2fa3f726886785f5":
    "parking_lot-space-detection",
  "4972bc02897a607896f2ddc48dcb8024730a41cb0527bf0316a6beb6356769f2":
    "pakistan-law-helper",
  "227dcfeb2b85d886c497c37662e0e3d5cce9b7ed40944d7ecfa54fafe980476e":
    "careerbridge-ai-resume-maker",
  adeaf5fb7ab5d5f9cb612d3b3a5afdb5f149b8af3f98db6241b09cc41ff3542b:
    "handwritten-notes-to-digital-text",
  bd137e8184d9e67799211600ae8855ed9e9b9eeac3a1870a9d4c405a913a7eb0:
    "ppe-detection-system",
  "9877ee1918e90b716f2cf1fc9c89cf9ec885b93629046a7dafbc32db4030a6f3":
    "vehicle-number-plate-recognition",
  e10f3b9ff2d838f6cfcb14507623df930c91c4a06934bf02ded4bb94b2123f5a:
    "currency-note-recognition",
  "334a9b311c6011ce31acca2b308802f7dff601ac453e2118f967e183defafb39":
    "_project-template",
};
const imageFile = /^[^/\\]+\.(png|jpe?g|webp|gif|avif)$/i;
function read(file) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
  } catch (e) {
    throw Error(file + " — " + e.message);
  }
}
function entries(folder) {
  return fs
    .readdirSync(folder, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name));
}
function link(value) {
  const url = value?.trim() || "";
  return /^https?:\/\//i.test(url) && URL.canParse(url) ? url : "";
}
export function collect(root = "content") {
  const media = new Map();
  const file = (source, dest) => {
    if (!fs.existsSync(source) || !fs.lstatSync(source).isFile()) return "";
    media.set(dest, source);
    return dest;
  };
  const json = (name) => read(path.join(root, name + ".json"));
  const personal = (name) => path.join(root, "personal", name);
  const profile = {
    ...json("profile"),
    ...json("social"),
    history: json("background"),
    portrait: file(personal("portrait.jpg"), "assets/images/tuhid.jpg"),
    cv: file(personal("cv.pdf"), "assets/documents/cv.pdf"),
  };
  file(personal("favicon.svg"), "assets/images/tk.svg");
  for (const entries of Object.values(profile.history))
    for (const entry of entries) {
      if (entry.image)
        entry.image = imageFile.test(entry.image)
          ? file(personal(entry.image), "assets/images/" + entry.image)
          : "";
    }
  const services = json("services").map((s) => [
    s.title,
    s.description,
    s.enabled,
    s.technology,
  ]);
  const phases = json("journey").map((p) => [
    p.title,
    p.description,
    "",
    p.status,
    p.skills,
  ]);
  const groups = Object.fromEntries(
    Object.entries(json("skills")).map(([k, v]) => [k, v.join(",")]),
  );
  const samples = profile.demoMode
    ? json("sample-ideas").map((title, i) => {
        const phase = Math.floor(i / 4) + 1;
        return {
          title,
          phase,
          slug: "sample-" + (i + 1),
          summary:
            "Illustrative concept for the " +
            phases[phase - 1][0] +
            " phase. No completed work is claimed.",
          tags: phases[phase - 1][4].split(" · "),
          verified: false,
          featured: false,
          github: "",
          demo: "",
          image: "",
          before: "",
          after: "",
          sections: {},
          flow: ["Input", "Proposed approach", "Output"],
        };
      })
    : [];
  const projects = [],
    slugs = new Set(["index", "projects", ...samples.map((x) => x.slug)]);
  const base = path.join(root, "projects");
  for (const folder of entries(base)) {
    if (!folder.isDirectory() || !/^0[1-6]-/.test(folder.name)) continue;
    const phase = Number(folder.name.slice(0, 2));
    const parent = path.join(base, folder.name);
    for (const item of entries(parent)) {
      const slug = item.name;
      if (!item.isDirectory() || slug.startsWith("_") || slug.startsWith("."))
        continue;
      const dir = path.join(parent, slug),
        filename = path.join(dir, "project.json");
      if (!fs.existsSync(filename)) continue;
      const card = read(filename);
      if (card.published !== true) continue;
      if (!/^[a-z0-9][a-z0-9_-]*$/.test(slug) || slugs.has(slug))
        throw Error(
          "Use a unique lowercase project folder name with no spaces: " + dir,
        );
      slugs.add(slug);
      if (
        !card.title?.trim() ||
        typeof card.description !== "string" ||
        !Array.isArray(card.technologies)
      )
        throw Error("Check title, description and technologies in " + filename);
      const prefix = "assets/projects/" + slug + "/";
      const cover = path.join(dir, "cover.webp");
      let image = "";
      if (fs.existsSync(cover) && fs.lstatSync(cover).isFile()) {
        const bytes = fs.readFileSync(cover);
        const stock =
          stockCovers[createHash("sha256").update(bytes).digest("hex")];
        if (
          stock !== slug &&
          stock !== "_project-template" &&
          bytes.toString("ascii", 8, 12) === "WEBP"
        )
          image = file(cover, prefix + "cover.webp");
      }
      const study = card.caseStudy || {};
      const gallery = path.join(dir, "screenshots");
      const shots = new Map();
      if (fs.existsSync(gallery) && fs.lstatSync(gallery).isDirectory())
        for (const shot of entries(gallery))
          if (shot.isFile() && imageFile.test(shot.name)) {
            const dest = file(
              path.join(gallery, shot.name),
              prefix + "screenshots/" + shot.name,
            );
            shots.set(
              shot.name,
              encodeURI(dest).replaceAll("#", "%23").replaceAll("?", "%3F"),
            );
          }
      const pair =
        phase === 3 && shots.has(study.before) && shots.has(study.after);
      const sections = { ...study.sections };
      const extra = path.join(dir, "case-study.txt");
      if (fs.existsSync(extra) && fs.lstatSync(extra).isFile())
        sections["Case study"] = fs.readFileSync(extra, "utf8").trim();
      projects.push({
        slug,
        phase,
        title: card.title,
        summary: card.description,
        tags: card.technologies,
        github: link(card.github),
        demo: link(card.demo),
        featured: card.featured === true,
        order: Number.isFinite(card.order) ? card.order : 9999,
        verified: true,
        image,
        coverAlt: card.coverAlt || card.title,
        flow: study.workflow || [],
        sections,
        before: pair ? shots.get(study.before) : "",
        after: pair ? shots.get(study.after) : "",
        screenshots: [...shots]
          .filter(
            ([key]) => !pair || ![study.before, study.after].includes(key),
          )
          .map(([, url]) => url),
      });
    }
  }
  projects.sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
  return {
    media,
    content: { profile, projects, phases, groups, services, samples },
  };
}
