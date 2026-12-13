import process from "node:process";
import { chromium } from "playwright-core";
import { pathToFileURL } from "node:url";
import fs from "node:fs";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
import axe from "axe-core";
import guides from "./guides.json" with { type: "json" };
import {
  lessons,
  course,
  paths,
  order,
  sequence,
  after,
  terms,
  commands,
  sample,
} from "./catalog.mjs";
const name = process.argv[2] || "scan";
const file = pathToFileURL(process.cwd() + "/GradKite.html").href,
  errors = [],
  log = [],
  metrics = {};
const sha = crypto
  .createHash("sha256")
  .update(fs.readFileSync("GradKite.html"))
  .digest("hex");
const answers =
  "predict test_size transform n_neighbors predict_proba max_depth n_estimators n_clusters >= cv fit mean_absolute_error reshape + relu sum mse_loss backward step * batch_size softmax train sigmoid get int limit post le response_model 201 404 Depends gather assert Field clip 2 14 resize GaussianBlur threshold Sobel Canny dilate MORPH_OPEN connectedComponents 1".split(
    " ",
  );
function verify(location, check, expected, actual) {
  const pass = JSON.stringify(expected) === JSON.stringify(actual);
  log.push({ location, check, expected, actual, pass });
  if (!pass)
    console.log("FAIL", location, check, JSON.stringify(actual).slice(0, 300));
}
for (const f of [
  "App.jsx",
  "Concept.jsx",
  "guides.json",
  "Art.jsx",
  "Visual.jsx",
  "Drill.jsx",
  "build.mjs",
  "lessons.json",
  "GradKite.html",
  "app.css",
  "package.json",
  "package-lock.json",
  "requirements.txt",
  "course.py",
  "labs.py",
  "labs.json",
  "catalog.mjs",
  "Experiments.jsx",
  "linux.mjs",
  "frontend.mjs",
  "foundations.mjs",
]) {
  verify(
    f,
    "no detected credential pattern",
    false,
    /-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----|sk-[a-zA-Z0-9_-]{35,}|gh[pousr]_[a-zA-Z0-9]{30,}|AIza[\w-]{30,}|AKIA[A-Z0-9]{16}/.test(
      fs.readFileSync(f, "utf8"),
    ),
  );
}
verify(
  "build",
  "dependency notices from npm audit",
  0,
  JSON.parse(execFileSync("npm", ["audit", "--json"])).metadata.vulnerabilities
    .total,
);
verify("course", "lessons", 150, lessons.length);
verify("course", "all examples", 1181, lessons.flatMap((l) => l.items).length);
verify("course", "unique IDs", 150, new Set(sequence).size);
verify("course", "searchable terms", 127, terms.length);
verify(
  "course",
  "unique Linux commands",
  120,
  new Set(commands.map((c) => c.example)).size,
);
verify(
  "course",
  "tracks",
  [15, 30, 15, 15, 15, 15, 15, 15, 15],
  order.map((i) => paths[i].length),
);
verify(
  "course",
  "Python configurations",
  875,
  lessons.filter((l) => !l.language).flatMap((l) => l.items).length,
);
for (const l of lessons.filter((l) => l.language === "JavaScript")) {
  for (const item of l.items) {
    let value;
    new Function("console", item.example)({
      log: (v) => {
        value = String(v);
      },
    });
    verify(l.title, "JS output " + item.v, item.result, value);
  }
}
verify("guides", "one per lesson", lessons.length, guides.length);
verify(
  "guides",
  "all Linux examples",
  120,
  guides.flatMap((g) => g.choices || []).length,
);
for (const k of ["what", "why", "example", "other"]) {
  const values = guides.flatMap((g) =>
    g[k] ? [g[k]] : g.choices.map((item) => item[k]),
  );
  verify(
    "guides",
    k + " unique explanations",
    values.length,
    new Set(values).size,
  );
  verify(
    "guides",
    k + " has text and paired inline code",
    true,
    values.every(
      (t) =>
        t?.length > 35 && t.split(String.fromCharCode(96)).length % 2 === 1,
    ),
  );
}
const b = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
});
const page = async (ops) => {
  let p = await b.newPage(ops);
  p.setDefaultTimeout(4500);
  await p.addInitScript(() => {
    window.shifts = 0;
    new PerformanceObserver((l) => {
      for (let e of l.getEntries())
        if (!e.hadRecentInput) window.shifts += e.value;
    }).observe({ type: "layout-shift", buffered: true });
  });
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 150));
  });
  p.on("request", (r) => {
    if (!r.url().startsWith("file:") && !r.url().startsWith("data:"))
      errors.push("unexpected network");
  });
  await p.context().setOffline(true);
  await p.goto(file);
  await p.waitForSelector("h1");
  await p.evaluate(() => document.fonts.ready);
  return p;
};
const audit = async (p, stage) => {
  if (!(await p.evaluate(() => !!window.axe))) await p.evaluate(axe.source);
  const result = await p.evaluate(async () => {
    await Promise.allSettled(
      document
        .getAnimations()
        .filter(
          (a) =>
            a.effect.getTiming().duration <= 500 &&
            a.effect.getTiming().iterations === 1,
        )
        .map((a) => a.finished),
    );
    let a = await axe.run();
    return a.violations.map((v) => [
      v.id,
      v.nodes.map((n) => n.target).slice(0, 4),
    ]);
  });
  verify(stage, "axe automatic violations", [], result);
};
const wide = async (p, label) =>
  verify(
    label,
    "fits viewport horizontally",
    [],
    await p.evaluate(() => {
      let errors = [];
      if (document.documentElement.scrollWidth > innerWidth + 1)
        errors.push("page");
      for (const el of document.querySelectorAll(
        "main button, .guide, .guide p, .guide li, .workedExample, .simAnswer pre, .trace, .guide code.command, .snippet,.cells, .bars, .range, .demoTop, .code pre, .visual, .estimate, .number,.api, .sliders, .http, dialog, .chartArea, h1, .bar, nav",
      ))
        if (el.scrollWidth > el.clientWidth + 3)
          errors.push(el.className || el.tagName);
      return errors;
    }),
  );
