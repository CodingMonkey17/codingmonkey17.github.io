import React from "react";
import Portrait from "../../components/illustrations/Portrait";

function Forearm({ lead = false }) {
  return (
    <g className="explaining">
      <path
        d="M0 0L34 2"
        stroke={lead ? "#75203c" : "#9b6963"}
        strokeWidth="23"
        strokeLinecap="round"
      />
      <g className="fingers" fill={lead ? "#f6bd97" : "#e1ae8d"}>
        <path d="M35-6l12-1 11-7q5-2 3 3l-5 5 17 2q6 2 3 6l-9 5-18 1-14-2Z" />
      </g>
    </g>
  );
}

function ProjectLead() {
  return (
    <g style={{ "--turn": "-6s" }}>
      <g transform="translate(240 118)">
        <g className="lead-head">
          <Portrait />
        </g>
      </g>
      <path
        fill="#8c3049"
        d="M160 257l11-58q3-24 54-34l15 16 15-16q49 9 54 34l11 58Z"
      />
      <path fill="#fff3dd" d="M224 165l16 16 16-16-16 62Z" />
      <path
        fill="#b55061"
        d="M224 165l-18 19 10 5-6 7 30 31Zm32 0 18 19-10 5 6 7-30 31Z"
      />
      <path fill="#59283a" d="M184 251h112l7 34H177Z" />
      {[-1, 1].map((side) => (
        <g key={side} transform={`translate(240 0) scale(${side} 1)`}>
          <path
            stroke="#8c3049"
            strokeWidth="26"
            strokeLinecap="round"
            d="M-55 203l-18 50"
          />
          <g
            transform="translate(-73 253) rotate(7) scale(.91 1)"
            style={{ "--lift": side === 1 ? "-82deg" : "-63deg" }}
          >
            <Forearm lead />
          </g>
        </g>
      ))}
    </g>
  );
}

function Teammate({ mirrored }) {
  return (
    <g
      style={{ "--turn": mirrored ? "-3s" : "0s", "--lift": "-58deg" }}
      transform={mirrored ? "translate(480 0) scale(-1 1)" : undefined}
    >
      <g fill="#b57f73">
        <path d="M18 281v-65q0-45 47-45t49 53l20 57Z" />
        <path d="M51 148h24v30H51Z" />
      </g>
      <g className="teammate-head">
        <circle cx="66" cy="137" r="32" fill="#e1ae8d" />
        <path
          fill="#895859"
          d={
            mirrored
              ? "M31 171q-19-76 35-71 30 1 32 32l-25-14-20 21-4 34Z"
              : "M37 150q-18-48 21-51 49-4 43 24l-42-1-8 23Z"
          }
        />
        <circle cx="83" cy="137" r="2" fill="#542537" />
        <path
          className="smile"
          d="M78 149q7 3 14-1-6 10-14 1Z"
          fill="#642d36"
        />
      </g>
      <path
        stroke="#9b6963"
        strokeWidth="23"
        strokeLinecap="round"
        d="M45 209l10 44"
      />
      <g transform="translate(55 253)">
        <Forearm />
      </g>
      <path
        fill="#c49880"
        stroke="#94665b"
        strokeWidth="2"
        d="M99 264l13-60h62l-16 60ZM80 265h81v4H80Z"
      />
    </g>
  );
}

function Message({ x, y, delay }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="team-message" style={{ "--turn": delay }}>
        <path
          fill="#fffaf0"
          stroke="#955255"
          strokeWidth="2"
          d="M0 13Q0 0 13 0h38q13 0 13 13v8q0 12-13 12H26L12 44l2-11Q0 33 0 21Z"
        />
        {[19, 32, 45].map((cx) => (
          <circle key={cx} cx={cx} cy="17" r="3" fill="#8c3049" />
        ))}
      </g>
    </g>
  );
}

export default function ProjectsImg() {
  return (
    <svg
      className="team"
      viewBox="0 0 480 360"
      role="img"
      aria-label="Rachel chatting and coding with two teammates"
    >
      <circle cx="240" cy="177" r="147" fill="#f3e5d2" />
      <Teammate />
      <Teammate mirrored />
      <ProjectLead />
      <path fill="#e6c6ab" d="M10 267H470L436 296H44Z" />
      <path fill="#542537" d="M180 282h120l-6 6H186Z" />
      <path
        fill="#a26458"
        stroke="#542537"
        strokeWidth="3"
        strokeLinejoin="round"
        d="M190 282l-7-61q0-5 5-5h104q5 0 5 5l-7 61Z"
      />
      <circle cx="240" cy="249" r="7" fill="#fae3c2" />
      <path
        stroke="#512734"
        strokeWidth="4"
        strokeLinecap="round"
        d="M42 295h396"
      />
      <Message x={87} y={53} delay="0s" />
      <Message x={269} y={13} delay="-6s" />
      <Message x={344} y={54} delay="-3s" />
    </svg>
  );
}
