import {
  BookOpen,
  TerminalSquare,
  PanelsTopLeft,
  Database,
  Flame,
} from "lucide-react";
export function Logo() {
  return (
    <svg width="38" height="38" viewBox="0 0 64 64" aria-hidden="true">
      <rect x="1" y="1" width="62" height="62" rx="16" fill="#f3efff" />
      <path
        d="M25 39C17 42 28 51 10 52"
        stroke="#6842ed"
        strokeLinecap="round"
        strokeWidth="3"
        fill="none"
      />
      <path
        d="M23 43 9 25Q8 23 10 22L51 9Q55 8 54 12L40 52Q39 54 37 53Z"
        fill="#6442e9"
      />
      <path d="m23 43 8-11 21-21-13 41-8-20Z" fill="#4222ac" />
      <path d="M9 24 52 10 30 32Z" fill="#937bff" />
      <path d="m23 43 8-11 8 21Z" fill="#805dff" />
      <path
        d="M10 24Q29 29 39 52M24 42 52 11"
        fill="none"
        stroke="#f9f7ff"
        strokeWidth="2.3"
      />
      <circle
        cx="31.1"
        cy="31.9"
        r="4.9"
        fill="#ff943c"
        stroke="white"
        strokeWidth="2"
      />
      <path d="m13 45 10 6.7L12 51Z" fill="#ff973a" />
    </svg>
  );
}
export function Avatar() {
  return (
    <svg width="38" height="38" viewBox="0 0 42 42" aria-hidden="true">
      <circle cx="21" cy="21" r="21" fill="#ffe0a0" />
      <clipPath id="avatar">
        <circle cx="21" cy="21" r="21" />
      </clipPath>
      <g clipPath="url(#avatar)">
        <path d="M4 47q3-16 16-16t17 16" fill="#6652ce" />
        <path d="M16 26v8q5 5 10-1v-7" fill="#cc784c" />
        <path
          d="M12 22Q7 18 8 24q1 4 5 4Q25 38 31 26L32 13 26 8 12 13Z"
          fill="#f4a96e"
        />
        <path
          d="M12 24Q1 16 10 10Q9 4 17 5q6-6 11 0 10-1 6 7-2 4-14 1-5-2-5 7l-1 4Z"
          fill="#282037"
        />
        <g fill="none" stroke="#282037" strokeWidth="1.25">
          <circle cx="19" cy="21" r="4" />
          <circle cx="30" cy="21" r="4" />
          <path d="M23 21h3m-11 0-4-1m10 7q3 3 6 0" />
        </g>
        <path stroke="#24162c" strokeWidth="1.9" d="M20 20v2m10-2v2" />
      </g>
    </svg>
  );
}
export function CourseIcon({ c }) {
  if (c >= 4) {
    const Glyph = [Flame, BookOpen, TerminalSquare, PanelsTopLeft, Database][
      c - 4
    ];
    return (
      <span className={"courseMark mark" + c}>
        <Glyph aria-hidden="true" />
      </span>
    );
  }
  return (
    <svg
      className="courseIcon"
      width="26"
      height="26"
      viewBox="0 0 32 32"
      aria-hidden="true"
    >
      {
        [
          <g key="ml">
            <ellipse
              cx="10"
              cy="19"
              rx="9.7"
              ry="6.9"
              fill="#4eaac7"
              transform="rotate(39 10 19)"
            />
            <ellipse
              cx="20.4"
              cy="13.5"
              rx="12"
              ry="8.9"
              fill="#ffa325"
              transform="rotate(-37 20 13.5)"
            />
            <path
              stroke="#fff"
              strokeWidth="1.5"
              fill="none"
              d="M8 21q8-1 9-7t-2-1 5 5q4-2 5-6"
            />
          </g>,
          <g key="dl" fill="#ee6894" stroke="#da457d" strokeWidth="1.6">
            <path
              fill="none"
              d="M5 9l11-5 11 11-11 12L5 22 16 4v23L5 9l22 6-22 7z"
            />
            {[
              [5, 9],
              [16, 4],
              [27, 15],
              [16, 27],
              [5, 22],
              [16, 15],
            ].map(([x, y]) => (
              <circle
                key={x + ":" + y}
                cx={x}
                cy={y}
                r="3.5"
                stroke="#fff"
                strokeWidth="1"
              />
            ))}
          </g>,
          <g key="api">
            <circle cx="16" cy="16" r="14" fill="#009f90" />
            <path d="M18.5 4.5 7.8 18h7l-1 9.6L24.5 14h-7.6Z" fill="#fff" />
          </g>,
          <g
            key="cv"
            stroke="#3181dd"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          >
            <path d="M4 10V6q0-2 2-2h4m12 0h4q2 0 2 2v4m0 12v4q0 2-2 2h-4M4 22v4q0 2 2 2h4" />
            <path d="M6 16Q16 3 26 16 16 29 6 16Z" fill="#c5e4ff" />
            <circle cx="16" cy="16" r="2.5" fill="#3181dd" />
          </g>,
        ][c]
      }
    </svg>
  );
}
export function House({ v }) {
  const scale = 0.74 + ((v - 500) / 2500) * 0.34;
  return (
    <svg className="house" viewBox="0 0 300 184" aria-hidden="true">
      <defs>
        <linearGradient id="roof" x2=".28" y2="1">
          <stop stopColor="#a592ff" />
          <stop offset="1" stopColor="#6545df" />
        </linearGradient>
        <linearGradient id="front" x2=".1" y2="1">
          <stop stopColor="#fff6dc" />
          <stop offset="1" stopColor="#ffc688" />
        </linearGradient>
        <linearGradient id="leaf" x2=".8" y2=".8">
          <stop stopColor="#bce790" />
          <stop offset="1" stopColor="#52b39a" />
        </linearGradient>
        <linearGradient id="pane" x2="0" y2="1">
          <stop stopColor="#584393" />
          <stop offset="1" stopColor="#a6a3f3" />
        </linearGradient>
        <g id="tree">
          <path d="M-1 0L-3-38H3L2 0" fill="#87628d" />
          <path d="M0-11C-26-11-11-67 0-67S25-11 0-11" fill="url(#leaf)" />
          <path
            d="M0-10v-36m0 20-6-7m6-2 6-7"
            stroke="#458f87"
            fill="none"
            strokeLinecap="round"
            strokeWidth="1.6"
          />
        </g>
        <g id="win">
          <rect
            width="21"
            height="26"
            x="-1"
            y="1"
            fill="#b57673"
            opacity=".45"
          />
          <path
            d="M0 0h20v25H0"
            fill="url(#pane)"
            stroke="#fffaf0"
            strokeWidth="3"
          />
          <path d="M10 0v25M0 10h20" stroke="#fff7eb" strokeWidth="2" />
          <path d="M-3 26h26" stroke="#fff" strokeWidth="3" />
        </g>
        <path
          id="cloud"
          fill="#fff"
          d="M0 12q0-7 9-7C12-6 28-5 31 4q12-1 12 8Z"
        />
      </defs>
      <circle cx="207" cy="46" r="22" fill="#ffd679" />
      <use href="#cloud" x="29" y="43" />
      <use href="#cloud" transform="translate(218 54) scale(1.15)" />
      <use href="#cloud" transform="translate(101 19) scale(.7)" />
      <path
        d="M64 29q4-1 7 4 2-5 7-5m5-8q3 0 5 3 2-4 6-4"
        fill="none"
        stroke="#9781d9"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
      <path
        d="M12 149q26-44 82-19Q171 73 212 120Q257 84 292 149"
        fill="#ded6ff"
      />
      <ellipse cx="150" cy="152" rx="131" ry="13" fill="#d6cef9" />
      <ellipse cx="150" cy="150" rx="122" ry="9" fill="#89d4a8" />
      <use href="#tree" transform="translate(234 149) scale(1.12 1.37)" />
      <use href="#tree" transform="translate(258 149) scale(.95)" />
      <use href="#tree" transform="translate(55 149) scale(1.3 1.45)" />
      <use href="#tree" transform="translate(36 149) scale(.8)" />
      <g
        style={{
          transform:
            "translate(150px,150px) scale(" +
            scale +
            ") translate(-150px,-150px)",
        }}
      >
        <path d="M81 150V92L121 49H222v101" fill="#e59a78" />
        <path d="M170 74h52v76h-52" fill="#efa77b" />
        <path d="M179 66V31h17v35" fill="#e2896c" />
        <path d="M179 66V31h9v35" fill="#ffbd8c" />
        <rect x="176" y="28" width="23" height="6" rx="1" fill="#704756" />
        <path d="M118 43h76l39 51h-78Z" fill="url(#roof)" />
        <path
          d="M155 94h78"
          stroke="#4d32a6"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        {[51, 60, 69, 78, 87].map((y, i) => (
          <path
            key={y}
            d={"M" + (127 + i * 7) + " " + y + "h71"}
            stroke="#5339bd"
            opacity=".32"
            strokeWidth="2"
          />
        ))}
        <path d="M80 150V88l43-44 43 44v62Z" fill="url(#front)" />
        <path d="M80 101l43-46 43 46v-9l-43-46-43 46" fill="#f9b17c" />
        <path
          d="M70 98l53-58 53 58"
          fill="none"
          stroke="#5134aa"
          strokeWidth="10"
          strokeLinejoin="round"
        />
        <path
          d="M69 95l54-58 54 58"
          fill="none"
          stroke="#7958ea"
          strokeWidth="8"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <circle
          cx="123"
          cy="78"
          r="10"
          fill="url(#pane)"
          stroke="#fff"
          strokeWidth="3"
        />
        <path d="M123 68v20m-10-10h20" stroke="white" strokeWidth="2" />
        <use href="#win" x="91" y="106" />
        <use href="#win" x="185" y="106" />
        <path
          d="M125 149v-42q12-11 24 0v42"
          fill="#6741c1"
          stroke="#fff6d9"
          strokeWidth="4"
        />
        <path d="M130 141v-31q7-6 14 0v31" fill="#7952d4" />
        <circle cx="143" cy="126" r="2.4" fill="#ffe374" />
        <path d="M77 148h147" stroke="#c98169" strokeWidth="4" />
        <path d="M121 148h32l16 15h-55" fill="#f7edda" />
        <path d="M120 149h34m-36 4h40" stroke="#b4a0ce" strokeWidth="3" />
      </g>
      {[57, 71, 85, 97, 211, 225, 241].map((x, i) => (
        <circle
          key={x}
          cx={x}
          cy={145 + (i % 2) * 2}
          r={[11, 14, 11, 8, 9, 14, 9][i]}
          fill={i % 2 ? "#65be85" : "url(#leaf)"}
        />
      ))}
      <path
        d="M19 155H103m86 0h91"
        stroke="#6ba795"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
