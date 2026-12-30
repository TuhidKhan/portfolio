import { useState as state, useEffect, useRef } from "react";
import { cats, projects, Project } from "./shared";
export function Art({
  item: a,
  raw = false,
}: {
  item: Project;
  raw?: boolean;
}) {
  const [broken, setBroken] = state("");
  if (a.image && broken !== a.image)
    return (
      <img
        className="art"
        loading="lazy"
        src={a.image}
        onError={() => setBroken(a.image)}
        alt={a.coverAlt || a.title}
      />
    );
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
