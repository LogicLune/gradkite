import { useId, useRef, useLayoutEffect, useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  ChartColumn,
  ChartSpline,
  Network,
  GitFork,
  ListChecks,
  Settings2,
  SlidersHorizontal,
  Target,
  Database,
  Globe,
  Server,
  Route,
  CloudUpload,
  PanelsTopLeft,
  ChevronRight,
  TerminalSquare,
  Braces,
  Monitor,
  CheckCheck,
  FileText,
} from "lucide-react";
import { commands } from "./catalog.mjs";

function Tea() {
  return (
    <svg className="teaArt" viewBox="0 0 324 230" aria-hidden="true">
      <defs>
        <linearGradient id="sleeve" x2="0.95" y2="0.45">
          <stop stopColor="#ffca72" />
          <stop offset="1" stopColor="#fa8441" />
        </linearGradient>
        <linearGradient id="cup">
          <stop stopColor="#fffdf9" />
          <stop offset=".68" stopColor="#fff6e5" />
          <stop offset="1" stopColor="#f2cdad" />
        </linearGradient>
        <linearGradient id="top">
          <stop stopColor="#665187" />
          <stop offset="1" stopColor="#34275b" />
        </linearGradient>
      </defs>
      <path
        d="M28 160Q5 112 65 87Q83 8 175 40Q274 15 277 113Q339 143 277 194H65Z"
        fill="#e5dcff"
      />
      <ellipse cx="162" cy="195" rx="137" ry="10" fill="#d7c9fb" />
      <path
        d="M82 187Q34 179 36 125Q81 140 82 187M73 178Q46 123 86 96Q98 126 73 178"
        fill="#48b993"
      />
      <path
        d="M52 147L88 194M74 172L79 121"
        fill="none"
        stroke="#258077"
        strokeWidth="2"
      />
      <g transform="rotate(9 217 126)">
        <path
          d="M169 71l8 5 8-5 9 5 8-5 9 5 8-5 9 5 8-5 9 5 9-5v112l-8-5-8 5-9-5-8 5-9-5-8 5-9-5-8 5-9-5-9 5z"
          fill="#fff"
        />
        <path
          d="M183 93H234M183 105H209M183 116H237M183 126H218"
          stroke="#cfc1f0"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M183 138H237"
          stroke="#b4a2df"
          strokeWidth="2"
          strokeDasharray="3 3"
        />
        <text
          x="230"
          y="165"
          textAnchor="end"
          fill="#633ce1"
          fontWeight="850"
          fontSize="22"
        >
          24
        </text>
      </g>
      <g
        className="steam"
        fill="none"
        stroke="#af91ee"
        strokeWidth="4"
        strokeLinecap="round"
      >
        <path d="M115 48q-11-11 1-22M132 45q-10-9 1-18t1-16M149 48q-8-9 2-18" />
      </g>
      <path d="M76 73H184L169 187Q168 198 130 198T91 187Z" fill="url(#cup)" />
      <path
        d="M80 104Q130 112 180 104L173 159Q132 169 87 159Z"
        fill="url(#sleeve)"
      />
      <circle cx="130" cy="135" r="20" fill="#fff8ea" />
      <path d="M119 146Q110 126 141 121Q145 149 119 146" fill="#308b70" />
      <path d="M116 149L134 130" stroke="#fff" strokeWidth="2.5" />
      <path d="M73 70l6-12q1-7 50-7t51 7l5 12" fill="url(#top)" />
      <rect x="68" y="66" width="122" height="14" rx="5" fill="url(#top)" />
      <path
        d="M85 60l36-2"
        stroke="#957bc9"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <g fill="#a188ef">
        <path d="M47 65l4 10 11 3-11 4-4 11-4-11-11-4 11-3zM270 142l4 11 11 3-11 4-4 11-4-11-11-4 11-3z" />
        <circle cx="272" cy="76" r="4" />
        <circle cx="72" cy="38" r="3" />
      </g>
      <g fill="#ffac43">
        <path d="M237 26l5 12 12 4-12 5-5 12-5-12-12-5 12-4z" />
        <circle cx="26" cy="112" r="4" />
      </g>
    </svg>
  );
}
const illustrations = [
  FileText,
  ChartColumn,
  ChartSpline,
  Network,
  GitFork,
  ListChecks,
  Settings2,
  SlidersHorizontal,
  Target,
  Database,
  Globe,
  Server,
  Route,
  CloudUpload,
  PanelsTopLeft,
];
// Small visual proofs for terms where a number or a selection can be shown directly.
const series = {
  Mean: [2, 4, 9],
  Median: [2, 4, 9],
  Mode: [2, 4, 4, 9],
  Range: [2, 4, 9],
  Variance: [2, 4, 6],
  Outlier: [4, 5, 6, 90],
  Dataset: [16, 21, 24, 17, 29, 33, 36],
};
const fractions = {
  Accuracy: [18, 20],
  Precision: [8, 10],
  Recall: [8, 16],
  "ROC-AUC": [9, 10],
  "Logistic regression": [1, 2],
  "Class imbalance": [99, 100],
  KNN: [3, 5],
  "Random forest": [2, 3],
};
function Diagram({ term, Icon }) {
  const values = series[term];
  if (values)
    return (
      <div className="miniBars">
        {values.map((v, i) => (
          <div
            key={i}
            style={{
              height: Math.max(6, (v / Math.max(...values)) * 75) + "%",
              animationDelay: 0.14 + i * 0.075 + "s",
              background:
                (term === "Median" && i === 1) ||
                (term === "Mode" && v === 4) ||
                (term === "Outlier" && v === 90)
                  ? "#f9913e"
                  : undefined,
            }}
          >
            <b>{v}</b>
          </div>
        ))}
        {term === "Mean" && (
          <span style={{ bottom: (5 / 9) * 75 + "%" }}>5</span>
        )}
      </div>
    );
  const parts = fractions[term];
  if (parts) {
    const [count, total] = parts;
    return (
      <div
        className="miniRatio"
        style={{
          gridTemplateColumns:
            "repeat(" +
            (total === 100 || total === 20
              ? 10
              : total === 16
                ? 8
                : Math.min(total, 5)) +
            ",1fr)",
        }}
      >
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            style={{
              background:
                i < count
                  ? term === "KNN"
                    ? "#da455d"
                    : "#6943ea"
                  : term === "KNN"
                    ? "#3688ce"
                    : "#cec7e8",
              animationDelay: 0.2 + (i / total) * 0.68 + "s",
            }}
          />
        ))}
      </div>
    );
  }
  if (
    [
      "Table",
      "Structured data",
      "Primary key",
      "SELECT",
      "WHERE",
      "ORDER BY",
      "CSV",
    ].includes(term)
  ) {
    const rows =
      term === "Structured data"
        ? [
            ["Item", "Count", "Price"],
            ["Tea", 24, 30],
          ]
        : term === "CSV"
          ? [
              ["Item", "Qty", ""],
              ["Tea", 24, ""],
            ]
          : [
              ["ID", "Item", "Qty"],
              ["17", "Tea", 3],
              ["18", "Milk", 1],
              ["19", "Oats", 2],
            ];
    if (term === "ORDER BY") rows.push(rows.splice(2, 1)[0]);
    return (
      <div className="miniTable">
        {rows.map((r, i) =>
          r.map((v, j) => (
            <span
              key={r[0] + j}
              className={
                (term === "Primary key" && j === 0) ||
                (term === "SELECT" && j === 2) ||
                (term === "WHERE" && i && r[2] >= 2) ||
                (term === "ORDER BY" && j === 2)
                  ? "markedCell"
                  : ""
              }
              style={{ animationDelay: 0.1 + i * 0.11 + j * 0.04 + "s" }}
            >
              {v}
            </span>
          )),
        )}
      </div>
    );
  }
  if (
    [
      "API",
      "REST API",
      "Client / Server",
      "Request / Response",
      "HTTP methods",
      "Status code",
      "DNS",
      "Backend",
      "Endpoint",
      "FastAPI",
      "CORS",
      "Request body",
      "Query parameter",
      "Path parameter",
      "Middleware",
      "Validation",
      "Deployment",
      "Uvicorn",
      "Database",
    ].includes(term)
  )
    return (
      <div className="exchange">
        <Monitor />
        <span />
        <Server />
      </div>
    );
  return (
    <div className="glyph">
      <Icon size={35} />
    </div>
  );
}
function Knowledge({ id, item, index, lesson, change }) {
  const Icon = illustrations[id - 75];
  return (
    <div className="knowledge">
      <div className="studyArt" aria-hidden="true">
        {id === 75 && index === 0 ? (
          <Tea />
        ) : (
          <div key={item.name} className="mapArt">
            <div className="mapInput">{item.input}</div>
            <div className="connector" />
            <Diagram term={item.name} Icon={Icon} />
            <div className="connector" />
            <div className="mapOutput">{item.result}</div>
          </div>
        )}
      </div>
      <div className="definition">
        <div key={item.v} className="reveal">
          <h2>{item.name}</h2>
          <p>{item.meaning}</p>
          {index === 0 && id === 75 && (
            <div className="worked">
              <span>{item.input}</span>
              <ArrowRight />
              <strong>{item.result}</strong>
            </div>
          )}
        </div>
        <div className="stepper">
          <button
            className="icon"
            aria-label="Previous term"
            disabled={index === 0}
            onClick={() => change(index - 1)}
          >
            <ArrowLeft />
          </button>
          <button
            className="textBtn"
            disabled={index === lesson.items.length - 1}
            onClick={() => change(index + 1)}
          >
            Next term <ArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
}
export function WordList({ L, I, pick }) {
  return (
    <div className="words">
      {L.items.map((t, j) => (
        <button aria-pressed={j === I} key={t.name} onClick={() => pick(j)}>
          <div>
            <b>{t.name}</b>
            <span>{t.meaning}</span>
          </div>
          <ChevronRight />
        </button>
      ))}
    </div>
  );
}
export function Terminal({ id, change, pick, I }) {
  const promptID = useId(),
    [input, setInput] = useState(""),
    [answer, setAnswer] = useState(null);
  return (
    <form
      className="prompt"
      onSubmit={(e) => {
        e.preventDefault();
        const entry = commands.find((t) => t.example === input.trim());
        setAnswer(entry || false);
        if (entry?.id === id) change(entry.index);
      }}
    >
      <label htmlFor={promptID}>
        Practice terminal{" "}
        <small>Simulation only · Each command starts fresh</small>
      </label>
      <div>
        <b>$</b>
        <input
          required
          id={promptID}
          placeholder="Type a command from the course"
          autoComplete="off"
          spellCheck="false"
          autoCapitalize="none"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setAnswer(null);
          }}
        />
        <button className="primary">
          Run <ArrowRight />
        </button>
      </div>
      {answer !== null && (answer?.id !== id || answer.index === I) && (
        <div role="status">
          {answer ? (
            <>
              <pre>{answer.result}</pre>
              <p>{answer.meaning}</p>
              {answer.id !== id && (
                <button
                  className="textBtn"
                  type="button"
                  onClick={() => pick(answer)}
                >
                  Open this lesson <ArrowRight />
                </button>
              )}
            </>
          ) : (
            <p>
              Try an exact command from the course, including spaces. Leave out
              the $ prompt.
            </p>
          )}
        </div>
      )}
    </form>
  );
}
function Preview({ item }) {
  const el = useRef(null);
  useLayoutEffect(() => {
    const shadow =
      el.current.shadowRoot || el.current.attachShadow({ mode: "open" });
    // Only the fixed examples bundled in frontend.mjs are rendered here.
    shadow.innerHTML =
      '<style>:host{display:grid;align-content:center;padding:20px 4px;min-height:165px;text-align:center;overflow:auto}p,h1,h2{margin:.4em 0}small{color:#63607d}input,button{font:inherit;padding:7px 10px;border-radius:7px;border:1px solid #ada9cb;max-width:90%;justify-self:center}button{color:#fff;background:#6741df}.mug{width:59px;height:49px;border-radius:3px 3px 14px 14px;background:#ffa14c;position:relative;margin:auto}.mug:after{content:"";position:absolute;border:7px solid #ffa14c;right:-15px;top:6px;border-radius:50%;height:17px;width:15px}.card,.shelf{margin:auto}.shelf{width:100%}span{display:inline-block;background:#eeebff;padding:6px;border-radius:5px;font-size:13px;margin:1px;font-weight:650}</style>' +
      item.preview;
  }, [item]);
  return (
    <div className="liveWeb">
      <div className="browserWindow">
        <small>
          <i />
          <i />
          <i />
          Preview
        </small>
        <div className="frame" inert={true} ref={el} key={item.v} />
      </div>
      <div className="output reveal" key={item.v}>
        <b>{item.result}</b>
        <pre>{item.example}</pre>
      </div>
    </div>
  );
}
function Matrix({ data }) {
  const rows = Array.isArray(data[0]) ? data : [data];
  return (
    <div className="arrayBox">
      <div
        className="tensor"
        style={{
          gridTemplateColumns:
            "repeat(" + rows[0].length + ", minmax(20px, 56px))",
        }}
      >
        {rows.flat().map((v, i) => (
          <span
            key={i}
            style={{
              animationDelay: i * 35 + "ms",
              background: v === 0 ? "#f1eff9" : v < 0 ? "#ffe7d3" : "#e1d8ff",
            }}
          >
            {v}
          </span>
        ))}
      </div>
    </div>
  );
}
function Rows({ data, id }) {
  const titles =
    id === 143
      ? ["Buyer", "Units"]
      : ["ID", "Buyer", id === 144 ? "City" : "Qty"];
  return (
    <table className="sql">
      <thead>
        <tr>
          {titles.map((t) => (
            <th key={t}>{t}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.length ? (
          data.map((r, i) => (
            <tr key={r.join()} style={{ animationDelay: i * 50 + "ms" }}>
              {r.map((v, j) => (
                <td key={titles[j]}>{v ?? "NULL"}</td>
              ))}
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={titles.length}>No matching rows</td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
function Steps({ data }) {
  return (
    <div className="trip">
      {[Monitor, Braces, CheckCheck].map((Icon, i) => (
        <div key={i}>
          <Icon />
          {String(data[i])}
        </div>
      ))}
    </div>
  );
}
const barLabels = {
  48: ["A", "B", "C", "Filled"],
  53: ["A", "B", "C"],
  145: ["A", "B"],
  147: ["Done", "Waiting"],
  148: ["Attempts", "Orders"],
};
export default function Experiment(props) {
  const { id, index, item, lesson: L, Curve, Bars, Pixels } = props;
  const data = item.data;
  switch (L.kind) {
    case "terms":
      return <Knowledge {...props} />;
    case "shell":
      return (
        <div className="tty">
          <div>
            <TerminalSquare />
            Bash <span>Simulated example</span>
          </div>
          <pre key={index}>
            <b>$</b> {item.example}
            {"\n"}
            <span>{item.result}</span>
          </pre>
          <p>{item.meaning}</p>
        </div>
      );
    case "web":
      return <Preview item={item} />;
    default:
      return (
        <>
          <div className="visual">
            {L.kind === "series" && (
              <Curve
                lines={[L.items.map((a) => Number(a.result))]}
                pick={index}
                labels={[L.out + " by " + L.label.toLowerCase()]}
                xlabel={L.items.map((a) => a.v)}
              />
            )}
            {L.kind === "bars" && (
              <Bars
                values={data}
                caption={L.title}
                labels={barLabels[id] || data.map((_, i) => String(i + 1))}
              />
            )}
            {L.kind === "matrix" && <Matrix data={data} key={index} />}
            {L.kind === "table" && <Rows id={id} data={data} />}
            {L.kind === "flow" && <Steps data={data} key={index} />}
            {L.kind === "pixels" && (
              <>
                <Pixels values={data[0]} caption="Original" />
                <ArrowRight />
                <Pixels values={data[1]} caption="Result" />
              </>
            )}
          </div>
          <div className="number">
            <span>{L.out}</span>
            <strong>{item.result}</strong>
          </div>
        </>
      );
  }
}
