import {
  useId,
  useCallback,
  useState,
  useRef,
  useEffect,
  useLayoutEffect,
} from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  Check,
  Clock3,
  BookOpen,
  Bookmark,
  Search,
  FlaskConical,
  Play,
  Pause,
  RotateCcw,
  Maximize2,
  Lightbulb,
  CodeXml,
  Copy,
  Menu,
  X,
  ChartNoAxesColumn,
  CheckCheck,
  Target,
} from "lucide-react";
import { Logo, CourseIcon, Avatar } from "./Art.jsx";
import { Drill } from "./Drill.jsx";
import Illustration from "./Visual.jsx";
import {
  lessons,
  courses,
  course,
  paths,
  order,
  sequence,
  number,
  before,
  after,
  terms,
  commands,
  position,
  sample,
} from "./catalog.mjs";
import { Terminal, WordList } from "./Experiments.jsx";
import { Library, BookA } from "lucide-react";
const libraries = [
  "scikit-learn",
  "torch",
  "fastapi httpx2 scikit-learn",
  "numpy opencv-python-headless",
  "torch",
  "",
  "",
  "",
  "fastapi httpx2",
];
const array = (k) => Array.from({ length: k }, (_, i) => i);
const key = "gradkite-1";
let blocked = false,
  initial = {
    last: sequence[0],
    saved: [],
    done: [],
    values: {},
    recent: paths.map((p) => p[0]),
    choices: {},
    hits: [],
    tabs: {},
  };
