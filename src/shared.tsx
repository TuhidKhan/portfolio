import { useState as state, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  Sun,
  Moon,
  Menu,
  X,
  Download,
  Mail,
  Phone,
  ChartColumn,
  Network,
  ScanLine,
  Sparkles,
  Workflow,
  Zap,
  Layers,
  Cloud,
  ScanText,
  FileSearch,
  BookOpenCheck,
  ChartSpline,
  Layers3,
  TextSearch,
} from "lucide-react";
declare const LOGOS: Record<string, string>;

export type Project = {
  coverAlt?: string;
  slug: string;
  title: string;
  phase: number;
  summary: string;
  tags: string[];
  flow: string[];
  featured: boolean;
  verified: boolean;
  github: string;
  demo: string;
  image: string;
  screenshots?: string[];
  before: string;
  after: string;
  sections: Record<string, string>;
};
type Profile = {
  name: string;
  title: string;
  intro: string;
  bio: string;
  headline: string;
  highlight: string;
  portrait: string;
  cv: string;
  domain: string;
  github: string;
  linkedin: string;
  email: string;
  whatsapp: string;
  kaggle: string;
  available: boolean;
  demoMode: boolean;
  history: Record<string, any[]>;
};
const data = window as unknown as {
  profile: Profile;
  projects: Project[];
  samples: Project[];
  groups: Record<string, string>;
  services: [string, string, boolean, string?][];
  phases: string[][];
};
export const { profile: p, groups, phases, services } = data;
export const projects = p.demoMode
  ? [...data.projects, ...data.samples]
  : data.projects.filter((a) => a.verified);
const query = new URLSearchParams(location.search);
export const page = query.has("project")
  ? "study"
  : query.get("view") === "projects"
    ? "projects"
    : location.pathname.endsWith("/") ||
        location.pathname.endsWith("index.html")
      ? "index"
      : "missing";
export function projectUrl(slug: string) {
  const u = new URLSearchParams(location.search);
  u.delete("view");
  u.set("project", slug);
  return "index.html?" + u;
}
export function explorerUrl() {
  const u = new URLSearchParams(location.search);
  u.delete("project");
  u.set("view", "projects");
  return "index.html?" + u;
}
const cats = ["All", ...phases.map((a) => a[0])],
  symbols = [
    ChartColumn,
    Network,
    ScanLine,
    Sparkles,
    Workflow,
    Zap,
    Layers,
    Cloud,
  ];
export const home = page === "index" ? "" : "index.html";
export const enc = encodeURIComponent;
export const featured = projects.filter((a) => a.featured).slice(0, 3);
export const tools = Array.from(
  new Set(projects.flatMap((x) => x.tags)),
).sort();
const contacts = [
  ["GitHub", p.github],
  ["LinkedIn", p.linkedin],
  ["Kaggle", p.kaggle],
  ["Email", p.email ? "mailto:" + p.email : ""],
  ["WhatsApp", p.whatsapp ? "https://wa.me/" + p.whatsapp : ""],
].filter((a) => a[1]);
export const hireLink = p.email
  ? "mailto:" + p.email + "?subject=" + enc("Project enquiry")
  : home + "#contact";
