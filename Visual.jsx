import Experiment from "./Experiments.jsx";
import React from "react";
import { ArrowRight, Monitor, Server, Braces } from "lucide-react";
import { House } from "./Art.jsx";
export const n = (v) => v.toLocaleString("en-US");
const arr = (k) => Array.from({ length: k }, (_, i) => i),
  col = ["#7054ed", "#159f95", "#f39735", "#df6791", "#427bec"];
const f = (x, k = 1) => Number(x.toFixed(k));
function Price({ lesson, item, change }) {
  const x = (a) => 68 + (a - 500) * 0.184,
    y = (a) => 234 - (a - 100000) * 0.00052;
  const read = (e) => {
    const b = e.currentTarget.getBoundingClientRect();
    change(
      Math.max(
        0,
        Math.min(
          50,
          Math.round((((e.clientX - b.left) * 552) / b.width - 68) / 9.2),
        ),
      ),
    );
  };
  const px = x(item.v),
    py = y(50000 + 150 * item.v);
  return (
    <>
      <div className="chartArea">
        <div className="legend">
          <span>
            <i />
            Sample sales
          </span>
          <span>
            <i />
            Best fit line
          </span>
          <span>
            <i />
            Prediction
          </span>
        </div>
        <svg
          viewBox="0 0 552 289"
          className="chart"
          aria-label="Sale price in thousands of dollars versus house size in square feet. The fitted price increases by $150 per square foot."
          role="img"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            read(e);
          }}
          onPointerMove={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) read(e);
          }}
        >
          {[100, 200, 300, 400, 500].map((a) => (
            <g key={a}>
              <path d={"M68 " + y(a * 1000) + "h460"} className="gridLine" />
              <text textAnchor="end" x="56" y={y(a * 1000) + 4}>
                ${a}k
              </text>
            </g>
          ))}
          {[500, 1000, 1500, 2000, 2500, 3000].map((a) => (
            <g key={a}>
              <path d={"M" + x(a) + " 26v208"} className="gridLine" />
              <text textAnchor="middle" x={x(a)} y="255">
                {n(a)}
              </text>
            </g>
          ))}
          <path
            d="M68 26v208h460"
            stroke="#c6c6d8"
            strokeWidth="1.25"
            fill="none"
          />
          <text x="302" y="283" textAnchor="middle" className="axis">
            House size (sq ft)
          </text>
          <text
            x="-130"
            y="12"
            transform="rotate(-90)"
            textAnchor="middle"
            className="axis vertical"
          >
            Price
          </text>
          {lesson.points.map(([a, b]) => (
            <circle
              key={a}
              cx={x(a)}
              cy={y(b)}
              r="5.9"
              fill="#a99afa"
              stroke="#937fee"
              strokeWidth="1"
            />
          ))}
          <path
            d="M68 221L528 26"
            stroke="#673ff1"
            strokeWidth="3.7"
            strokeLinecap="round"
          />
          <path
            d={"M68 " + py + "H" + px + "V234"}
            stroke="#ef8642"
            strokeDasharray="5 5"
            fill="none"
            strokeWidth="1.9"
          />
          <g transform={"translate(" + px + " " + py + ")"}>
            <circle r="16" fill="#ff9037" opacity=".2" />
            <circle r="8.5" fill="#ff8534" stroke="white" strokeWidth="2.8" />
          </g>
        </svg>
      </div>
      <div className="estimate">
        <House v={item.v} />
        <div className="amount">
          <span>{lesson.out}</span>
          <strong>{item.result}</strong>
        </div>
      </div>
    </>
  );
}
function Curve({ lines, pick, labels, xlabel, bounds }) {
  const values = lines.flat(),
    low = bounds?.[0] ?? Math.min(0, ...values),
    high = bounds?.[1] ?? Math.max(...values, 1);
  const x = (i) => 54 + (i * 412) / (lines[0].length - 1),
    y = (v) => 214 - (180 * (v - low)) / (high - low);
  return (
    <div className="plot">
      <div className="legend">
        {labels.map((s, j) => (
          <span key={s}>
            <i
              style={{
                background: col[j],
                width: 10,
                height: 10,
                borderRadius: "50%",
              }}
            />
            {s}
          </span>
        ))}
      </div>
      <svg
        className="curve"
        viewBox="0 0 500 268"
        aria-label={labels.join(", ")}
        role="img"
      >
        {arr(5).map((i) => (
          <g key={i}>
            <path d={"M54 " + (34 + 45 * i) + "h412"} className="gridLine" />
            <text x="42" y={39 + 45 * i} textAnchor="end">
              {f(high - ((high - low) * i) / 4, 2)}
            </text>
          </g>
        ))}
        <path
          d={"M" + x(pick) + " 32V214"}
          stroke="#fc9343"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        {lines.map((line, j) => (
          <g key={j}>
            <polyline
              stroke={col[j]}
              fill="none"
              strokeWidth="3.5"
              points={line.map((a, i) => x(i) + "," + y(a)).join(" ")}
            />
            {line.map((a, i) => (
              <circle
                key={i}
                r={i === pick ? 8 : 4}
                stroke="white"
                strokeWidth="1.5"
                fill={i === pick && lines.length === 1 ? "#ff8a30" : col[j]}
                cx={x(i)}
                cy={y(a)}
              />
            ))}
          </g>
        ))}
        {xlabel.map((v, i) =>
          xlabel.length < 14 || i % 5 === 0 ? (
            <text key={i} x={x(i)} y="236" textAnchor="middle">
              {v}
            </text>
          ) : null,
        )}
      </svg>
    </div>
  );
}
function Bars({
  values,
  labels,
  caption,
  limit = Math.max(...values, 1),
  percent = false,
}) {
  return (
    <div className="bars">
      <b>{caption}</b>
      <div>
        {values.map((v, i) => (
          <div key={i}>
            <div
              style={{ height: (v / limit) * 82 + "%", background: col[i % 5] }}
            >
              <span>{percent ? f(v * 100) + "%" : f(v, 2)}</span>
            </div>
            <small>{labels?.[i] ?? i + 1}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
function Cells({ values, columns, colors, caption }) {
  return (
    <div className="cells">
      <b>{caption}</b>
      <div style={{ gridTemplateColumns: "repeat(" + columns + ",1fr)" }}>
        {values.map((v, i) => (
          <span key={i} style={{ background: colors[i] }}>
            {v}
          </span>
        ))}
      </div>
    </div>
  );
}
function Nodes({ steps, back = false }) {
  return (
    <div
      key={JSON.stringify(steps)}
      className={"nodes " + (back ? "back" : "")}
    >
      {steps.map(([label, val], i) => (
        <React.Fragment key={label}>
          {i > 0 && <ArrowRight />}
          <div>
            <span>{val}</span>
            {label}
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}
function Chart({ lesson: L, item: I, id, index }) {
  const { v, data: d } = I,
    vs = L.items.map((a) => a.v);
  if ([2, 4, 5, 14, 16, 17, 18].includes(id))
    return (
      <Curve
        lines={[L.items.map((a) => parseFloat(a.result.replace("$", "")))]}
        pick={index}
        labels={[
          L.out + (id === 4 ? " (%)" : "") + " by " + L.label.toLowerCase(),
        ]}
        xlabel={vs}
      />
    );
  switch (id) {
    case 1:
      return (
        <Cells
          caption="Training in purple · Test in teal"
          columns={5}
          values={arr(20)}
          colors={arr(20).map((i) => (d.includes(i) ? "#a2e7df" : "#dfd9ff"))}
        />
      );
    case 3:
      return (
        <div className="fruits">
          <b>Closest to 151 g</b>
          <div>
            {[110, 120, 132, 144, 150, 172, 175, 182, 196].map((w, i) => (
              <div className={d.includes(i) ? "voter" : ""} key={w}>
                <i className={i < 4 ? "apple" : ""} />
                {w}
              </div>
            ))}
          </div>
          <span>Red apples · Yellow oranges · Purple boxes vote</span>
        </div>
      );
    case 6:
      return (
        <Bars caption="Orders predicted by each tree" values={d} limit={9} />
      );
    case 7:
      return (
        <svg
          viewBox="0 0 420 275"
          className="clusters"
          role="img"
          aria-label="Delivery stops grouped by color, with a cross at each center"
        >
          {d[0].map(([x, y], i) => {
            const c = d[1][i];
            return (
              <g key={i} stroke={col[c]}>
                <path
                  opacity=".4"
                  strokeDasharray="5 4"
                  d={
                    "M" +
                    x * 42 +
                    " " +
                    y * 30 +
                    "L" +
                    d[2][c][0] * 42 +
                    " " +
                    d[2][c][1] * 30
                  }
                />
                <circle fill={col[c]} cx={x * 42} cy={y * 30} r="8" />
              </g>
            );
          })}
          {d[2].map(([x, y], i) => (
            <path
              key={i}
              d={"M" + (x * 42 - 10) + " " + y * 30 + "h20m-10-10v20"}
              fill="none"
              stroke="#262238"
              strokeWidth="4"
            />
          ))}
        </svg>
      );
    case 8:
      return (
        <Cells
          caption="Actual mail · purple means flagged"
          columns={5}
          values={arr(10).map(
            (i) =>
              ([2, 4, 6, 7, 9].includes(i) ? "Spam " : "Mail ") + (5 + i * 10),
          )}
          colors={arr(10).map((i) => (5 + i * 10 >= v ? "#d5cbff" : "#eff0f5"))}
        />
      );
    case 9:
      return <Bars caption="Accuracy by fold" values={d} percent />;
    case 10:
      return (
        <Nodes
          steps={[
            [L.label, v + " cm"],
            ["Scale", "z"],
            ["Vote", "k = 5"],
          ]}
        />
      );
    case 11:
      return (
        <Curve
          lines={[0, 1].map((k) => L.items.map((a) => a.data[k]))}
          labels={["Training MAE ($k)", "Validation MAE ($k)"]}
          xlabel={vs}
          pick={index}
        />
      );
    case 12:
      return (
        <Cells
          caption={v + " × 4 · " + v * 4 + " values"}
          values={arr(v * 4)}
          columns={4}
          colors={arr(v * 4).map(
            (i) => ["#e4deff", "#c9c1ff", "#aadfda"][Math.floor(i / 4) % 3],
          )}
        />
      );
    case 13:
      return (
        <Nodes
          steps={[
            ["Input", "3"],
            ["Weight", "× " + v],
            ["Bias", "+ 2"],
          ]}
        />
      );
    case 15:
      return (
        <Nodes
          steps={[
            ["Input", v],
            ["Two units", Math.max(0, v - 3) + " + " + Math.max(0, 3 - v)],
            ["Sum", Math.abs(v - 3)],
          ]}
        />
      );
    case 19:
      return (
        <Curve
          lines={[d, d.map(() => 4)]}
          labels={["Weight by update", "Target"]}
          xlabel={arr(7)}
          pick={6}
        />
      );
    case 20:
      return (
        <Cells
          columns={6}
          values={arr(24).map((i) => Math.floor(i / v) + 1)}
          caption="Batch number of each example"
          colors={arr(24).map(
            (i) =>
              ["#dbd5ff", "#ade8df", "#ffd8b1", "#f5c5df"][
                Math.floor(i / v) % 4
              ],
          )}
        />
      );
    case 21:
      return (
        <Bars
          values={d}
          labels={["Cat", "Dog", "Bird"]}
          percent
          caption="Class probabilities"
        />
      );
    case 22:
      return (
        <Cells
          columns={4}
          values={d.map((a) => (a ? f(a, 2) : "×"))}
          colors={d.map((a) => (a ? "#d8ceff" : "#eeeef5"))}
          caption="Activation after dropout"
        />
      );
    case 23:
      return (
        <Bars
          values={d}
          labels={["00", "01", "10", "11"]}
          percent
          caption="Probability the lamp is on"
        />
      );
  }
}
function API({ item: I, id }) {
  const [method, url, body, status, json] = I.data;
  const error = status >= 400;
  return (
    <div className="api">
      <div className="flow" key={I.v}>
        <span>
          <Monitor /> Client
        </span>
        <i />
        <span>
          <Server /> FastAPI
        </span>
        <i />
        <span>
          <Braces /> Response
        </span>
      </div>
      <div className="http">
        <div>
          <small>Request</small>
          <code>
            <b>{method}</b> {url}
          </code>
          {body && <code>{body}</code>}
          {id === 56 && <code>X-Demo: {I.v}</code>}
        </div>
        <div>
          <small>Response</small>
          <code className={error ? "warning" : "success"}>
            {status}{" "}
            {
              {
                200: "OK",
                201: "Created",
                404: "Not Found",
                422: "Validation Error",
                409: "Conflict",
              }[status]
            }
          </code>
          <code>
            {status === 422 ? json.detail[0].msg : JSON.stringify(json)}
          </code>
          {id === 56 && <code>X-Demo: {json.tag}</code>}
        </div>
      </div>
      {id === 33 && (
        <div className="timing">
          {Object.keys(json).map((k) => (
            <div key={k}>
              <span>{k}</span>
              <i style={{ width: json[k] * 6 + "%" }} />
              {json[k]}
            </div>
          ))}
        </div>
      )}
      {id === 34 && <b className="success">Assertion passed</b>}
    </div>
  );
}
function Pixels({ values, caption, crop }) {
  const width = values[0].length;
  return (
    <div className="pixels">
      <div style={{ gridTemplateColumns: "repeat(" + width + ",1fr)" }}>
        {values.flat(1).map((a, i) => (
          <i
            key={i}
            style={{
              background:
                "rgb(" +
                (Array.isArray(a) ? a.join(",") : [a, a, a].join(",")) +
                ")",
            }}
          />
        ))}
        {crop !== undefined && <span style={{ left: crop * 6.25 + "%" }} />}
      </div>
      {caption}
    </div>
  );
}
function Illustration(props) {
  const { id, item, lesson } = props;
  if (lesson.kind === "api") return <API item={item} id={id} />;
  if (lesson.kind)
    return <Experiment {...props} Curve={Curve} Bars={Bars} Pixels={Pixels} />;
  if (id === 0) return <Price {...props} />;
  if (id >= 24 && id < 36) return <API item={item} id={id} />;
  return (
    <>
      <div className="visual">
        {id < 24 ? (
          <Chart {...props} />
        ) : (
          <>
            <Pixels
              values={lesson.before}
              caption="Original"
              crop={id === 38 ? item.v : undefined}
            />
            <ArrowRight />
            <Pixels values={item.data} caption="Result" />
          </>
        )}
      </div>
      <div className="number">
        <span>{lesson.out}</span>
        <strong>{item.result}</strong>
      </div>
    </>
  );
}
export default Illustration;
