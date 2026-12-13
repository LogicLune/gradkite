import original from "./lessons.json" with { type: "json" };
import labs from "./labs.json" with { type: "json" };
import foundations from "./foundations.mjs";
import linux from "./linux.mjs";
import frontend from "./frontend.mjs";

// The first 48 IDs are permanent. Links and local progress from 1.0 use those numbers.
export const lessons = [
  ...original,
  ...labs.slice(0, 27),
  ...foundations,
  ...linux,
  ...frontend,
  ...labs.slice(27),
];
export const courses = [
  "Scikit-learn",
  "Deep Learning",
  "FastAPI",
  "Computer Vision",
  "PyTorch",
  "General Knowledge",
  "Linux",
  "Frontend",
  "Backend",
];
const span = (first, count) =>
  Array.from({ length: count }, (_, n) => first + n);
export const paths = [
  ...[0, 1, 2, 3].map((c) => [
    ...span(c * 12, 11),
    ...span(48 + c * 3, 3),
    c * 12 + 11,
  ]),
  span(60, 15),
  span(75, 15),
  span(90, 30),
  span(120, 15),
  span(135, 15),
];
export const order = [5, 6, 7, 8, 2, 0, 1, 4, 3];
export const sequence = order.flatMap((i) => paths[i]);
export const course = (id) => paths.findIndex((p) => p.includes(id));
export const number = (id) =>
  String(paths[course(id)].indexOf(id) + 1).padStart(2, "0");
export const after = (id) => sequence[sequence.indexOf(id) + 1];
export const before = (id) => sequence[sequence.indexOf(id) - 1];
export const terms = foundations.flatMap((l, i) =>
  l.items.map((item, j) => ({ ...item, id: 75 + i, index: j })),
);
export const commands = linux.flatMap((l, i) =>
  l.items.map((item, j) => ({ ...item, id: 90 + i, index: j })),
);
export const sample = (l, item) =>
  item.example ?? l.code.replaceAll("@v", String(item.v));
export const position = (l, item) =>
  l.kind === "terms" || l.kind === "web" || l.kind === "shell"
    ? item.v + " of " + l.items.length
    : item.v.toLocaleString("en-US") +
      (l.unit === "%" ? "%" : l.unit ? " " + l.unit : "");
