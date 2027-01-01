import { useState as state, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { ArrowUp } from "lucide-react";
import { home, p, projects, page, Social, brand, Header } from "./shared";
import { Home } from "./Home";
import { Explorer } from "./Explorer";
import { Study } from "./CaseStudy";
import { Assistant } from "./Assistant";

const current = projects.find(
  (x) => x.slug === new URLSearchParams(location.search).get("project"),
);
const heading =
  current?.title ||
  (page === "index"
    ? p.title
    : page === "projects"
      ? "All projects"
      : "Page not found");
document.title =
  page === "index" ? p.name + " | " + heading : heading + " | " + p.name;
const canonical =
  p.domain +
  "/" +
  (current
    ? "index.html?project=" + encodeURIComponent(current.slug)
    : page === "projects"
      ? "index.html?view=projects"
      : "");
document.querySelector("link[rel=canonical]")?.setAttribute("href", canonical);
document
  .querySelector('meta[property="og:url"]')
  ?.setAttribute("content", canonical);
document
  .querySelector('meta[property="og:title"]')
  ?.setAttribute("content", document.title);
if (current)
  document
    .querySelector("meta[name=description]")
    ?.setAttribute("content", current.summary);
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
        {p.email && (
          <a className="footer-email" href={"mailto:" + p.email}>
            {p.email}
          </a>
        )}
        <Social />
        <a href="#top">
          Back to top <ArrowUp />
        </a>
      </div>
    </footer>
    <Assistant />
  </>,
);
