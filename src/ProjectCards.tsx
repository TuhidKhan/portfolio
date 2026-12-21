import { useState as state, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  X,
  Eye,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cats, enc, p, projects, Project, projectUrl, Logo } from "./shared";
import { Art } from "./Artwork";
export function Links({ a }: { a: Project }) {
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
export function Tags({ a }: { a: Project }) {
  return (
    <div className="tags">
      {a.tags.map((t) => (
        <a key={t} href={"index.html?view=projects&tech=" + enc(t)}>
          {t}
        </a>
      ))}
    </div>
  );
}
export const label = (a: Project) => (
  <small>
    {!a.verified ? "Sample · " : ""}
    {cats[a.phase]}
  </small>
);
export function Cards({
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
                <a className="link" href={projectUrl(x.slug)}>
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
          <a className="link" href={projectUrl(a.slug)}>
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
