import { useState } from "react";
import {
  ArrowUp,
  ArrowRight,
  BookA,
  CodeXml,
  Folder,
  GitBranch,
} from "lucide-react";
import { position } from "./catalog.mjs";
import guides from "./guides.json" with { type: "json" };

// Only paired backticks in the bundled lesson text mark inline code.
// Examples are text, including all markup shown in the HTML lessons.
function Prose({ text }) {
  return text
    .split("`")
    .map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part));
}
function PathExample({ result }) {
  const folders = ["/", "/home", "/home/lea", "/home/lea/lab"];
  return (
    <div
      className="pathExample"
      aria-label="Folder path from the root to your starting folder"
    >
      {folders.map((path, i) => (
        <div className={result === path ? "destination" : ""} key={path}>
          <span>
            <Folder />
            {i ? path.split("/").at(-1) : " /"}
          </span>
          <small>
            {i === 3
              ? result === path
                ? "Start & finish"
                : "Start"
              : result === path
                ? "Finish"
                : ""}
          </small>
        </div>
      ))}
    </div>
  );
}
function PathWalk({ index, result }) {
  const [step, advance] = useState(0);
  const move = ["", "cd /", "cd /home/lea", "cd"][index];
  const actions = index === 0 ? ['echo "$PWD"'] : [move, "pwd"];
  const done = step === actions.length;
  return (
    <div className="pathLab">
      <div className="pathConsole" aria-live="polite">
        <small>Guided simulation · Start in /home/lea/lab</small>
        {actions.slice(0, step).map((action) => (
          <code key={action}>$ {action}</code>
        ))}
        {done ? (
          <pre>{result}</pre>
        ) : (
          step > 0 && (
            <span>
              The move succeeded. Bash normally prints nothing after a
              successful cd.
            </span>
          )
        )}
      </div>
      <button
        className="pathAction"
        onClick={() => advance(done ? 0 : step + 1)}
      >
        {done ? "Start again" : "Run " + actions[step]}
        <ArrowRight />
      </button>
    </div>
  );
}
export default function Concept({ id, L, I, change, showExample, openCode }) {
  const guide = guides[id];
  const shell = L.kind === "shell",
    terms = L.kind === "terms";
  const index = shell ? I : L.items.findIndex((t) => t.v === L.start);
  const item = L.items[index],
    selected = guide.choices?.[I] ?? guide;
  const steps = selected.example.split("\n");
  const caption = terms
    ? item.name
    : L.kind === "web"
      ? "Example " + item.v
      : L.label + " · " + position(L, item);
  return (
    <article className="copy guide" aria-label="Lesson concept">
      <h2>What it means</h2>
      <p className="idea">
        <Prose text={guide.what} />
      </p>
      <h2>Why you need it</h2>
      <p className="purpose">
        <Prose text={guide.why} />
      </p>
      <section className="workedExample" aria-label="Worked example">
        <div className="workedTop">
          <h2>{shell ? "Read the command" : "Step by step"}</h2>
          {shell ? (
            <label className="pickCommand">
              <span className="sr">Choose a command to explain</span>
              <select value={I} onChange={(e) => change(+e.target.value)}>
                {L.items.map((entry, i) => (
                  <option key={entry.v} value={i}>
                    {entry.example}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <button
              className="tryDemo"
              onClick={() => showExample(index)}
              title="Load these settings in the interactive example"
            >
              Show in demo <ArrowUp />
            </button>
          )}
        </div>
        {shell ? (
          <div className="trace" aria-live="polite">
            <div className="commandLine">
              <b aria-hidden="true">$</b> <code>{item.example}</code>
            </div>
            {id === 92 && <PathExample result={item.result} />}
            <div className="simAnswer">
              <small>Simulated result</small>
              <pre>{item.result}</pre>
            </div>
          </div>
        ) : (
          <div className="demoCaption">{caption}</div>
        )}
        {steps.length > 1 ? (
          <ol className="walk">
            {steps.map((s, i) => (
              <li key={i}>
                <Prose text={s} />
              </li>
            ))}
          </ol>
        ) : (
          <p className="singleStep">
            <Prose text={steps[0]} />
          </p>
        )}
      </section>
      <section className="secondWay" aria-label="Alternative method">
        <h2>
          <GitBranch aria-hidden="true" />
          Another way
        </h2>
        <p>
          <Prose text={selected.other} />
        </p>
        {id === 92 && <PathWalk key={I} index={I} result={item.result} />}
      </section>
      {terms && (
        <>
          <h2>Explore the terms</h2>
          <div className="termPicker">
            {L.items.map((t, j) => (
              <button
                key={t.name}
                aria-pressed={I === j}
                onClick={() => showExample(j)}
              >
                {t.name}
              </button>
            ))}
          </div>
        </>
      )}
      <div className="guideActions">
        <button className="textBtn" onClick={openCode}>
          {terms ? <BookA /> : <CodeXml />}
          {terms
            ? "See all definitions"
            : shell
              ? "See the Bash example"
              : L.kind === "web"
                ? "See the code example"
                : "See the Python example"}
          <ArrowRight />
        </button>
      </div>
    </article>
  );
}
