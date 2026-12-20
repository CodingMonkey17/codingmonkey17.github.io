import React from "react";

// The face is centred at the origin so each pose can tilt independently.
export default function Portrait({ turned = false }) {
  return (
    <g>
      <path
        fill="#42242c"
        d="M-50 72C-40 45-60-14-35-41C-16-62 29-59 41-31C54-2 36 37 56 70Q21 88-50 72Z"
      />
      <path fill="#f1ac87" d="M-13 25v27l13 16 15-16-3-30Z" />
      <path fill="#cf8166" d="M-13 30l25 16V24Z" />
      <g transform={turned ? "translate(7 0) scale(.93 1)" : undefined}>
        <path
          fill="#f6bd97"
          d="M-35-6Q-17-12-9-35Q4-15 35-12L34 7C31 26 12 39 1 39S-31 26-34 7Z"
        />
        <ellipse cx="-34" cy="5" rx="6" ry="9" fill="#f6bd97" />
        <circle cx="-35" cy="13" r="3.5" fill="#ffefbb" />
        {!turned && <circle cx="35" cy="13" r="3.5" fill="#ffefbb" />}
        <g transform={turned ? "translate(10 0) scale(.84 1)" : undefined}>
          {[-1, 1].map((side) => (
            <g key={side} transform={`scale(${side} 1)`}>
              <path
                d="M9-7q6-4 12 0"
                fill="none"
                stroke="#593032"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <ellipse cx="15" cy="2" rx="2.7" ry="3.6" fill="#42242c" />
              <ellipse cx="21" cy="12" rx="6" ry="3" fill="#ed967f" />
            </g>
          ))}
          <path
            d="M1 6l2 5-4 1"
            stroke="#cf8166"
            strokeWidth="1.6"
            fill="none"
          />
          <path
            className="smile"
            fill="#8a3440"
            d="M-10 18Q0 22 10 18Q0 30-10 18Z"
          />
        </g>
      </g>
      <path
        d="M-40-8Q-39-39-13-44M25-37q13 10 14 29"
        fill="none"
        stroke="#663944"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </g>
  );
}
