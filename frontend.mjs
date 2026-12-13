// Small, fixed examples. The preview uses only trusted markup, no user HTML or scripts.
const lessons = [];
const chips = "<span>Tea</span><span>Rice</span><span>Oats</span>";
const tiles = '<div class="shelf">' + chips + "</div>";
function demo(
  title,
  summary,
  idea,
  why,
  label,
  lines,
  task,
  question,
  answers,
  token,
  language = "HTML + CSS",
) {
  const goal = task[1];
  const items = lines.map(([example, result, preview], index) => ({
    v: index + 1,
    example,
    result,
    preview: preview ?? example,
  }));
  const source = items[goal - 1].example;
  const marker = typeof token === "string" ? token : token[0];
  const word = typeof token === "string" ? token : token[1];
  const line = source.split("\n").find((s) => s.includes(marker));
  if (!line) throw Error(title);
  const cut = line.indexOf(marker) + marker.indexOf(word);
  lessons.push({
    kind: "web",
    title,
    summary,
    idea,
    why,
    task: task[0],
    goal,
    question,
    answers: answers.split("|"),
    reason: why,
    items,
    drill: [line.slice(0, cut), word, line.slice(cut + word.length)],
    label,
    start: 1,
    unit: "",
    out: "Preview",
    steps: [idea, items[goal - 1].result, why],
    code: items.map((x) => x.example).join("\n"),
    language,
  });
}
demo(
  "HTML Structure",
  "Choose the right element for a page title.",
  "HTML tells a browser what each piece of information means. Opening and closing tags surround content. A heading starts a named section.",
  "Screen-reader users can navigate by heading. Large bold text alone does not give a title that role.",
  "Element",
  [
    ["<p>Tea shop</p>", "A paragraph"],
    ["<strong>Tea shop</strong>", "Strong importance"],
    ["<h1>Tea shop</h1>", "Main heading"],
    ["<h2>Tea shop</h2>", "Section heading"],
  ],
  ["Mark the shop name as the main heading.", 3],
  "How should a subsection under the main title start?",
  "h2|strong|span",
  "h1",
  "HTML",
);
demo(
  "Accessible Images",
  "Give an image an alternative that explains its purpose.",
  "An alt attribute provides a text replacement. A purely decorative image should have an empty alternative. The preview shows possible replacements for a product photo.",
  "Describe the information a person needs in context. A filename rarely explains the product.",
  "Alternative",
  ["photo.jpg", "Blue ceramic mug", ""].map((a) => [
    '<img src="mug.png" alt="' + a + '">',
    a || "Decorative image",
    '<div class="mug"></div><p>' + (a || "No spoken label") + "</p>",
  ]),
  ["Choose the useful description of a product photo.", 2],
  "Which alternative suits a purely decorative pattern?",
  "An empty alt value|A file path|The word image",
  "alt",
  "HTML",
);
demo(
  "Forms and Labels",
  "Connect a text label to an input by its ID.",
  "Labels name fields. The label’s for attribute should match the input ID exactly. A placeholder disappears as the learner types.",
  "Linking them makes clicking the label focus the field and gives assistive technology a name to announce.",
  "Label target",
  ["first", "email", "other"].map((a) => [
    '<label for="' + a + '">Email</label>\n<input id="email" type="email">',
    a === "email" ? "Linked label" : "Unlinked label",
    '<label for="' +
      a +
      '">Email</label><br><input id="email" type="email" value="lea@example.org"><p>for = ' +
      a +
      " · id = email</p>",
  ]),
  ["Match the label to the email field.", 2],
  "What connects the two elements?",
  "Matching for and id|The font color|The placeholder",
  "for",
  "HTML",
);
function style(
  title,
  summary,
  idea,
  why,
  label,
  values,
  render,
  task,
  q,
  opts,
  token,
  html = tiles,
) {
  demo(
    title,
    summary,
    idea,
    why,
    label,
    values.map((v) => {
      const css = render(v);
      return [
        "<style>\n" + css + "\n</style>\n" + html,
        String(v),
        "<style>" + css + "</style>" + html,
      ];
    }),
    task,
    q,
    opts,
    token,
  );
}
style(
  "CSS Selectors",
  "Choose which labels receive a style.",
  "A CSS rule pairs a selector with declarations. A class can address a group. A child selector narrows which elements match.",
  "Selecting only the intended element avoids changing every label on the page.",
  "Selector",
  ["span", "span:first-child", "span:last-child"],
  (v) => v + " { background: #5533bb; color: white; }",
  ["Highlight only the last product.", 3],
  "Which part tells CSS what to match?",
  "Selector|Value|Closing brace",
  "last-child",
);
style(
  "The Box Model",
  "Change the space between content and its border.",
  "A box contains its content, padding and border. Margin sits outside that border. With content-box sizing, padding adds to the declared content width.",
  "When a layout is too wide, check padding and borders as well as the declared width. A 100 px content width plus 16 px on each side and two 2 px borders makes 136 px.",
  "Padding",
  ["0px", "8px", "16px", "32px"],
  (v) =>
    ".card { box-sizing: content-box; width:100px; border:2px solid #6543ec; padding:" +
    v +
    "; }",
  ["Set the outside width to 136 pixels.", 3],
  "Which space sits outside the border?",
  "Margin|Padding|Content",
  "padding",
  '<div class="card">Tea</div>',
);
style(
  "Flexbox",
  "Move a row of items along its main axis.",
  "Flexbox lays children out along one main direction. With a row, justify-content distributes horizontal free space.",
  "Use space-between to place the first and last items at opposite edges. The container needs spare space for the effect to show.",
  "Alignment",
  ["flex-start", "center", "space-between", "flex-end"],
  (v) => ".shelf { display:flex; justify-content:" + v + "; }",
  ["Leave equal gaps between the products and no extra space at the edges.", 3],
  "What controls distribution along the main axis?",
  "justify-content|font-size|border-radius",
  "justify-content",
);
style(
  "CSS Grid",
  "Turn one list into a grid of equal columns.",
  "Grid divides the available width into tracks. One fr represents a share of the remaining space. repeat avoids writing the same track size many times.",
  "Equal columns can fit cards with different text. Six products fill three rows when there are two columns.",
  "Column count",
  [1, 2, 3, 4],
  (v) =>
    ".shelf { display:grid; gap:5px; grid-template-columns: repeat(" +
    v +
    ",1fr); }",
  ["Arrange six products into two rows of three.", 3],
  "How many rows do two columns produce?",
  "3|2|6",
  "repeat",
  '<div class="shelf">' +
    chips +
    "<span>Milk</span><span>Fruit</span><span>Soup</span></div>",
);
style(
  "Responsive Layouts",
  "Let the number of columns follow the available width.",
  "An auto-fit grid creates as many tracks as fit. minmax gives each track a minimum size. Try several fixed container widths to see where the extra column appears.",
  "Give content enough room before adding a column. Two 80 px tracks and an 8 px gap require 168 px.",
  "Width",
  ["130px", "160px", "168px", "256px"],
  (v) =>
    ".shelf { display:grid; width:" +
    v +
    "; gap:8px; grid-template-columns:repeat(auto-fit,minmax(80px,1fr)); }",
  ["Find the narrowest option with two columns.", 3],
  "How much width do three columns need here?",
  "256 px|240 px|248 px",
  "minmax",
);
style(
  "Keyboard Focus",
  "Compare focus indicators for a keyboard user.",
  "Keyboard users move among controls with Tab. The example models a focused button using a class so the ring stays visible. In your own interface, apply this style to :focus-visible.",
  "An outline is drawn outside the border without consuming layout space. Keep a clearly visible ring around the current control.",
  "Ring width",
  ["1px", "2px", "4px", "6px"],
  (v) => ".focused { outline:" + v + " solid #5034c3; outline-offset:5px; }",
  ["Show the four-pixel focus ring.", 3],
  "Which selector is designed for keyboard focus indication?",
  ":focus-visible|:first-child|:disabled",
  "outline-offset",
  '<button class="focused">Add to cart</button>',
);
function js(
  title,
  summary,
  idea,
  why,
  label,
  values,
  render,
  task,
  q,
  opts,
  token,
) {
  demo(
    title,
    summary,
    idea,
    why,
    label,
    values.map((v) => {
      const [code, output] = render(v);
      return [
        code,
        String(output),
        '<div class="receipt"><small>Browser output</small><h2>' +
          output +
          "</h2></div>",
      ];
    }),
    task,
    q,
    opts,
    token,
    "JavaScript",
  );
}
js(
  "Values and Types",
  "Compare numeric addition with text concatenation.",
  "Form values often arrive as strings. The plus operator joins text when one side is a string. Convert the value before adding numbers.",
  'The string "2" joined to 3 becomes "23". Number converts numeric text for arithmetic. Validate the input before relying on the result.',
  "Expression",
  [0, 1, 2],
  (i) =>
    [
      ['console.log("2" + 3)', "23"],
      ['console.log(Number("2") + 3)', 5],
      ["console.log(2 * 3)", 6],
    ][i],
  ["Convert the text and add 3 to get 5.", 2],
  "What type does an ordinary text input value use?",
  "String|Number|Boolean",
  "Number",
);
js(
  "Lists and Filters",
  "Keep only prices that fit the budget.",
  "An array holds an ordered list. filter calls a function for each value and builds a new array from the values that pass.",
  "You can show affordable items while preserving the complete original list for a different budget.",
  "Budget",
  [10, 20, 30, 40],
  (v) => [
    "const prices = [10, 20, 30, 40]\nconsole.log(prices.filter(p => p <= " +
      v +
      ').join(", "))',
    [10, 20, 30, 40].filter((x) => x <= v).join(", "),
  ],
  ["Keep exactly the first three prices.", 3],
  "Does filter modify the original array?",
  "No, it returns a new one|Yes, it deletes entries|Yes, it sorts them",
  "filter",
);
js(
  "Events and State",
  "Update the cart count after each click.",
  "An event handler is a function that responds to an action. State is the current information the interface uses. This example replays the click function a chosen number of times.",
  "A visible badge should be derived from one source of truth. When the count changes, update what the user sees.",
  "Clicks",
  [0, 1, 2, 3, 4],
  (v) => [
    "let count = 0\nfunction onClick() { count += 1 }\nfor (let i=0; i<" +
      v +
      '; i++) onClick()\nconsole.log(count + " in cart")',
    v + " in cart",
  ],
  ["Replay three clicks.", 4],
  "What stores the changing number?",
  "count|The function name|The text label",
  "count +=".split(" ")[0],
);
js(
  "Loading and Errors",
  "Show the right view while an order request runs.",
  "A request can be pending, fulfilled or failed. A successful empty response deserves its own message. The example uses sample states without contacting a server.",
  "An error message with a retry action helps a person recover. Treating a failed request as an empty cart could hide orders.",
  "Request state",
  ["pending", "empty", "ok", "error"],
  (v) => [
    'const messages = {pending:"Loading", empty:"No orders", ok:"Order ready", error:"Try again"}\nconsole.log(messages["' +
      v +
      '"])',
    {
      pending: "Loading",
      empty: "No orders",
      ok: "Order ready",
      error: "Try again",
    }[v],
  ],
  ["Find the state that should offer a retry.", 4],
  "What should a successful empty response show?",
  "No orders|Try again|Keep loading",
  "error",
);
js(
  "Read a JSON Response",
  "Decode a sample response before rendering a price.",
  "A JSON response can contain a number inside a named field. Parse the text and read that field before formatting it for the page.",
  "Use the data contract agreed with the backend. A field called total should have the same meaning and units on both sides.",
  "Total",
  [12, 24, 36, 48],
  (v) => [
    'const text = \'{"total":' +
      v +
      '}\'\nconst order = JSON.parse(text)\nconsole.log("$" + order.total.toFixed(2))',
    "$" + v + ".00",
  ],
  ["Show a total of $36.00.", 3],
  "Which method decodes JSON text?",
  "JSON.parse|JSON.stringify|toFixed",
  "parse",
);
js(
  "Project · Cart Summary",
  "Compute the visible total from quantity and unit price.",
  "Start with a quantity, multiply by an integer price in cents, then format the total for the user. The example models the page after each quantity change.",
  "Keeping money in whole cents avoids many rounding surprises. The server must independently calculate the actual order total before accepting an order.",
  "Quantity",
  [1, 2, 3, 4, 5, 6],
  (v) => [
    "const qty = " +
      v +
      '\nconst unitCents = 325\nconst total = qty * unitCents\nconsole.log(qty + (qty === 1 ? " item" : " items") + " · $" + (total / 100).toFixed(2))',
    v + (v === 1 ? " item" : " items") + " · $" + (v * 3.25).toFixed(2),
  ],
  ["Make the cart total $16.25.", 5],
  "Where should the final price be validated?",
  "On the server|Only in the page|In the product image",
  "unitCents",
);
export default lessons;
