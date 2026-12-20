import React, { useEffect, useRef, useState } from "react";

// Illustrative observations and successive forecast revisions.
const observations = [
  184,
  157,
  174,
  132,
  147,
  102,
  83,
  115,
  98,
  143,
  161,
  139,
  172,
  137,
  104,
];
const outlooks = [
  [112, 92, 122, 157, 143, 124],
  [152, 131, 109, 95, 119, 145],
  [92, 115, 145, 131, 92, 86],
  [148, 164, 130, 113, 139, 148],
  [118, 107, 130, 163, 148, 121],
  [162, 144, 117, 127, 99, 113],
  [84, 112, 95, 128, 134, 115],
];

export function Forecast() {
  const ref = useRef(null);
  const [position, setPosition] = useState(0);
  useEffect(() => {
    if (!window.matchMedia || !window.IntersectionObserver) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame,
      visible = false;
    function restart() {
      cancelAnimationFrame(frame);
      if (!visible || reduced.matches) return;
      const start = performance.now();
      function draw(time) {
        const step = ((time - start) / 1600) % outlooks.length;
        const index = Math.floor(step);
        const t = Math.max(0, (step - index - 0.6) / 0.4);
        setPosition(
          index === outlooks.length - 1 ? index : index + t * t * (3 - 2 * t)
        );
        frame = requestAnimationFrame(draw);
      }
      frame = requestAnimationFrame(draw);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    observer.observe(ref.current);
    reduced.addEventListener("change", restart);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      reduced.removeEventListener("change", restart);
    };
  }, []);
  const index = Math.floor(position);
  const fraction = position - index;
  const mix = (a, b) => a + (b - a) * fraction;
  const last = 2 + 2 * index;
  const progress = last + fraction * 2;
  const n = Math.floor(progress);
  const x = 35 + 18 * progress;
  const y =
    observations[n] +
    (progress - n) *
      ((observations[n + 1] || observations[n]) - observations[n]);
  const history = observations.slice(0, n + 1).map((v, i) => [35 + 18 * i, v]);
  const next = outlooks[index + 1] || outlooks[index];
  const prediction = [
    [x, y],
    ...outlooks[index].map((v, i) => [
      x + ((405 - x) * (i + 1)) / 6,
      mix(v, next[i]),
    ]),
  ];
  const edge = (sign) =>
    prediction.map(([px, py], i) => [
      px,
      py + sign * Math.sqrt(i) * (16 - 0.6 * position),
    ]);
  return (
    <svg
      ref={ref}
      viewBox="0 0 440 280"
      role="img"
      aria-label="Illustrative air pollution forecast and uncertainty range updated as new observations arrive"
    >
      <text x="35" y="23">
        Air pollution
      </text>
      {[64, 104, 144, 184, 224].map((row) => (
        <path key={row} d={"M35 " + row + "h370"} stroke="#dfcfbd" />
      ))}
      <polygon
        points={[...edge(1), ...edge(-1).reverse()].join(" ")}
        fill="#d9bfa9"
        opacity=".65"
      />
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      >
        <polyline points={[...history, [x, y]].join(" ")} />
        <polyline points={prediction.join(" ")} strokeDasharray="7 5" />
      </g>
      <path stroke="#826659" strokeDasharray="4" d={"M" + x + " 59V224"} />
      <circle cx={x} cy={y} r="6" fill="currentColor" />
      <text x="35" y="251">
        Observed
      </text>
      <text x={x} y="51" textAnchor="middle">
        Now
      </text>
      <text x="405" y="251" textAnchor="end">
        Forecast
      </text>
    </svg>
  );
}

