import process from "node:process";
import { chromium } from "playwright-core";
import { pathToFileURL } from "node:url";
import fs from "node:fs";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
import axe from "axe-core";
import lessons from "./lessons.json" with { type: "json" };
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
verify("course", "lessons", 48, lessons.length);
verify(
  "course",
  "all Python results",
  543,
  lessons.flatMap((l) => l.items).length,
);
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
        "main button, .snippet,.cells, .bars, .range, .demoTop, .code pre, .visual, .estimate, .number,.api, .sliders, .http, dialog, .chartArea, h1, .bar, nav",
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
    await p.locator("h1").innerText(),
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
  await title(p, 0);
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
  await title(p, 0);
  await click(p, ".avatar");
  await audit(p, "progress dialog");
  await click(p, ".progress button", 2);
  await title(p, 24);
  await click(p, "nav button", 1);
  await p.waitForSelector(".practice");
  await click(p, ".brand");
  await p.waitForSelector(".bar");
  await click(p, "aside .courses button");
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
  await click(p, ".bottom button");
  await title(p, 1);
  await click(p, ".bottom button");
  await title(p, 0);
  await click(p, ".tools button");
  console.log("Basic controls checked", log.length);
  for (let i = 0; i < 48; i++) {
    let l = lessons[i],
      start = l.items.findIndex((v) => v.v === l.start),
      goal = l.items.findIndex((v) => v.v === l.goal),
      loc = "Lesson " + (i + 1) + " " + l.title;
    if (i % 12 === 0) await click(p, "aside .courses button", i / 12);
    await click(p, "aside .outline button", i % 12);
    await title(p, i);
    await wide(p, loc);
    if ([1, 3, 6, 7, 11, 12, 13, 19, 24, 28, 33, 35, 36, 46].includes(i)) {
      await audit(p, loc);
      await snap(p, "lesson" + i);
    }
    const cases = await p.evaluate(
      async ({ l, start, goal }) => {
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
        test("concept content", l.idea, text(".copy p"));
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
        press(".tabs button:last-child");
        await wait();
        for (let [j, item] of l.items.entries()) {
          set(j);
          await wait();
          test(
            "slider " + item.v + " output",
            item.result,
            text(".response pre"),
          );
          test(
            "slider " + item.v + " code",
            l.code.replaceAll("@v", String(item.v)),
            text(".code code"),
          );
          test(
            "slider " + item.v + " visual",
            item.data && l.out === "HTTP status"
              ? String(item.data[3])
              : item.result,
            l.out === "HTTP status"
              ? text(".http>div:nth-child(2) code").slice(0, 3)
              : text(".demo strong"),
          );
        }
        press(".tools button");
        await wait();
        test("reset", String(start), one("input[type=range]").value);
        one("select").value = String(goal);
        one("select").dispatchEvent(new Event("change", { bubbles: true }));
        await wait();
        test("code setting sync", String(goal), one("input[type=range]").value);
        press(".tools button");
        await wait();
        press("summary");
        await wait();
        test("Python guide", true, one("details").open);
        press("summary");
        press(".tabs button");
        await wait();
        test("concept restored", true, !!one("article"));
        return list;
      },
      { l, start, goal },
    );
    cases.forEach((args) => verify(loc, ...args));
    await click(p, ".bar .primary");
    await p.waitForSelector(".practice");
    await click(p, ".practice .primary");
    verify(
      loc,
      "incorrect goal hint",
      true,
      await p.locator(".practice .hint").isVisible(),
    );
    await p.fill("input[type=range]", String(goal));
    await click(p, ".practice .primary");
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
    await click(p, ".drill button");
    verify(
      loc,
      "bad code rejected",
      true,
      await p.locator(".drill .warning").isVisible(),
    );
    await p.fill(".drill input", answers[i]);
    await p.locator(".drill input").press("Enter");
    verify(
      loc,
      "Python answer accepted",
      true,
      await p.locator(".drill .success").isVisible(),
    );
    verify(
      loc,
      "actual Python line matches exercise",
      true,
      await p
        .locator(".snippet code")
        .evaluate(
          (el, code) =>
            code.includes(
              [...el.childNodes].map((n) => n.value ?? n.textContent).join(""),
            ),
          l.code.replaceAll("@v", String(l.goal)),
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
      await click(p, ".retry");
      await p.waitForSelector(".practice .primary");
      verify(
        loc,
        "retry resets input",
        String(start),
        await p.inputValue("input[type=range]"),
      );
      await p.fill("input[type=range]", String(goal));
      await click(p, ".practice .primary");
      await click(p, ".answer", 1);
      await click(p, ".bottom .textBtn");
      await p.waitForSelector(".bar");
      await click(p, "nav button", 1);
      await p.waitForSelector(".drill");
    }
    await click(p, ".bottom .primary");
    if (i === 47) {
      await p.waitForSelector("dialog.overview");
      verify(
        "all progress",
        "completed",
        true,
        (await p.locator(".progress p").first().innerText()).includes(
          "48 of 48",
        ),
      );
      await click(p, ".dialogHead button");
      await click(p, "nav button");
    } else await title(p, i + 1);
    if (i % 6 === 5) console.log("Through lesson", i + 1, "checks", log.length);
  }
  await click(p, "nav button", 2);
  await p.waitForSelector(".results");
  verify(
    "saved",
    "all lessons saved",
    48,
    await p.locator(".results button").count(),
  );
  await audit(p, "saved list");
  await p.reload();
  await p.waitForSelector(".results button");
  verify(
    "saved",
    "survived reload",
    48,
    await p.locator(".results button").count(),
  );
  for (let i = 0; i < 48; i++) {
    await p
      .locator(".results button")
      .nth(i)
      .evaluate((b) => b.click());
    await title(p, i);
    await p
      .locator("nav button")
      .nth(2)
      .evaluate((b) => b.click());
    await p.waitForSelector(".results");
  }
  await click(p, ".brand");
  await p.waitForSelector(".demo");
  for (let i = 0; i < 4; i++) {
    await click(p, ".avatar");
    await click(p, ".progress button", i);
    await title(p, i * 12);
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
  await m.tap("dialog .courses button:nth-child(2)");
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
  for (let i = 0; i < 48; i++) {
    await m.evaluate((i) => (location.hash = "#learn/" + i), i);
    await title(m, i);
    await wide(m, "320px " + i);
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
    if (i % 12 === 0) {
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
