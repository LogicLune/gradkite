"""Run the original, fixed Python examples at build time. No input from app users."""
import os, json, contextlib, io
for key in ['OMP_NUM_THREADS','OPENBLAS_NUM_THREADS','MKL_NUM_THREADS']:
    os.environ[key]='1'
lessons=[]
def add(title,summary,idea,why,steps,controls,code,practice,extra=None):
    label,lo,hi,step,start,unit,out=controls
    task,goal,question,answers,reason=practice
    items=[]
    for v in range(lo,hi+1,step):
        env={}
        with contextlib.redirect_stdout(io.StringIO()) as buf:
            exec(code.replace('@v',str(v)),env)
        result=buf.getvalue().strip()
        assert result
        items.append(dict(v=v,result=result,data=extra(env) if extra else None))
    assert goal in [i['v'] for i in items] and start!=goal and start in [i['v'] for i in items]
    assert len(answers.split('|'))==3
    lessons.append(dict(title=title,summary=summary,idea=idea,why=why,steps=steps.split('|'),label=label,start=start,unit=unit,out=out,code=code,items=items,task=task,goal=goal,question=question,answers=answers.split('|'),reason=reason))
    print(len(lessons), title, next(i['result'] for i in items if i['v']==goal)[:70],flush=True)
# Course 1. A symmetric set of residuals gives slope 150 and intercept 50000.
offsets=[-22,39,-9,-38,17,34,-23,2,0,2,-23,34,17,-38,-9,39,-22]
# Sizes need not have uniform gaps. Opposite pairs sum to 3500.
sizes=[600,750,870,1020,1130,1300,1460,1600,1750,1900,2040,2200,2370,2480,2630,2750,2900]
assert sum(offsets)==0
prices=[150*s+50000+1000*d for s,d in zip(sizes,offsets)]
add('Linear Regression','Predict the price of a house based on its size.',
'Each dot is a sample home sale. Its size is the input, called a feature. Its price is the answer we already know, called the target. Linear regression finds the straight line that best follows these sales.',
'An agent needs an estimate for a house that hasn’t sold yet. Move along the line to try a new size. Every extra 100 sq ft adds $15,000 here. Real prices also depend on location and condition.',
'X holds one size per row. The matching entry in y is its sale price.|fit finds the slope and starting value that minimize the sum of squared vertical misses.|predict reads the line at the new size. Here the rule is $50,000 + $150 × size.',
('House size',500,3000,50,1800,'sq ft','Predicted price'),
f'''from sklearn.linear_model import LinearRegression

sizes = {sizes}
X = [[size] for size in sizes]
y = {prices}
model = LinearRegression().fit(X, y)

size = @v
price = model.predict([[size]])[0]
print(f"${{price:,.0f}}")''',
('Find the house size with a predicted price of $350,000.',2000,'If you add 200 sq ft, how much does this estimate rise?','$30,000|$15,000|$50,000','The slope is $150 per square foot. Multiply by 200. The starting value stays the same.'),lambda e:None)
lessons[-1]['points']=list(zip(sizes,prices))
add('Train and Test Sets','Set aside unseen examples to check how well a model learns.',
'Imagine memorizing the answers to a practice exam. A second exam with fresh questions tells you much more. Split the rows before teaching your model anything.',
'Training uses one group. Testing measures performance on the other. Reusing test results to tune the model makes that score less trustworthy.',
'Twenty row IDs stand in for twenty examples.|test_size as an integer reserves that many examples. A fixed seed repeats the shuffle.|Train on train only. Check predictions on test at the end.',
('Test rows',1,15,1,4,'','Training rows'),'''from sklearn.model_selection import train_test_split

rows = list(range(20))
train, test = train_test_split(
    rows, test_size=@v, random_state=7
)
print(len(train))''',('Keep 75% of the 20 rows for training.',5,'What is the purpose of the test rows?','Check performance on unseen data|Update the weights|Remove difficult examples','Keep test answers out of training so they give a fresh check.'),lambda e:e['test'])
add('Feature Scaling','Compare measurements that use different units.',
'A distance formula adds differences across columns. A salary gap of 500 can overpower an age gap of 5 simply because dollars and years have different scales.',
'Standardization expresses each gap in standard deviations. This helps distance-based models. Fit the scaler on training rows to avoid leaking test information.',
'Training ages have a mean of 30.|StandardScaler subtracts the mean and divides by the training standard deviation.|A negative value means below average. A zero lands at the mean.',
('Age',10,50,1,40,'years','Standard score'),'''from sklearn.preprocessing import StandardScaler

scale = StandardScaler().fit([[20], [30], [40]])
score = scale.transform([[@v]])[0, 0]
print(round(float(score), 2))''',('Find the age with a standard score of zero.',30,'What happens to a value below the mean?','It gets a negative score|It gets dropped|It becomes 1','The gap from the mean is negative. Dividing by a positive spread keeps that sign.'))
add('Nearest Neighbors','Classify a new fruit by asking its closest neighbors.',
'The known fruits sit on a scale by weight. K-nearest neighbors looks for the k closest examples. Each gets one vote for the new label.',
'A single unusually light orange can mislead a one-neighbor model. With more voters, one odd example has less power, but a large crowd can hide a small local group.',
'The lists pair fruit weights with labels.|fit stores the examples. We look up a fruit weighing 151 grams.|kneighbors returns the closest row numbers. predict gives the winning label.',
('Neighbors',1,9,2,3,'','Fruit prediction'),'''from sklearn.neighbors import KNeighborsClassifier

weights = [110, 120, 132, 144, 150, 172, 175, 182, 196]
labels = ["Apple"]*4 + ["Orange"]*5
model = KNeighborsClassifier(n_neighbors=@v)
model.fit([[w] for w in weights], labels)
near = model.kneighbors([[151]], return_distance=False)
print(model.predict([[151]])[0])''',('Give just the closest fruit a vote.',1,'Why does the fruit at 150 g win?','Its weight is only 1 g away|It is the heaviest|Orange is always the default','With k = 1, the distance to the single closest example decides the prediction.'),lambda e:e['near'][0].tolist())
add('Logistic Regression','Turn a study time into a probability of passing.',
'A straight line can go below zero or above one. A logistic model bends its score through an S-shaped function to keep a probability in range.',
'An estimate near 50% deserves more care than one near 99%. A threshold turns a probability into a yes or no decision, with a trade-off between kinds of mistakes.',
'Zero means fail and one means pass.|fit learns a weight and an offset from these eight results.|predict_proba returns one probability per class. Index 1 selects passing.',
('Study time',0,8,1,3,'hours','Pass probability'),'''from sklearn.linear_model import LogisticRegression

hours = [[h] for h in range(1, 9)]
passed = [0, 0, 0, 0, 1, 1, 1, 1]
model = LogisticRegression().fit(hours, passed)
p = model.predict_proba([[@v]])[0, 1]
print(f"{p:.1%}")''',('Find the first whole hour above 50% probability.',5,'What does a prediction of 70% mean?','The model favors passing|The student will score 70 marks|Passing is certain','The number describes the estimated chance of a class. It cannot guarantee a result.'))
add('Decision Trees','Follow simple yes or no questions to a delivery quote.',
'A tree splits examples by asking about one feature at a time. A parcel moves down a branch until it reaches an answer called a leaf.',
'Flat-rate shipping has sudden changes at weight limits. A tree can capture steps like these without forcing the price to rise smoothly.',
'Each weight has an example shipping fee.|A depth of two permits up to two questions on a path.|Each leaf predicts the mean fee in that group. Watch the jumps near the cutoffs.',
('Parcel weight',1,10,1,2,'kg','Shipping fee'),'''from sklearn.tree import DecisionTreeRegressor

X = [[i] for i in range(1, 11)]
y = [4, 4, 4, 8, 8, 8, 8, 12, 12, 12]
tree = DecisionTreeRegressor(max_depth=2, random_state=0)
tree.fit(X, y)
print(f"${tree.predict([[@v]])[0]:.0f}")''',('Find the lightest whole parcel charged $12.',8,'Why do 8 kg and 9 kg cost the same?','They reach the same leaf|Weights are ignored|The tree averages all fees','These two inputs follow the same decisions and receive the same leaf value.'))
add('Random Forests','Watch several decision trees vote on one prediction.',
'One tree can change its answer when its training rows change. A forest fits trees on different samples drawn with replacement. Some rows appear more than once.',
'Averaging can make a prediction less sensitive to noise. Trees that make the same mistake together still leave you with that mistake.',
'We train shallow trees on example shop visits.|Each tree estimates orders for a day with 6 visits.|The forest returns the average of those estimates. The seed keeps the sequence repeatable.',
('Trees',1,12,1,5,'','Expected orders'),'''from sklearn.ensemble import RandomForestRegressor

forest = RandomForestRegressor(n_estimators=@v,
    max_depth=2, random_state=4)
forest.fit([[i] for i in range(1, 11)], [1,1,3,2,4,5,3,6,8,6])
votes = [t.predict([[6]])[0] for t in forest.estimators_]
print(round(float(forest.predict([[6]])[0]), 2))''',('Combine the predictions of ten trees.',10,'What combines the regression trees here?','Their mean|The largest estimate|The last tree','Each tree contributes an estimate. The forest adds them and divides by the number of trees.'),lambda e:list(map(float,e['votes'])))
add('K-Means Clustering','Group nearby data points without starting labels.',
'Each group has a center. K-means assigns points to the closest center, moves the center to their mean, then repeats until the groups settle.',
'You can group delivery stops before planning routes. The algorithm needs you to choose how many groups to try. A smaller distance alone does not prove the groups are useful.',
'Each row gives the x and y position of a stop.|n_clusters sets the number of centers. Several starts reduce sensitivity to the first guess.|Inertia sums the squared distances to assigned centers.',
('Clusters',1,5,1,2,'','Inertia'),'''from sklearn.cluster import KMeans

stops = [[1,2],[2,1],[2,3],[3,2],[4,7],[5,8],
         [6,7],[5,6],[8,2],[9,3],[8,4],[7,3]]
km = KMeans(n_clusters=@v, n_init=10, random_state=2)
km.fit(stops)
print(round(float(km.inertia_), 1))''',('Place one center in each of the three natural groups.',3,'What information did the model receive?','Coordinates without labels|The correct group for every stop|Travel times','K-means uses distances between positions. It needs no example labels.'),lambda e:[e['stops'],e['km'].labels_.tolist(),e['km'].cluster_centers_.tolist()])
add('Model Metrics','Choose how sure a classifier must be before it flags spam.',
'Precision asks how many flagged emails really are spam. Recall asks how many actual spam emails the filter caught. Check both before choosing a threshold.',
'Lowering the threshold can catch more spam while hiding useful mail. The right choice depends on which error costs more.',
'The example has five spam messages and five ordinary ones.|Scores at or above the cutoff become positive predictions.|Count true positives, false alarms and missed spam to understand the two percentages.',
('Threshold',10,90,10,50,'%','Precision / recall'),'''from sklearn.metrics import precision_score, recall_score

truth = [0,0,1,0,1,0,1,1,0,1]
scores = [5,15,25,35,45,55,65,75,85,95]
pred = [s >= @v for s in scores]
print(f"{precision_score(truth,pred):.0%} / {recall_score(truth,pred):.0%}")''',('Find the highest available cutoff that catches all spam.',20,'Which metric reaches 100% when all spam is caught?','Recall|Precision|False alarm rate','Recall counts caught spam over all actual spam. It does not count false alarms.'))
add('Cross-Validation','Rotate the examples used for checking a model.',
'Divide the training data into folds. Train on all but one, score on the held-out fold, then rotate. Each row gets a turn in validation.',
'One lucky split can hide problems. A range of validation scores exposes instability. Keep a separate test set for the final check.',
'We use a small dataset of flower measurements.|Each bar shows accuracy for a fresh training run with a different fold left out.|Compare the mean and spread before choosing a model.',
('Folds',2,10,1,5,'','Mean accuracy'),'''from sklearn.datasets import load_iris
from sklearn.tree import DecisionTreeClassifier
from sklearn.model_selection import cross_val_score

X, y = load_iris(return_X_y=True)
model = DecisionTreeClassifier(max_depth=3, random_state=1)
scores = cross_val_score(model, X, y, cv=@v)
print(f"{scores.mean():.1%}")''',('Use six folds so each check sees 25 of 150 flowers.',6,'How often does each flower appear in validation?','Once|Six times|Never','The six validation subsets do not overlap. Together they cover all 150 examples.'),lambda e:e['scores'].tolist())
add('Pipelines','Keep preprocessing and prediction together.',
'A pipeline passes rows through each step in order. Here a scaler puts flower measurements on comparable scales before a neighbor vote.',
'When training and prediction use different units, a good model can fail. A pipeline remembers the training transformations and repeats them for new rows.',
'The flower data has four columns measured in centimeters.|make_pipeline links a fitted scaler and a five-neighbor classifier.|Change just petal length. Watch the predicted species for this sample, even for unusual combinations.',
('Petal length',1,7,1,4,'cm','Predicted species'),'''from sklearn.datasets import load_iris
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier

iris = load_iris()
pipe = make_pipeline(StandardScaler(), KNeighborsClassifier(5))
pipe.fit(iris.data, iris.target)
sample = [[5.8, 3.0, @v, 1.2]]
label = pipe.predict(sample)[0]
print(iris.target_names[label])''',('Predict for a flower with a 6 cm petal.',6,'Which scaler transforms a new flower?','The scaler fitted on training data|One fitted on that flower alone|A fresh random scaler','The fitted pipeline applies the original means and scales to each incoming row.'))
add('Project · Price Model','Compare tree depths on held-out examples before making a final estimate.',
'You are choosing a price model for a small housing dataset. Validation error measures typical misses in thousands of dollars. Look for the smallest error before using the final test set.',
'Deep trees can memorize noisy sales. A smaller validation error on unseen rows is more useful than perfection on training data. This tiny sample teaches the process and cannot price a real home.',
'Alternate sales form a validation set. Eight odd-positioned rows go to training.|Fit a tree with the selected maximum depth. Compare the mean absolute error for both sets.|For a real project, lock your depth, refit on all development data, then evaluate once on fresh sales.',
('Max depth',1,5,1,1,'','Validation MAE'),'''from sklearn.tree import DecisionTreeRegressor
from sklearn.metrics import mean_absolute_error

X = [[s] for s in range(600, 2200, 100)]
y = [120,146,162,158,138,165,195,189,225,221,201,234,268,252,235,285]
m = DecisionTreeRegressor(max_depth=@v, random_state=7)
m.fit(X[::2], y[::2])
train = mean_absolute_error(y[::2], m.predict(X[::2]))
val = mean_absolute_error(y[1::2], m.predict(X[1::2]))
print(f"${val:.2f}k")''',('Find the shallowest depth with the lowest validation error.',2,'Why keep another test set?','Depth was chosen using validation results|A test set teaches the tree|It guarantees zero error','The choice already used validation scores. A separate final evaluation gives a cleaner estimate.'),lambda e:[float(e['train']),float(e['val'])])
print([i['data'] for i in lessons[-1]['items']])
# Course 2
def deep(title,summary,idea,why,steps,ctrl,snippet,practice,extra=None):
    add(title,summary,idea,why,steps,ctrl,"import torch\n\n"+snippet,practice,extra)
