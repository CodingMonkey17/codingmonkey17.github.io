import React from "react";
import Rachel from "../../components/illustrations/Rachel";

export default function ExperienceImg() {
  return (
    <svg
      className="working"
      viewBox="0 0 480 360"
      role="img"
      aria-label="A woman working on her laptop"
    >
      <circle cx="238" cy="181" r="143" fill="#f3e5d2" />
      <g fill="#fdf9f1" stroke="#cfaa94" strokeWidth="2">
        <rect x="295" y="71" width="79" height="70" rx="6" />
        <path
          className="growth-line"
          pathLength="1"
          d="M306 123l17-19 14 8 24-27"
          stroke="#a74d58"
          strokeWidth="4"
          fill="none"
        />
        <path
          className="growth-tip"
          d="M-10-9L0 0-10 9"
          stroke="#a74d58"
          strokeWidth="4"
          fill="none"
        />
        <path d="M306 131h56" />
      </g>
      {/* Chair and hair */}
      <rect x="104" y="173" width="111" height="115" rx="32" fill="#b7796e" />
      <Rachel />
      {/* Desk plant */}
      <path fill="#90364a" d="M53 236h58l-9 49H63Z" />
      <path
        fill="#a16b58"
        d="M80 237q-1-45-36-44 1 32 36 44m2-3q32-8 33-46-35 12-33 46m0-20q-22-21-9-53 24 20 9 53"
      />
      <path
        d="M82 236l-3-47M28 287h424"
        stroke="#512734"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}
