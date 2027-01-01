import { useState as state, useEffect, useRef } from "react";
import { X, MessageCircleMore, Send } from "lucide-react";
import {
  cats,
  home,
  featured,
  tools,
  p,
  phases,
  projects,
  projectUrl,
  Social,
  cv,
} from "./shared";
const questions = [
  "Show me your best projects.",
  "What technologies do you use?",
  "Show me machine learning projects.",
  "What AI agents have you built?",
  "What is your education and experience?",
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
  if (/educat|degree|experience|academ|university|background/.test(s))
    return (
      <a href={home + "#background"}>
        {[...p.history.Education, ...p.history.Experience]
          .map((item) => item.role + " · " + item.organization)
          .join(" / ")}
      </a>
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
            <a key={a.slug} className="result" href={projectUrl(a.slug)}>
              {!a.verified ? "Sample · " : ""}
              {a.title} ↗
            </a>
          ))
        : category > 0
          ? "No " + cats[category] + " projects are listed yet."
          : "I couldn’t match that to the portfolio."}{" "}
      <a href="index.html?view=projects">Browse all projects</a>
    </>
  );
}
export function Assistant() {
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