deep('Tensors','Arrange measurements in a grid of numbers.',
'A tensor is a container of numbers. One number is a scalar. A list makes a vector. Stack vectors into rows and you have a matrix.',
'Neural networks process many examples together. The shape tells you how many examples you have and how many values describe each one.',
'arange creates consecutive values starting at zero.|reshape packs them into rows with four columns.|Multiplying rows by columns gives the number of elements.',
('Rows',1,6,1,3,'','Tensor shape'),'''rows = @v
x = torch.arange(rows * 4).reshape(rows, 4)
print(tuple(x.shape))''',('Build a tensor that holds 20 values.',5,'What does the second number in this shape mean?','Four values in each row|Four training rounds|Four examples total','The first dimension counts rows. The second counts columns.'))
deep('A Single Neuron','Combine a signal, a weight and a starting offset.',
'A neuron multiplies each input by its weight and adds a bias. A weight sets the strength and direction of a signal. A bias shifts the answer.',
'A greenhouse controller might combine temperature and sunlight into one score. A negative weight lets a stronger input lower the score.',
'The input stays at 3.|Multiply it by the selected weight.|Adding 2 shifts the output, even if the weight is zero.',
('Weight',-4,4,1,2,'','Output'),'''x = torch.tensor(3.)
weight = torch.tensor(@v)
bias = 2
print((x * weight + bias).item())''',('Make the neuron output −4.',-2,'What remains when the weight becomes zero?','The bias, 2|The input, 3|Nothing','The weighted input becomes zero. The bias still contributes 2.'))
deep('Activation Functions','Pass a signal through a ReLU gate.',
'ReLU keeps positive numbers and turns negative numbers into zero. The bend at zero makes the rule nonlinear.',
'Without a nonlinear step, a stack of ordinary linear layers with biases can still be written as one straight-line transformation. Bends help a network fit more complex patterns.',
'Create a one-number tensor.|relu compares that number to zero.|item reads the result as an ordinary Python number.',
('Input',-6,6,1,-3,'','ReLU output'),'''signal = torch.tensor(float(@v))
print(torch.relu(signal).item())''',('Find the input that produces an output of 4.',4,'What would ReLU return for −5?','0|−5|5','ReLU clips negative inputs to zero. It leaves positive values unchanged.'))
deep('Hidden Layers','See how two simple features combine into a new shape.',
'A hidden layer builds intermediate signals. Here one unit responds to values above 3 and the other responds to values below 3.',
'Adding the two activations measures distance from a target. A single straight line cannot fall toward 3 and then rise again.',
'Subtract 3 from the input and also subtract the input from 3.|Apply ReLU to both differences.|Sum the two activations. At most one can be positive.',
('Input',0,6,1,1,'','Distance'),'''x = torch.tensor(float(@v))
hidden = torch.relu(torch.stack([x - 3, 3 - x]))
print(hidden.sum().item())''',('Find where both hidden units are silent.',3,'What is the output for both 1 and 5?','2|4|0','Both inputs are two steps away from 3. Different units activate for each.'))
deep('Loss Functions','Measure the cost of missing a target.',
'Loss turns a mistake into a number. Squared error multiplies a miss by itself. A miss of three costs nine. The direction of the miss does not matter.',
'Training needs a score to improve. Squaring makes big misses expensive, which can pull a model toward unusual examples.',
'Set the known target to 6.|mse_loss averages squared differences. There is just one pair here.|Watch the curve rise more quickly far from the target.',
('Prediction',0,12,1,3,'','Squared loss'),'''target = torch.tensor(6.)
prediction = torch.tensor(float(@v))
loss = torch.nn.functional.mse_loss(prediction, target)
print(loss.item())''',('Minimize the squared loss.',6,'What does doubling a miss do to its cost?','Multiplies it by four|Doubles it|Leaves it unchanged','Squaring twice the error gives four times the loss.'))
deep('Backpropagation','Trace how changing a weight would change the loss.',
'A gradient is the local slope of the loss with respect to a parameter. Backpropagation works backward through the calculations to compute these slopes.',
'The slope tells an optimizer which way to move. A positive slope means that decreasing the weight a little will lower the loss here.',
'requires_grad tracks operations on w.|The predicted value is twice w. The target is 8.|backward applies the chain rule. The derivative is 4 × (2w − 8).',
('Weight',0,8,1,6,'','Gradient'),'''w = torch.tensor(float(@v), requires_grad=True)
loss = (2 * w - 8) ** 2
loss.backward()
print(w.grad.item())''',('Set the weight where the gradient is zero.',4,'What does backward compute here?','The slope of loss with respect to w|A new training example|An updated weight','Computing the gradient and using it to update a parameter are separate operations.'))
deep('Gradient Descent','Take repeated steps toward a lower loss.',
'Start with a weight of zero. Subtract a fraction of the slope at every step. Near the bottom of this bowl, the slope gets smaller, so the steps shrink.',
'An optimizer updates thousands of parameters using the same idea. A small controlled problem lets you check that the update moves in the right direction.',
'SGD is the optimizer. Its learning rate is 0.2.|zero_grad clears old slopes before backward computes the new one.|step updates w. Each iteration closes 40% of the remaining distance to 5.',
('Updates',0,12,1,2,'','New weight'),'''w = torch.tensor(0., requires_grad=True)
opt = torch.optim.SGD([w], lr=0.2)
for _ in range(@v):
    opt.zero_grad()
    loss = (w - 5)**2
    loss.backward()
    opt.step()
print(round(w.item(), 3))''',('Find the first update when the weight passes 4.',4,'Why are later steps shorter?','The slope gets smaller|The target moves|The learning rate doubles','The rate stays at 0.2. A smaller gradient produces a smaller change.'))
deep('Learning Rate','Compare slow steps, direct hits and overshooting.',
'The learning rate multiplies the gradient. On this exact quadratic loss, a rate of 0.5 reaches the bottom in one step. Larger rates can jump across it.',
'A large step can undo progress. A small step can take too long. Check the loss over time before deciding how to adjust the rate.',
'Divide the percentage by 100 to get the rate.|Repeat the update for a target of 4, starting from zero.|Watch the weight across six updates. At 100% it bounces between 0 and 8.',
('Rate',10,110,10,80,'%','Final weight'),'''rate = @v / 100
w = torch.tensor(0.)
history = [0.]
for _ in range(6):
    w = w - rate * 2 * (w - 4)
    history.append(w.item())
print(round(w.item(), 3))''',('Find the rate that reaches 4 in a single step.',50,'What happens at 110% here?','The oscillations grow|The first step is perfect|The weight stays at zero','The distance from the target is multiplied by 1.2 each time, changing direction.'),lambda e:e['history'])
deep('Mini-Batches','Group examples before making a training update.',
'A batch is a group processed together. In a typical training loop, the network averages the losses in a batch before taking one optimizer step.',
'A larger batch can require more memory. A smaller batch gives more updates in a pass through the same dataset and often noisier gradients.',
'Create 24 examples.|DataLoader groups consecutive examples using batch_size.|The final group can be shorter. Count all groups to measure updates per pass.',
('Batch size',1,12,1,4,'','Batches per pass'),'''from torch.utils.data import DataLoader

loader = DataLoader(torch.arange(24), batch_size=@v)
sizes = [len(batch) for batch in loader]
print(len(sizes))''',('Make four equal groups of six.',6,'How many batches would a size of 5 make?','5|4|24','Four full batches use 20 rows. The last four rows form a fifth batch.'),lambda e:e['sizes'])
deep('Softmax','Turn three competing scores into a probability distribution.',
'Networks often produce raw scores called logits. Softmax exponentiates each score, then divides by the sum. The results add up to one before rounding.',
'The same score can mean different things depending on the competition. Raising one logit reduces the share left for every other class.',
'Only the cat score changes. Dog stays at 2 and bird at 1.|dim=0 compares the three entries in this one-dimensional tensor.|The first probability belongs to cat. It is a model estimate, not a guarantee.',
('Cat score',-2,7,1,2,'','Cat probability'),'''logits = torch.tensor([float(@v), 2., 1.])
p = torch.softmax(logits, dim=0)
print(f"{p[0].item():.1%}")''',('Find the lowest integer cat score that wins outright.',3,'Why does a score of 2 only tie?','Dog also has a score of 2|Softmax always ties|Scores are rounded to zero','Equal logits become equal probabilities. Both are competing with the bird too.'),lambda e:e['p'].tolist())
deep('Dropout','Temporarily switch off hidden signals during training.',
'Dropout randomly sets some activations to zero. Surviving values are scaled up during training to keep their expected contribution stable.',
'This can reduce reliance on a few signals. For ordinary prediction, switch the model to evaluation mode so dropout stops randomly hiding values.',
'Start with twelve active values. The seed lets you repeat the demonstration.|p is the probability that any one value disappears. Actual counts vary.|Count the nonzero outputs. At p = 0.5 a surviving one becomes two.',
('Drop probability',0,90,10,30,'%','Active units'),'''torch.manual_seed(4)
layer = torch.nn.Dropout(p=@v / 100)
layer.train()
y = layer(torch.ones(12))
print(int(torch.count_nonzero(y)))''',('Set each unit’s chance of dropping to one half.',50,'What does layer.eval() do to dropout?','Passes every signal through|Drops every signal|Doubles the drop chance','In evaluation mode standard dropout acts like an identity operation.'),lambda e:e['y'].tolist())
deep('Project · Train a Network','Train a tiny neural network to learn an exclusive-or rule.',
'Two switches control a lamp. It should light up when exactly one switch is on. A single straight decision boundary cannot separate the two opposite corners from the others.',
'This project links a hidden layer, a loss and an optimizer. Watch all four probabilities. Getting the four cases right shows this rule was learned on a tiny truth table.',
'Linear layers mix signals. Tanh lets the network bend its response.|The loss combines a sigmoid with binary cross-entropy for stability. Adam adjusts the parameters.|Compare the four final probabilities with 0, 1, 1, 0. Round only for display.',
('Epochs',0,100,10,10,'','Mean loss'),'''torch.manual_seed(7)
nn = torch.nn
x = torch.tensor([[0.,0.],[0.,1.],[1.,0.],[1.,1.]])
y = torch.tensor([[0.],[1.],[1.],[0.]])
net = nn.Sequential(nn.Linear(2, 4), nn.Tanh(), nn.Linear(4, 1))
opt = torch.optim.Adam(net.parameters(), lr=0.1)
loss_fn = nn.BCEWithLogitsLoss()
for _ in range(@v):
    opt.zero_grad()
    loss_fn(net(x), y).backward()
    opt.step()
with torch.no_grad():
    p = torch.sigmoid(net(x))
    print(round(loss_fn(net(x), y).item(), 4))''',('Train for 80 full passes. Compare the four outputs.',80,'Which inputs should switch the lamp on?','01 and 10|00 and 11|11 only','Exactly one switch must be on. Both equal pairs should predict a low probability.'),lambda e:e['p'].flatten().tolist())
