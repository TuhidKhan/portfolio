import { useState as state, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  ArrowUp,
  ArrowLeft,
  Sun,
  Moon,
  Menu,
  X,
  Download,
  MessageCircleMore,
  Mail,
  Send,
  Phone,
  Eye,
  ChevronLeft,
  ChevronRight,
  ChartColumn,
  Network,
  ScanLine,
  Sparkles,
  Workflow,
  Zap,
  Layers,
  Cloud,
  Code,
  Check,
  Copy,
  Search,
} from "lucide-react";
import { profile as p, projects, groups, phases, services } from "./data.mjs";
declare const LOGOS: Record<string, string>;
type Project = (typeof projects)[number];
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
const page =
  location.pathname
    .split("/")
    .pop()
    ?.replace(/\.html$/, "") || "index";
const home = page === "index" ? "" : "index.html";
const enc = encodeURIComponent;
const featured = projects.filter((a) => a.featured).slice(0, 3);
const tools = Array.from(new Set(projects.flatMap((x) => x.tags))).sort();
const contacts = [
  ["GitHub", p.github],
  ["LinkedIn", p.linkedin],
  ["Kaggle", p.kaggle],
  ["Email", p.email ? "mailto:" + p.email : ""],
  ["WhatsApp", p.whatsapp ? "https://wa.me/" + p.whatsapp : ""],
].filter((a) => a[1]);
function Logo({ name }: { name: string }) {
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
function Social({ labels = false }) {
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
          {labels || n === "Kaggle" ? n : ""}
          {labels && <ArrowUpRight />}
        </a>
      ))}
    </div>
  );
}
const cv = p.cv && (
  <a className="btn" download href={p.cv}>
    <Download />
    Download CV
  </a>
);
const brand = (
  <a className="brand" href={home + "#top"}>
    {p.name}
    <b>.</b>
  </a>
);
function Header() {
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
          <a
            className="btn hire"
            href={home + "#contact"}
            onClick={() => toggle(false)}
          >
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
function Art({ item: a, raw = false }: { item: Project; raw?: boolean }) {
  if (a.image)
    return <img className="art" loading="lazy" src={a.image} alt={a.title} />;
  const known = [
    "ai-ad-maker",
    "parking_lot-space-detection",
    "pakistan-law-helper",
    "careerbridge-ai-resume-maker",
    "handwritten-notes-to-digital-text",
    "ppe-detection-system",
    "vehicle-number-plate-recognition",
    "currency-note-recognition",
  ];
  const id = known.includes(a.slug)
      ? known.indexOf(a.slug)
      : 8 + projects.indexOf(a),
    vision = a.phase === 3,
    parking = id === 1;
  const color = [
    "#704ae4",
    "#087e80",
    "#3059cf",
    "#ad507f",
    "#3065ae",
    "#bf6519",
    "#137186",
    "#258259",
  ][id % 8];
  const lines = (x: number, y: number, n: number) =>
    Array.from({ length: n }, (_, i) => (
      <rect
        key={i}
        x={x}
        y={y + 17 * i}
        rx="3"
        width={90 + ((i * 31 + id * 11) % 60)}
        height="7"
        fill={i % 3 === 0 ? color : "#dde4f0"}
      />
    ));
  return (
    <svg
      className="art"
      viewBox="0 0 640 360"
      role="img"
      aria-label={a.title + " illustration"}
      style={{ background: color }}
    >
      <circle cx="90" cy="315" r="260" fill="#fff" opacity=".09" />
      <circle cx="592" cy="35" r="195" fill="#fff" opacity=".12" />
      <rect
        x="68"
        y="39"
        width="504"
        height="285"
        rx="16"
        fill="#102044"
        opacity=".25"
      />
      <rect x="68" y="32" width="504" height="285" rx="16" fill="white" />
      {[0, 1, 2].map((k) => (
        <circle
          key={k}
          cx={92 + 14 * k}
          cy="55"
          r="4"
          fill={color}
          opacity={0.3 + k * 0.23}
        />
      ))}
      <text
        x="320"
        y="61"
        textAnchor="middle"
        fontSize="16"
        fontWeight="700"
        fill="#243452"
      >
        {a.title}
      </text>
      <rect
        x="89"
        y="82"
        width="462"
        height="214"
        rx="8"
        fill={vision ? "#223447" : "#f0f3fb"}
      />
      {parking ? (
        <g>
          {Array.from({ length: 10 }, (_, k) => {
            const x = 102 + (k % 5) * 90,
              y = k < 5 ? 92 : 207,
              car = ![1, 4, 7].includes(k);
            return (
              <g key={k} transform={`translate(${x},${y})`}>
                <path
                  d="M0 0V78H76V0"
                  fill="none"
                  stroke="#ffffff77"
                  strokeWidth="2"
                />
                {car && (
                  <g>
                    <rect
                      x="19"
                      width="38"
                      height="72"
                      rx="10"
                      fill={["#a4b8cd", "#e6e8f1", "#e0a27b"][k % 3]}
                    />
                    <path d="M23 15H53V26H23ZM23 52H53V60H23Z" fill="#32485a" />
                  </g>
                )}
                {!raw && (
                  <rect
                    width="70"
                    x="3"
                    height="76"
                    rx="4"
                    fill="none"
                    stroke={car ? "#ffad79" : "#4dfccc"}
                    strokeWidth="3"
                  />
                )}
              </g>
            );
          })}
          <path d="M111 189H522" stroke="white" strokeDasharray="18 18" />
        </g>
      ) : id === 0 ? (
        <g>
          <rect x="100" y="93" width="288" height="144" rx="8" fill="#dcd4ff" />
          <g transform="translate(217,106) rotate(12 26 60)">
            <rect x="9" width="34" height="28" rx="6" fill="#35277e" />
            <rect y="19" width="53" height="94" rx="11" fill={color} />
            <path d="M0 51H53V82H0Z" fill="white" />
            <circle cx="26" cy="66" r="10" fill="#ffa86b" />
          </g>
          <path d="M126 151V178L147 164Z" fill={color} />
          {lines(402, 112, 5)}
          {Array.from({ length: 70 }, (_, k) => (
            <path
              key={k}
              d={`M${110 + k * 6} 266v${Math.sin(k * 8) * 30}`}
              stroke={color}
              strokeWidth="4"
            />
          ))}
          <path d="M301 227V290" stroke="#ed637c" strokeWidth="3" />
        </g>
      ) : (
        <g>
          <rect x="109" y="99" width="186" height="179" rx="8" fill="#fff" />
          {lines(127, 123, 8)}
          {(!raw || !vision) && (
            <>
              <rect
                x="318"
                y="113"
                width="211"
                height="140"
                rx="14"
                fill="#fff"
              />
              <text x="340" y="148" fill={color} fontSize="17" fontWeight="700">
                {[
                  "",
                  "",
                  "Sources",
                  "Cover letter",
                  "Editable text",
                  "PPE detection",
                  "Plate text",
                  "Currency",
                ][id] || cats[a.phase]}
              </text>
              {lines(340, 169, 4)}
              <circle cx="305" cy="186" r="19" fill={color} />
              <path
                d="M296 186H314L307 179M314 186L307 193"
                stroke="#fff"
                strokeWidth="3"
                fill="none"
              />
            </>
          )}
        </g>
      )}
    </svg>
  );
}
function Links({ a }: { a: Project }) {
  return (
    <div className="flex links">
      {a.github && (
        <a href={a.github}>
          <Logo name="GitHub" />
          GitHub
        </a>
      )}
      {a.demo && (
        <a href={a.demo}>
          Live demo <ArrowUpRight />
        </a>
      )}
    </div>
  );
}
function Tags({ a }: { a: Project }) {
  return (
    <div className="tags">
      {a.tags.map((t) => (
        <a key={t} href={"projects.html?tech=" + enc(t)}>
          {t}
        </a>
      ))}
    </div>
  );
}
const label = (a: Project) => (
  <small>
    {!a.verified ? "Sample · " : ""}
    {cats[a.phase]}
  </small>
);
function Cards({
  list,
  limit = list.length,
}: {
  list: Project[];
  limit?: number;
}) {
  const [index, select] = state(0),
    dialog = useRef<HTMLDialogElement>(null),
    touch = useRef(0);
  const a = list[index] || list[0];
  function move(step: number) {
    select((index + step + list.length) % list.length);
  }
  if (!a)
    return (
      <p>No matching projects. Try a different category or search term.</p>
    );
  return (
    <>
      <div className="grid">
        {list.slice(0, limit).map((x, i) => (
          <article key={x.slug}>
            <button
              className="thumb"
              aria-label={"Quick preview " + x.title}
              onClick={() => {
                select(i);
                dialog.current?.showModal();
              }}
            >
              <Art item={x} />
              <span>
                <Eye /> Preview
              </span>
            </button>
            <div className="body">
              {label(x)}
              <h3>{x.title}</h3>
              <p>{x.summary}</p>
              <Tags a={x} />
              <div className="bar">
                <Links a={x} />
                <a className="link" href={x.slug + ".html" + location.search}>
                  View case study <ArrowRight />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="Project preview"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const d = touch.current - e.changedTouches[0].clientX;
          if (Math.abs(d) > 65) move(Math.sign(d));
        }}
      >
        <button
          className="round close"
          aria-label="Close preview"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <Art item={a} />
        <div className="body" aria-live="polite">
          {label(a)}
          <h3>{a.title}</h3>
          <p>{a.summary}</p>
          <Tags a={a} />
          <Links a={a} />
          <a className="link" href={a.slug + ".html" + location.search}>
            Full case study <ArrowRight />
          </a>
          <div className="bar">
            <button
              className="round"
              aria-label="Previous"
              onClick={() => move(-1)}
            >
              <ChevronLeft />
            </button>
            {index + 1} / {list.length}
            <button className="round" aria-label="Next" onClick={() => move(1)}>
              <ChevronRight />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
function Explorer() {
  const [params, update] = state(new URLSearchParams(location.search));
  const q = params.get("q") || "",
    cat = params.get("cat") || "All",
    tech = params.get("tech") || "",
    n = Number(params.get("n")) || 6;
  function filter(k = "", v = "") {
    const u = new URLSearchParams(k ? params : "");
    u.delete("n");
    if (k && v) u.set(k, v);
    else u.delete(k);
    history.replaceState(null, "", location.pathname + (u.size ? "?" + u : ""));
    update(u);
  }
  const list = projects.filter(
    (a) =>
      (cat === "All" || cats[a.phase] === cat) &&
      (!tech || a.tags.includes(tech)) &&
      [a.title, a.summary, cats[a.phase], ...a.tags]
        .join(" ")
        .toLowerCase()
        .includes(q.toLowerCase().trim()),
  );
  return (
    <section className="wrap">
      <a className="link" href="index.html#work">
        <ArrowLeft />
        Back to home
      </a>
      <h1>All projects</h1>
      <div className="flex search">
        <input
          type="search"
          placeholder="Search projects or technologies"
          value={q}
          aria-label="Search projects"
          onChange={(e) => filter("q", e.target.value)}
        />
        <select
          aria-label="Technology"
          value={tech}
          onChange={(e) => filter("tech", e.target.value)}
        >
          <option value="">All technologies</option>
          {tools.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <button onClick={() => filter()}>Clear filters</button>
      </div>
      <div className="tabs">
        {cats.map((c) => (
          <button
            key={c}
            aria-pressed={c === cat}
            onClick={() => filter("cat", c)}
          >
            {c}
          </button>
        ))}
      </div>
      <p role="status">
        {list.length} of {projects.length} projects
      </p>
      <Cards list={list} limit={n} />
      {n < list.length && (
        <button
          className="btn center"
          onClick={() => filter("n", String(n + 6))}
        >
          Load more <ArrowDown />
        </button>
      )}
    </section>
  );
}
function Study({ a }: { a: Project }) {
  const [pct, slide] = state(50);
  return (
    <section className="wrap">
      <div className="study">
        <a className="link" href={"projects.html" + location.search}>
          <ArrowLeft />
          All projects
        </a>
        {label(a)}
        <h1>{a.title}</h1>
        <p>{a.summary}</p>
        <Tags a={a} />
        <Links a={a} />
        {a.phase === 3 &&
        ((a.before && a.after) ||
          (!a.image && a.slug === "parking_lot-space-detection")) ? (
          <figure>
            <div className="compare">
              {a.before ? (
                <img src={a.before} alt="Input" />
              ) : (
                <Art item={a} raw />
              )}
              <div style={{ clipPath: `inset(0 0 0 ${pct}%)` }}>
                {a.after ? (
                  <img src={a.after} alt="Output" />
                ) : (
                  <Art item={a} />
                )}
              </div>
              <i style={{ left: pct + "%" }} />
            </div>
            <input
              aria-label="Compare input and output"
              type="range"
              value={pct}
              onChange={(e) => slide(+e.target.value)}
            />
            <figcaption>
              {a.before ? "" : "Illustration · "}Move the slider to compare the
              input on the left with the output on the right.
            </figcaption>
          </figure>
        ) : (
          <figure>
            <Art item={a} />
            <figcaption>
              {a.image ? "Project screenshot" : "Project illustration"}
            </figcaption>
          </figure>
        )}
        {a.flow.length > 0 && (
          <>
            <h2>System architecture</h2>
            <div className="flow">
              {a.flow.map((s, i) => (
                <div key={i}>
                  {i > 0 && <ArrowRight />}
                  <strong>{s}</strong>
                </div>
              ))}
            </div>
          </>
        )}
        {Object.entries(a.sections).map(([key, value]) =>
          value ? (
            <div key={key}>
              <h2>{key}</h2>
              <p>{String(value)}</p>
            </div>
          ) : null,
        )}
      </div>
      <h2>Related projects</h2>
      <Cards
        list={projects
          .filter((x) => x !== a && x.phase === a.phase)
          .slice(0, 3)}
      />
    </section>
  );
}
function Stack() {
  const [group, set] = state(0);
  return (
    <section className="stack" id="stack">
      <div className="wrap">
        <h2>
          Technologies I work with<b>.</b>
        </h2>
        <div className="tabs">
          {Object.keys(groups).map((g, i) => (
            <button key={g} aria-pressed={i === group} onClick={() => set(i)}>
              {g}
            </button>
          ))}
        </div>
        <div className="flex chips">
          {Object.values(groups)
            [group].split(",")
            .map((t) => (
              <a
                className="btn"
                key={t}
                href={
                  t === "GitHub" ? p.github : "projects.html?tech=" + enc(t)
                }
              >
                <Logo name={t} />
                {t}
              </a>
            ))}
        </div>
      </div>
    </section>
  );
}
type Entry = {
  role: string;
  organization: string;
  start?: string;
  end?: string;
  skills?: string;
  description?: string;
  credential?: string;
  image?: string;
};
function History() {
  return (
    <div>
      {Object.entries(p.history).map(
        ([title, items]) =>
          items.length > 0 && (
            <div className="history" key={title}>
              <small>{title}</small>
              {items.map((a: Entry, i: number) => (
                <div key={i}>
                  <h3>{a.organization}</h3>
                  {a.role}
                  <p>{[a.start, a.end].filter(Boolean).join(" – ")}</p>
                  <p>{a.description}</p>
                  {a.skills}
                  {a.credential && (
                    <a className="link" href={a.credential}>
                      Credential ↗
                    </a>
                  )}
                  {a.image && <img width="200" src={a.image} alt={a.role} />}
                </div>
              ))}
            </div>
          ),
      )}
    </div>
  );
}
function Contact() {
  const [feedback, set] = state("Copy email");
  return (
    <section id="contact">
      <div className="wrap">
        <small>Contact</small>
        <h2>Have a project in mind?</h2>
        <p>Let’s discuss what you’re building and how I can help.</p>
        <Social labels />
        {p.email && (
          <>
            <button
              className="btn"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(p.email);
                  set("Copied");
                } catch {
                  set(p.email);
                }
              }}
            >
              <Copy />
              {feedback}
            </button>
            <form
              className="message"
              onSubmit={(e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget);
                location.href =
                  "mailto:" +
                  p.email +
                  "?subject=" +
                  enc(String(f.get("type"))) +
                  "&body=" +
                  enc(
                    f.get("message") +
                      "\n" +
                      f.get("name") +
                      " · " +
                      f.get("email"),
                  );
              }}
            >
              {["name", "email", "type"].map((k) => (
                <label key={k}>
                  {k === "type" ? "Project type" : k}
                  <input
                    required
                    name={k}
                    type={k === "email" ? "email" : "text"}
                  />
                </label>
              ))}
              <label>
                Message
                <textarea name="message" required minLength={10} />
              </label>
              <button className="btn">Open email app</button>
            </form>
          </>
        )}
      </div>
    </section>
  );
}
function Home() {
  return (
    <>
      <div className="hero wrap">
        <div>
          <small>{p.title}</small>
          <h1>
            I turn complex data
            <br />
            into <em>useful AI tools.</em>
          </h1>
          <p>
            I’m <strong>{p.name}</strong>, a {p.title} {p.intro}
          </p>
          <div className="flex actions">
            <a className="btn primary" href="#work">
              View My Work <ArrowDown />
            </a>
            {cv || (
              <a className="btn" href="#journey">
                My Journey <ArrowRight />
              </a>
            )}
          </div>
          <Social />
        </div>
        <div className="photo">
          <img
            src={p.portrait}
            alt={p.name}
            width="400"
            height="400"
            fetchPriority="high"
          />
          {p.available && (
            <a href="#contact" className="btn">
              Available for work
            </a>
          )}
        </div>
      </div>
      <Stack />
      <section id="work" className="wrap">
        <small>Selected work</small>
        <h2>
          Featured projects<b>.</b>
        </h2>
        <p>
          A selection of the problems I’ve explored and the applications I’ve
          built.
        </p>
        <Cards list={featured} />
        <a className="btn primary center" href="projects.html">
          Explore All Projects ({projects.length}) <ArrowRight />
        </a>
      </section>
      <section id="services">
        <div className="wrap">
          <small>Services</small>
          <h2>
            What I can build<b>.</b>
          </h2>
          <div className="grid services">
            {services.map(([title, text, enabled, t], i) => {
              const Icon = symbols[i];
              return (
                (enabled || p.demoMode) && (
                  <article key={i}>
                    <div className="bar">
                      <Icon />0{i + 1}
                    </div>
                    <h3>
                      {!enabled ? "Sample · " : ""}
                      {title}
                    </h3>
                    <p>{text}</p>
                    <a
                      className="link"
                      href={
                        "projects.html?" +
                        (t ? "tech=" + t : "cat=" + enc(String(title)))
                      }
                    >
                      View projects <ArrowRight />
                    </a>
                  </article>
                )
              );
            })}
          </div>
        </div>
      </section>
      <section id="journey" className="wrap">
        <small>DevSil mentorship</small>
        <h2>
          My journey through AI<b>.</b>
        </h2>
        <p>
          Six phases of hands-on learning through the DevSil mentorship program.
        </p>
        <div className="timeline">
          {phases.map(([title, desc, , status, skills], i) => {
            const Icon = symbols[i],
              count = projects.filter((x) => x.phase === i + 1).length;
            return (
              <a key={title} href={"projects.html?cat=" + enc(title)}>
                <span className="round">
                  <Icon />
                </span>
                <small>
                  0{i + 1} {status && "· " + status}
                </small>
                <h3>{title}</h3>
                <p>{desc}</p>
                <span>{skills}</span>
                <strong className="link">
                  View projects ({count}) <ArrowRight />
                </strong>
              </a>
            );
          })}
        </div>
      </section>
      <section id="about">
        <div className="wrap split">
          <div>
            <small>Background</small>
            <h2>
              About me<b>.</b>
            </h2>
            <p>{p.bio}</p>
            {cv}
            <History />
          </div>
          <div>
            <h3>How I approach a project</h3>
            {[
              "Understand the problem.",
              "Explore the data and constraints.",
              "Build and evaluate a solution.",
              "Develop a usable interface.",
              "Test, deploy and improve.",
            ].map((s, i) => (
              <div key={s} className="step">
                <b>0{i + 1}</b>
                {s}
              </div>
            ))}
          </div>
        </div>
      </section>
      <Contact />
    </>
  );
}

const questions = [
  "Show me your best projects.",
  "What technologies do you use?",
  "Show me machine learning projects.",
  "What AI agents have you built?",
  "Tell me about your mentorship.",
  "How can I contact you?",
  "How can I download your CV?",
];
function Answer({ q }: { q: string }) {
  const s = q.toLowerCase().replace(/[?.!]/g, "");
  if (/contact|email|hire|linkedin|whatsapp/.test(s)) return <Social labels />;
  if (/\bcv\b|download/.test(s))
    return (
      cv || (
        <>
          No CV is published yet.{" "}
          <a href={home + "#contact"}>Contact {p.name}</a>
        </>
      )
    );
  if (/mentor|journey|devsil/.test(s))
    return (
      <a href={home + "#journey"}>
        Explore the six DevSil phases, from data analytics to AI automation.
      </a>
    );
  if (/tech|skills|tools/.test(s))
    return <a href={home + "#stack"}>{tools.join(", ")}</a>;
  const category = cats.findIndex(
    (n, i) =>
      i > 0 && s.includes(n.toLowerCase().replace("ai agents", "agent")),
  );
  const words = s
    .split(/\s+/)
    .filter(
      (w) =>
        w.length > 2 &&
        ![
          "show",
          "your",
          "what",
          "the",
          "please",
          "about",
          "projects",
          "project",
          "you",
          "have",
          "tell",
          "use",
          "can",
          "built",
          "does",
          "how",
          "work",
          "with",
        ].includes(w),
    );
  const list =
    category > 0
      ? projects.filter((x) => x.phase === category)
      : /best|featured/.test(s)
        ? featured
        : projects.filter((a) =>
            words.every((w) =>
              [a.title, a.summary, ...a.tags]
                .join(" ")
                .toLowerCase()
                .includes(w),
            ),
          );
  if (!words.length && !/project|work/.test(s))
    return <>Try a project title, skill or contact question.</>;
  return (
    <>
      {list.length
        ? list.slice(0, 4).map((a) => (
            <a key={a.slug} className="result" href={a.slug + ".html"}>
              {!a.verified ? "Sample · " : ""}
              {a.title} ↗
            </a>
          ))
        : category > 0
          ? "No " + cats[category] + " projects are listed yet."
          : "I couldn’t match that to the portfolio."}{" "}
      <a href="projects.html">Browse all projects</a>
    </>
  );
}
function Assistant() {
  const [open, set] = state(false),
    [history, ask] = state<string[]>([]),
    log = useRef<HTMLDivElement>(null),
    trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (log.current && history.length)
      log.current.scrollTop = log.current.scrollHeight;
  }, [history, open]);
  function close() {
    set(false);
    trigger.current?.focus();
  }
  return (
    <>
      <button
        ref={trigger}
        className="btn primary ask"
        aria-expanded={open}
        aria-label={"Ask " + p.name.split(" ")[0]}
        onClick={() => set(!open)}
      >
        <MessageCircleMore />
        <span>Ask {p.name.split(" ")[0]}</span>
      </button>
      {open && (
        <aside
          aria-label="Local portfolio assistant"
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
          }}
        >
          <div className="bar">
            <strong>Ask {p.name.split(" ")[0]} · Local FAQ</strong>
            <button
              className="round"
              onClick={close}
              aria-label="Close assistant"
            >
              <X />
            </button>
          </div>
          <div ref={log} className="log">
            <p>
              Hi! I can help you explore {p.name.split(" ")[0]}’s projects,
              skills, mentorship journey and contact information.
            </p>
            {questions.map((q) => (
              <button key={q} onClick={() => ask([...history, q])}>
                {q}
              </button>
            ))}
            <div aria-live="polite">
              {history.map((q, i) => (
                <div key={i}>
                  <strong>{q}</strong>
                  <div className="reply">
                    <Answer q={q} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <form
            className="flex"
            onSubmit={(e) => {
              e.preventDefault();
              const input = e.currentTarget.elements.namedItem(
                "query",
              ) as HTMLInputElement;
              if (input.value.trim()) ask([...history, input.value.trim()]);
              input.value = "";
            }}
          >
            <input
              name="query"
              autoFocus
              aria-label="Ask a question"
              placeholder="Ask about a project…"
              maxLength={180}
            />
            <button className="round" aria-label="Send">
              <Send />
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
const current = projects.find((x) => x.slug === page);
createRoot(document.getElementById("root")!).render(
  <>
    <div id="top" />
    <a className="skip" href="#main">
      Skip to content
    </a>
    <Header />
    {p.demoMode && (
      <strong>Preview mode · Sample projects are illustrative</strong>
    )}
    <main id="main">
      {page === "index" ? (
        <Home />
      ) : page === "projects" ? (
        <Explorer />
      ) : current ? (
        <Study a={current} />
      ) : (
        <section className="wrap">
          <h1>Page not found</h1>
          <a className="link" href="index.html">
            Back to home
          </a>
        </section>
      )}
    </main>
    <footer>
      <div className="wrap bar">
        <div>
          {brand}
          <p>
            {p.title} · © {new Date().getFullYear()}
          </p>
        </div>
        <Social />
        <a href="#top">
          Back to top <ArrowUp />
        </a>
      </div>
    </footer>
    <Assistant />
  </>,
);
