import { useState as state, useEffect, useRef } from "react";
import { ArrowRight, ArrowDown, Copy } from "lucide-react";
import {
  symbols,
  enc,
  featured,
  p,
  phases,
  services,
  groups,
  projects,
  Project,
  TechnologyMark,
  hireLink,
  Social,
  cv,
} from "./shared";
import { Cards } from "./ProjectCards";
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
                  t === "GitHub"
                    ? p.github
                    : "index.html?view=projects&tech=" + enc(t)
                }
              >
                <TechnologyMark name={t} />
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
  label?: string;
  image?: string;
};
function History() {
  return (
    <div>
      {Object.entries(p.history).map(
        ([title, items]) =>
          items.length > 0 && (
            <div className="history" id={title.toLowerCase()} key={title}>
              <small>
                {title === "Education" ? "Academic journey" : title}
              </small>
              {items.map((a: Entry, i: number) => (
                <div key={i} className="record">
                  <h3>{a.organization}</h3>
                  <strong>{a.role}</strong>
                  {(a.start || a.end) && (
                    <p className="date">
                      {[a.start, a.end].filter(Boolean).join(" – ")}
                    </p>
                  )}
                  {a.description && <p>{a.description}</p>}
                  {a.skills}
                  {a.credential && (
                    <a className="link" href={a.credential}>
                      {a.label || "Credential"} ↗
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
export function Home() {
  return (
    <>
      <div className="hero wrap">
        <div>
          <small>{p.title}</small>
          <h1>
            {p.headline}
            <br />
            <em>{p.highlight}</em>
          </h1>
          <p>
            I’m <strong>{p.name}</strong>. {p.intro}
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
            <a href={hireLink} className="btn">
              Open to Projects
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
        <p>Try a live demo or open a case study to see how I built it.</p>
        <Cards list={featured} />
        <a className="btn primary center" href="index.html?view=projects">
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
              const Icon = symbols[i % symbols.length];
              return (
                (enabled || p.demoMode) && (
                  <article key={i}>
                    <div className="bar">
                      <Icon />
                      {String(
                        services
                          .slice(0, i + 1)
                          .filter((s) => s[2] || p.demoMode).length,
                      ).padStart(2, "0")}
                    </div>
                    <h3>
                      {!enabled ? "Sample · " : ""}
                      {title}
                    </h3>
                    <p>{text}</p>
                    <a
                      className="link"
                      href={
                        "index.html?view=projects&" +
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
              <a
                key={title}
                href={"index.html?view=projects&cat=" + enc(title)}
              >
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
            <div className="actions flex">
              {cv}
              <a className="link" href="#background">
                Education &amp; experience <ArrowDown />
              </a>
            </div>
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
      <section className="wrap background" id="background">
        <small>Education &amp; experience</small>
        <h2>
          My background<b>.</b>
        </h2>
        <History />
      </section>
      <Contact />
    </>
  );
}