# Course 3. Each TestClient call stays in the current process.
def api(title,summary,idea,why,steps,ctrl,routes,request,practice):
    code='''from fastapi import FastAPI, HTTPException, Depends, Query
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field

app = FastAPI()

'''+routes+'''

client = TestClient(app)
'''+request+'''
print(r.status_code, r.json())'''
    def extra(e):
        r=e['r']
        return [r.request.method,str(r.request.url).split('testserver')[-1],r.request.content.decode(),r.status_code,r.json()]
    add(title,summary,idea,why,steps,(*ctrl,'HTTP status'),code,practice,extra)
api('Your First Route','Send a request and follow it from the browser to a Python function.',
'An API lets one program ask another for something. The method says what to do. The path says where to go. Together GET and /hello point to a function.',
'An app can ask for a greeting without knowing how the server works. Switch paths to see what happens when no function matches.',
'FastAPI creates the application. @app.get registers a route for reading.|The function returns a Python dictionary. FastAPI sends it as JSON, a text format for data.|TestClient tries the route in memory. Compare status 200 with 404.',
('Route number',1,3,1,1,''),'''@app.get("/hello")
def hello():
    return {"message": "Hello!"}

@app.get("/ping")
def ping():
    return {"reply": "pong"}''','''path = ["/hello", "/ping", "/unknown"][@v - 1]
r = client.get(path)''',('Find the route that returns pong.',2,'What selects the function to call?','The method and path|The function’s length|The response size','The decorator pairs GET with a path. A missing path here returns 404.'))
api('Path Parameters','Put the identity of an item directly in its address.',
'The braces in /books/{book_id} stand for a changing part of the address. FastAPI reads it and supplies it as an argument.',
'One function can serve many book pages. Use the path to identify the resource you want to read.',
'Register one route using braces.|The int annotation asks FastAPI to convert the path text to a whole number.|The response repeats the converted ID. This toy route has no database.',
('Book ID',1,9,1,2,''),'''@app.get("/books/{book_id}")
def book(book_id: int):
    return {"id": book_id}''','r = client.get("/books/@v")',('Request book number 7.',7,'Which part changes from book to book?','The path parameter|The GET method|The app instance','The route pattern stays the same. The incoming ID fills its placeholder.'))
