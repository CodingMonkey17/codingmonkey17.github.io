import React, { useEffect, useRef, useState } from "react";

// Positions and dimensions are percentages of the pinboard.
const photos = [
  [
    "bologna",
    "ECAI 2025 · Bologna",
    "Invited to the European Conference on Artificial Intelligence for the publication of our paper.",
    30,
    18,
    39,
    57,
    2,
  ],
  [
    "talk",
    "Presenting at ECAI",
    "Presented my first-author paper on air pollution forecasting in the Netherlands.",
    2,
    5,
    28,
    40,
    -5,
  ],
  [
    "graduation",
    "University of Groningen",
    "Graduated cum laude from the three-year Bachelor’s programme in Artificial Intelligence.",
    3,
    48,
    26,
    42,
    3,
  ],
  [
    "bank",
    "Rabobank GenAI Student Challenge",
    "Explored ways to integrate generative AI into the Rabobank app.",
    70,
    3,
    28,
    42,
    5,
  ],
  [
    "car",
    "Computer vision on the track",
    "Used computer vision to guide a robot car around a physical track.",
    32,
    0,
    17,
    17,
    -6,
  ],
  [
    "simulation",
    "Road sign simulation",
    "Built computer vision models to recognise road signs in a simulated environment.",
    51,
    1,
    17,
    16,
    5,
  ],
  [
    "team",
    "Groningen Algorithm Programming Competition",
    "Solving algorithmic problems together during the competition.",
    33,
    76,
    34,
    25,
    -3,
  ],
  [
    "pitch",
    "Financial education at Rabobank",
    "Pitched a financial education chatbot to Rabobank leaders.",
    72,
    45,
    24,
    27,
    -4,
  ],
  [
    "poster",
    "Poster session at ECAI",
    "Discussed our findings on air pollution forecasting with conference attendees.",
    70,
    72,
    21,
    26,
    -5,
  ],
];
export default function Gallery() {
  const board = useRef(null),
    next = useRef(0);
  const [auto, setAuto] = useState(null),
    [manual, setManual] = useState(null);
  const [hover, setHover] = useState(false),
    [focus, setFocus] = useState(false),
    [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(
    () => !window.matchMedia || window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.intersectionRatio >= 0.5),
      { threshold: 0.5 }
    );
    observer.observe(board.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (manual === null) return;
    function dismiss(event) {
      if (!board.current.contains(event.target)) setManual(null);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [manual]);
  const playing = visible && !hover && !focus && !paused && manual === null;
  useEffect(() => {
    if (!playing) {
      setAuto(null);
      return;
    }
    let timer;
    function cycle() {
      const index = next.current;
      setAuto({ index });
      timer = setTimeout(() => {
        setAuto({ index, open: true });
        next.current = (index + 1) % photos.length;
        timer = setTimeout(() => {
          setAuto(null);
          timer = setTimeout(cycle, 3500);
        }, 4700);
      }, 1100);
    }
    timer = setTimeout(cycle, 4000);
    return () => clearTimeout(timer);
  }, [playing]);
  const active =
    manual !== null ? manual : auto && auto.open ? auto.index : null;
  function close() {
    if (manual !== null)
      board.current.querySelectorAll(".print")[manual].focus();
    setManual(null);
  }
  return (
    <div
      className="album"
      ref={board}
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
    >
      <div
        className="board"
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setHover(true);
        }}
        onPointerLeave={() => setHover(false)}
        onFocus={(e) => setFocus(e.target.matches(":focus-visible"))}
        onBlur={() => setFocus(false)}
      >
        {photos.map(([id, title, caption, x, y, w, h, r], i) => (
          <button
            type="button"
            className={"print " + id + (active === i ? " enlarged" : "")}
            key={id}
            aria-label={title + ". " + caption}
            aria-expanded={active === i}
            tabIndex={manual !== null && manual !== i ? -1 : 0}
            style={{
              left: x + "%",
              top: y + "%",
              width: w + "%",
              height: h + "%",
              transform: "rotate(" + r + "deg)",
            }}
            onClick={() => setManual(manual !== null ? null : i)}
          >
            <img
              src={`/moments/${active === i ? "" : "thumb/"}${id}.webp`}
              decoding="async"
              alt=""
            />
            {active === i && (
              <span>
                <strong>{title}</strong>
                {caption}
              </span>
            )}
          </button>
        ))}
        {auto && !auto.open && (
          <svg
            className="demo"
            viewBox="0 0 30 36"
            style={{
              left: photos[auto.index][3] + photos[auto.index][5] * 0.6 + "%",
              top: photos[auto.index][4] + photos[auto.index][6] * 0.55 + "%",
            }}
          >
            <path
              stroke="white"
              strokeWidth="2"
              fill="currentColor"
              d="M2 2L27 19L16 20L11 31Z"
            />
          </svg>
        )}
      </div>
      <div className="album-controls">
        {manual !== null ? (
          <button aria-label="Close photo" onClick={close}>
            ×
          </button>
        ) : (
          <button
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            onClick={() => setPaused(!paused)}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                d={paused ? "M6 3L21 12L6 21Z" : "M5 4H10V20H5ZM14 4H19V20H14Z"}
              />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