const title = async (p, i) => {
  await p.waitForFunction(
    (t) => document.querySelector("h1").innerText === t,
    lessons[i].title,
  );
  verify(
    "lesson " + i,
    "matching title",
    lessons[i].title,
    await p.locator(".lessonHead h1").innerText(),
  );
};
const click = (p, s, k = 0) => p.locator(s).nth(k).click();
const snap = async (p, n) => {
  if (process.env.SHOTS)
    await p.screenshot({ path: process.env.SHOTS + "/" + n + ".png" });
};
try {
  const p = await page({ viewport: { width: 1440, height: 940 } });
  metrics.open = await p.evaluate(() => ({
    load: performance.getEntriesByType("navigation")[0].loadEventEnd,
    font: document.fonts.check("16px DM"),
    cls: window.shifts,
    usedHeap: performance.memory.usedJSHeapSize,
  }));
  verify("initial", "font loaded", true, metrics.open.font);
  await snap(p, "start");
  await audit(p, "lesson");
  await click(p, "nav button", 2);
  await click(p, ".empty button");
  await title(p, 75);
  await click(p, ".search");
  verify(
    "find",
    "focus input",
    "find",
    await p.evaluate(() => document.activeElement.className),
  );
  await p.fill(".find", "not-a-lesson-999");
  verify("find", "no matches", true, await p.locator("dialog p").isVisible());
  await p.keyboard.press("Escape");
  if (await p.locator("dialog").count()) await p.keyboard.press("Escape");
  await p.waitForTimeout(60);
  verify(
    "find",
    "restore focus",
    true,
    await p.evaluate(() => document.activeElement.classList.contains("search")),
  );
  await p.keyboard.press("Control+k");
  await p.fill(".find", "tensors");
  await audit(p, "search dialog");
  await p.keyboard.press("Enter");
  await title(p, 12);
  await p.goBack();
  await title(p, 75);
  await click(p, ".avatar");
  await audit(p, "progress dialog");
  await click(p, ".progress button", order.indexOf(2));
  await title(p, 24);
  await click(p, "nav button", 1);
  await p.waitForSelector(".practice");
  await click(p, ".brand");
  await p.waitForSelector(".bar");
  await click(p, "aside .courses button", order.indexOf(0));
  await title(p, 0);
  const chart = await p.locator(".chart").boundingBox();
  await p.mouse.move(
    chart.x + chart.width * 0.4,
    chart.y + chart.height * 0.57,
  );
  await p.mouse.down();
  await p.mouse.move(chart.x + chart.width * (344 / 552), chart.y + 120, {
    steps: 6,
  });
  await p.mouse.up();
  verify(
    "price chart",
    "drag to 2,000 sq ft",
    "$350,000",
    await p.locator(".amount strong").innerText(),
  );
  await p.locator("input[type=range]").press("ArrowRight");
  verify(
    "slider",
    "keyboard step",
    "$357,500",
    await p.locator(".amount strong").innerText(),
  );
  await click(p, ".tools button", 1);
  await p.waitForSelector("dialog.full");
  await audit(p, "expanded");
  await click(p, ".full .tools button");
  await p.keyboard.press("Escape");
  verify(
    "expanded",
    "reset after closing",
    "$320,000",
    await p.locator(".amount strong").innerText(),
  );
  await click(p, ".play");
  metrics.motion = await p.evaluate(async () => {
    const start = performance.now(),
      durations = [];
    let last = start;
    do {
      await new Promise(requestAnimationFrame);
      let current = performance.now();
      durations.push(current - last);
      last = current;
    } while (last - start < 510);
    return {
      interval: Math.round(last - start),
      frames: durations.length,
      slowestMs: Math.round(Math.max(...durations)),
    };
  });
  await click(p, ".play");
  const held = await p.inputValue("input[type=range]");
  await p.waitForTimeout(270);
  verify(
    "animation",
    "advances then pauses",
    true,
    +held > 26 && held === (await p.inputValue("input[type=range]")),
  );
  await click(p, ".tools button");
  await click(p, ".save");
  await p.reload();
  await p.waitForSelector(".marked");
  await click(p, "nav button", 2);
  await click(p, ".results button");
  await title(p, 0);
  await click(p, ".save");
  verify(
    "saved",
    "remove saved",
    "false",
    await p.getAttribute(".save", "aria-pressed"),
  );
  await click(p, ".copy .textBtn");
  await p.selectOption("select", "30");
  await p.waitForTimeout(100);
  verify(
    "code",
    "new output",
    "$350,000",
    await p.locator(".response pre").innerText(),
  );
  await click(p, ".code button");
  await p.waitForFunction(() =>
    /Copied|Selected/.test(document.querySelector(".code button").innerText),
  );
  verify(
    "copy",
    "clipboard or manual selection",
    true,
    await p.evaluate(
      () =>
        /Copied/.test(document.querySelector(".code button").innerText) ||
        getSelection().toString() ===
          document.querySelector(".code code").textContent,
    ),
  );
  await audit(p, "code");
  await click(p, "details summary");
  verify(
    "code",
    "Python intro open",
    true,
    await p.locator("details").evaluate((d) => d.open),
  );
  await click(p, "details summary");
  await click(p, ".tabs button");
  await click(p, ".bottom button:last-child");
  await title(p, 1);
  await click(p, ".bottom button");
  await title(p, 0);
  await click(p, ".tools button");
  console.log("Basic controls checked", log.length);
  // Use real pointer journeys on each path. Also drive every repeated task through DOM events.
  for (const i of sequence) {
    const activate =
      paths[course(i)][0] === i || [56, 63, 126, 145].includes(i)
        ? click
        : (p, s, k = 0) =>
            p.evaluate(
              ([s, k]) => {
                const el = document.querySelectorAll(s)[k];
                if (!el || !el.getClientRects().length || el.disabled)
                  throw Error("Unavailable control " + s);
                el.click();
              },
              [s, k],
            );

    let l = lessons[i],
      start = l.items.findIndex((v) => v.v === l.start),
      goal = l.items.findIndex((v) => v.v === l.goal),
      loc = "Lesson " + (i + 1) + " " + l.title;
    if (paths[course(i)][0] === i)
      await activate(p, "aside .courses button", order.indexOf(course(i)));
    await activate(p, "aside .outline button", paths[course(i)].indexOf(i));
    await title(p, i);
    await wide(p, loc);
    if (
      [
        1, 3, 6, 7, 11, 12, 13, 19, 24, 28, 33, 35, 36, 46, 48, 49, 50, 54, 57,
        63, 68, 74, 76, 90, 92, 95, 119, 120, 126, 131, 135, 144, 149,
      ].includes(i)
    ) {
      await audit(p, loc);
      await snap(p, "lesson" + i);
    }
    const cases = await p.evaluate(
      async ({ l, start, goal, guide, id }) => {
        const list = [],
          one = (q) => document.querySelector(q),
          press = (q) => one(q).click(),
          text = (q) => one(q)?.textContent,
          wait = () => new Promise((resolve) => setTimeout(resolve, 0));
        function set(j) {
          const a = one("input[type=range]");
          Object.getOwnPropertyDescriptor(
            HTMLInputElement.prototype,
            "value",
          ).set.call(a, j);
          a.dispatchEvent(new Event("input", { bubbles: true }));
          a.dispatchEvent(new Event("change", { bubbles: true }));
        }
        function test(label, want, got) {
          list.push([label, want, got]);
        }
        const plain = (t) => t.replaceAll(String.fromCharCode(96), "");
        const compare = (g, n) => {
          const steps = [...document.querySelectorAll(".walk li,.singleStep")]
            .map((node) => node.textContent)
            .join("\n");
          test("worked example " + n, plain(g.example), steps);
          test("different method " + n, plain(g.other), text(".secondWay p"));
        };
        press(".readGuide");
        await wait();
        test("concept content", plain(guide.what), text(".guide .idea"));
        test("why needed", plain(guide.why), text(".guide .purpose"));
        if (l.kind !== "shell") {
          compare(guide, 1);
          set(goal);
          await wait();
          press(".tryDemo");
          await wait();
          test(
            "load worked example",
            String(start),
            one("input[type=range]").value,
          );
        }
        if (l.kind === "terms") {
          test(
            "term navigator",
            l.items.length,
            document.querySelectorAll(".termPicker button").length,
          );
          document.querySelector(".termPicker button:last-child").click();
          await wait();
          test(
            "jump to last term",
            l.items.at(-1).name,
            text(".definition h2"),
          );
          press(".termPicker button");
          await wait();
          press(".stepper button:last-child");
          await wait();
          test("next term", l.items[1].name, text(".definition h2"));
          press(".stepper button");
          await wait();
          test("previous term", l.items[0].name, text(".definition h2"));
        }
        if (l.kind === "shell") {
          const submit = async (value) => {
            const field = one(".prompt input");
            Object.getOwnPropertyDescriptor(
              HTMLInputElement.prototype,
              "value",
            ).set.call(field, value);
            field.dispatchEvent(new Event("input", { bubbles: true }));
            await wait();
            press(".prompt button");
            await wait();
          };
          await submit("x-unsupported-command");
          test(
            "unknown command",
            true,
            !!text(".prompt p")?.includes("exact command"),
          );
          for (const [index, item] of l.items.entries()) {
            const sel = one(".pickCommand select");
            sel.value = String(index);
            sel.dispatchEvent(new Event("change", { bubbles: true }));
            await wait();
            test(
              "chosen command " + index,
              item.example,
              text(".commandLine code"),
            );
            test(
              "simulation in guide " + index,
              item.result,
              text(".simAnswer pre"),
            );
            compare(guide.choices[index], index);
            if (id === 92) {
              if (index !== 0) {
                press(".pathAction");
                await wait();
                test("silent move " + index, true, !!one(".pathConsole span"));
              }
              press(".pathAction");
              await wait();
              test(
                "second route " + index,
                item.result,
                text(".pathConsole pre"),
              );
              press(".pathAction");
              await wait();
              test("restart path " + index, false, !!one(".pathConsole pre"));
            }
            set((index + 1) % 4);
            await wait();
            await submit(item.example);
            test(
              "terminal and explanation stay in sync " + index,
              String(index),
              one(".pickCommand select").value,
            );
            test("simulation " + item.v, item.result, text(".prompt pre"));
            test(
              "command changes slider",
              String(item.v - 1),
              one("input[type=range]").value,
            );
          }
          press(".tools button");
          await wait();
        }
        press(".save");
        await wait();
        test("bookmark", true, !!one(".marked"));
        press(".play");
        await wait();
        test("play state", "Pause animation", one(".play").ariaLabel);
        press(".play");
        await wait();
        press(".tools button:last-child");
        await wait();
        test("expand view", true, !!one("dialog.full"));
        press("dialog .dialogHead button");
        await wait();
        press(".guideActions button");
        await wait();
        test("open relevant source", true, !!one(".code,.words"));
        press(".readGuide");
        await wait();
        test("return to concept", true, !!one(".guide .purpose"));
        press(".tabs button:last-child");
        await wait();
        for (let [j, item] of l.items.entries()) {
          if (l.kind === "terms") {
            document.querySelectorAll(".words button")[j].click();
            await wait();
            test("term button " + j, item.name, text(".definition h2"));
            test("meaning " + j, item.meaning, text(".definition p"));
            test("example " + j, item.result, text(".demo .sr"));
            continue;
          }
          set(j);
          await wait();
          if (l.kind === "web") {
            test(
              "live preview " + j,
              true,
              one(".frame").shadowRoot.innerHTML.endsWith(item.preview) ||
                one(".frame").shadowRoot.children.length > 1,
            );
            test("shown source " + j, item.example, text(".output pre"));
          }
          if (l.kind === "table")
            test(
              "SQL table " + j,
              item.data.length
                ? item.data.flat().map((v) => String(v ?? "NULL"))
                : ["No matching rows"],
              Array.from(
                document.querySelectorAll(".sql td"),
                (n) => n.textContent,
              ),
            );
          if (l.kind === "matrix")
            test(
              "tensor cells " + j,
              item.data.flat().map(String),
              Array.from(
                document.querySelectorAll(".tensor span"),
                (n) => n.textContent,
              ),
            );
          if (l.kind === "flow")
            test(
              "server sequence " + j,
              item.data.map(String),
              Array.from(
                document.querySelectorAll(".trip div"),
                (n) => n.textContent,
              ),
            );
          if (l.kind === "bars")
            test(
              "bar count " + j,
              item.data.length,
              document.querySelectorAll(".bars small").length,
            );
          if (l.kind === "pixels")
            test(
              "image grids " + j,
              512,
              document.querySelectorAll(".pixels i").length,
            );
          if (l.kind === "series")
            test(
              "active point " + j,
              1,
              document.querySelectorAll('.curve circle[r="8"]').length,
            );

          test(
            "slider " + item.v + " output",
            item.result,
            text(".response pre"),
          );
          test(
            "slider " + item.v + " code",
            item.example ?? l.code.replaceAll("@v", String(item.v)),
            text(".code code"),
          );
          test(
            "slider " + item.v + " visual",
            item.data && (l.out === "HTTP status" || l.kind === "api")
              ? String(item.data[3])
              : item.result,
            l.out === "HTTP status" || l.kind === "api"
              ? text(".http>div:nth-child(2) code").slice(0, 3)
              : l.kind === "web"
                ? text(".output b")
                : l.kind === "shell"
                  ? text(".tty pre span")
                  : text(".demo strong"),
          );
        }
        press(".tools button");
        await wait();
        test("reset", String(start), one("input[type=range]").value);
        if (l.kind !== "terms") {
          one("select").value = String(goal);
          one("select").dispatchEvent(new Event("change", { bubbles: true }));
          await wait();
          test(
            "code setting sync",
            String(goal),
            one("input[type=range]").value,
          );
          press(".tools button");
          await wait();
          if (!l.language) {
            press("summary");
            await wait();
            test("Python guide", true, one("details").open);
            press("summary");
          }
        }
        press(".tabs button");
        await wait();
        test("concept restored", true, !!one("article"));
        return list;
      },
      { l, start, goal, guide: guides[i], id: i },
    );
    cases.forEach((args) => verify(loc, ...args));
    await activate(p, ".bar .primary");
    await p.waitForSelector(".practice");
    await activate(p, ".practice .primary");
    verify(
      loc,
      "incorrect goal hint",
      true,
      await p.locator(".practice .hint").isVisible(),
    );
    await p.fill("input[type=range]", String(goal));
    await activate(p, ".practice .primary");
    await p.waitForSelector(".answer");
    const quiz = await p.evaluate(async (l) => {
      const wait = () => new Promise((ok) => setTimeout(ok, 0)),
        all = Array.from(document.querySelectorAll(".answer")),
        result = [];
      const right = all.find(
        (btn) => btn.textContent.slice(1) === l.answers[0],
      );
      for (const btn of all.filter((v) => v !== right)) {
        btn.click();
        await wait();
        result.push(
          btn.classList.contains("no") &&
            !!document.querySelector("p[role=status]"),
        );
      }
      right.click();
      await wait();
      result.push(
        all.every((b) => b.disabled) && right.classList.contains("yes"),
      );
      return result;
    }, l);
    verify(
      loc,
      "two distractors, correct answer and lock",
      [true, true, true],
      quiz,
    );
    await p.fill(".drill input", "?");
    await activate(p, ".drill button");
    verify(
      loc,
      "bad code rejected",
      true,
      await p.locator(".drill .warning").isVisible(),
    );
    await p.fill(".drill input", l.drill?.[1] ?? answers[i]);
    await p.locator(".drill input").press("Enter");
    verify(
      loc,
      "recall answer accepted",
      true,
      await p.locator(".drill .success").isVisible(),
    );
    verify(
      loc,
      "actual example matches exercise",
      true,
      await p
        .locator(".snippet code")
        .evaluate(
          (el, code) =>
            code.includes(
              [...el.childNodes].map((n) => n.value ?? n.textContent).join(""),
            ),
          (l.kind === "shell" ? "$ " : "") + sample(l, l.items[goal]),
        ),
    );
    await wide(p, loc + " practice");
    if (i === 0) {
      await audit(p, "practice success");
      await p.reload();
      await p.waitForSelector(".drill .success");
      verify(
        loc,
        "restored drill input",
        "predict",
        await p.inputValue(".drill input"),
      );
      await activate(p, ".retry");
      await p.waitForSelector(".practice .primary");
      verify(
        loc,
        "retry resets input",
        String(start),
        await p.inputValue("input[type=range]"),
      );
      await p.fill("input[type=range]", String(goal));
      await activate(p, ".practice .primary");
      await activate(p, ".answer", 1);
      await activate(p, ".bottom .textBtn");
      await p.waitForSelector(".bar");
      await activate(p, "nav button", 1);
      await p.waitForSelector(".drill");
    }
    await activate(p, ".bottom .primary");
    if (i === sequence.at(-1)) {
      await p.waitForSelector("dialog.overview");
      verify(
        "all progress",
        "completed",
        true,
        (await p.locator(".progress p").first().innerText()).includes(
          "150 of 150",
        ),
      );
      await activate(p, ".dialogHead button");
      await activate(p, "nav button");
    } else await title(p, after(i));
    if (i % 6 === 5) console.log("Through lesson", i + 1, "checks", log.length);
  }
  await click(p, "nav button", 2);
  await p.waitForSelector(".results");
  verify(
    "saved",
    "all lessons saved",
    150,
    await p.locator(".results button").count(),
  );
  await audit(p, "saved list");
  await p.reload();
  await p.waitForSelector(".results button");
  verify(
    "saved",
    "survived reload",
    150,
    await p.locator(".results button").count(),
  );
  for (let i = 0; i < lessons.length; i++) {
    await p
      .locator(".results button")
      .nth(i)
      .evaluate((b) => b.click());
    await title(p, sequence[i]);
    await p
      .locator("nav button")
      .nth(2)
      .evaluate((b) => b.click());
    await p.waitForSelector(".results");
  }
  await click(p, ".brand");
  await p.waitForSelector(".demo");
  for (let i = 0; i < order.length; i++) {
    await click(p, ".avatar");
    await click(p, ".progress button", i);
    await title(p, paths[order[i]][0]);
  }
  await p.close();
  console.log("Desktop completed", log.length);
  const m = await page({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: "reduce",
  });
  await audit(m, "mobile lesson");
  await snap(m, "phone");
  await m.tap(".mobile");
  await audit(m, "menu");
  await m.tap("dialog .courses button:nth-child(7)");
  await title(m, 12);
  await m.tap(".mobile");
  await m.tap("dialog .outline button:nth-child(4)");
  await title(m, 15);
  await m.tap("nav button:nth-child(2)");
  await m.waitForSelector(".practice");
  await m.fill("input[type=range]", "3");
  await m.tap(".practice .primary");
  await m.waitForSelector(".answer");
  await m.tap(".answer:nth-of-type(1)");
  verify(
    "phone practice",
    "touch choice",
    true,
    await m.locator(".answer[aria-pressed=true]").isVisible(),
  );
  await m.tap(".search");
  await m.fill(".find", "Canny");
  await m.tap(".results button");
  await title(m, 43);
  await m.tap(".tools button:last-child");
  await wide(m, "phone expanded");
  await m.tap(".dialogHead button");
  await m.tap(".avatar");
  await m.tap(".dialogHead button");
  await m.tap(".save");
  await m.tap("nav button:last-child");
  await m.waitForSelector(".results button");
  await m.tap(".results button");
  await title(m, 43);
  await m.setViewportSize({ width: 320, height: 660 });
  for (let i = 0; i < lessons.length; i++) {
    await m.evaluate((i) => (location.hash = "#learn/" + i), i);
    await title(m, i);
    await wide(m, "320px " + i);
    if (i === 92) {
      await m.tap(".readGuide");
      await m.selectOption(".pickCommand select", "1");
      await m.tap(".pathAction");
      await m.tap(".pathAction");
      verify(
        "phone",
        "two-part move reaches root",
        "/",
        await m.locator(".pathConsole pre").innerText(),
      );
      await wide(m, "320px path simulation");
      await snap(m, "separate-commands");
    }
    if ([6, 9, 21, 23].includes(i)) {
      const gap = await m.evaluate(
        () =>
          document.querySelector(".number").getBoundingClientRect().top -
          Math.max(
            ...Array.from(document.querySelectorAll(".bars small")).map(
              (el) => el.getBoundingClientRect().bottom,
            ),
          ),
      );
      verify("320px " + i, "space below bar labels", true, gap > 4);
    }
    if (paths[course(i)][0] === i || [63, 127, 149].includes(i)) {
      await click(m, ".tabs button", 1);
      await wide(m, "320px code " + i);
      await click(m, ".tabs button");
    }
  }
  for (const [w, h] of [
    [844, 390],
    [768, 1024],
    [1024, 768],
    [1280, 720],
    [1920, 1080],
    [640, 400],
  ]) {
    await m.setViewportSize({ width: w, height: h });
    await m.evaluate(() => (location.hash = "#learn/0"));
    await title(m, 0);
    await wide(m, "layout " + w);
  }
  await m.setViewportSize({ width: 390, height: 844 });
  await m.evaluate(() => (document.documentElement.style.fontSize = "125%"));
  await wide(m, "large text");
  verify(
    "mobile",
    "reduced motion",
    true,
    await m.evaluate(
      () =>
        getComputedStyle(document.querySelector(".house g"))
          .transitionDuration === "0s",
    ),
  );
  await m.close();
  const f = await page({ viewport: { width: 1200, height: 800 } });
  await f.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw Error("disabled");
    };
  });
  await f.reload();
  await f.waitForSelector(".hint");
  verify(
    "storage failure",
    "visible session warning",
    true,
    (await f.locator(".hint").innerText()).includes("session"),
  );
  await click(f, ".save");
  verify(
    "storage failure",
    "session still usable",
    true,
    await f.locator(".marked").isVisible(),
  );
  await f.close();
  const old = await page({ viewport: { width: 1280, height: 720 } });
  await old.evaluate(() => {
    localStorage.setItem(
      "gradkite-1",
      JSON.stringify({
        last: 14,
        recent: [4, 14, 25, 36],
        saved: [14, 4],
        done: [4],
        values: { 14: 2 },
      }),
    );
    history.replaceState(null, "", location.pathname);
  });
  await old.reload();
  await title(old, 14);
  verify(
    "upgrade",
    "restored bookmark",
    "true",
    await old.getAttribute(".save", "aria-pressed"),
  );
  verify(
    "upgrade",
    "restored setting",
    "2",
    await old.inputValue("input[type=range]"),
  );
  await click(old, ".allPaths");
  verify(
    "upgrade",
    "preserve and expand progress",
    true,
    (await old.locator(".progress p").first().innerText()).startsWith(
      "1 of 150",
    ),
  );
  await click(old, ".progress button", 0);
  await title(old, 75);
  for (const entry of [
    terms[18],
    terms[88],
    commands[16],
    commands[60],
    commands[61],
    commands[86],
  ]) {
    await click(old, ".search");
    await old.fill(".find", entry.name);
    await old.keyboard.press("Enter");
    await title(old, entry.id);
    verify("search closes", entry.name, 0, await old.locator("dialog").count());
    verify(
      "search",
      entry.name,
      String(entry.index),
      await old.inputValue("input[type=range]"),
    );
  }
  await old.fill(".prompt input", "whoami");
  await click(old, ".prompt .primary");
  verify(
    "Linux",
    "other command",
    "lea",
    await old.locator(".prompt pre").innerText(),
  );
  await click(old, ".prompt .textBtn");
  await title(old, 90);
  verify(
    "Linux",
    "opened matching command",
    "1",
    await old.inputValue("input[type=range]"),
  );
  await old.close();
  verify(
    "runtime",
    "console errors, page errors, remote asset calls",
    [],
    errors,
  );
} catch (e) {
  console.error(e);
  verify("runner", "all steps completed", "completed", e.message.slice(0, 300));
} finally {
  await b.close();
}
const failed = log.filter((r) => !r.pass);
const summary = {
  name,
  sha,
  checks: log.length,
  pass: log.length - failed.length,
  failed: failed.length,
  metrics,
};
fs.writeFileSync(name + ".json", JSON.stringify({ summary, log }, null, 1));
console.log(summary);
if (failed.length) process.exitCode = 1;