api('Query Parameters','Limit a list without changing the resource path.',
'A query string begins after a question mark. It gives options like how many results to show. The path still points to the same collection.',
'Shorter responses let a phone request just the next few items it can show. Give optional settings sensible defaults.',
'limit appears in the function and outside the path pattern.|The default of 2 applies when the query is absent.|The slice stops before the requested index, up to the end of this list.',
('Limit',1,6,1,2,''),'''@app.get("/books")
def books(limit: int = 2):
    return ["Sun", "Sky", "Rain", "Wind"][:limit]''','r = client.get("/books?limit=@v")',('Request exactly three titles.',3,'What if limit is 6 here?','Only four titles exist|Six titles are invented|The server always fails','A Python slice can end past the list. It returns only the available entries.'))
api('Request Bodies','Send a structured order using POST and JSON.',
'A request body carries data such as product and quantity. A Pydantic model describes the fields and types that the route expects.',
'An order has several related pieces. Sending them together makes the interface easier to read and check as it grows.',
'Order declares a string and an integer.|Passing the model as an argument tells FastAPI to read the JSON body.|The route returns a quote of $4 per item. It never places a real order.',
('Quantity',1,8,1,2,''),'''class Order(BaseModel):
    product: str
    quantity: int

@app.post("/quote")
def quote(order: Order):
    return {"total": order.quantity * 4}''','r = client.post("/quote", json={"product": "tea", "quantity": @v})',('Get a quote totaling $20.',5,'Where did the quantity travel?','Inside the JSON body|In the path|In the response status','The client sends the order as JSON. FastAPI builds an Order from it.'))
