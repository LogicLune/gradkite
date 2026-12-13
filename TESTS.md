# GradKite 2.1.0 verification

Two fresh dependency installs, independent builds and clean Chrome profiles produced identical test results. The single-file app and GitHub Pages entry file have this SHA-256 digest.

```text
fc366619298e662acb1d29aee420e5c0c5cbebcddf904160d79bd16226166642
```

| Release scan | Tested | Passed | Failed | Blocked in suite | Fixes needed | Retests after fixes |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 8,850 | 8,850 | 0 | 0 | 0 | 0 |
| 2 | 8,850 | 8,850 | 0 | 0 | 0 | 0 |

The tests include repeated checks at different settings. Both scans exercised all 150 lessons and all 1,181 settings. Each lesson included a failed goal attempt, the right goal, both quiz distractors, the correct answer and typed recall. The tests also exercised search, bookmarks, reopening every saved lesson, navigation across courses, keyboard interaction, touch emulation, chart dragging, animation controls, reduced motion, code copying, retries, saved drafts, disabled storage and migration from version 1.

The runner checked 471 layouts and ran 42 automated axe audits per scan. The suite includes all lessons at 320 CSS pixels, selected larger views through 1920 pixels, mobile rotation and enlarged text. The offline app made no network calls during the scans. Build checks included Biome correctness lint, dependency audit and a credential pattern scan.

## Additional checks

- Each release scan checked 150 explanations, 150 reasons to use the concept, 240 walkthroughs and 240 alternatives. Each Linux example has its own command-specific explanation. Checks compared the rendered text with the bundled material.
- The tests switched commands, followed the separate path steps, reset the demonstration, loaded worked examples, opened the relevant source, returned to the concept and checked the mobile layout.
- A separate search check opened all 127 terms and 120 commands. Keyboard checks covered Enter within the same lesson and between lessons. The Bash parser checked 120 sample commands and 97 alternative snippets in syntax-only mode.
- The release fixes the missing definitions and alternatives, adds a direct reading shortcut and pauses playback when switching to the explanation. Both release runs include those changes.
- These checks verify interface behavior and example consistency. They do not execute every alternate method or establish learning outcomes.

## Local performance samples

| Scan | HTML load | Initial layout shift | Animation frames | Longest frame |
| --- | ---: | ---: | --- | ---: |
| 1 | 504 ms | 0.009 | 32 in 525 ms | 22 ms |
| 2 | 491 ms | 0.009 | 32 in 522 ms | 20 ms |

These timings come from a single Linux PC. They vary with system load. Physical phones, other browser engines, screen-reader use and real operating system changes were outside this test. The terminal runs simulations and never executes learner input. Passing a challenge measures completion of the exercise.

## Reproduce

Follow the [build instructions](README.md#rebuilding-the-app) in two fresh copies with separate report names. The packaged ZIP contains both JSON test logs in the verification folder.