const marks = new Set(
  "python opencv numpy pandas scikitlearn matplotlib tensorflow keras pytorch nextjs fastapi streamlit nodejs tailwindcss react express github netlify plotly gemini groq huggingface langchain chromadb seaborn statsmodels xgboost".split(
    " ",
  ),
);
export function TechnologyMark({ name }: { name: string }) {
  const id = name.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (marks.has(id))
    return (
      <img
        className={"mark mark-" + id}
        width="24"
        height="24"
        src={"assets/logos/" + id + (id === "xgboost" ? ".png" : ".svg")}
        alt=""
      />
    );
  if (name === "YOLO" || name === "FFmpeg" || name === "Vercel")
    return (
      <span aria-hidden className={"mark mark-" + id}>
        <Logo name={name} />
      </span>
    );
  const Icon =
    (
      {
        easyocr: ScanText,
        ocr: FileSearch,
        rag: BookOpenCheck,
        bm25: TextSearch,
        prophet: ChartSpline,
        resnet50: Layers3,
      } as Record<string, typeof ScanText>
    )[id] || Layers;
  return <Icon aria-hidden className="method-mark" />;
}
export function Logo({ name }: { name: string }) {
  const path = LOGOS[name === "Gemini" ? "google gemini" : name.toLowerCase()];
  if (name === "LinkedIn")
    return (
      <svg aria-hidden viewBox="0 0 24 24" fill="currentColor">
        <path
          d="M3 2h18q1 0 1 1v18q0 1-1 1H3q-1 0-1-1V3q0-1 1-1M5 9v10h3V9zm1.5-4.7a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5M10 9v10h3v-5q0-2.5 1.9-2.5 1.6 0 1.6 2.5v5h3v-5.8q0-4.5-3.6-4.5-2 0-3 1.7V9Z"
          fillRule="evenodd"
        />
      </svg>
    );
  return path ? (
    <svg aria-hidden viewBox="0 0 24 24" fill="currentColor">
      <path d={path} />
    </svg>
  ) : name === "Email" ? (
    <Mail />
  ) : name === "WhatsApp" ? (
    <Phone />
  ) : null;
}
export function Social({ labels = false }) {
  return (
    <div className="social flex">
      {contacts.map(([n, url]) => (
        <a
          className={labels ? "btn" : ""}
          key={n}
          href={url}
          aria-label={n}
          title={n}
        >
          <Logo name={n} />
          {labels ? n : ""}
          {labels && <ArrowUpRight />}
        </a>
      ))}
    </div>
  );
}
export const cv = p.cv && (
  <a className="btn" download="Tuhid-Khan-CV.pdf" href={p.cv}>
    <Download />
    Download CV
  </a>
);
export const brand = (
  <a className="brand" href={home + "#top"}>
    {p.name}
    <b>.</b>
  </a>
);
export function Header() {
  const [dark, set] = state(document.documentElement.dataset.theme === "dark"),
    [open, toggle] = state(false),
    [active, mark] = state("");
  useEffect(() => {
    const watch = () => {
      const parts = [...document.querySelectorAll("main section[id]")].filter(
        (s) => s.getBoundingClientRect().top < 180,
      );
      mark(
        page !== "index"
          ? "work"
          : scrollY + innerHeight >= document.documentElement.scrollHeight - 5
            ? "contact"
            : parts.pop()?.id || "",
      );
    };
    watch();
    window.addEventListener("scroll", watch);
    return () => window.removeEventListener("scroll", watch);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          toggle(false);
          document.getElementById("menu")?.focus();
        }
      }}
    >
      <div className="wrap bar">
        {brand}
        <nav id="nav" className={open ? "show" : ""}>
          {["Work", "Services", "Journey", "About", "Contact"].map((n) => (
            <a
              key={n}
              href={home + "#" + n.toLowerCase()}
              aria-current={active === n.toLowerCase() ? "location" : undefined}
              onClick={() => toggle(false)}
            >
              {n}
            </a>
          ))}
        </nav>
        <div className="flex">
          <button
            className="round"
            aria-label={"Switch to " + (dark ? "light" : "dark") + " mode"}
            onClick={() => {
              const mode = dark ? "light" : "dark";
              document.documentElement.dataset.theme = mode;
              set(!dark);
              try {
                localStorage.theme = mode;
              } catch {}
            }}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <a className="btn hire" href={hireLink} onClick={() => toggle(false)}>
            Hire Me <ArrowUpRight />
          </a>
          <button
            className="round"
            id="menu"
            aria-label="Menu"
            aria-controls="nav"
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
export { cats, symbols };