api('Input Validation','Stop invalid values before they reach a route.',
'A type says what kind of value you expect. A constraint limits which values of that type are allowed. Here a page may hold one to five items.',
'Rejecting a bad request early gives the caller a useful explanation. It also keeps the route from trying to use unexpected values.',
'ge means greater than or equal to. le means less than or equal to.|Query checks the limit before the function runs.|FastAPI returns 422 with a location and reason for an invalid argument.',
('Limit',-1,7,1,3,''),'''@app.get("/page")
def page(limit: int = Query(ge=1, le=5)):
    return {"limit": limit}''','r = client.get("/page?limit=@v")',('Try the first whole number above the maximum.',6,'Why is the status 422?','The value broke the permitted range|The server is offline|The route does not exist','Six is an integer, but the declared maximum is five.'))
api('Response Models','Choose which fields a client receives.',
'A response model declares the shape of the result. FastAPI checks the returned data and serializes fields described in that model.',
'The application may need an internal stock count while a catalog card needs only a title. An explicit response shape keeps the display predictable.',
'PublicBook includes just a title.|The handler returns a dictionary that also contains stock.|Compare the changing source code with the response. The extra field is omitted.',
('Internal stock',0,8,1,2,''),'''class PublicBook(BaseModel):
    title: str

@app.get("/book", response_model=PublicBook)
def book():
    return {"title": "Rain", "stock": @v}''','r = client.get("/book")',('Set stock to 8 and inspect the visible fields.',8,'Why is stock missing from the response?','PublicBook only declares title|The count was zero|GET never returns numbers','The response model controls the shape sent to the client.'))