try {
  const a = JSON.parse(localStorage.getItem(key));
  if (Array.isArray(a?.recent) && Array.isArray(a.saved) && lessons[a.last])
    initial = {
      ...initial,
      ...a,
      recent: paths.map((path, i) =>
        path.includes(a.recent[i]) ? a.recent[i] : path[0],
      ),
    };
} catch {
  blocked = true;
}
function read() {
  const [, section, num] =
    location.hash.match(/^#(learn|practice|saved)\/(\d+)$/) || [];
  return [
    section && lessons[num] ? section : "learn",
    Number(lessons[num] ? num : initial.last),
  ];
}
const toggle = (a, v) => (a.includes(v) ? a.filter((x) => x !== v) : [...a, v]);
const union = (a, v) => (a.includes(v) ? a : [...a, v]);
function Dialog({ close, cls, title, children }) {
  const box = useRef();
  useLayoutEffect(() => {
    let el = box.current;
    el.showModal();
    el.querySelector(".find")?.focus();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={box}
      className={cls}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === box.current) close();
      }}
    >
      <div>
        <div className="dialogHead">
          <h2>{title}</h2>
          <button className="icon" aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
function Outline({ id, S, go, showAll }) {
  const c = course(id),
    rows = paths[c],
    count = rows.filter((i) => S.done.includes(i)).length;
  return (
    <>
      <div className="railTop">
        <h2 className="kicker">Courses</h2>
        <button className="allPaths" onClick={showAll}>
          <Library />
          Overview
        </button>
      </div>
      <div className="courses">
        {order.map((i) => (
          <button
            key={courses[i]}
            className={i === c ? "active" : ""}
            aria-pressed={i === c}
            onClick={() => go(S.recent[i])}
          >
            <CourseIcon c={i} />
            {courses[i]}
            {i === c && <ChevronRight />}
          </button>
        ))}
      </div>
      <div className="rule" />
      <div className="between">
        <h2 className="kicker">{courses[c]}</h2>
        <span className="count">
          {count} / {rows.length}
        </span>
      </div>
      <div className="track">
        <i style={{ width: (count / rows.length) * 100 + "%" }} />
      </div>
      <div className="outline">
        {rows.map((i) => (
          <button
            key={i}
            className={i === id ? "active" : ""}
            aria-current={i === id ? "step" : undefined}
            onClick={() => go(i)}
          >
            <span className={"spot " + (S.done.includes(i) ? "tick" : "")}>
              {S.done.includes(i) ? (
                <Check size={12} aria-label="Completed" />
              ) : i === id ? (
                <Play fill="currentColor" size={9} />
              ) : null}
            </span>
            {lessons[i].title}
          </button>
        ))}
      </div>
    </>
  );
}
function Demo({ id, I, change, full, toggleFull }) {
  const lever = useId();
  const L = lessons[id],
    [play, setPlay] = useState(false),
    item = L.items[I],
    end = L.items.length - 1;
  useEffect(() => {
    if (!play) return;
    const timer = setTimeout(
      () => {
        if (I === end) {
          setPlay(false);
          return;
        }
        change(I + 1);
      },
      L.kind === "terms" || L.kind === "shell"
        ? 6300
        : L.kind === "web"
          ? 3500
          : Math.max(155, Math.min(1650, 7300 / end)),
    );
    return () => clearTimeout(timer);
  }, [play, I, end, change, L.kind]);
  useEffect(() => {
    const stop = () => {
      if (document.hidden) setPlay(false);
    };
    document.addEventListener("visibilitychange", stop);
    return () => document.removeEventListener("visibilitychange", stop);
  }, []);
  const move = (i) => {
    setPlay(false);
    change(i);
  };
  return (
    <section
      className={
        "demo " + (id === 0 ? "priceDemo" : L.kind ? "lab-" + L.kind : "")
      }
      aria-label="Interactive example"
    >
      <div className="demoTop">
        <Illustration id={id} index={I} lesson={L} item={item} change={move} />
      </div>
      <div className="sliders">
        <button
          className="play"
          title={play ? "Pause animation" : "Play animation"}
          aria-label={play ? "Pause animation" : "Play animation"}
          onClick={() => {
            if (I === end) change(0);
            setPlay(!play);
          }}
        >
          {play ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
        </button>
        <div className="range">
          <div className="between">
            <label htmlFor={lever}>{L.label}</label>
            <output htmlFor={lever}>{position(L, item)}</output>
          </div>
          <input
            id={lever}
            type="range"
            min="0"
            max={end}
            step="1"
            value={I}
            aria-valuetext={position(L, item)}
            style={{ "--progress": (100 * I) / end + "%" }}
            onChange={(e) => move(+e.target.value)}
          />
        </div>
        <div className="tools">
          <button
            className="icon"
            title="Reset example"
            aria-label="Reset example"
            onClick={() => move(L.items.findIndex((x) => x.v === L.start))}
          >
            <RotateCcw />
          </button>
          {!full && (
            <button
              className="icon"
              title="Expand example"
              aria-label="Expand example"
              onClick={toggleFull}
            >
              <Maximize2 />
            </button>
          )}
        </div>
      </div>
      <span className="sr" aria-live={play ? "off" : "polite"}>
        {item.result}
      </span>
    </section>
  );
}
function Code({ L, item, c, change, I }) {
  const [notice, notify] = useState(null),
    pre = useRef();
  const code = sample(L, item);
  const status = notice?.code === code ? notice.text : "";
  const set = (text) => notify({ code, text });
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      set("Copied");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(pre.current);
      getSelection().removeAllRanges();
      getSelection().addRange(range);
      set("Selected · press Ctrl+C");
    }
  }

  useEffect(() => {
    if (notice) {
      let t = setTimeout(() => notify(null), 3300);
      return () => clearTimeout(t);
    }
  }, [notice]);
  return (
    <div className="copy">
      <p>
        {L.kind === "shell"
          ? "These are simulated Bash commands. Practice here to keep your own files untouched."
          : L.kind === "web"
            ? "Change the example to compare the source with the preview."
            : "Each result was calculated in Python and saved for offline use."}
      </p>
      <label className="exampleSetting">
        {L.label}
        <select value={I} onChange={(e) => change(+e.target.value)}>
          {L.items.map((a, j) => (
            <option key={a.v} value={j}>
              {L.kind === "shell" ? a.name : position(L, a)}
            </option>
          ))}
        </select>
      </label>
      <div className="code">
        <div className="between">
          <span>{L.language || "Python"}</span>
          <button onClick={copy}>
            {status ? <Check /> : <Copy />}
            {status || "Copy code"}
          </button>
        </div>
        <pre ref={pre} tabIndex="0">
          <code>
            {code
              .split(
                /("[^"\n]*"|\b(?:from|import|as|def|for|in|return|if|class|with|async|await|raise|assert|else)\b|\b\d+(?:\.\d+)?\b)/g,
              )
              .map((v, i) =>
                i % 2 ? (
                  <span
                    key={i}
                    className={
                      v[0] === '"' ? "str" : /^\d/.test(v) ? "num" : "kw"
                    }
                  >
                    {v}
                  </span>
                ) : (
                  v
                ),
              )}
          </code>
        </pre>
        <div className="response">
          Output<pre>{item.result}</pre>
        </div>
      </div>
      <h2>How it works</h2>
      <ol>
        {(L.kind === "web"
          ? [L.idea, item.result, L.why]
          : L.kind === "shell"
            ? [L.idea, item.meaning, L.steps[2]]
            : L.steps
        ).map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ol>
      {!L.language && (
        <details>
          <summary>New to Python?</summary>
          <p>
            Read from the top. <b>import</b> brings in tools. The equals sign
            stores a value under a name. Square brackets hold a list or pick an
            item, starting at index zero. Parentheses call a function. A dot
            selects something a tool can do. Indented lines belong to the line
            above. <b>print</b> shows the result.
          </p>
          <p>
            To try edits on your computer, use a separate Python environment
            with <b>{libraries[c]}</b>. Save the example as <b>lesson.py</b> and
            run <b>python lesson.py</b> there. The included app needs no setup.
          </p>
        </details>
      )}
    </div>
  );
}
function Practice({ S, id, I, patch, next, learn }) {
  const L = lessons[id],
    ok = S.hits.includes(id),
    v = L.items[I].v,
    choice = S.choices[id],
    ans = (id * 7 + 1 + Math.floor(id / 5)) % 3,
    done = choice === ans;
  const choose = (j) =>
    patch({
      choices: { ...S.choices, [id]: j },
      ...(j === ans ? { done: union(S.done, id) } : {}),
    });
  return (
    <div className="practice">
      {!ok ? (
        <div className="between">
          <p>
            {L.kind === "shell"
              ? "Type the matching command or select it with the slider."
              : L.kind === "terms"
                ? "Select the term that matches the clue."
                : "Set the slider to match the goal, then check your result."}
          </p>
          <button
            className="primary"
            onClick={() =>
              patch(
                v === L.goal ? { hits: union(S.hits, id) } : { attempt: id },
              )
            }
          >
            Check result <Check />
          </button>
        </div>
      ) : (
        <>
          <div className="success">
            <CheckCheck /> Goal reached at{" "}
            {position(
              L,
              L.items.find((a) => a.v === L.goal),
            )}
          </div>
          <h2>{L.question}</h2>
          {array(3).map((j) => (
            <button
              key={j}
              aria-pressed={choice === j}
              className={
                "answer " + (choice === j ? (j === ans ? "yes" : "no") : "")
              }
              onClick={() => choose(j)}
              disabled={done}
            >
              <span>{"ABC"[j]}</span>
              {L.answers[(j - ans + 3) % 3]}
              {choice === j && (j === ans ? <Check /> : <X />)}
            </button>
          ))}
          {choice != null && (
            <p role="status">
              <b>{done ? "Correct. " : "Try again. "}</b>
              {L.reason}
            </p>
          )}
        </>
      )}
      {!ok && S.attempt === id && (
        <p className="hint" role="status">
          {L.kind === "terms" || L.kind === "shell" || L.kind === "web" ? (
            v < L.goal ? (
              "Try a later example."
            ) : (
              "Try an earlier example."
            )
          ) : (
            <>
              Try a {v < L.goal ? "higher" : "lower"} setting. {L.steps[1]}
            </>
          )}
        </p>
      )}
      {done && <Drill {...{ S, id, patch, L }} />}
      {done && (
        <button
          className="textBtn retry"
          onClick={() => {
            patch({
              hits: S.hits.filter((i) => i !== id),
              values: {
                ...S.values,
                [id]: L.items.findIndex((x) => x.v === L.start),
              },
              choices: { ...S.choices, [id]: null },
              score: { ...S.score, [id]: null },
              drafts: { ...S.drafts, [id]: "" },
              attempt: null,
            });
            window.scrollTo(0, 0);
          }}
        >
          <RotateCcw />
          Try again
        </button>
      )}
      <div className="between bottom">
        <button className="textBtn" onClick={learn}>
          <BookOpen />
          Review lesson
        </button>
        {done && (
          <button className="primary" onClick={next}>
            {after(id) === undefined ? "View progress" : "Next lesson"}
            <ArrowRight />
          </button>
        )}
      </div>
    </div>
  );
}
function App() {
  const [[mode, id], route] = useState(read),
    [S, update] = useState(initial),
    [offline, warn] = useState(blocked),
    [modal, show] = useState(""),
    [q, query] = useState(""),
    [full, expand] = useState(false);
  const c = course(id),
    L = lessons[id],
    saved = S.saved.includes(id),
    practice = mode === "practice",
    tab = S.tabs[id] || "concept",
    I = S.values[id] ?? L.items.findIndex((a) => a.v === L.start),
    item = L.items[I],
    isSaved = mode === "saved";
  const patch = (o) => update((s) => ({ ...s, ...o })),
    opener = useRef(),
    positions = useRef({}),
    tabs = useRef();
  const close = () => {
    show("");
    query("");
    expand(false);
    requestAnimationFrame(
      () =>
        opener.current?.isConnected &&
        opener.current.focus({ preventScroll: true }),
    );
  };
  const launch = useCallback((t) => {
    if (!document.querySelector("dialog[open]"))
      opener.current = document.activeElement;
    if (t === "full") expand(true);
    else show(t);
  }, []);
  const go = (i, section = practice ? "practice" : "learn") => {
    const hash = "#" + section + "/" + i;
    show("");
    expand(false);
    query("");
    if (hash === location.hash) {
      window.scrollTo(0, 0);
      document.querySelector("h1")?.focus({ preventScroll: true });
      return;
    }
    positions.current[location.hash] = window.scrollY;
    location.hash = hash;
  };
  useLayoutEffect(() => {
    if (!/^#(learn|practice|saved)\/(\d+)$/.test(location.hash))
      history.replaceState(null, "", "#" + mode + "/" + id);
    history.scrollRestoration = "manual";
    const change = () => {
      show("");
      expand(false);
      query("");
      route(read());
    };
    const keys = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (!document.querySelector("dialog[open]")) launch("search");
      }
    };
    addEventListener("hashchange", change);
    addEventListener("keydown", keys);
    return () => {
      removeEventListener("hashchange", change);
      removeEventListener("keydown", keys);
    };
  }, [mode, id, launch]);
  useLayoutEffect(() => {
    update((prev) => {
      const recent = [...prev.recent];
      recent[c] = id;
      return { ...prev, last: id, recent, attempt: null };
    });
    document
      .querySelector("aside [aria-current]")
      ?.scrollIntoView({ block: "nearest" });
    window.scrollTo(0, positions.current[location.hash] || 0);
    document.title =
      (mode === "saved"
        ? "Saved"
        : (mode === "practice" ? "Practice · " : "") + L.title) + " · GradKite";
    document.querySelector("h1")?.focus({ preventScroll: true });
  }, [mode, id, c, L.title]);
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify({ ...S, attempt: null }));
      warn(false);
    } catch {
      warn(true);
    }
  }, [S]);
  const change = (j) =>
    patch({ values: { ...S.values, [id]: j }, attempt: null });
  const chooseTab = (t) => {
    const y = tabs.current.getBoundingClientRect().top;
    patch({ tabs: { ...S.tabs, [id]: t } });
    requestAnimationFrame(() => {
      if (y > innerHeight * 0.58)
        tabs.current?.scrollIntoView({ block: "start" });
    });
  };
  const next = () =>
    after(id) === undefined ? launch("progress") : go(after(id), "learn");
  const outline = (
    <Outline S={S} id={id} go={go} showAll={() => launch("progress")} />
  );
  const rows = (ids) => (
    <div className="results">
      {ids.map((i) => (
        <button key={i} onClick={() => go(i, "learn")}>
          <CourseIcon c={course(i)} />
          <div>
            {lessons[i].title}
            <small>
              {courses[course(i)]} · Lesson {number(i)}
            </small>
          </div>
          {S.done.includes(i) ? <Check /> : <ChevronRight />}
        </button>
      ))}
    </div>
  );
  const pickEntry = (entry) => {
    const dest = entry.id;
    patch({
      values: { ...S.values, [dest]: entry.index },
      tabs: { ...S.tabs, [dest]: "concept" },
      attempt: null,
    });
    go(dest, "learn");
  };
  const termMatches = q.trim()
    ? [...terms, ...commands]
        .filter((t) =>
          (t.name + " " + (t.id < 90 ? t.meaning : ""))
            .toLowerCase()
            .includes(q.trim().toLowerCase()),
        )
        .sort(
          (a, b) =>
            Number(b.name === q.trim()) - Number(a.name === q.trim()) ||
            Number(b.name.toLowerCase() === q.trim().toLowerCase()) -
              Number(a.name.toLowerCase() === q.trim().toLowerCase()) ||
            Number(b.name.toLowerCase().startsWith(q.trim().toLowerCase())) -
              Number(a.name.toLowerCase().startsWith(q.trim().toLowerCase())),
        )
        .slice(0, 12)
    : [];
  const results = lessons
    .map((l, i) =>
      [courses[course(i)], l.title, l.summary, l.idea, l.code]
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase())
        ? i
        : -1,
    )
    .filter((i) => i >= 0)
    .sort((a, b) => sequence.indexOf(a) - sequence.indexOf(b));
  const demo = (
    <Demo
      {...{ id, I, change, full }}
      key={id + mode}
      toggleFull={() => launch("full")}
    />
  );
  return (
    <>
      <header>
        <div className="headerIn">
          <button
            className="mobile icon"
            aria-label="Courses and lessons"
            onClick={() => launch("menu")}
          >
            <Menu />
          </button>
          <button
            className="brand"
            aria-label="GradKite home"
            onClick={() => go(id, "learn")}
          >
            <Logo />
            GradKite
          </button>
          <nav>
            {[
              ["learn", BookOpen, "Learn"],
              ["practice", FlaskConical, "Practice"],
              ["saved", Bookmark, "Saved"],
            ].map(([s, Icon, name]) => (
              <button
                key={s}
                className={mode === s ? "selected" : ""}
                aria-current={mode === s ? "page" : undefined}
                onClick={() => go(id, s)}
              >
                <Icon />
                {name}
              </button>
            ))}
          </nav>
          <div className="utility">
            <button
              className="search"
              aria-keyshortcuts="Control+k Meta+k"
              onClick={() => launch("search")}
            >
              <Search />
              <span>Search lessons</span>
              <kbd aria-hidden="true">
                {navigator.platform.includes("Mac") ? "⌘" : "Ctrl"} K
              </kbd>
            </button>
            <button
              className="avatar"
              aria-label="My progress"
              title="My progress"
              onClick={() => launch("progress")}
            >
              <Avatar />
            </button>
          </div>
        </div>
      </header>
      <div className="shell">
        <aside aria-label="Course navigation">{outline}</aside>
        <main>
          <div className="paper">
            {offline && (
              <div className="hint" role="status">
                Storage unavailable. Progress will last for this session only.
              </div>
            )}
            {isSaved ? (
              <>
                <div className="meta">Your library</div>
                <h1 tabIndex="-1">Saved lessons</h1>
                {S.saved.length ? (
                  rows(S.saved)
                ) : (
                  <div className="empty">
                    <Bookmark />
                    <h2>No saved lessons yet</h2>
                    <p>
                      Use the bookmark beside a lesson title to keep it here.
                    </p>
                    <button className="primary" onClick={() => go(id, "learn")}>
                      Back to lesson <ArrowRight />
                    </button>
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="lessonHead">
                  <div className="meta">
                    <b>
                      {practice ? "Practice" : "Lesson"} {number(id)}
                    </b>
                    <i />
                    <span>
                      <Clock3 />
                      {L.title.startsWith("Project")
                        ? 12
                        : 5 +
                          Math.min(
                            4,
                            Math.floor((Number(number(id)) - 1) / 3),
                          )}{" "}
                      min
                    </span>
                    <i />
                    <span>
                      <ChartNoAxesColumn />
                      {c === 5 ||
                      Number(number(id)) <= Math.ceil(paths[c].length / 2)
                        ? "Beginner"
                        : "Intermediate"}
                    </span>
                  </div>
                  <button
                    className={"save icon " + (saved ? "marked" : "")}
                    aria-pressed={saved}
                    title={saved ? "Remove from saved" : "Save lesson"}
                    aria-label={saved ? "Remove from saved" : "Save lesson"}
                    onClick={() => patch({ saved: toggle(S.saved, id) })}
                  >
                    <Bookmark fill={saved ? "currentColor" : "none"} />
                  </button>
                  <h1 tabIndex="-1">{L.title}</h1>
                  <p className="subtitle">
                    {practice ? (
                      <>
                        <Target />
                        {L.task}
                      </>
                    ) : (
                      L.summary
                    )}
                  </p>
                </div>
                {full ? (
                  <Dialog
                    title={practice ? L.task : L.title}
                    cls="full"
                    close={close}
                  >
                    {demo}
                  </Dialog>
                ) : (
                  demo
                )}
                {L.kind === "shell" && !full && (
                  <Terminal key={id} id={id} change={change} pick={pickEntry} />
                )}
                {practice ? (
                  <Practice
                    {...{ S, id, I, patch, next }}
                    learn={() => go(id, "learn")}
                  />
                ) : (
                  <>
                    <div className="bar between" ref={tabs}>
                      <div className="tabs">
                        {[
                          ["concept", Lightbulb, "Concept"],
                          [
                            "code",
                            L.kind === "terms" ? BookA : CodeXml,
                            L.kind === "terms" ? "All terms" : "Code example",
                          ],
                        ].map(([t, I, s]) => (
                          <button
                            key={t}
                            className={tab === t ? "selected" : ""}
                            aria-pressed={tab === t}
                            onClick={() => chooseTab(t)}
                          >
                            <I />
                            {s}
                          </button>
                        ))}
                      </div>
                      <button
                        className="primary"
                        onClick={() => go(id, "practice")}
                      >
                        {S.done.includes(id) ? "Review practice" : "Practice"}{" "}
                        <ArrowRight />
                      </button>
                    </div>
                    {tab === "concept" ? (
                      <article className="copy">
                        <h2>
                          {L.kind === "terms"
                            ? "In this lesson"
                            : "How it works"}
                        </h2>
                        {L.kind === "terms" ? (
                          <div className="termPicker">
                            {L.items.map((t, j) => (
                              <button
                                key={t.name}
                                aria-pressed={I === j}
                                onClick={() => {
                                  change(j);
                                  document
                                    .querySelector(".demo")
                                    ?.scrollIntoView({ block: "center" });
                                }}
                              >
                                {t.name}
                              </button>
                            ))}
                          </div>
                        ) : (
                          <p>{L.idea}</p>
                        )}
                        <h2>
                          {L.kind === "shell"
                            ? "What this command does"
                            : "Why it matters"}
                        </h2>
                        <p>{L.kind === "shell" ? item.meaning : L.why}</p>
                        <button
                          className="textBtn"
                          onClick={() => {
                            chooseTab("code");
                            tabs.current.scrollIntoView();
                          }}
                        >
                          <CodeXml />
                          {L.kind === "terms"
                            ? "Explore this lesson’s terms"
                            : L.language
                              ? "See the example"
                              : "See the Python example"}
                          <ArrowRight />
                        </button>
                      </article>
                    ) : L.kind === "terms" ? (
                      <WordList
                        L={L}
                        I={I}
                        pick={(j) => {
                          change(j);
                          document
                            .querySelector(".demo")
                            ?.scrollIntoView({ block: "center" });
                        }}
                      />
                    ) : (
                      <Code
                        key={id}
                        change={change}
                        I={I}
                        L={L}
                        item={item}
                        c={c}
                      />
                    )}
                    <div className="between bottom">
                      {before(id) !== undefined ? (
                        <button
                          className="textBtn"
                          onClick={() => go(before(id))}
                        >
                          <ArrowLeft /> Previous
                        </button>
                      ) : (
                        <span />
                      )}
                      <button className="textBtn" onClick={next}>
                        {after(id) === undefined
                          ? "View progress"
                          : "Next lesson"}
                        <ArrowRight />
                      </button>
                    </div>
                  </>
                )}
              </>
            )}
          </div>
        </main>
      </div>
      {modal && (
        <Dialog
          cls={
            modal === "search"
              ? "finder"
              : modal === "progress"
                ? "overview"
                : modal
          }
          close={close}
          title={
            modal === "menu"
              ? "Learning path"
              : modal === "progress"
                ? "My progress"
                : "Search lessons"
          }
        >
          {modal === "menu" ? (
            outline
          ) : modal === "progress" ? (
            <div className="progress">
              <p>
                {S.done.length} of {lessons.length} practice challenges complete
              </p>
              {order.map((i) => {
                const count = S.done.filter((x) => course(x) === i).length;
                return (
                  <button
                    key={courses[i]}
                    onClick={() =>
                      go(
                        paths[i].find((j) => !S.done.includes(j)) ??
                          paths[i][0],
                        "learn",
                      )
                    }
                  >
                    <div className="between">
                      <CourseIcon c={i} />
                      <b>{courses[i]}</b>
                      <span>
                        {count} / {paths[i].length}
                      </span>
                      <ChevronRight />
                    </div>
                    <div className="track">
                      <i
                        style={{ width: (count / paths[i].length) * 100 + "%" }}
                      />
                    </div>
                  </button>
                );
              })}
              <p>
                Complete a slider goal and its question to earn a check.{" "}
                {offline
                  ? "Storage is unavailable."
                  : "Progress is stored in this browser."}
              </p>
            </div>
          ) : (
            <>
              <input
                className="find"
                type="search"
                aria-label="Find a lesson"
                placeholder="Find lessons, terms or commands"
                value={q}
                onChange={(e) => query(e.target.value)}
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    if (termMatches.length) pickEntry(termMatches[0]);
                    else if (results.length) go(results[0], "learn");
                  }
                }}
              />
              {termMatches.length > 0 && (
                <div className="results hits">
                  {termMatches.map((t) => (
                    <button
                      key={t.id + "-" + t.index}
                      onClick={() => pickEntry(t)}
                    >
                      <BookA />
                      <div>
                        {t.name}
                        <small>
                          {courses[course(t.id)]} · {lessons[t.id].title}
                        </small>
                      </div>
                      <ChevronRight />
                    </button>
                  ))}
                </div>
              )}
              {results.length ? (
                rows(results)
              ) : termMatches.length ? null : (
                <p>No matching lessons. Try a shorter word.</p>
              )}
            </>
          )}
        </Dialog>
      )}
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
