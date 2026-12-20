import React from "react";
import Portrait from "../../components/illustrations/Portrait";

export function Welcome() {
  return (
    <svg
      viewBox="0 0 480 360"
      role="img"
      aria-label="Rachel smiling and waving with her laptop tucked under her arm"
    >
      <circle cx="240" cy="177" r="143" fill="#f3e5d2" />
      <g transform="translate(221 112) rotate(-5) scale(1.13)">
        <Portrait />
      </g>
      <path
        fill="#8c3049"
        d="M143 284l5-76q4-30 60-43l18 18 17-17q35 4 53 24l34 49-24 19-25-25 2 51Z"
      />
      <path fill="#fff5df" d="M208 165l18 18 17-17-16 78Z" />
      <path
        fill="#b55164"
        d="M208 165l-23 23 14 5-9 10 37 41Zm35 1 21 21-12 6 8 10-33 41Z"
      />
      <g className="greeting-wave">
        <path
          stroke="#8c3049"
          strokeWidth="33"
          strokeLinecap="round"
          d="M316 243l23-79"
        />
        <path
          fill="#f6bd97"
          transform="translate(340 158) scale(.83) translate(-340 -158)"
          d="M329 158l-3-18-14-23q-2-8 5-5l11 12-6-30q0-7 6-4l8 24-1-32q3-7 7-1l2 31 6-28q4-6 7 0l-5 32 9-21q5-4 7 2l-9 36-9 27Z"
        />
        <path stroke="#fff1d0" strokeWidth="6" d="M325 155l29 7" />
        <path
          stroke="#bb6d57"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          d="M371 101q9 8 7 21m2-27q12 12 9 29"
        />
      </g>
      {/* The sleeve wraps around the closed laptop, with the hand on the cover. */}
      <path
        stroke="#77233d"
        strokeWidth="26"
        strokeLinecap="round"
        d="M164 203l-32 58"
      />
      <g transform="rotate(-12 196 231)">
        <rect
          x="144"
          y="188"
          width="104"
          height="93"
          rx="7"
          fill="#af7966"
          stroke="#512734"
          strokeWidth="3"
        />
        <path stroke="#79463e" strokeWidth="3" d="M150 274h91" />
        <circle cx="196" cy="228" r="8" fill="#f3d9b8" />
      </g>
      <path
        fill="#f6bd97"
        d="M185 260l19-9 12-12q6-3 5 4l-4 8 20-6q7 1 4 7l-12 13-38 12Z"
      />
      <path stroke="#fff2d6" strokeWidth="6" d="M186 257l7 22" />
      <path fill="#701e39" d="M118 254q-6 22 15 30h62l-8-30-45-3Z" />
      <circle cx="163" cy="269" r="2" fill="#f3d9b8" />
      <circle cx="174" cy="269" r="2" fill="#f3d9b8" />
    </svg>
  );
}

function WalkingLeg({ far = false }) {
  return (
    <g
      transform={far ? "translate(233 207)" : "translate(217 207)"}
      fill={far ? "#694052" : "#42242c"}
      style={{ "--phase": far ? "-.72s" : "0s" }}
    >
      <g className="stride">
        <path d="M-15 0H15L11 53Q0 68-11 53Z" />
        <g transform="translate(0 53)">
          <g className="shin">
            <path d="M-11 0Q0-17 11 0L7 51H-7Z" />
            <g transform="translate(0 51)">
              <path
                className="shoe"
                fill="#321b29"
                d="M-8-4H7L23 3Q27 8 21 8H-8Z"
              />
            </g>
          </g>
        </g>
      </g>
    </g>
  );
}

