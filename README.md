<h1 align="center"><img src="docs/gradkite.svg" width="44" alt="" align="center"> GradKite</h1>
<p align="center"><strong>Learn machine learning by changing one thing at a time.</strong></p>
<p align="center">
  <a href="https://logiclune.github.io/gradkite/"><strong>Try it in your browser</strong></a> ·
  <a href="https://github.com/LogicLune/gradkite/releases/latest/download/GradKite.html">Download for offline use</a> ·
  <a href="./examples">Browse 48 Python examples</a>
</p>

How much would another 200 square feet add to a house price? Make a guess, drag the slider and watch the prediction move along the line. Open **Code example** to see how Python gets that answer. Then try to work backwards from a target price in **Practice**.

<a href="https://logiclune.github.io/gradkite/#learn/0">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/lesson.png">
    <img src="docs/gradkite.gif" alt="A house grows as its size slider moves. The orange point follows the regression line and the price changes." width="100%">
  </picture>
</a>

## Pick an experiment

| Course | Open a lesson | Final project |
| --- | --- | --- |
| scikit-learn | [When does the nearest fruit change the vote?](https://logiclune.github.io/gradkite/#learn/3) | [Choose a house-price model](https://logiclune.github.io/gradkite/#learn/11) |
| Deep learning with PyTorch | [When does a learning rate overshoot?](https://logiclune.github.io/gradkite/#learn/19) | [Train a network to control a lamp](https://logiclune.github.io/gradkite/#learn/23) |
| FastAPI | [Why did the API reject this request?](https://logiclune.github.io/gradkite/#learn/28) | [Serve price predictions](https://logiclune.github.io/gradkite/#learn/35) |
| Computer vision with OpenCV | [Can you isolate the windows of a house?](https://logiclune.github.io/gradkite/#learn/41) | [Count objects on a tray](https://logiclune.github.io/gradkite/#learn/47) |

Each course includes 12 lessons. Each lesson has a visual experiment, a real Python example, a challenge, a follow-up question and a short code exercise. Begin anywhere. Your browser remembers your progress.

## Start in a minute

1. [Open GradKite](https://logiclune.github.io/gradkite/) or [download GradKite.html](https://github.com/LogicLune/gradkite/releases/latest/download/GradKite.html) and open it in Chrome. No account or Python installation is required to study.
2. Move **House size** from 1,800 to 2,000 sq ft. Watch the estimate rise from $320,000 to $350,000. What happens if you add another 100 sq ft?
3. Read **Concept**, then switch to **Code example** and change the input. **New to Python?** explains the syntax.
4. In **Practice**, reach the target and press **Check result**. Answer the question to earn a checkmark, then try the missing Python token.

Use **Ctrl+K** or **Command+K** to search. On a phone, tap the menu to switch courses. The avatar opens progress. Use the bookmark to revisit a lesson.

## What runs on your device

Python generated the **543 interactive settings** in [lessons.json](./lessons.json). The browser looks up the matching result as you change an input. The code drill checks a missing token. To run your own edits, open the corresponding [Python file](./examples) in a local Python environment. The FastAPI examples use an in-process test client.

Bookmarks, answers and practice drafts stay in browser storage. The online and offline copies keep separate progress. Keep the offline file in the same location and use the same browser profile. Private windows or clearing storage can remove your progress.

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

To regenerate examples in a fresh project copy, use a separate environment with Python 3.14 on Linux x86-64. Allow space for CPU PyTorch and the scientific libraries. The generator runs the trusted source snippets in course.py and writes lessons.json. Only run it on code you trust.

```sh
python3 -m venv .venv
.venv/bin/python -m pip install torch==2.15.0+cpu --index-url https://download.pytorch.org/whl/cpu
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python course.py
npm run build
```

The **examples** folder has a ready-to-edit Python file for every lesson, grouped by course. Try `.venv/bin/python examples/01-scikit-learn/01-linear-regression.py` in this environment. To experiment with a different value, copy the file as lesson.py, edit the inputs and use `.venv/bin/python lesson.py`. You can also install just the packages listed under **New to Python?** for a single course. Floating-point results may vary with hardware or library versions.

## Source guide

- App.jsx handles navigation, persistence, playback, questions and examples.
- Visual.jsx renders the plots, diagrams and pixel experiments.
- Art.jsx contains the original vector artwork. Drill.jsx holds the Python exercises.
- course.py defines and executes the lesson examples. lessons.json is the resulting offline dataset.
- app.css and build.mjs produce the single-file interface. THIRD-PARTY.txt contains library and font notices.
- checks.mjs exercises the interface and writes the test log. [TESTS.md](./TESTS.md) gives release results.

## References

[Scikit-learn’s getting started guide](https://scikit-learn.org/stable/getting_started.html) informed the sequence from fitting to validation and pipelines. [PyTorch Learn the Basics](https://docs.pytorch.org/tutorials/beginner/basics/intro.html) informed the path from tensors to training. [FastAPI’s tutorial](https://fastapi.tiangolo.com/tutorial/) informed the separation of path, query, body and validation. [OpenCV’s image processing guide](https://docs.opencv.org/4.x/d2/d96/tutorial_py_table_of_contents_imgproc.html) informed the progression from pixels to masks and shapes.

[TensorFlow Playground](https://playground.tensorflow.org/) inspired placing controls beside live results. The searchable catalogs in [Details](https://www.details.so/inspo) and [UI Discovery](https://uidiscovery.com/screens) informed quick lookup and short, grouped navigation. No gallery artwork or example code was copied.
