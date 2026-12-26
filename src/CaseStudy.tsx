import { useState as state, useEffect, useRef } from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { p, projects, Project, explorerUrl } from "./shared";
import { Art } from "./Artwork";
import { Cards, Tags, Links, label } from "./ProjectCards";
export function Study({ a }: { a: Project }) {
  const [pct, slide] = state(50);
  return (
    <section className="wrap">
      <div className="study">
        <a className="link" href={explorerUrl()}>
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
        {a.screenshots?.map((src, i) => (
          <figure key={src}>
            <img
              className="art"
              style={{ height: "auto", aspectRatio: "auto" }}
              src={src}
              loading="lazy"
              alt={a.title + " screenshot " + (i + 1)}
              onError={(e) => (e.currentTarget.hidden = true)}
            />
          </figure>
        ))}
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
