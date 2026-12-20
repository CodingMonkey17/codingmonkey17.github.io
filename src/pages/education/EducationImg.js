import React from "react";
import globe from "./globe.svg";

function HongKong() {
  return (
    <g className="hong-kong">
      <g transform="translate(-51 52) scale(.6)">
        <circle cx="213" cy="114" r="36" fill="#ffb156" />
        <path stroke="#64243a" strokeWidth="3" d="M161 90V65m9 31V73" />
        <path fill="#813448" d="M155 212V88l25 20v33l14 12v59Z" />
        <path
          fill="none"
          stroke="#ffe0a2"
          strokeWidth="2"
          d="M157 92l21 49h-21l35 35h-35l35 33m-14-101-21 33m21 0-21 35 35-23"
        />
        <path fill="#92344a" d="M208 212V107l4-16h4V80h13v11h4l4 16v105Z" />
        <path
          stroke="#f8c487"
          strokeWidth="3"
          d="M214 106v93m8-109v109m8-93v93"
        />
        <path fill="#d96c48" d="M123 212v-63l12-24 12 24v63Z" />
        <path
          stroke="#ffe498"
          strokeWidth="10"
          strokeDasharray="4 6"
          d="M135 152v52"
        />
        <path stroke="#914359" strokeWidth="4" d="M109 213h147m-130 10h111" />
      </g>
      <g transform="translate(373 186)">
        <path
          stroke="#724339"
          strokeWidth="3"
          d="M25 51L5 81m42-30 20 30M10 75h52M18 65h37"
        />
        <path
          fill="#d4b8a5"
          stroke="#693347"
          strokeWidth="2"
          d="M46 2l43 17v31L45 62Z"
        />
        <path
          stroke="#592d3c"
          strokeWidth="12"
          strokeDasharray="6 3"
          d="M58 19l30 8"
        />
        <path stroke="#c33936" strokeWidth="5" d="M56 45l32-5" />
        <rect
          x="7"
          width="50"
          height="62"
          rx="12"
          fill="#c33839"
          stroke="#683142"
          strokeWidth="2"
        />
        <rect x="11" y="6" width="42" height="33" rx="8" fill="#42242c" />
        <path stroke="#ffc574" strokeWidth="3" d="M22 12h20" />
        <path fill="#b9d1c9" d="M15 18h15v16H15zm19 0h15v16H34z" />
        <path fill="#f3e5d2" d="M9 42h46v7H9Z" />
        <circle cx="17" cy="50" r="4" fill="#ffe693" />
        <circle cx="47" cy="50" r="4" fill="#ffe693" />
        <path stroke="#562437" strokeWidth="5" d="M23 60h18" />
      </g>
    </g>
  );
}

function CanalHouse({ x, y, color, stepped }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        fill={color}
        stroke="#62243a"
        strokeWidth="2"
        d={
          stepped
            ? "M0 112V0h6v-8h6v-9h14v9h6v8h6v112Z"
            : "M0 112V0Q10 0 11-13Q19-24 27-13Q28 0 38 0v112Z"
        }
      />
      <path stroke="#fff1ce" strokeWidth="3" d="M0 1h38M16-8h6" />
      {[9, 20, 31].map((x) => (
        <path
          key={x}
          stroke="#ffdfad"
          strokeWidth="6"
          strokeDasharray="12 8"
          d={`M${x} 10v76`}
        />
      ))}
    </g>
  );
}

function Netherlands() {
  return (
    <g className="netherlands">
      <g transform="translate(373 75) scale(.7)">
        <CanalHouse x={0} y={42} color="#ae6356" stepped />
        <CanalHouse x={39} y={20} color="#883346" />
        <CanalHouse x={78} y={35} color="#ce8155" stepped />
        <path fill="#96ada1" d="M-5 126h129l-10 33H4Z" />
        <path
          stroke="#fff1ce"
          strokeWidth="3"
          d="M7 136h35m6 11h49m-27-10h31"
        />
      </g>
      <g transform="translate(10 211)">
        <path fill="#96ada1" d="M0 26h104L90 47H14Z" />
        <path fill="#712a3b" d="M0 13Q52-5 104 13v16H85Q52-7 19 29H0Z" />
        <path
          fill="none"
          stroke="#582634"
          strokeWidth="2"
          d="M0 6Q52-12 104 6M10 3v10M38-2v8M66-2v8M94 3v10"
        />
        <path fill="#a34a3d" d="M30 30h46l-10 7H38Z" />
        <path fill="#fff5d5" d="M38 29l5-7h17l6 7Z" />
      </g>
    </g>
  );
}

export default function EducationImg() {
  return (
    <svg
      className="journey"
      viewBox="0 0 480 360"
      role="img"
      aria-label="From Hong Kong’s skyline to the canals of the Netherlands"
    >
      <defs>
        <clipPath id="journey-window">
          <circle cx="240" cy="177" r="142" />
        </clipPath>
      </defs>
      <g transform="translate(48 35.4) scale(.8)">
        <g clipPath="url(#journey-window)">
          <g className="journey-map">
            <image href={globe} width="480" height="360" />
            <path
              className="journey-route"
              d="M344 181 Q278 43 167 114"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="5 6"
            />
          </g>
          <g fill="currentColor" stroke="#fff9ed" strokeWidth="2">
            <g className="journey-pin">
              <path d="M0 0 Q-16 -19 -16 -28 A16 16 0 1 1 16 -28 Q16 -19 0 0Z" />
              <circle cy="-28" r="5" fill="#fff9ed" />
            </g>
            <path
              className="journey-plane"
              strokeLinejoin="round"
              d="M22 0Q20-4 13-4H6L-5-21H-10L-5-4H-15L-20-10H-23L-21 0-23 10H-20L-15 4H-5L-10 21H-5L6 4H13Q20 4 22 0Z"
            />
          </g>
        </g>
        <circle cx="240" cy="177" r="142" stroke="#b37c70" fill="none" />
      </g>
      <HongKong />
      <Netherlands />
      <g
        fill="currentColor"
        textAnchor="middle"
        fontFamily="Kalam, cursive"
        fontSize="22"
      >
        <text className="hong-kong" x="240" y="325">
          Hong Kong
        </text>
        <text className="netherlands" x="240" y="325">
          Netherlands
        </text>
        <text className="journey-route" x="240" y="325">
          Hong Kong → Netherlands
        </text>
      </g>
    </svg>
  );
}
