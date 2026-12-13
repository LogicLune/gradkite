# GradKite 1.0.0 verification

Both scans used fresh dependency installs, independent builds and clean Chrome profiles on Linux x86-64. The offline HTML, desktop installation and GitHub Pages entry point have the same SHA-256 hash.

```text
4677a6f3d85463545d2b68fea6a5668f5b851190cfe1470cd0acdf6ef1fdf420
```

| Scan | Tested | Passed | Failed | Blocked in suite | Fixes needed | Retests after fixes |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| First build | 2,686 | 2,686 | 0 | 0 | 0 | 0 |
| Clean rebuild | 2,686 | 2,686 | 0 | 0 | 0 | 0 |

The test logs include repeated cases for different values. Each run exercised all 48 lesson routes, all 543 settings, expected code and outputs, practice targets, wrong answers, retries, saved lessons, completed challenges and Python blanks. The suite also covered search, keyboard controls, chart dragging, animated playback, touch emulation, narrow layouts, large text, reduced motion, reloads and storage failure. Browser tests ran offline.

The price example started at $320,000, rose to $350,000 at 2,000 square feet, and retained a successful practice answer on reload. Separate smoke tests exercised the installed file on Ubuntu. Chrome loaded the lesson with zero HTTP requests from the installed file.

## Reproduction

Use the [build instructions](README.md#rebuilding-the-app). Each scan used Node 26, Chrome 158, Playwright 1.66 and axe-core 4.14. Builds used `npm ci` and `npm run build`. Run `node checks.mjs local-check` to produce a local report. The versioned project ZIP includes both release reports under **verification**.

Both runs checked 23 interface states with axe, checked the npm dependency audit, scanned for common credential patterns and tracked browser errors. No violations were reported by these automated checks. The two desktop opening screenshots matched. Biome's JavaScript correctness checks also ran for the React and Node sources, omitting framework-specific checks for Solid, React Native and Qwik and the browser-only ban on Node modules.

| Sample | Local HTML load | Initial layout shift | Frames sampled | Longest frame |
| --- | ---: | ---: | --- | ---: |
| First | 492 ms | 0.009 | 25 in 513 ms | 121 ms |
| Second | 572 ms | 0.009 | 31 in 511 ms | 24 ms |

Timing varies with load. A long frame in the first sample could cause a brief pause. The automated checks do not cover physical touchscreens, other browser engines or real screen-reader use. A passing test suite cannot certify accessibility or security.
