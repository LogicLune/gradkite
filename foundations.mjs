// Original explanations and worked scenarios. A row is term, meaning, input and outcome.
const topics = `Data Basics|Follow a café order from a single fact to a table.|A sales report works best when each order follows the same structure. A photograph of a receipt needs an extra step before a program can sum the totals.|Find the text format that separates fields with commas.|CSV|Which record already has a fixed set of columns?|A row in an orders table|An audio message|A photo of a receipt|A table assigns each value to a named column.
Data|A recorded fact that you can use to answer a question.|Tea sold today|24 cups
Dataset|A collection of related observations that you can study together.|7 daily counts|One week of sales
Structured data|Information arranged in fields with consistent meanings.|Tea · 24 · 30|Item · count · price
Unstructured data|Content that needs interpretation before it fits into regular fields.|Receipt photo|An image of the order
Semi-structured data|Keys or tags identify fields, even when different records have different keys.|{"cups":24}|cups → 24
CSV|A text format that commonly separates fields with commas and records with new lines.|item,qty|Tea,24

Types and Averages|Choose a useful way to describe a group of values.|A typical price can change depending on the measure you choose. Compare the middle price with an average after adding one very expensive item.|Find the middle value after sorting.|Median|Which measure changes most if the last value in 2, 4, 9 becomes 90?|Mean|Median|Number of items|Every value contributes to the mean. The middle value stays at four.
Numerical data|Measurements or counts where arithmetic has a clear meaning.|2 + 3 cups|5 cups
Categorical data|Labels for kinds of things. You can count how often each occurs.|Tea, coffee, tea|2 kinds
Ordinal data|Labels with an order but no promise of equal gaps.|S, M, L|M is above S
Mean|Add all values and divide by how many you have.|2 + 4 + 9|15 ÷ 3 = 5
Median|Sort and take the middle value. Average the middle pair for an even count.|9, 2, 4|2, 4, 9 → 4
Mode|The value that occurs most often. Several values can tie.|2, 4, 4, 9|4 occurs twice
Range|The distance from the smallest observation to the largest.|2, 4, 9|9 − 2 = 7

Spread and Cleaning|Check whether a number belongs before trusting the average.|Two stores can have equal average sales and very different demand swings. Inspect odd entries and blanks before making a forecast.|Find the measure of spread expressed in the original units.|Standard deviation|What should happen first when a value looks extreme?|Check the source|Always erase it|Replace it with zero|An unusual value could be a real event or a recording error.
Variance|For a population, the mean of squared distances from the mean.|2, 4, 6|8 ÷ 3 ≈ 2.67
Standard deviation|The square root of variance gives spread in the original units.|Variance of 9 cups²|3 cups
Correlation|Pearson correlation measures linear association from −1 to 1 when both variables vary. It cannot prove cause.|x doubles into y|r = +1
Outlier|An observation far from its usual neighbors, worth checking.|4, 5, 6, 90|Inspect 90
Missing value|A measurement that was never recorded. Its actual value is unknown.|Blank quantity|Unknown
Data cleaning|Fix confirmed inconsistencies and handle missing or repeated records with an explicit rule.|“ tea ” and “Tea”|One product name
EDA|Exploratory data analysis uses summaries and plots to spot patterns and problems.|Daily sales chart|Weekend peak

From Data to Predictions|Separate the recipe for learning from the model it produces.|When a new order arrives, a prediction should use the model you already trained. Measuring training and inference separately explains why a slow training job can still serve a quick result.|Find the stage that uses a fitted model on a new input.|Inference|What is a label in a delivery-time predictor?|Actual delivery time|Distance alone|The training program|The label is the known answer paired with the training input.
AI|Artificial intelligence covers systems that perform tasks such as planning or recognizing patterns.|Road network|Route plan
Machine learning|A system learns a rule from examples to use on future cases.|Past journeys|Time estimate
Deep learning|A multilayer neural network learns intermediate representations along with its prediction.|Image pixels|Object category
Model|A fitted rule or set of parameters that turns an input into a prediction.|3 km × 4 min/km|12 minutes
Algorithm|A sequence of operations for solving a problem or fitting a model.|Try different splits|Choose a tree split
Feature|An input measurement available when making a prediction.|Trip record|Distance in km
Label / Target|The outcome a supervised model tries to estimate.|Completed journey|Actual minutes
Training|Adjust model parameters using the examples available for learning.|Past trips + times|Fitted rule
Inference|Apply the fitted rule to a new case without updating its weights.|New 5 km trip|20 minutes

How Models Learn|Match your available feedback to a learning task.|Check how a model behaves on examples it did not study. A very high score on familiar rows can hide poor predictions on real orders.|Find the failure where the model remembers training examples too closely.|Overfitting|Which split should guide your final model choice before testing?|Validation|Final test|Future customers|Use validation to choose settings. Reserve the test set for the final check.
Supervised learning|Learn from examples paired with known answers.|Trips and times|Predict minutes
Unsupervised learning|Discover structure in examples without target labels.|Shopping histories|Customer groups
Reinforcement learning|An agent adjusts its choices based on rewards from interactions.|Robot takes a turn|Reward for progress
Regression|Estimate a numerical quantity.|Floor area|Price
Classification|Predict which category fits an example.|Incoming review|Positive or negative
Clustering|Build groups using similarities in the observations.|Map coordinates|Nearby stops
Train / Validation / Test set|Separate data used to fit, choose and evaluate a model.|100 rows|70 fit · 15 tune · 15 test
Overfitting|A model adapts to training quirks that do not generalize.|99% on training|64% on new rows
Underfitting|The model misses a pattern even in its own training data.|Line fitted to a U|Large misses on both
Bias-variance tradeoff|Balance systematic mistakes against sensitivity to changes in training rows.|Vary tree depth|Compare validation error

Choose an Algorithm|Connect a prediction goal to a method.|Use the simplest method that works on fresh data. A method that predicts a class cannot directly replace a continuous price estimate.|Find the method that reduces the number of dimensions.|PCA|Which algorithm assigns groups without training labels?|K-Means|Logistic regression|A supervised tree|K-Means groups points by their distance from learned centers.
Linear regression|Fit a weighted sum plus an offset to estimate a number.|3 × 4 + 2|14
Logistic regression|Turn a linear score into class probabilities.|Score of 0|50% for class 1
Sigmoid|Map any finite score smoothly into the interval between zero and one.|Score of 2|About 0.88
KNN|Use nearby labeled examples to vote or average.|3 red and 2 blue|Red wins
Naive Bayes|Estimate a class probability by treating features as independent given that class.|Words in a message|Likely topic
Decision tree|Split examples using a sequence of feature tests.|Weight above 5 kg|Heavy parcel
Random forest|Combine trees trained with randomness in their data and candidate features.|Tree votes A, A, B|A wins
SVM|A support vector machine looks for a separating boundary with a large margin while allowing penalties for mistakes.|Two groups|Decision boundary
K-Means|Alternate assigning points to centers and moving each center to its group mean.|12 map pins|3 groups
PCA|Principal component analysis finds perpendicular directions of high variance for projection.|8 measurements|2 components

Improve a Model|Watch a prediction error turn into a training update.|Large improvements on the first pass can hide later instability. Track the loss and check a separate validation score as you adjust training settings.|Find the setting that controls how far a training update moves.|Learning rate|Which unit represents a complete pass through training examples?|Epoch|Batch|Weight|An epoch usually contains many batches.
Ensemble|Combine outputs from several models to make one prediction.|10, 14, 12|Average of 12
Bagging|Fit models on resampled training rows and aggregate their predictions.|Repeated row samples|Averaged estimate
Boosting|Train learners in sequence so later ones address earlier errors.|Estimate of 8|Add correction of 2
Loss function|Assign a numerical cost to a prediction error.|Prediction 4, target 7|Squared error 9
Gradient descent|Subtract a fraction of the loss slope from a parameter.|Weight 4, slope 2|3.8 at rate 0.1
Learning rate|A multiplier controlling the size of an optimizer step.|Slope 3 × rate 0.1|Step of 0.3
Weights and bias|Weights multiply inputs. A bias shifts the result by a constant.|2 × 5 + 3|Weight 2, bias 3
Neural network|A stack of connected computations learns how to transform inputs into outputs.|Edges and colors|Pattern score
Epoch|One pass through the training set.|60 rows, batches of 10|6 batches per pass
Batch|Examples processed as a group before a typical gradient update.|4 training rows|One grouped loss

Prepare and Tune|Choose transformations and compare settings fairly.|Learn preprocessing values from training data. Then apply that exact transformation to validation and future rows.|Find the technique that builds an indicator per category.|One-hot encoding|What should determine the fill value for a missing test entry?|Training observations|All test answers|The row number|Learning it from the test set can leak information into model evaluation.
Hyperparameter|A choice that configures how the model learns.|Neighbor count|k = 5
Grid search|Evaluate every combination in a finite list of candidate settings.|3 depths × 2 criteria|6 combinations
Cross-validation|Rotate held-out groups to compare repeated validation scores.|5 folds|5 evaluations
Regularization (L1 / L2)|Penalize weight size. L1 can create exact zeros while L2 usually shrinks coefficients smoothly.|Increase penalty|Smaller weights
Preprocessing|Prepare raw rows in a form the next model can consume.|Raw categories|Numerical columns
Imputation|Estimate a missing value using an explicit rule.|Gap in quantity|Training median
Label encoding|Map class names to integer identifiers for a target.|Cat, dog|0, 1
One-hot encoding|Represent categories using separate indicator positions.|Blue in red, blue|[0, 1]
Normalization|Rescale values to a defined convention. Min-max scaling uses the fitted range.|5 in a 0–10 range|0.5
Standardization|Subtract the training mean and divide by the training standard deviation when nonzero.|12, mean 10, spread 2|Standard score 1
Feature engineering|Build informative inputs from available measurements.|Distance and duration|Average speed

Evaluate Predictions|Read the mistakes behind a promising score.|Suppose only one order in a hundred is late. Predicting every delivery is on time gives 99% accuracy while missing every late order.|Find the metric that divides detected positives by all actual positives.|Recall|Which metric asks how many flags were correct?|Precision|Recall|Squared error|Precision uses the predicted positives as its denominator. Recall uses all actual positives.
Data leakage|An evaluation uses information that would be unavailable to the model in real use.|Future delivery time|Misleading test score
Class imbalance|Some categories have very few examples relative to others.|99 ordinary, 1 late|Rare positive class
SMOTE|Create synthetic minority training examples between nearby minority observations. Apply only inside training splits.|Two minority points|Interpolated sample
Scikit-learn|Python tools for fitting, transforming and evaluating models.|Training rows|fit then predict
Confusion matrix|Count correct and mistaken predictions for each true class.|Actual and predicted|TP, FP, TN, FN
Accuracy|The fraction of all predictions that were correct.|18 correct out of 20|90%
Precision|The fraction of flagged examples that truly belong to the positive class.|8 true of 10 flagged|80%
Recall|The fraction of actual positives that were found.|8 found of 16 real|50%
F1 score|The harmonic mean of precision and recall.|80% and 50%|About 61.5%
ROC-AUC|Measure how often a random positive outranks a random negative, with half credit for ties.|9 of 10 pairs ordered|0.90 AUC
MAE / MSE / RMSE|Average absolute misses, average squared misses or the square root of the latter.|Errors 3 and 4|3.5 · 12.5 · 3.54
R-squared|Compare squared residuals with predicting the observed mean. A score below zero is possible.|20% of baseline error|R² = 0.8

SQL Foundations|Ask questions about a small collection of orders.|A backend uses a database to keep information between requests. Practice the real queries later in Backend.|Find the clause that combines matching rows from two tables.|JOIN|Which clause tests individual rows?|WHERE|SELECT|GROUP BY|WHERE filters individual rows before aggregation. HAVING filters grouped results.
Table|A named collection of rows with defined columns.|orders|id · item · qty
Primary key|A value that identifies one row uniquely.|Order 17|One exact record
Foreign key|A reference to a key in a related table.|buyer_id = 5|Customer 5
SELECT|Choose the columns or calculations you want back.|SELECT qty|Quantity column
WHERE|Keep rows that satisfy a condition.|qty >= 2|Larger orders
JOIN|Match rows between tables using a relationship.|Orders + customers|Order and buyer
GROUP BY|Partition rows before aggregating each group.|Group by buyer|Total per person
ORDER BY|Sort results using the specified columns.|qty DESC|Largest first
Transaction|Group related database changes so they can commit or roll back together.|Transfer stock|Both changes persist

Web Conversations|Trace a message between an interface and a service.|An app can display the wrong result even when the server worked perfectly. Check the request method, address, status and body in sequence.|Find the text format used to send structured objects and arrays.|JSON|What does a 404 response usually mean?|The resource was not found|The request created a record|The response has no errors|The server replied. Check the resource path and identifier.
API|An agreed way for one program to request a capability from another.|Ask for weather|Temperature result
REST API|A resource-oriented interface that uses a consistent set of operations and stateless requests.|GET /items/7|Item 7
Client / Server|The client initiates a request. The server handles it.|Browser asks|Service responds
Request / Response|An incoming message and its matching reply.|GET /menu|200 plus menu
HTTP methods|Methods express intent. GET reads, POST submits, PUT replaces, PATCH partially edits and DELETE requests removal.|PATCH /items/7|Change one field
Status code|A number summarizing how the server handled a request.|Created an item|201
JSON|A text format for objects, arrays, strings, numbers, booleans and null.|{"qty":2}|Two units

Inside FastAPI|Map the pieces of a request to a Python function.|A well-described interface helps another developer call your service. Read the schema and test both good and bad input.|Find the web interface that lets you try documented endpoints.|Swagger UI|Where does the number in /books/7 belong?|Path parameter|Request body|Status code|The number fills a placeholder in the route itself.
Endpoint|A specific operation at a method and path.|POST /quote|Calculate a quote
FastAPI|A framework that maps Python functions and type annotations to web operations.|Function and route|HTTP endpoint
Uvicorn|An ASGI server that can run an application like FastAPI.|Incoming HTTP|ASGI application
Path parameter|A variable part of a resource address.|/orders/12|Order ID 12
Query parameter|An option added to the URL after a question mark.|/orders?limit=4|Up to four rows
Request body|The payload sent with a request.|POST /quote|{"qty":3}
Pydantic BaseModel|A class that describes fields, types and rules for structured data.|qty declared as int|Validated quantity
Validation|Check that incoming data satisfies required rules.|Minimum 1, input 0|Rejected
HTTPException|Stop a handler with an HTTP status and detail message.|Unknown order|404 with detail
Swagger UI|An interactive viewer for an OpenAPI description.|Open /docs|Try a request

Request Lifecycle|Follow work that happens around a route handler.|A web service can prepare data, decide access and attach headers outside the core operation. Find the layer responsible for each behavior.|Find the wrapper that runs around a request and its response.|Middleware|Which decision asks whether a user may edit this record?|Authorization|Authentication|Serialization|Identifying a user and checking their rights are separate responsibilities.
async / await|An async function can yield control while waiting for an operation to finish.|Wait for I/O|Other work can run
Dependency injection|Provide a prepared value by declaring what a handler needs.|Depends(load_cart)|Cart for the route
APIRouter|Group related routes and attach them under a shared prefix.|/v2 plus /items|/v2/items
Middleware|Wrap request processing with shared behavior.|Time the handler|Duration header
CORS|Browser rules governing whether a page can read a response from another origin. Servers signal permission with headers.|Two different origins|Check allowed origin
Authentication / Authorization|Verify identity and separately decide what that identity may do.|Signed-in reader|Read only

From Laptop to Service|Track what changes when you share a project.|A project may work on one machine because it has different dependencies. Record versions and test in a clean environment before deployment.|Find the tool that packages software in container images.|Docker|What isolates Python dependencies per project?|Virtual environment|A route decorator|A status code|Projects can require different versions of a library, even on the same laptop.
Virtual environment|A project-specific Python environment with its own installed packages.|Project A|Independent packages
requirements.txt|A text file listing Python requirements and optional version constraints.|Pinned dependencies|Repeatable installation
joblib|A Python utility for persisting objects such as fitted models. Load only trusted files.|Fitted estimator|Saved artifact
Docker|Build and run containers from images that package an application and its user-space dependencies.|App and packages|Container image
Deployment|Make a tested application available in its intended environment.|New service version|Usable endpoint

How a Web App Fits Together|Connect a visible button to stored data and a returned result.|Trace the entire journey when something breaks. A visible button, a request and a database write each have a different job.|Find the part that handles business rules on the server.|Backend|Which part updates the visible quantity after a successful save?|Frontend|Database index|DNS|The frontend renders the value returned by the server. The database stores it for future requests.
DNS|Resolve a domain name to information such as a network address.|Site name|Server address
Frontend|The part people see and interact with in a browser.|Tap Add|Send an order
HTML|Markup that describes the content and structure of a page.|Button element|Named control
CSS|Rules controlling presentation and layout.|Grid with two columns|Two items per row
JavaScript|The language commonly used for browser behavior.|Click event|Update the count
Backend|Server code that checks data and applies business rules.|Submit quantity|Validated order
Database|An organized store that can retain and retrieve information.|Saved order|Look it up later
State|Information that determines the current appearance or behavior.|Cart count = 3|Badge shows 3`;
export default topics.split("\n\n").map((group) => {
  const [head, ...rows] = group.split("\n");
  const [title, summary, why, task, target, question, ...rest] =
    head.split("|");
  const items = rows.map((line, i) => {
    const [name, meaning, input, result] = line.split("|");
    return {
      v: i + 1,
      name,
      meaning,
      input,
      result,
      example: name + "\n" + input + " → " + result,
    };
  });
  const goal = 1 + items.findIndex((x) => x.name === target);
  if (!goal || rest.length !== 4) throw Error(title);
  return {
    kind: "terms",
    title,
    summary,
    why,
    task,
    goal,
    question,
    answers: rest.slice(0, 3),
    reason: rest[3],
    items,
    drill: ["", target, ""],
    label: "Term",
    start: 1,
    unit: "",
    out: "Example",
    idea: items[0].meaning,
    steps: [summary, why, rest[3]],
    code: rows.join("\n"),
    language: "Worked example",
  };
});
