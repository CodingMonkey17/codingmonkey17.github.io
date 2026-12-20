import React from "react";
import "./Rachel.css";

export default function Rachel() {
  return (
    <g>
      <path fill="#f1b18d" d="M183 129l-4 42-16 9 44 43 23-38-25-16 4-24Z" />
      <path fill="#ce8069" d="M185 135l22 27 3-20Z" />
      <g className="portrait-head">
        <path
          fill="#42242c"
          d="M244 114C247 46 159 38 144 99c-7 32-1 48-21 77-24 34 14 69 70 52l-10-88Z"
        />
        <g transform="rotate(10 210 119)">
          <path
            fill="#f6bd97"
            d="M177 113q6-21 28-34 11 20 38 21v19l7 10-7 3q-2 28-27 24-24-3-32-26c-18 2-22-24-7-17Z"
          />
          <path
            d="M214 108q6-5 12-1m0 33q7 5 12-2"
            stroke="#542537"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
          <circle cx="224" cy="120" r="2.4" fill="#42242c" />
          <circle cx="179" cy="129" r="4" fill="#fff1d0" />
        </g>
      </g>
      <path
        fill="#8c3049"
        d="M175 164l26 15 11-11q27 5 41 45l18 37 0 35H133l1-75q1-35 41-46Z"
      />
      <path fill="#fff7e6" d="M175 164l27 14 9-11 13 78Z" />
      <path
        fill="#ac4d60"
        d="M175 164l-18 26 17 2-7 12 57 41Zm36 3l20 19-9 5 13 11-11 43Z"
      />
      <g className="typing-hand">
        <path fill="#f6bd97" d="M230 263l31-5q13-4 29 10l10 9h-66Z" />
        <path
          fill="#701e39"
          d="M141 201q19-19 33 8l17 46 54 3-3 27h-76q-20-2-26-31Z"
        />
        <g fill="#f5d0b1">
          <circle cx="217" cy="273" r="2" />
          <circle cx="228" cy="273" r="2" />
        </g>
      </g>
      <g>
        <path fill="#492733" d="M226 277h161v8H234q-8 0-8-8Z" />
        <path
          fill="#965a55"
          stroke="#492733"
          strokeWidth="3"
          strokeLinejoin="round"
          d="M271 278l26-88h118l-28 88Z"
        />
        <ellipse cx="343" cy="235" rx="9" ry="9" fill="#f4d9bd" />
      </g>
    </g>
  );
}