export function Commute() {
  return (
    <svg
      viewBox="0 0 480 360"
      role="img"
      aria-label="Rachel walking to work in Hong Kong with coffee and a shoulder bag"
    >
      <circle cx="240" cy="177" r="143" fill="#f3e5d2" />
      <circle cx="319" cy="105" r="46" fill="#f1b668" />
      <g fill="#c28576">
        <path d="M50 276V163h37v113Zm43 0V94l38 30v43l20 12v97Z" />
        <path d="M332 276V102l6-17h6V70h20v15h6l6 17v174Zm52 0V155h33v121Z" />
      </g>
      <path
        stroke="#f9debc"
        fill="none"
        strokeWidth="3"
        d="M94 97l36 71H94l56 57H94l55-45m-19-55-36 43m0 57 36-57m211-63v160m13-181v181m12-160v160"
      />
      <path stroke="#884e51" strokeWidth="2" d="M99 98V72m9 34V81" />
      <path
        stroke="#ffe0a2"
        strokeWidth="14"
        strokeDasharray="5 7"
        d="M68 178v90m332-100v100"
      />
      <path fill="#dcae8c" d="M35 276h408v5H35Z" />
      <path fill="#e8d4be" d="M35 282h408l24 49H11Z" />
      <path
        className="road-markings"
        stroke="#fff9ee"
        strokeWidth="5"
        strokeDasharray="46 34"
        d="M29 295H450"
      />
      <ellipse cx="227" cy="317" rx="83" ry="5" fill="#cfad95" />
      <g className="walker">
        <WalkingLeg far />
        <WalkingLeg />
        <g className="coffee-arm">
          <path
            stroke="#81243e"
            strokeWidth="20"
            strokeLinecap="round"
            fill="none"
            d="M240 139l27 42 27-25"
          />
          <path
            fill="#fff7df"
            stroke="#784234"
            strokeWidth="2"
            d="M280 122h32l-5 41h-21Z"
          />
          <path
            stroke="#5b3532"
            strokeWidth="6"
            strokeLinecap="round"
            d="M279 122h34"
          />
          <path fill="#bc7956" d="M283 136h27l-2 16h-23Z" />
          <path fill="#f6bd97" d="M283 154l4-13q5-5 6 3l12 1q7 3 2 12l-15 7Z" />
          <path
            fill="none"
            stroke="#b37b64"
            strokeWidth="2"
            d="M293 112q-9-8 0-17m9 15q-6-5 0-11"
          />
        </g>
        <g transform="translate(225 83) rotate(2) scale(.75)">
          <Portrait turned />
        </g>
        <path
          fill="#92344a"
          d="M189 147Q190 128 214 119L225 131 235 119Q257 121 260 148L252 174 262 220H187L198 172Z"
        />
        <path fill="#fff4e1" d="M214 119l11 12 10-12-5 57Z" />
        <path
          fill="#b75565"
          d="M214 119l-13 18 14 4-4 7 19 28Zm21 0 12 14-7 6 4 7-14 30Z"
        />
        <path
          stroke="#48222e"
          fill="none"
          strokeWidth="5"
          d="M157 191q33-114 49-1"
        />
        <rect
          x="144"
          y="184"
          width="66"
          height="54"
          rx="6"
          fill="#693b35"
          transform="rotate(8 177 211)"
        />
        <path stroke="#c28b6a" strokeWidth="3" d="M151 191l55 8m-50 6 40 6" />
        <path
          stroke="#79233c"
          strokeWidth="21"
          strokeLinecap="round"
          fill="none"
          d="M200 141l-9 39 22 26"
        />
        <path fill="#f6bd97" d="M206 213l13-14q21 13 12 18l-11-3q4 13-14-1Z" />
      </g>
    </svg>
  );
}

export function RobotHandoff() {
  return (
    <svg
      viewBox="0 0 480 360"
      role="img"
      aria-label="Rachel passing a small robot assistant to a colleague"
    >
      <circle cx="240" cy="177" r="143" fill="#f3e5d2" />
      <g transform="translate(119 118) rotate(9) scale(.94)">
        <Portrait turned />
      </g>
      <path
        fill="#8c3049"
        d="M65 274l3-69q2-35 30-41l21 14 6-13q26 8 28 40l6 69Z"
      />
      <path fill="#fff1d3" d="M98 164l21 14 6-13 14 67Z" />
      <path fill="#b55766" d="M98 164l-18 17 20 4-5 11 44 36Z" />
      <path fill="#bc8060" d="M349 137v40l16 23 12-31-4-35Z" />
      <path fill="#bc8060" d="M327 102h70l-9 39q-36 43-58 5l-3-12-7-2 7-10Z" />
      <path
        fill="#513336"
        d="M324 109q-17-31 16-36 28-17 53 3 26 19-4 67l-10-3q5-17-8-12l-4-23q-29 10-43 4Z"
      />
      <circle cx="342" cy="122" r="3" fill="#42242c" />
      <path
        d="M334 142q9 4 14-4"
        stroke="#592536"
        strokeWidth="2"
        fill="none"
      />
      <path
        fill="#647b72"
        d="M320 274l6-70q3-28 23-36l13 17 14-18q34 9 36 45l3 62Z"
      />
      <path fill="#f6e2c7" d="M349 168l13 17 14-18-15 41Z" />
      <g className="offering">
        <path
          stroke="#74223c"
          strokeWidth="26"
          fill="none"
          strokeLinecap="round"
          d="M96 204l26 52 53-14"
        />
        <path
          fill="#f6bd97"
          d="M177 232l10-12q5-4 5 5l-1 5h35q5 6-8 12l-38 9Z"
        />
      </g>
      <g className="receiving">
        <path
          stroke="#49665e"
          strokeWidth="26"
          fill="none"
          strokeLinecap="round"
          d="M383 208l-25 48-53-14"
        />
        <path
          fill="#bc8060"
          d="M303 232l-10-12q-5-4-5 5l1 5h-35q-5 6 8 12l38 9Z"
        />
      </g>
      <g className="assistant-bot" stroke="#602d3c" strokeWidth="3">
        <path d="M240 143v17" />
        <circle cx="240" cy="140" r="5" fill="#e7ab55" />
        <rect x="220" y="194" width="40" height="35" rx="10" fill="#fff6e2" />
        <path
          strokeLinecap="round"
          strokeWidth="8"
          d="M216 205l-4 10m52-10 4 10"
        />
        <rect x="208" y="157" width="64" height="42" rx="15" fill="#fff6e2" />
        <rect x="215" y="165" width="50" height="26" rx="11" fill="#55313b" />
        <path
          d="M227 176v5m26-5v5m-18 0q5 5 10 0"
          fill="none"
          stroke="#ffe1a3"
          strokeLinecap="round"
        />
        <circle cx="240" cy="213" r="5" fill="#c95348" stroke="none" />
      </g>
    </svg>
  );
}
