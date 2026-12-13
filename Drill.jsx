import { CodeXml, Check } from "lucide-react";
// Every missing token comes from an executed example. This checks a single blank.
export const drills = [
  [".predict", "Call the method that estimates a price for a new size."],
  ["test_size", "Name the argument that holds back test rows."],
  [".transform", "Use the fitted scaler without fitting it again."],
  ["n_neighbors", "Set the number of voters."],
  [".predict_proba", "Get probabilities for both classes."],
  ["max_depth", "Limit how many decisions the tree can make on one path."],
  ["n_estimators", "Set the number of trees in the forest."],
  ["n_clusters", "Choose how many groups to find."],
  [">=", "Include messages exactly at the cutoff and above it."],
  ["cv=", "Name the argument that chooses the number of folds."],
  [".fit", "Train both stages of the pipeline."],
  [
    "mean_absolute_error(y[1",
    "Measure the average absolute miss on validation data.",
  ],
  [".reshape", "Rearrange the numbers into the requested grid."],
  ["weight +", "Add the starting offset to the weighted signal."],
  [".relu", "Keep positive numbers and clip negative ones to zero."],
  [".sum", "Add the hidden unit values."],
  [".mse_loss", "Calculate mean squared error."],
  [".backward", "Compute the gradient of the loss."],
  [".step", "Ask the optimizer to update the weight."],
  ["rate *", "Multiply the rate by the slope."],
  ["batch_size", "Name the argument controlling group size."],
  [".softmax", "Turn the logits into probabilities."],
  [".train", "Enable training mode for dropout."],
  [".sigmoid", "Turn the binary logit into a probability."],
  ['.get("/hello', "Choose the HTTP method for reading a greeting."],
  ["book_id: int", "Require a whole number for the book ID."],
  ["limit: int", "Name the query parameter that caps the list."],
  ['.post("/quote', "Register the method that receives the order body."],
  ["le=5", "Apply an inclusive upper bound of 5."],
  ["response_model", "Set the schema for outgoing data."],
  ["status_code=201", "Fill in the Created status."],
  ["HTTPException(404", "Fill in the Not Found status."],
  ["Depends(offset", "Ask FastAPI to supply the dependency."],
  ["asyncio.gather", "Schedule the independent waits together."],
  ["assert r.status_code", "Check the expected status with a Python keyword."],
  ["Field(ge", "Use Pydantic to constrain the size field."],
  ["np.clip", "Limit the result to the display range."],
  ["13, 2]", "Choose the red channel index in BGR order."],
  ["6:14", "Choose the exclusive stop after row 13."],
  [".resize", "Change the image dimensions."],
  [".GaussianBlur", "Apply Gaussian smoothing."],
  [".threshold", "Use a single brightness cutoff."],
  [".Sobel", "Compute a directional Sobel gradient."],
  [".Canny", "Find edges with two thresholds."],
  [".dilate", "Expand the foreground."],
  [".MORPH_OPEN", "Choose erosion followed by dilation."],
  [".connectedComponents", "Label touching groups of foreground pixels."],
  ["n - 1", "Exclude the background from the final count."],
];
const special = {
  9: "cv",
  11: "mean_absolute_error",
  13: "+",
  19: "*",
  24: "get",
  25: "int",
  26: "limit",
  27: "post",
  28: "le",
  30: "201",
  31: "404",
  32: "Depends",
  33: "gather",
  34: "assert",
  35: "Field",
  36: "clip",
  37: "2",
  38: "14",
  47: "1",
};
export function Drill({ S, patch, id, L }) {
  const [marker, basic] = drills[id] || ["", ""],
    token = L.drill?.[1] ?? special[id] ?? marker.replace(/^\./, "");
  const task = L.drill
    ? L.kind === "terms"
      ? L.task
      : L.kind === "shell"
        ? L.task
        : "Complete this line from the worked example."
    : basic;
  const line = L.drill
    ? L.drill.join("")
    : L.code
        .replaceAll("@v", String(L.goal))
        .split("\n")
        .find((s) => s.includes(marker))
        .trim();
  const at = L.drill
    ? L.drill[0].length
    : line.indexOf(marker) + marker.indexOf(token);
  const value = S.drafts?.[id] ?? "",
    verdict = S.score?.[id];
  return (
    <form
      className="drill"
      onSubmit={(e) => {
        e.preventDefault();
        patch({
          score: {
            ...S.score,
            [id]:
              L.kind === "terms"
                ? value.trim().toLowerCase() === token.toLowerCase()
                : value.trim() === token,
          },
        });
      }}
    >
      <h2>
        <CodeXml />{" "}
        {L.kind === "terms"
          ? "Recall the term"
          : L.kind === "shell"
            ? "Command recall"
            : L.kind === "web"
              ? "Code practice"
              : "Python practice"}
      </h2>
      <p>{task}</p>
      <div className="snippet">
        <code>
          {line.slice(0, at)}
          <input
            type="text"
            aria-label={
              L.kind === "terms"
                ? "Missing term"
                : L.kind === "shell"
                  ? "Missing command"
                  : "Missing code"
            }
            required
            value={value}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            onChange={(e) =>
              patch({
                drafts: { ...S.drafts, [id]: e.target.value },
                score: { ...S.score, [id]: null },
              })
            }
            style={{ width: Math.max(5, token.length + 2) + "ch" }}
            placeholder="…"
          />
          {line.slice(at + token.length)}
        </code>
      </div>
      <button className="textBtn" type="submit">
        {L.kind === "terms"
          ? "Check term"
          : L.kind === "shell"
            ? "Check command"
            : "Check code"}{" "}
        <Check />
      </button>
      {verdict != null && (
        <p role="status" className={verdict ? "success" : "warning"}>
          {verdict
            ? "Correct. This matches the example."
            : "Try again. The missing part starts with “" +
              token[0] +
              "”. Check the example for the exact spelling."}
        </p>
      )}
    </form>
  );
}