api('Status Codes','Tell a caller that a resource was created.',
'The status is a number that describes the outcome of a request. A successful creation commonly returns 201. A conflict with existing state can return 409.',
'A caller can decide whether to show a new item or ask for a different ID without guessing from the message text.',
'IDs 1 and 2 already exist in a fresh in-memory set for each run.|The route raises a conflict for a duplicate.|For a fresh ID it adds the item and sends the declared creation status.',
('New ID',1,6,1,1,''),'''used = {1, 2}

@app.post("/items/{i}", status_code=201)
def create(i: int):
    if i in used:
        raise HTTPException(409, "Already exists")
    used.add(i)
    return {"id": i}''','r = client.post("/items/@v")',('Find the smallest ID that returns Created.',3,'Why does ID 2 return 409?','It conflicts with an existing entry|It cannot be an integer|All writes return 409','Each example starts from the same two saved IDs. A duplicate conflicts with that state.'))
api('Handling Errors','Explain what went wrong when a lookup fails.',
'A valid ID can refer to an item that does not exist. Raise HTTPException to stop the request and send a clear status and detail.',
'A missing title and a malformed request need different fixes. The caller should be able to tell which action to take.',
'The dictionary contains only two IDs.|Check membership before reading an entry.|A missing book returns 404 with a useful detail. A known book returns its title.',
('Book ID',1,6,1,2,''),'''books = {2: "Sky", 4: "Moon"}

@app.get("/books/{i}")
def read(i: int):
    if i not in books:
        raise HTTPException(404, "Book missing")
    return {"title": books[i]}''','r = client.get("/books/@v")',('Look up the book called Moon.',4,'Which status should a missing ID produce here?','404|200|201','A correctly formed request can still ask for a missing resource.'))
api('Dependencies','Reuse a small piece of logic before the route runs.',
'A dependency is a function that prepares a value for a handler. Depends asks FastAPI to run it and supply the result automatically.',
'Many list routes can share one pagination rule. Fixing the rule in one function keeps those routes consistent.',
'Each page holds five entries.|The dependency converts the one-based page to a zero-based offset.|The route receives the computed offset as start.',
('Page',1,8,1,2,''),'''def offset(page: int = Query(ge=1)):
    return (page - 1) * 5

@app.get("/feed")
def feed(start: int = Depends(offset)):
    return {"offset": start}''','r = client.get("/feed?page=@v")',('Find the page that skips the first 15 entries.',4,'Who calls offset in this example?','FastAPI through Depends|The browser directly|The response body','The dependency runs first. The route gets its returned number.'))
api('Async Requests','Overlap the waiting time for independent tasks.',
'An async function can pause at await so other work gets a turn. Two independent waits can overlap. A dependency between results would force them into order.',
'An API might wait for two independent services. Overlap can reduce waiting time. CPU-heavy calculations still need actual computing time.',
'Two simulated waits last 3 ticks and the chosen number of ticks.|gather schedules both and waits until both finish.|The response compares ideal durations in ticks. Real elapsed time also includes scheduling costs.',
('Second wait',1,8,1,2,'ticks'),'''import asyncio

@app.get("/timing")
async def timing(n: int):
    await asyncio.gather(asyncio.sleep(.003), asyncio.sleep(n/1000))
    return {"serial": 3+n, "overlap": max(3,n)}''','r = client.get("/timing?n=@v")',('Make the ideal serial duration 9 ticks.',6,'How long is the ideal overlapping wait?','6 ticks|9 ticks|3 ticks','Both start together. The longer wait finishes last, six ticks after the start.'))
api('Testing an API','Use a test client to check the result of a request.',
'A repeatable test has an input and an expected outcome. TestClient calls the application directly without starting a public server.',
'A status check can pass while the data is wrong. Check the body too, and include invalid examples to test both sides of a rule.',
'The function doubles a nonnegative number.|The expected status depends on the input sign.|The assertions stop the test if the API behaves differently. An expected 422 passes the test.',
('Input',-3,5,1,2,''),'''@app.get("/double")
def double(n: int = Query(ge=0)):
    return {"value": 2*n}''','''n = @v
r = client.get(f"/double?n={n}")
assert r.status_code == (200 if n >= 0 else 422)
if n >= 0:
    assert r.json() == {"value": n * 2}''',('Test the invalid value closest to zero.',-1,'Can an HTTP 422 be a passing test?','Yes, if rejection was expected|No, tests must return 200|Only when the body is blank','A passing test means the actual behavior matches the expectation.'))
api('Project · Prediction API','Serve a trained house-price model through a checked endpoint.',
'Connect a model to an interface. Train once when this example starts, receive a house size in a POST body, then predict a price for that size.',
'A website can now ask for predictions without loading the model itself. Constraining the input range avoids estimates far outside the example data.',
'Three sample sales follow the price rule from the first course.|The model expects one row with one feature. The input schema restricts square footage.|Round the result to a whole dollar and test the response. These values are for learning only.',
('House size',0,3500,250,1500,'sq ft'),'''from sklearn.linear_model import LinearRegression

model = LinearRegression().fit(
    [[500],[1500],[3000]], [125000,275000,500000])

class House(BaseModel):
    size: int = Field(ge=500, le=3000)

@app.post("/predict")
def predict(house: House):
    price = model.predict([[house.size]])[0]
    return {"price": round(float(price))}''','r = client.post("/predict", json={"size": @v})',('Request the size that returns a price of $425,000.',2500,'Why train outside the route?','Reuse the fitted model for each request|Avoid validating data|Change the model on every call','The fitted model stays available for prediction instead of repeating the same training work.'))
