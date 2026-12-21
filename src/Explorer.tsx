import { useState as state, useEffect, useRef } from "react";
import { ArrowDown, ArrowLeft, Search } from "lucide-react";
import { cats, home, tools, p, projects } from "./shared";
import { Cards } from "./ProjectCards";
export function Explorer() {
  const [params, update] = state(new URLSearchParams(location.search));
  const q = params.get("q") || "",
    cat = params.get("cat") || "All",
    tech = params.get("tech") || "",
    n = Number(params.get("n")) || 6;
  function filter(k = "", v = "") {
    const u = new URLSearchParams(k ? params : "");
    u.set("view", "projects");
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
