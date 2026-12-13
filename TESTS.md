# GradKite 2.0.0 verification

Two fresh dependency installs, independent builds and clean Chrome profiles produced identical test results. The single-file app and GitHub Pages entry file have this SHA-256 digest.

```text
920256a301477a201a82259368b6b716110b61cc2e38d383537d25237d7e5295
```

| Release scan | Tested | Passed | Failed | Blocked in suite | Fixes needed | Retests after fixes |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 7,399 | 7,399 | 0 | 0 | 0 | 0 |
| 2 | 7,399 | 7,399 | 0 | 0 | 0 | 0 |

The tests include repeated checks at different settings. Both scans exercised all 150 lessons and all 1,181 settings. Each lesson included a failed goal attempt, the right goal, both quiz distractors, the correct answer and typed recall. The tests also exercised search, bookmarks, reopening every saved lesson, navigation across courses, keyboard interaction, touch emulation, chart dragging, animation controls, reduced motion, code copying, retries, saved drafts, disabled storage and migration from version 1.

The runner checked 470 layouts and ran 41 automated axe audits per scan. The suite includes all lessons at 320 CSS pixels, selected larger views through 1920 pixels, mobile rotation and enlarged text. The offline app made no network calls during the scans. Build checks included Biome correctness lint, dependency audit and a credential pattern scan.

## Additional checks

- Regenerating the two Python datasets reproduced all 875 settings byte for byte. All 90 standalone Python files also produced their expected starting outputs.
- Searching each of 127 terms and 120 commands opened the correct lesson and item.
- During development, fixes addressed duplicated tokens in coding drills, conflicting diagram styles, animated text contrast, an ambiguous heading selector in the tests and exact-case ranking in Linux command search. In particular, searching for stat -c %a run.sh must prioritize the lowercase option over %A. The keyboard test also caught Enter reactivating the search button after a jump inside the same lesson. That run stopped with 7,387 passes and one runner failure. The fix prevents this second activation and the test now checks for a closed dialog after each jump. Both full release scans ran after the fixes.

## Local performance samples

| Scan | HTML load | Initial layout shift | Animation frames | Longest frame |
| --- | ---: | ---: | --- | ---: |
| 1 | 405 ms | 0.009 | 32 in 525 ms | 22 ms |
| 2 | 616 ms | 0.010 | 31 in 514 ms | 25 ms |

These timings come from a single Linux PC. They vary with system load. Physical phones, other browser engines, screen-reader use and real operating system changes were outside this test. The terminal runs simulations and never executes learner input. Passing a challenge measures completion of the exercise.

## Reproduce

Follow the [build instructions](README.md#rebuilding-the-app) in two fresh copies with separate report names. The packaged ZIP contains both JSON test logs in the verification folder.
