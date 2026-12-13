<h1 align="center"><img src="docs/gradkite.svg" width="44" alt="" align="center"> GradKite</h1>
<p align="center"><strong>Learn Linux, web development and AI by changing one thing at a time.</strong></p>
<p align="center">
  <a href="https://logiclune.github.io/gradkite/#learn/75"><strong>Start with the basics</strong></a> ·
  <a href="https://github.com/LogicLune/gradkite/releases/latest/download/GradKite.html">Download for offline use</a> ·
  <a href="./examples">Browse 90 Python examples</a>
</p>

Where does a number on a screen come from? Follow a tea order from a single fact to a database row, build a cart in the browser and ask an API for a report. Or jump straight to a model and watch its prediction move as you change the input.

<a href="https://logiclune.github.io/gradkite/#learn/0">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/lesson.png">
    <img src="docs/gradkite.gif" alt="A house grows as its size slider moves. The orange point follows the regression line and the price changes." width="100%">
  </picture>
</a>

## Pick a starting point

GradKite has **150 lessons, 9 courses and 8 guided projects**. Begin with General Knowledge for a first look at the vocabulary. Use the search button or Ctrl+K to jump to a lesson, term or command.

| Course | Lessons | Try an example | Finish with |
| --- | ---: | --- | --- |
| General Knowledge | 15 | [Turn café sales into data](https://logiclune.github.io/gradkite/#learn/75) | [Follow an order through a web app](https://logiclune.github.io/gradkite/#learn/89) |
| Linux and Bash | 30 | [Learn how a pipeline counts repeated lines](https://logiclune.github.io/gradkite/#learn/100) | [Diagnose a failed report](https://logiclune.github.io/gradkite/#learn/119) |
| Frontend | 15 | [Change the number of grid columns](https://logiclune.github.io/gradkite/#learn/126) | [Calculate a shopping cart total](https://logiclune.github.io/gradkite/#learn/134) |
| Backend and SQL | 15 | [Join orders with customers](https://logiclune.github.io/gradkite/#learn/144) | [Build an order report endpoint](https://logiclune.github.io/gradkite/#learn/149) |
| FastAPI | 15 | [Find out why a request failed](https://logiclune.github.io/gradkite/#learn/28) | [Serve price predictions](https://logiclune.github.io/gradkite/#learn/35) |
| Scikit-learn | 15 | [Change the nearest neighbors](https://logiclune.github.io/gradkite/#learn/3) | [Choose a house-price model](https://logiclune.github.io/gradkite/#learn/11) |
| Deep Learning | 15 | [Watch a learning rate overshoot](https://logiclune.github.io/gradkite/#learn/19) | [Train a network to control a lamp](https://logiclune.github.io/gradkite/#learn/23) |
| PyTorch | 15 | [Reshape a tensor](https://logiclune.github.io/gradkite/#learn/63) | [Forecast sales](https://logiclune.github.io/gradkite/#learn/74) |
| Computer Vision | 15 | [Isolate windows in a house](https://logiclune.github.io/gradkite/#learn/41) | [Count objects on a tray](https://logiclune.github.io/gradkite/#learn/47) |

## Take your first lesson

1. [Open Data Basics](https://logiclune.github.io/gradkite/#learn/75). Press **Play** or **Next term**. Try to explain the difference between a single fact and a dataset.
2. Choose **All terms** to revisit a definition. In coding lessons, **Code example** shows the source for the selected input.
3. Open **Practice**. Reach the target and press **Check result**. Answer the question to earn a checkmark. Finish by typing the missing term, command or code.
4. Open **Overview** or the avatar to continue a course. On phones, use the menu button for the lesson list.

## Understand each step

Select **Read concept** below a title to go straight to the explanation. Each of the 150 lessons defines the idea, gives a reason to use it, works through an example and explains an alternative. **Show in demo** loads the starting values used in a worked example. For Linux, the command menu changes the walkthrough and the alternative together.

In [Find Your Location](https://logiclune.github.io/gradkite/#learn/92), choose `cd / && pwd` and compare the combined command with the two-step simulation. First predict which folder will be printed. Then try it and check where the highlighted folder ends up.

<details>
<summary>Preview the Linux explanation</summary>

![GradKite explains folder addresses, shows the path to the root folder and breaks the command into three parts.](docs/lesson-explained.png)

</details>

## What runs on your device

- **General Knowledge** includes 127 searchable terms with definitions and worked examples. Animations can be paused and stepped through.
- **Linux** covers day-to-day Ubuntu and Bash skills. Its practice terminal recognizes 120 exact command examples and displays simulated results. Each example starts fresh. It cannot open a real shell or modify your files.
- **Frontend** shows fixed HTML and CSS previews and worked JavaScript outputs. Use the slider to compare examples.
- **Python** generated 875 settings in [lessons.json](./lessons.json) and [labs.json](./labs.json). The app looks up their results offline. The API examples use an in-process test client and SQL lessons use in-memory SQLite. To run edits, use the [Python files](./examples) in your own environment.

Open the downloaded **GradKite.html** in Chrome to study offline. The app needs no account, server or Python installation. Bookmarks, answers and practice drafts stay in browser storage. The online and offline copies keep separate progress. Keep the offline file in the same location and use the same browser profile. Private windows or clearing storage can remove your progress. Version 2 preserves the original lesson IDs.

## Feedback

[Report an issue or propose a lesson](https://github.com/LogicLune/gradkite/issues/new) with the course, lesson, input and what you expected to happen. Keep personal information out of public reports.

## Rebuilding the app

The following tools are only for developers. Start in a fresh copy of this folder. Rebuilding writes GradKite.html, docs/index.html and THIRD-PARTY.txt. The tested build used Node.js 26 and npm 11 on Linux x86-64. Python is optional.

```sh
npm ci
npm run build
CHROME_PATH=/usr/bin/google-chrome npm test -- local-check
```

The test runner creates local-check.json. Use a new report name to preserve previous runs. The browser runs offline. npm ci and npm audit in the test runner need network access.

To regenerate examples in a fresh project copy, use a separate environment with Python 3.14 on Linux x86-64. Allow space for CPU PyTorch and the scientific libraries. The two generators run bundled Python code and write the result files. The second generator also writes its standalone examples. Review the source before running it.

```sh
python3 -m venv .venv
.venv/bin/python -m pip install torch==2.15.0+cpu --index-url https://download.pytorch.org/whl/cpu
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python course.py
.venv/bin/python labs.py
npm run build
```

The **examples** folder has a ready-to-edit Python file for each Python lesson, grouped by course. Try `.venv/bin/python examples/01-scikit-learn/01-linear-regression.py` in this environment. To experiment with a different value, copy the file as lesson.py, edit the inputs and use `.venv/bin/python lesson.py`. You can also install just the packages listed under **New to Python?** for a single course. Floating-point results may vary with hardware or library versions.

## Source guide

- App.jsx handles navigation, persistence, playback, questions and examples.
- Concept.jsx renders the explanations in guides.json, including a walkthrough for each Linux example.
- Visual.jsx renders the plots, diagrams and pixel experiments.
- Art.jsx contains the original vector artwork. Drill.jsx checks the recall exercises.
- catalog.mjs assembles course paths. It keeps routes and previous progress stable.
- foundations.mjs, linux.mjs and frontend.mjs supply the glossary, terminal and web content. Experiments.jsx renders their examples and the new Python diagrams.
- course.py and labs.py generate the Python results.
- app.css and build.mjs produce the single-file interface. THIRD-PARTY.txt contains library and font notices.
- checks.mjs exercises the interface and writes the test log. [TESTS.md](./TESTS.md) gives release results.

## References

[Scikit-learn’s getting started guide](https://scikit-learn.org/stable/getting_started.html) informed the sequence from fitting to validation and pipelines. [PyTorch Learn the Basics](https://docs.pytorch.org/tutorials/beginner/basics/intro.html) informed the path from tensors to training. [FastAPI’s tutorial](https://fastapi.tiangolo.com/tutorial/) informed the separation of path, query, body and validation. [OpenCV’s image processing guide](https://docs.opencv.org/4.x/d2/d96/tutorial_py_table_of_contents_imgproc.html) informed the progression from pixels to masks and shapes.

[TensorFlow Playground](https://playground.tensorflow.org/) inspired placing controls beside live results. The searchable catalogs in [Details](https://www.details.so/inspo) and [UI Discovery](https://uidiscovery.com/screens) informed quick lookup and short, grouped navigation. No gallery artwork or example code was copied.

For further study, try the [Ubuntu command line tutorial](https://ubuntu.com/desktop/docs/en/latest/tutorial/the-linux-command-line-for-beginners/), [MDN frontend course](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core), [MDN server-side introduction](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps) and [SQLite SELECT reference](https://www.sqlite.org/lang_select.html).