# Course 4. Build images from scratch for reproducibility.
house='''img = np.full((16, 16), 28, np.uint8)
img[7:14, 3:13] = 175
img[10:14, 7:9] = 55
img[9:11, 4:6] = img[9:11, 10:12] = 245
for y in range(1, 7):
    img[y, 7-y:9+y] = 216
'''
def vision(title,summary,idea,why,steps,ctrl,snippet,practice,scene=house):
    def data(e):
        a=e['out']
        return (a[:,:,::-1] if len(a.shape)==3 else a).tolist()
    add(title,summary,idea,why,steps,ctrl,'import cv2\nimport numpy as np\n\n'+scene+'\n'+snippet,practice,data)
    env={}
    exec('import cv2\nimport numpy as np\n'+scene,env)
    img=env['img']
    lessons[-1]['before']=(img[:,:,::-1] if img.ndim==3 else img).tolist()
vision('Pixels and Brightness','Change the numbers that control how light an image looks.',
'A grayscale picture is a grid. Each square, or pixel, has a brightness. In this 8-bit image, zero means black and 255 means white.',
'A camera in dim light may hide details. Adding brightness can help, but once several shades reach 255 they become indistinguishable.',
'The 16 by 16 grid draws a house with slices of rows and columns.|Use a wider type before adding so a large number cannot wrap around.|clip keeps values between 0 and 255. Watch the bright windows merge with the walls.',
('Brightness',-100,100,10,20,'','Window value'),'''out = np.clip(img.astype(int) + @v, 0, 255).astype(np.uint8)
print(int(out[9, 4]))''',('Darken the window from 245 to 195.',-50,'What happens to 245 when we add 30?','It clips to 255|It stays at 275|It becomes black','The wider calculation produces 275 first. Clipping caps the result at 255.'))
vision('Color Channels','Mix a third channel into an image to change its color.',
'A color pixel has several values. OpenCV commonly uses blue, green, red order. Displays usually expect red, green, blue.',
'Mixing up the order can make a warm scene look cold. Keep track of channels when moving an image between libraries.',
'A third dimension holds three channels per pixel.|Index 2 selects red in BGR order. Increase red only in the center.|The display reverses BGR to RGB. The printed triplet stays in OpenCV order.',
('Red',0,250,10,80,'','Center BGR'),'''out = img.copy()
out[3:13, 3:13, 2] = @v
print(out[8,8].tolist())''',('Make the center a neutral gray.',150,'Why does the center look gray?','All three channels match|Red is always gray|The image lost its shape','Equal amounts of red, green and blue make a neutral shade.'),'''img = np.full((16,16,3), [100,65,50], np.uint8)
img[3:13, 3:13] = [150,150,0]
''')
vision('Cropping','Move a square window across an image to isolate a region.',
'A crop keeps only selected rows and columns. In NumPy, row comes first. The top-left pixel is at row zero and column zero.',
'Cropping before classification can remove a distracting background. Crop too tightly and the object itself disappears.',
'Rows 6 through 13 make eight rows.|Start at column x and stop just before x + 8.|The output remains eight pixels wide as the crop moves.',
('Left column',0,8,1,0,'','Crop shape'),'''x = @v
out = img[6:14, x:x+8]
print(out.shape)''',('Center an 8-pixel crop in the 16-pixel image.',4,'What is the final included column for this crop?','11|12|8','The slice starts at 4 and stops before 12. That includes columns 4 through 11.'))
vision('Resizing','Reduce the image and watch fine details disappear.',
'Resizing maps the same scene onto a new grid. Area interpolation combines neighboring contributions when shrinking.',
'Small pictures use less memory and can speed up a model. A tiny window or letter may vanish before the model sees it.',
'cv2.resize takes a width and a height.|INTER_AREA estimates each new pixel from its source region.|Half the original width and height leaves a quarter of the pixels.',
('Side length',3,16,1,12,'px','Pixel count'),'''side = @v
out = cv2.resize(img, (side, side), interpolation=cv2.INTER_AREA)
print(out.size)''',('Keep exactly 64 pixels.',8,'How much of the original pixel count remains?','One quarter|Half|All of it','8 × 8 is 64. The original 16 × 16 contains 256 pixels.'))
vision('Gaussian Blur','Soften noise by mixing nearby brightness values.',
'A small sliding window, called a kernel, takes a weighted average. A Gaussian kernel gives the center more weight than its neighbors.',
'Blur can reduce scattered noise before edge detection. Too much blur can also erase the edge you need.',
'Add a few bright specks.|The radius gives an odd kernel width of 2r + 1.|The brightest spot spreads into nearby pixels. Watch the upper-left speck dim.',
('Radius',0,5,1,1,'px','Speck value'),'''k = 2 * @v + 1
out = cv2.GaussianBlur(img, (k,k), 0)
print(int(out[2, 2]))''',('Build a 7 by 7 smoothing kernel.',3,'Why do the window edges soften?','The average mixes light and dark neighbors|The output has fewer pixels|The image rotates','Blur changes local values while preserving the grid dimensions.'),house+'img[2,2] = img[12,14] = img[3,13] = 255\n')
vision('Thresholding','Separate foreground from background with one cutoff.',
'A binary threshold turns pixels brighter than the cutoff white. Everything else becomes black. This creates a mask, a map that marks selected pixels.',
'A mask can isolate a bright part from its background. One fixed threshold struggles when lighting varies across an image.',
'The walls are 175, the roof is 216 and the windows are 245.|THRESH_BINARY keeps pixels strictly above the threshold.|countNonZero counts the selected white pixels.',
('Cutoff',0,250,10,140,'','White pixels'),'''_, out = cv2.threshold(img, @v, 255, cv2.THRESH_BINARY)
print(cv2.countNonZero(out))''',('Use the smallest available cutoff that selects only windows.',220,'Why is the roof gone?','216 is below the cutoff|It has no pixels|White pixels always vanish','The roof has value 216. The windows at 245 still clear 220.'))
vision('Sobel Gradients','Detect abrupt changes in brightness along one direction.',
'A gradient measures how quickly brightness changes. A horizontal difference is large when moving left to right across a vertical boundary.',
'Gradients highlight outlines even when the interiors of objects look plain. Direction tells you which boundaries stand out.',
'Order 1 means take the first derivative in that direction.|Preserve signed changes in a floating-point grid.|convertScaleAbs displays the strength regardless of sign.',
('Horizontal order',0,1,1,0,'','Direction'),'''dx = @v
dy = 1 - dx
grad = cv2.Sobel(img, cv2.CV_32F, dx, dy, ksize=3)
out = cv2.convertScaleAbs(grad)
print("Left to right" if dx else "Top to bottom")''',('Highlight the long vertical walls using a left-to-right difference.',1,'Why does a vertical wall appear bright?','Brightness changes across it horizontally|It has a tall shape alone|All walls are white','The x derivative responds to differences across columns.'))
vision('Canny Edges','Keep strong outlines and connected weaker edges.',
'Canny compares gradient strength to two thresholds after thinning possible edges. Strong points seed an outline. Weaker points need a connection to strong ones.',
'A clean outline makes shape measurement easier. High thresholds can discard useful details. Low ones may keep extra marks.',
'Use the slider as the high threshold and half of it as the low threshold.|Canny returns a binary map of edges.|Compare the number of white pixels with the surviving outlines.',
('High threshold',100,1000,100,300,'','Edge pixels'),'''high = @v
out = cv2.Canny(img, high // 2, high)
print(cv2.countNonZero(out))''',('Set the low threshold to 350.',700,'What can rescue a weak edge above the low threshold?','A connection to a strong edge|An unrelated bright patch|A larger image file','Hysteresis tracks weak responses that connect to strong ones.'))
marks='''img = np.zeros((20,20), np.uint8)
img[4:9, 3:8] = 255
img[4:9, 12:17] = 255
img[13:17, 7:13] = 255
img[2,2] = img[16,3] = 255
'''
vision('Dilation','Grow the white regions of a binary mask.',
'Dilation checks a neighborhood and keeps its largest value. In a binary image, one white neighbor is enough to turn the center white.',
'This can bridge gaps in a broken shape. Too much growth can join separate objects and make counting unreliable.',
'Use a square 3 by 3 kernel.|Each pass expands white shapes by one pixel in each direction where room remains.|The foreground area increases until the grid fills.',
('Passes',0,5,1,1,'','White pixels'),'''kernel = np.ones((3,3), np.uint8)
out = cv2.dilate(img, kernel, iterations=@v)
print(cv2.countNonZero(out))''',('Bridge the four-column gap between the top two blocks in the fewest passes.',2,'How does the gap close so fast?','Both blocks grow toward each other|The grid shrinks|Only the left block grows','Both facing edges move one column per pass, closing two columns at a time.'),marks)
vision('Removing Noise','Use opening to clear isolated specks from a mask.',
'Opening erodes first and then dilates with the same kernel. Erosion keeps a white center only when the whole neighborhood fits inside white pixels.',
'A tiny spot can be mistaken for a whole object. Opening clears small marks while restoring much of each larger shape.',
'Choose an odd square size.|MORPH_OPEN removes shapes too small to contain the kernel.|Compare 3 and 5. The bottom rectangle is only four pixels tall.',
('Kernel width',1,9,2,1,'px','White pixels'),'''k = @v
kernel = np.ones((k,k), np.uint8)
out = cv2.morphologyEx(img, cv2.MORPH_OPEN, kernel)
print(cv2.countNonZero(out))''',('Remove isolated specks while keeping all three blocks.',3,'Why does the lower block disappear with width 5?','A 5 by 5 square cannot fit|It is too bright|It touches the top','Its height is four pixels. Erosion leaves no seed to grow back.'),marks)
vision('Connected Components','Assign one label to every connected white region.',
'Connected-component labeling visits neighboring foreground pixels and gives each connected group its own number. Label zero is reserved for the background.',
'Counting pixels gives area. Counting components gives the number of separate objects. A thin bridge can turn two objects into one.',
'Add a bridge from the left block toward the right.|An eight-connected search includes diagonal neighbors.|Subtract the background from the label count. Different shades show distinct groups.',
('Bridge length',0,6,1,1,'px','Objects'),'''img[6, 8:8+@v] = 255
n, labels = cv2.connectedComponents(img, connectivity=8)
out = (labels * 75).astype(np.uint8)
print(n - 1)''',('Find the shortest bridge that leaves only two groups.',4,'Why subtract one from n?','Zero labels the background|One object is too small|The bridge is extra','The count includes the background as well as each foreground group.'),marks.split('img[2,2]')[0])
vision('Project · Count Objects','Build a small pipeline to count bright pieces on a tray.',
'The tray contains three pieces and a pair of bright specks. Convert the picture into a mask, remove specks with opening, then count connected regions.',
'Counting is useful for inspecting a batch. Check the mask as well as the number. An overly strict threshold will lose the dimmest piece.',
'Thresholding keeps pieces brighter than the background.|A 3 by 3 opening clears the two single-pixel distractions.|Count connected components and subtract the background. Try uneven lighting as a next experiment.',
('Threshold',0,240,20,180,'','Pieces found'),'''_, mask = cv2.threshold(img, @v, 255, cv2.THRESH_BINARY)
kernel = np.ones((3,3), np.uint8)
out = cv2.morphologyEx(mask, cv2.MORPH_OPEN, kernel)
n, labels = cv2.connectedComponents(out)
print(n - 1)''',('Find the largest available threshold that keeps all three pieces.',100,'Which step removes the bright single-pixel noise?','Opening|Counting labels|Raising the threshold to 240','Isolated pixels cannot contain a 3 by 3 kernel. Opening removes them before counting.'),'''img = np.full((24,24), 35, np.uint8)
for x,y,level in [(6,6,120),(17,7,180),(11,17,230)]:
    cv2.circle(img, (x,y), 4, level, -1)
img[1,20] = img[19,3] = 255
''')
assert len(lessons)==48
print('Total examples:',sum(len(a['items']) for a in lessons))
with open('lessons.json','w') as f:
    json.dump(lessons,f,ensure_ascii=False,separators=(',',':'))