function Building({ x, y, h }) {
  return (
    <g
      transform={"translate(" + x + " " + y + ")"}
      stroke="#6e433e"
      strokeLinejoin="round"
    >
      <path fill="#fdf2d9" d={`M-28 -14L0 0 28 -14v-${h}l-28 -14 -28 14Z`} />
      <path fill="#b57770" d={`M0 0L28 -14v-${h}l-28 14Z`} />
      <path fill="#e1baa5" d={`M-28 -${14 + h}l28 14 28 -14 -28 -14Z`} />
      {Array.from({ length: Math.floor(h / 14) }, (_, i) => (
        <path
          key={i}
          strokeWidth="4"
          d={"M-23 -" + (20 + i * 14) + "l17 8m12 0l17 -8"}
        />
      ))}
    </g>
  );
}
export function City() {
  return (
    <svg
      viewBox="0 0 440 320"
      role="img"
      aria-label="City traffic and air quality monitoring beside a mobile phone"
    >
      <path fill="#e4d7bf" d="M12 185L194 94 384 189 202 280Z" />
      <path
        stroke="#fffaf1"
        strokeWidth="24"
        d="M100 229L282 138M106 138L296 233"
      />
      <path
        stroke="#aa8a72"
        strokeDasharray="6"
        d="M100 229L282 138M106 138L296 233"
      />
      <g transform="translate(125 216.5) rotate(-26.565)">
        <g className="traffic">
          <ellipse cy="4" rx="17" ry="3" fill="#57302d" opacity=".22" />
          <path
            fill="#c94c42"
            stroke="#661c32"
            strokeLinejoin="round"
            d="M-16 2v-7l4-1 4-7H4l7 7 5 2v6Z"
          />
          <path fill="#fff2d6" d="M-10-6l3-5h4v5ZM-1-11h4l5 5h-9Z" />
          <path stroke="#ffda91" strokeWidth="2" d="M12-3h4" />
          <path stroke="#832339" d="M-2-5v6M-16 1h32" />
          {[-10, 10].map((x) => (
            <circle
              key={x}
              cx={x}
              cy="2"
              r="2.7"
              fill="#f2d6aa"
              stroke="#39232b"
              strokeWidth="2.4"
            />
          ))}
        </g>
      </g>
      <Building x={188} y={150} h={97} />
      <Building x={222} y={144} h={60} />
      <Building x={99} y={207} h={64} />
      <Building x={144} y={189} h={37} />
      <Building x={279} y={201} h={48} />
      {[
        [202, 248],
        [235, 232],
        [62, 180],
        [158, 222],
      ].map(([x, y]) => (
        <g key={x} transform={"translate(" + x + " " + y + ")"}>
          <path stroke="#5d4834" strokeWidth="3" d="M0 0V-24" />
          <ellipse cy="-25" rx="10" ry="17" fill="#79836a" />
        </g>
      ))}
      <g stroke="currentColor" fill="none" strokeWidth="3">
        <path d="M77 88q22 -21 44 0M85 97q14 -13 28 0" />
        <circle cx="99" cy="104" r="2" />
        <rect
          x="311"
          y="91"
          width="99"
          height="179"
          rx="14"
          fill="#fffbf2"
          strokeWidth="5"
        />
        <path d="M346 101h29M347 259h27M324 222l17 -22 14 8 15 -31 12 13 14 -9" />
      </g>
      <text x="360" y="143" textAnchor="middle">
        Air quality
      </text>
    </svg>
  );
}

function Employee({ x, label, assisted }) {
  return (
    <g
      transform={"translate(" + x + " 128)"}
      stroke="currentColor"
      strokeWidth="2"
      fill="#fffaf1"
    >
      <circle r="34" />
      <circle cy="-7" r="9" fill="#e3baa3" />
      <path d="M-17 17a17 13 0 0 1 34 0Z" fill="#d9ad98" />
      {assisted && (
        <g transform="translate(27 -27)" stroke="#455d4f">
          <rect x="-15" y="-11" width="30" height="23" rx="6" fill="#d9e3ce" />
          <path d="M0 -11v-7M-6 -3v6M6 -3v6" strokeWidth="3" />
        </g>
      )}
      <text y="69" textAnchor="middle" stroke="none">
        {label}
      </text>
    </g>
  );
}
function Flow({ assisted = false }) {
  return (
    <g
      style={{ "--duration": assisted ? "3s" : "6s" }}
      transform={assisted ? "translate(0 210)" : undefined}
    >
      <text x="220" y="37" textAnchor="middle" style={{ fontSize: 18 }}>
        {assisted ? "With AI assistance" : "Manual workflow"}
      </text>
      <path
        stroke="#b48b75"
        strokeWidth="2"
        fill="none"
        d="M60 128H380M166 121l8 7 -8 7M326 121l8 7 -8 7"
      />
      <g fill="currentColor" className="task">
        <rect x="49" y="120" width="22" height="16" rx="3" />
        <path stroke="white" d="M54 126h12m-12 4h8" />
      </g>
      <Employee x={60} label="Intake" assisted={assisted} />
      <Employee x={220} label="Analysis" assisted={assisted} />
      <Employee x={380} label="Approval" />
      <g className="completion">
        <circle
          cx="405"
          cy="102"
          r="16"
          fill="#46684e"
          stroke="#fbf6ed"
          strokeWidth="2"
        />
        <path
          d="M398 102l5 5 9 -10"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </g>
  );
}

export function Workflow() {
  return (
    <svg
      viewBox="0 0 440 430"
      role="img"
      aria-label="Illustrative comparison of manual and faster AI-assisted tasks. Employees oversee both workflows and approve each completed task."
    >
      <Flow />
      <path d="M35 220H405" stroke="#dfcfbd" />
      <Flow assisted />
    </svg>
  );
}
