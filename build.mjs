import fs from "node:fs";
import { build } from "esbuild";
const file = "GradKite.html";
const code = (
  await build({
    entryPoints: ["App.jsx"],
    jsx: "automatic",
    bundle: true,
    minify: true,
    write: false,
    target: "es2021",
    legalComments: "inline",
    define: { "process.env.NODE_ENV": '"production"' },
  })
).outputFiles[0].text;
const font = (path) =>
  fs.readFileSync("node_modules/" + path).toString("base64");
const css = fs
  .readFileSync("app.css", "utf8")
  .replace(
    "FONT_BASE",
    font("@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2"),
  );
const licenses = [
  "react",
  "react-dom",
  "scheduler",
  "lucide-react",
  "@fontsource-variable/dm-sans",
]
  .map(
    (pkg) =>
      pkg + "\n" + fs.readFileSync("node_modules/" + pkg + "/LICENSE", "utf8"),
  )
  .join("\n\n");
fs.writeFileSync("THIRD-PARTY.txt", licenses);
const icon = fs.readFileSync("docs/gradkite.svg").toString("base64");
const base = "https://logiclune.github.io/gradkite/";
const title =
  "GradKite | Learn machine learning with interactive Python examples";
const description =
  "Explore 48 interactive lessons in scikit-learn, PyTorch, FastAPI and computer vision. Change inputs, see predictions and practice Python. No account required.";
const head = `<title>${title}</title>
<link rel="icon" href="data:image/svg+xml;base64,${icon}">
<link rel="canonical" href="${base}">
<meta name="theme-color" content="#6442e9">
<meta name="application-name" content="GradKite">
<meta name="description" content="${description}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="GradKite">
<meta property="og:url" content="${base}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${base}preview.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="GradKite predicting a house price from its size with a moving regression line marker">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${base}preview.png">`;
const html =
  '<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; script-src \'unsafe-inline\'; font-src data:; img-src data:; base-uri \'none\'; form-action \'none\'">' +
  head +
  "<style>" +
  css +
  '</style></head><body><div id="root"><h1>GradKite</h1><p>Learn machine learning through 48 interactive Python lessons in scikit-learn, PyTorch, FastAPI and computer vision.</p><noscript>Enable JavaScript to run the examples and practice exercises.</noscript></div><script>' +
  code.replaceAll("</script", "<\\/script") +
  "</script><template id='third-party-licenses'>" +
  licenses.replaceAll("&", "&amp;").replaceAll("<", "&lt;") +
  "</template></body></html>";
fs.writeFileSync(file, html);
fs.writeFileSync("docs/index.html", html);
console.log("Built", file, fs.statSync(file).size, "bytes");
