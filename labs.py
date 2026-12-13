"""Generate worked results for fixed course examples, offline. Learner input is never executed."""
import os, json, io, contextlib, re
from pathlib import Path
for key in ['OMP_NUM_THREADS','OPENBLAS_NUM_THREADS','MKL_NUM_THREADS']:
    os.environ[key]='1'
labs=[]
def lab(title,summary,idea,why,steps,control,source,practice,token,kind='series'):
    label,lo,hi,start,unit,out=control
    task,goal,question,answers,reason=practice
    items=[]
    for v in range(lo,hi+1):
        ns={}
        with contextlib.redirect_stdout(io.StringIO()) as buf:
            exec(source.replace('@v',str(v)),ns)
        result=buf.getvalue().strip()
        data=ns.get('view')
        assert result and len(answers.split('|'))==3 and lo<=goal<=hi and start!=goal
        items.append(dict(v=v,result=result,data=data))
    marked,word=token if isinstance(token,tuple) else (token,token)
    assert marked in source and word in marked
    line=next(s.strip() for s in source.replace('@v',str(goal)).splitlines() if marked in s)
    cut=line.index(marked)+marked.index(word)
    drill=[line[:cut],word,line[cut+len(word):]]
    labs.append(dict(title=title,summary=summary,idea=idea,why=why,steps=steps.split('|'),label=label,start=start,unit=unit,out=out,code=source,items=items,task=task,goal=goal,question=question,answers=answers.split('|'),reason=reason,drill=drill,kind=kind))
    print(len(labs)+47,title,'=>',items[goal-lo]['result'],flush=True)

lab('Missing Values','Repair gaps in a column without changing its known values.',
'An empty cell means unknown. A recorded zero is a real measurement. An imputer learns a replacement from the available training values.',
'A large outlier can pull an average far from a typical price. The median depends on the middle ranks and often stays closer to the bulk of the data.',
'Use NaN for the gap.|Fit only on the observed training column.|Compare the three known prices with the filled fourth entry.',
('Third price',1,12,10,'','Filled price'),'''import numpy as np
from sklearn.impute import SimpleImputer

x = np.array([[3.], [6.], [@v], [np.nan]])
imputer = SimpleImputer(strategy="median")
view = imputer.fit_transform(x).ravel().tolist()
print(int(view[-1]))''',('Find the third price that fills the gap with 5.',5,'Why does a third price of 12 still give 6?','6 is the middle price|12 was discarded|All missing values become 6','The sorted prices are 3, 6 and 12. The middle value is 6.'),('SimpleImputer(','SimpleImputer'),'bars')
lab('One-Hot Encoding','Represent color labels as separate indicator columns.',
'An indicator is one when a label is present and zero otherwise. Here three colors produce three columns, ordered alphabetically.',
'Using arbitrary numbers for colors suggests distances that have no meaning. Indicator columns let a model treat a color as a separate choice.',
'Learn the vocabulary from training data.|Convert one new color to indicators.|An unknown color maps to all zeros under this policy.',
('Color number',1,4,1,'','Blue, green, red'),'''from sklearn.preprocessing import OneHotEncoder
enc = OneHotEncoder(handle_unknown="ignore", sparse_output=False)
enc.fit([["red"], ["blue"], ["green"]])
color = ["red", "blue", "green", "gold"][@v-1]
view = enc.transform([[color]])[0].astype(int).tolist()
print(view)''',('Find the unseen color that sets every indicator to zero.',4,'What was learned during fit?','The known color vocabulary|A color ranking|The target price','Only labels observed while fitting receive their own column.'),'handle_unknown','matrix')
lab('Ridge Regression','Shrink a fitted weight by raising a penalty.',
'Ridge minimizes squared errors plus a cost proportional to the sum of squared coefficients. Alpha determines how strongly large weights are discouraged.',
'When small changes in the training rows make a weight swing wildly, a penalty can stabilize the fit. Compare validation errors before picking a strength.',
'Three examples lie on a line with slope 2.|Fit without a free intercept to isolate one weight.|The slope equals 28 divided by 14 plus alpha, with the whole sum in the denominator.',
('Alpha',0,14,0,'','Slope'),'''from sklearn.linear_model import Ridge
model = Ridge(alpha=@v, fit_intercept=False)
model.fit([[1],[2],[3]], [2,4,6])
print(round(float(model.coef_[0]), 3))''',('Cut the unpenalized slope in half.',14,'Why did the weight fall?','Larger weights cost more|Training rows vanished|The labels changed','Ridge accepts some training error in exchange for a smaller coefficient.'),('alpha=','alpha'))
def torchlab(title,summary,idea,why,steps,control,source,practice,token,kind='series'):
    lab(title,summary,idea,why,steps,control,'import torch\n\n'+source,practice,token,kind)
torchlab('Binary Cross-Entropy','Measure how costly a wrong confident prediction can be.',
'For a positive target, binary cross-entropy is the negative natural logarithm of the predicted probability. It approaches zero as probability approaches one.',
'Two models may both predict the correct label yet give very different confidence. This loss rewards giving more probability to the actual answer.',
'Choose a probability in tenths.|Set the true label to one.|Evaluate the cost using probabilities as inputs.',
('Tenths',1,9,3,'','Loss'),'''p = torch.tensor(@v/10)
loss = torch.nn.functional.binary_cross_entropy(p, torch.tensor(1.))
print(round(loss.item(),3))''',('Set equal odds for the two classes.',5,'Which prediction costs most for a positive label?','0.1|0.5|0.9','The true label receives the smallest probability at 0.1.'),'binary_cross_entropy')
torchlab('Exploding Gradients','Trace a gradient as it travels through repeated multiplication.',
'Each multiplication by two also multiplies the gradient by two. After n layers the derivative of this chain is two raised to n.',
'Very large gradients can make a small learning rate unsafe for training. Inspect the values before deciding to clip or change the network.',
'Record the input for differentiation.|Multiply once per layer.|Backpropagate from the final value to reach the input.',
('Layers',1,9,2,'','Input gradient'),'''x = torch.tensor(1., requires_grad=True)
out = x
for step in range(@v):
    out = 2 * out
out.backward()
print(int(x.grad.item()))''',('Find the depth that gives a gradient of 64.',6,'What happens if each multiplier becomes 0.5?','Gradients shrink|Gradients double|Gradients stay fixed','Repeated multiplication by one half makes the derivative smaller with depth.'),'requires_grad')
torchlab('Attention Weights','Let a query choose between three pieces of information.',
'A dot product scores how well each key matches the query. Softmax turns the three scores into shares that sum to one. A weighted sum combines the values.',
'In a sequence model the useful context changes with the current token. Attention lets the model choose which other positions to emphasize.',
'Compare one-dimensional keys of −1, 0 and 1.|Change the query sign to favor a different end.|Combine values 10, 20 and 30 using the attention shares.',
('Query',-4,4,-2,'','Weighted value'),'''keys = torch.tensor([-1.,0.,1.])
weights = torch.softmax(keys * @v, dim=0)
view = weights.tolist()
values = torch.tensor([10.,20.,30.])
print(round(float(weights @ values),2))''',('Give all three keys the same weight.',0,'Why is the result 20?','Equal weights give the mean|Only the center is selected|The output is always 20','Zero times every key gives the same score. Each value receives one third.'),'softmax','bars')
def api(title,summary,idea,why,steps,control,source,practice,token):
    lab(title,summary,idea,why,steps,control,'''from fastapi import FastAPI, APIRouter
from fastapi.testclient import TestClient
app = FastAPI()

'''+source+'''
view = [r.request.method, r.request.url.path, r.request.content.decode(), r.status_code, r.json()]
print(r.status_code, r.json())''',practice,token,'api')
api('Organizing Routes','Attach related endpoints under one URL prefix.',
'A router groups operations. Including it in the app combines its prefix with each local path to form a full address.',
'Versioned routes let older clients keep working while a new version is tested. A prefix is shared across all operations on that router.',
'Build a router with one GET path.|Mount it under /v2.|Compare requests for three different versions.',
('API version',1,3,1,'','Response'),'''router = APIRouter()
@router.get("/items")
def items():
    return {"count": 4}
app.include_router(router, prefix="/v2")
r = TestClient(app).get("/v@v/items")''',('Request the version that returns four items.',2,'What does the prefix change?','The public path|The JSON count|The HTTP method','The complete GET path is /v2/items.'),'include_router')
api('Partial Updates','Compare a single-field change with the rest of a record.',
'A PATCH handler can accept just the fields a user changed. exclude_unset keeps omitted fields out of the update dictionary.',
'An edit to quantity should preserve the product name. Explicit null values need a deliberate policy as well.',
'Start with a fresh order for each run.|Validate the optional quantity field.|Merge only supplied fields and inspect the response.',
('Quantity',1,7,2,'','Response'),'''from pydantic import BaseModel
class Change(BaseModel):
    qty: int = 1
@app.patch("/order")
def edit(change: Change):
    order = {"name":"tea", "qty":3}
    order.update(change.model_dump(exclude_unset=True))
    return order
r = TestClient(app).patch("/order", json={"qty":@v})''',('Update the tea order to six units.',6,'Why keep only supplied fields?','To preserve omitted fields|To delete the name|To convert numbers to text','Only qty is sent and the stored name survives.'),'exclude_unset')
api('Response Headers','Follow a request identifier through middleware.',
'Middleware wraps a request. It can read metadata before the endpoint runs, await the response, then attach information on the way out.',
'An identifier can connect a support report to an operation. This example echoes a short sample number without storing personal data.',
'Send a small demo identifier.|Let the route read it from request state.|Verify the same value appears in the outgoing header.',
('Request ID',1,9,3,'','Response'),'''from fastapi import Request
@app.middleware("http")
async def tag(request, call_next):
    request.state.tag = request.headers["X-Demo"]
    response = await call_next(request)
    response.headers["X-Demo"] = request.state.tag
    return response
@app.get("/status")
def read(request: Request):
    return {"tag":request.state.tag}
r = TestClient(app).get("/status", headers={"X-Demo":"@v"})
assert r.headers["X-Demo"] == "@v"''',('Trace request number 8.',8,'When is the response header added?','After awaiting the handler|Before the client sends data|During app creation','The wrapper receives the response from call_next before adding the outgoing header.'),'call_next')
def cv(title,summary,idea,why,steps,control,code,practice,token):
    lab(title,summary,idea,why,steps,control,'''import numpy as np
import cv2
img = np.zeros((16,16),np.uint8)
img[3:13,3:6] = 180
img[3:6,3:12] = 245
img[8:10,3:10] = 220
'''+code+'''
view = [img.tolist(), out.tolist()]''',practice,token,'pixels')
cv('Image Rotation','Rotate a letter around its center in quarter turns.',
'Rotation moves coordinates around a chosen point. Quarter turns can rearrange existing pixels exactly on this square grid.',
'Changing orientation is a common augmentation. Only apply it when rotating the object preserves the correct label.',
'Use the small letter as a source.|Rotate counterclockwise by whole quarter turns.|Compare the top stroke with its original position.',
('Quarter turns',0,4,1,'','Degrees'),'''out = np.rot90(img, @v)
print(@v*90)''',('Turn the letter upside down.',2,'When does the original orientation return?','After four turns|After two turns|After three turns','Four quarter turns total 360 degrees.'),'rot90')
cv('Image Translation','Move the letter sideways and inspect the border.',
'A translation adds a fixed offset to every coordinate. An affine matrix combines the identity transform with a horizontal displacement.',
'Shifting an image can help a detector handle off-center objects. Keep any boxes or masks aligned with the shift.',
'The first row controls x.|Warp onto the same 16 by 16 canvas.|Out-of-bounds pixels disappear and the empty border fills with zeros.',
('Shift',-5,7,0,'px','Visible pixels'),'''mat = np.float32([[1,0,@v],[0,1,0]])
out = cv2.warpAffine(img,mat,(16,16))
print(cv2.countNonZero(out))''',('Find the first rightward shift that clips the top stroke.',5,'Why do pixels disappear?','The output grid stays fixed|The letter shrinks|The source is erased','The rightmost original column is 11. Adding 5 reaches 16, beyond the last index 15.'),'warpAffine')
cv('Erosion','Peel a pixel layer from the edges of a letter.',
'Grayscale erosion chooses the lowest value inside each neighborhood. A dark neighbor makes the current pixel darker.',
'Erosion separates thin bridges in a mask. Too many passes can remove thin handwriting completely.',
'Build a square neighborhood.|Take a local minimum at every location.|Count the remaining nonzero pixels after each pass.',
('Passes',0,3,0,'','Visible pixels'),'''kernel = np.ones((3,3),np.uint8)
out = cv2.erode(img,kernel,iterations=@v)
print(cv2.countNonZero(out))''',('Find the first pass with no visible letter.',2,'Which value survives erosion in a window?','The minimum|The maximum|The median','Black background pixels have the minimum value and spread inward.'),'erode')

# The PyTorch track emphasizes practical tensor operations and model engineering.
def pt(title,summary,idea,why,steps,ctrl,source,task,goal,q,opts,reason,word,kind='matrix'):
    torchlab(title,summary,idea,why,steps,ctrl,source,(task,goal,q,opts,reason),word,kind)
pt('Create Your First Tensor','Build a sequence with a precise stopping point.',
'PyTorch stores numbers in tensors. arange starts at the first argument and excludes the stop value. The default step is one.',
'Creating a known sequence is a quick way to check indexing and shape calculations before loading real data.',
'Begin at zero.|Stop before the selected value.|Count the stored numbers using numel.',
('Stop',1,12,4,'','Elements'),'''x = torch.arange(0, @v)
view = x.tolist()
print(x.numel())''','End your sequence with 8.',9,'Why is 9 absent?','The stop is exclusive|Only even values are kept|The first value is 1','A stop of 9 gives integers 0 through 8.','arange')
pt('Precision and Dtypes','See what casting decimal values to integers removes.',
'A dtype determines how a number is represented. Converting positive decimals to integers removes the fractional part. Changing back cannot recover it.',
'A measurement such as 0.8 can disappear when a tensor becomes an integer. Choose a floating type for fractional inputs.',
'Create measurements in tenths.|Convert them to 64-bit integers.|Compare the first value with its original measurement.',
('Tenths',1,19,7,'','First integer'),'''x = torch.tensor([@v/10, 2.8, 4.1])
y = x.to(torch.int64)
view = y.tolist()
print(y[0].item())''','Find the first input where the integer changes from 0 to 1.',10,'What happens to 1.9?','It becomes 1|It rounds to 2|It stays 1.9','The conversion truncates toward zero.','int64')
pt('Slicing a Batch','Select a row while preserving its batch dimension.',
'An index selects a single row and removes one dimension. A slice of length one keeps that dimension, giving a batch with one example.',
'Many layers expect a batch axis. Keeping it avoids treating the features as separate examples.',
'Create four rows of three values.|Start the slice at the chosen row.|Stop just after it and add its three values.',
('Row index',0,3,0,'','Row sum'),'''x = torch.arange(12).reshape(4,3)
i = @v
batch = x[i:i+1]
view = batch.tolist()
print(batch.sum().item())''','Select the row containing 6, 7 and 8.',2,'What is the shape of batch?','1 × 3|3 × 1|4 × 3','The slice keeps one complete row with three features.','reshape')
pt('Reshape and Infer','Split a dozen elements into equal rows.',
'Reshape changes how values are indexed. A dimension of −1 tells PyTorch to infer one axis from the number of elements.',
'A batch of images must keep every pixel when flattened. Check that the product of the dimensions stays constant.',
'Select a valid divisor of twelve.|Infer the remaining axis.|Inspect the new column count.',
('Shape option',1,6,2,'','Columns'),'''rows = [1,2,3,4,6,12][@v-1]
x = torch.arange(12).reshape(rows,-1)
view = x.tolist()
print(x.shape[1])''','Find the arrangement with three columns.',4,'How many numbers are stored after reshaping?','12|3|4','The shape changes while the element count stays fixed.','reshape')
pt('Broadcasting','Add one bias vector across several rows.',
'Broadcasting aligns trailing dimensions. A length-three vector can be reused across a matrix with three columns.',
'Every example often shares the same per-feature adjustment. Broadcasting expresses that directly without manually copying it.',
'Create two rows.|Change the middle entry of the bias.|The same middle-column adjustment reaches both examples.',
('Middle bias',0,8,2,'','Bottom middle'),'''x = torch.tensor([[1,2,3],[4,5,6]])
bias = torch.tensor([0,@v,0])
y = x + bias
view = y.tolist()
print(y[1,1].item())''','Make the lower middle entry 12.',7,'Which columns change?','Only the middle|All three|Only the last','The other two bias entries are zero.',('x + bias','+'))
pt('Matrix Multiplication','Watch a row combine with a column.',
'Matrix multiplication computes dot products. Multiply each pair of corresponding numbers, then sum the products.',
'A dense network layer builds outputs from weighted sums. The inner dimensions must agree before those pairs can form.',
'Use two rows with two inputs each.|Set the first weight and hold the second at 2.|Compute the two output rows with the matrix product.',
('Weight',0,8,1,'','First output'),'''x = torch.tensor([[2,3],[1,4]])
w = torch.tensor([[@v],[2]])
out = x @ w
view = out.tolist()
print(out[0,0].item())''','Make the first output equal 16.',5,'What is the first calculation?','2 × 5 + 3 × 2|2 + 5 + 3 + 2|5 × 2 only','Two paired products sum to 16.',('x @ w','@'))
pt('Device and Memory','Estimate storage before moving a batch to an accelerator.',
'device identifies where a tensor lives. A CPU tensor here uses four bytes per float32 element. The payload excludes gradients, allocator overhead and model parameters.',
'A larger batch takes more memory. Estimate its minimum cost first and keep interacting tensors on the same device.',
'Allocate on CPU so the example works without a GPU.|Count the elements.|Multiply by bytes per element.',
('Examples',1,10,3,'','Payload bytes'),'''x = torch.zeros((@v,8), device="cpu", dtype=torch.float32)
print(x.numel() * x.element_size())''','Build a payload of 256 bytes.',8,'What doubles if the batch doubles?','Tensor payload|Bytes per element|Number of features per row','Each additional example stores eight floats.','element_size','series')
pt('Pair Inputs and Labels','Fetch the matching target for a sample.',
'A TensorDataset groups tensors along their first dimension. Looking up position i returns the corresponding entry from each tensor.',
'If features and labels get shuffled separately, the model learns from wrong answers. Group the pairs before sampling.',
'Build four examples.|Pair the inputs and targets.|Select one row and inspect the label beside it.',
('Sample index',0,3,1,'','Label'),'''from torch.utils.data import TensorDataset
ds = TensorDataset(torch.tensor([5,9,2,8]), torch.tensor([0,1,0,1]))
x, y = ds[@v]
view = [x.item(), y.item()]
print(y.item())''','Find the input 2 paired with its label.',2,'What happens when ds is sampled by index?','A matched pair returns|Only the label moves|Inputs become random','An index addresses the same position in both tensors.','TensorDataset')
pt('Load a Final Batch','See why a loader can produce a short batch.',
'A DataLoader combines consecutive examples into groups when shuffle is off. By default it returns leftovers even if the group is small.',
'Hard-coding a fixed group size can break the final training step. Use the actual leading dimension of the current batch.',
'Make ten examples.|Choose the batch size.|Read how many elements remain in the final group.',
('Batch size',2,9,3,'','Last batch'),'''from torch.utils.data import DataLoader
batches = list(DataLoader(torch.arange(10),batch_size=@v))
view = [len(b) for b in batches]
print(view[-1])''','Get two batches of equal size.',5,'What would drop_last do for size 4?','Drop two examples|Drop four examples|Return all ten','Two groups of four leave two unused rows.','batch_size','bars')
pt('Build an nn.Module','Count parameters as a linear layer gets wider.',
'A module registers parameters so an optimizer can find them. Each output in this layer needs three weights and one bias.',
'Increasing width increases both memory and the number of values to estimate. Count them when comparing architectures.',
'Declare three input features.|Choose an output width.|Sum the sizes of registered parameter tensors.',
('Outputs',1,10,2,'','Parameters'),'''from torch import nn
model = nn.Linear(3,@v)
print(sum(p.numel() for p in model.parameters()))''','Make a layer with 24 trainable numbers.',6,'How many are biases?','6|3|18','One bias belongs to each output. The remaining 18 numbers are weights.','parameters','series')
pt('Accumulate Gradients','See what happens when backward runs several times.',
'PyTorch adds gradient contributions to an existing grad field. Here every fresh forward calculation contributes a derivative of three.',
'Accumulation can imitate larger batches with careful scaling. Accidentally skipping zero_grad also changes training.',
'Start with a leaf tensor.|Rebuild the simple expression on each pass.|Read the total gradient without clearing it.',
('Passes',1,8,2,'','Total gradient'),'''w = torch.tensor(2., requires_grad=True)
for i in range(@v):
    (3*w).backward()
print(int(w.grad.item()))''','Accumulate a total gradient of 15.',5,'What if we clear the gradient before every pass?','The final gradient is 3|It becomes 15|It becomes 0','Each backward would see an empty gradient slot.','backward','series')
pt('Convolution Filters','Scan a short signal with a two-value filter.',
'Conv1d slides a kernel along the last dimension. PyTorch multiplies matching positions without reversing the kernel. Here the pair computes a forward difference.',
'Large positive or negative differences can reveal transitions in a sensor stream or a row of pixels.',
'Use one batch and one channel.|Subtract the current value from the next.|Observe how one raised sample changes the two adjacent differences.',
('Peak',1,8,3,'','Largest rise'),'''x = torch.tensor([[[0.,1.,float(@v),1.,0.]]])
k = torch.tensor([[[-1.,1.]]])
y = torch.nn.functional.conv1d(x,k)
view = y.flatten().tolist()
print(int(y.max().item()))''','Find a peak with a largest rise of 5.',6,'Why are there four outputs?','Four valid two-point windows|The kernel has four weights|Only zero values remain','A width-two window fits four times in a length-five signal.','conv1d')
pt('Embeddings','Look up a learned vector using a token ID.',
'An embedding table stores one vector per token. The ID chooses a row. Here we set the weights explicitly so the lookup is easy to follow.',
'Word IDs are names, not meaningful distances. The vector coordinates can learn useful relationships through training.',
'Create four rows of two coordinates.|Build a fixed embedding table.|Fetch one vector by integer index.',
('Token ID',0,3,0,'','Vector'),'''weights = torch.tensor([[1.,0.],[0.,1.],[2.,2.],[3.,1.]])
table = torch.nn.Embedding.from_pretrained(weights)
view = table(torch.tensor(@v)).int().tolist()
print(view)''','Return the vector [2, 2].',2,'What does the ID select?','A row|A learning rate|A column average','ID 2 selects the third row because indexing starts at zero.','from_pretrained')
pt('Save and Restore Weights','Restore a small model from an in-memory checkpoint.',
'A state dictionary maps names to parameters and persistent buffers. Save those values and load them into a matching architecture.',
'You can separate training from prediction. The receiving model must have compatible parameter names and shapes. Only open trusted checkpoints.',
'Set a known slope.|Write its state to memory and rewind the buffer.|Restore into a second layer and check its prediction at 3.',
('Slope',1,9,2,'','Restored output'),'''import io
m = torch.nn.Linear(1,1,bias=False)
with torch.no_grad():
    m.weight.fill_(@v)
buf = io.BytesIO()
torch.save(m.state_dict(),buf)
buf.seek(0)
copy = torch.nn.Linear(1,1,bias=False)
copy.load_state_dict(torch.load(buf,weights_only=True))
print(int(copy(torch.tensor([[3.]])).item()))''','Restore a layer that predicts 21.',7,'Why instantiate a second layer?','A state dictionary needs a matching structure|It encrypts the file|It doubles all weights','Weights alone do not define how the layer computes outputs.','load_state_dict','series')
pt('Project · Forecast Sales','Fit a demand rule and check a held-out prediction.',
'Each additional customer in this toy dataset buys two items. Learn the single multiplier from three examples, then predict for a new input of four.',
'Training loss describes known rows. Compare a prediction on a fresh row with the expected eight before relying on the model.',
'Start with zero weight and no bias.|Use mean squared error and small SGD updates.|Enter evaluation mode and disable gradient recording for the new prediction.',
('Updates',0,12,1,'','Prediction'),'''x = torch.tensor([[1.],[2.],[3.]])
model = torch.nn.Linear(1,1,bias=False)
with torch.no_grad():
    model.weight.zero_()
opt = torch.optim.SGD(model.parameters(),lr=0.05)
for i in range(@v):
    opt.zero_grad()
    loss = torch.nn.functional.mse_loss(model(x),2*x)
    loss.backward()
    opt.step()
model.eval()
with torch.inference_mode():
    print(round(model(torch.tensor([[4.]])).item(),3))''','Find the first update whose prediction exceeds 7.5.',5,'What did the optimizer learn?','A multiplier near two|Four new customers|A training label of eight','Training used only inputs 1 through 3. The model generalizes their multiplier to 4.','inference_mode','series')
# Server-side programming. Every example works locally with sample data.
def server(title,summary,why,control,source,task,question,answers,token,kind='flow'):
    text,steps=why.split('~')
    reason,explain=answers.split('~')
    lab(title,summary,text,explain,steps,control,source,(*task,question,reason,explain),token,kind)
server('From URL to Handler','Follow a browser request into a tiny Python router.',
'A server listens for requests. A router matches a method and path to a handler. This example models the routing step with dictionary keys.~Separate the method from the path.|Look for the matching pair.|Return a status and a short representation of the result.',
('Request',1,4,1,'','Response'),'''routes = {("GET","/menu"):"Tea", ("POST","/orders"):"Created"}
req = [("GET","/menu"), ("GET","/missing"),
       ("POST","/orders"), ("GET","/orders")][@v-1]
body = routes.get(req)
status = 404 if not body else 201 if req[0]=="POST" else 200
view = [req[0],req[1],str(status)]
print(body or "No route")''',('Find the request that creates an order.',3),'Why can one path have several handlers?','The method also matters|Browsers choose randomly|All paths do the same thing~GET can read a collection and POST can create a record at the same address. The sample dictionary treats any unknown pair as missing. Real routers can return 405 for a known path with the wrong method.',('routes.get','get'))
server('JSON and Validation','Reject an invalid cart quantity before storing it.',
'JSON is a text interchange format. A successful parse tells you the syntax was valid. Business rules still decide whether the data makes sense.~Decode an order.|Check the type and range.|Return an explanation when the order cannot be accepted.',
('Quantity',-1,6,0,'','Order'),'''import json
raw = '{"qty": @v}'
qty = json.loads(raw)["qty"]
ok = type(qty) is int and 1 <= qty <= 4
view = [raw, "1 to 4", "Pass" if ok else "Reject"]
print("Accepted" if ok else "Invalid quantity")''',('Find the largest accepted quantity.',4),'Why is a value of five rejected?','It exceeds the order limit|Five is invalid JSON|All integers fail~Syntax and business rules are separate checks. The server must enforce limits even if a browser already checks them.','loads')
server('Resources and Methods','Match a user action to a request method.',
'Resources such as books have addresses. HTTP methods describe what a client wants to do. This example maps a small catalog convention to operations.~Choose an action.|Inspect the address and method.|Notice which actions use one specific book.',
('Action',1,5,1,'','Intent'),'''actions = [("GET","/books","List"), ("POST","/books","Create"),
 ("PUT","/books/2","Replace"), ("PATCH","/books/2","Edit title"),
 ("DELETE","/books/2","Remove")]
method, path, action = actions[@v-1]
view = [method,path,action]
print(action)''',('Choose the action that changes only the title.',4),'Which method represents a partial change here?','PATCH|GET|PUT~A partial change can preserve the fields you left out. PUT typically supplies a complete replacement at the resource address.','PATCH')
server('Identity and Permissions','Separate signing in from permission to edit.',
'Authentication establishes an identity. Authorization decides what that identity can do to this specific record. This example uses predefined roles, with no real logins.~Compare a guest, reader and owner.|Check permission before making a change.|Keep the record unchanged for everyone else.',
('Visitor',1,3,1,'','Edit request'),'''role = ["guest","reader","owner"][@v-1]
status = 401 if role=="guest" else 403 if role!="owner" else 200
view = [role, "Edit note", status]
print({401:"Sign in",403:"Forbidden",200:"Allowed"}[status])''',('Find the signed-in visitor who cannot edit.',2),'Who checks access to a record?','The server|The button color|The address bar~A hidden edit button affects appearance. The server still needs to enforce the permission on every protected operation.',('role!="owner"','owner'))
server('Sessions and Expiry','Watch a demonstration session expire between visits.',
'A browser may send a cookie that identifies a server-side session. This toy example starts after a session has been found and checks its age.~Read the elapsed minutes.|Compare with a fixed expiry.|Require a new login once the lifetime ends.',
('Elapsed',0,9,3,'min','Session'),'''elapsed = @v
remaining = max(0, 6-elapsed)
view = [f"{elapsed} min", "6 min limit", f"{remaining} left"]
print("Active" if remaining else "Expired")''',('Find the first minute when the session expires.',6),'Does a cookie alone guarantee a current session?','No, the server checks validity|Yes, forever|Yes, until a tab closes~Expiry limits how long a session stays valid. A server can also revoke it before then.','remaining')
db='''import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE orders(id INTEGER PRIMARY KEY, buyer TEXT, qty INTEGER)")
db.executemany("INSERT INTO orders VALUES (?,?,?)",
    [(1,"Ari",2),(2,"Bo",5),(3,"Ari",4),(4,"Cy",1),(5,"Bo",3)])
'''
def sql(title,summary,idea,label,hi,code,task,question,options,why,token,start=1):
    server(title,summary,idea+'~Start with five sample orders in an in-memory database.|Trace the SQL clause that uses your chosen value.|Compare the returned rows and their count.',
        (label,1,hi,start,'','Rows returned'),db+code+'''
view = [list(row) for row in cursor.fetchall()]
print(len(view))''',task,question,options+'~'+why,token,'table')
sql('Tables and Primary Keys','Look up a row by its unique order number.',
'Each row represents an order. A column describes one attribute. A primary key is a unique identifier that keeps orders distinct even when two names match.',
'Order ID',6,'''cursor = db.execute("SELECT id,buyer,qty FROM orders WHERE id=?", (@v,))''',('Find the order with buyer Cy.',4),'Why use an ID instead of the buyer name?','One buyer can have several orders|Names are always unique|A table has only one order','Ari owns two rows. IDs let you edit just one of them.','SELECT')
sql('Filtering with WHERE','Return only orders that meet a minimum quantity.',
'WHERE tests each row. The placeholder binds a value separately from the SQL text. The comparison is inclusive, so a row exactly on the boundary stays.',
'Minimum',6,'''cursor = db.execute(
    "SELECT id,buyer,qty FROM orders WHERE qty>=? ORDER BY id", (@v,))''',('Leave exactly the two largest orders.',4),'What happens to a quantity of four?','It is included|It is deleted|It is rounded down','The >= comparison includes the boundary. Reading a subset leaves the table intact.','WHERE')
sql('Sort and Paginate','Read one slice of a stable result list at a time.',
'ORDER BY establishes a repeatable order. LIMIT caps the page length and OFFSET skips previous rows. Here each page holds two orders.',
'Page',4,'''offset = (@v - 1) * 2
cursor = db.execute(
    "SELECT id,buyer,qty FROM orders ORDER BY id LIMIT 2 OFFSET ?", (offset,))''',('Find the last nonempty page.',3),'How many rows does page 3 skip?','4|2|6','Page numbers start at one. Two earlier pages of two rows account for the offset.','OFFSET')
sql('Group Orders with SQL','Add quantities per buyer before applying a threshold.',
'GROUP BY combines rows with the same buyer. SUM computes the total quantity in each group. HAVING tests that result after grouping.',
'Minimum total',9,'''cursor = db.execute(
    "SELECT buyer,SUM(qty) FROM orders GROUP BY buyer "
    "HAVING SUM(qty)>=? ORDER BY buyer", (@v,))''',('Find the first minimum total that leaves only Bo.',7),'Why use HAVING for the total?','It filters groups after summing|It creates a column|It sorts rows','Ari has six units across two orders. Bo has eight. WHERE would filter individual rows before the total was known.','HAVING')
sql('Joining Two Tables','Attach a city to each buyer without losing unmatched orders.',
'A join matches rows on a key. The example names are unique in the cities table. A LEFT JOIN retains every qualifying order even if the city is unknown.',
'Through ID',5,'''db.execute("CREATE TABLE cities(buyer TEXT PRIMARY KEY, city TEXT)")
db.executemany("INSERT INTO cities VALUES (?,?)",[("Ari","Pune"),("Bo","Kochi")])
cursor = db.execute(
    "SELECT o.id,o.buyer,c.city FROM orders o LEFT JOIN cities c "
    "ON c.buyer=o.buyer WHERE o.id<=? ORDER BY o.id", (@v,))''',('Find the first table view with a missing city.',4),'What marks a missing city?','NULL|A deleted row|The previous city','An inner join would lose Cy. A left join keeps the order and leaves the missing city null.','LEFT JOIN')
server('Transactions','Keep two inventory changes together or undo both.',
'A transaction groups related writes. Committing makes them permanent within this database. Rolling back cancels the group if one step cannot finish.~Start with five units on shelf A and zero on B.|Move units only if there is enough stock.|Commit the pair or roll back the attempt.',
('Move',1,8,2,'units','Transaction'),'''import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE stock(a INT,b INT)")
db.execute("INSERT INTO stock VALUES (5,0)")
db.commit()
n = @v
db.execute("UPDATE stock SET a=a-?", (n,))
a = db.execute("SELECT a FROM stock").fetchone()[0]
if a < 0:
    db.rollback()
else:
    db.execute("UPDATE stock SET b=b+?", (n,))
    db.commit()
view = list(db.execute("SELECT a,b FROM stock").fetchone())
print("Rolled back" if a<0 else "Committed")''',('Try the smallest move that exceeds the stock.',6),'How many units remain on shelf A?','5|0|−1~The first write was part of the same transaction. The rollback restores its old value.','rollback','bars')
server('Cache Freshness','Balance a fast response with how old a saved value can be.',
'A cache stores an earlier answer. A time-to-live policy says when to ask the original source for a fresh copy.~Read an earlier price of 40.|Refresh after four minutes.|Compare with the current source price of 45.',
('Cache age',0,8,1,'min','Price sent'),'''age = @v
hit = age < 4
price = 40 if hit else 45
view = [f"{age} min", "Cache" if hit else "Database", price]
print(price)''',('Find the first minute the new price appears.',4),'What can happen before expiry?','An older price can be returned|The database is deleted|Every request is fresh~Cached information can lag behind the source. Choose a lifetime that fits how quickly the information changes.',('age < 4','<'))
server('Queues and Workers','Process waiting jobs without blocking the request.',
'A queue holds tasks for workers. In this model every worker takes one job per minute and no new jobs arrive after the start.~Start with twelve jobs.|Two workers complete two each minute.|Watch the backlog shrink.',
('Time',0,8,2,'min','Pending jobs'),'''completed = min(12, 2 * @v)
pending = 12 - completed
view = [completed, pending]
print(pending)''',('Find the first minute the backlog is empty.',6),'Why separate a worker from a request?','Slow work can finish later|It removes all failures|Every task becomes instant~A server can acknowledge a job quickly and expose its progress while the worker processes it.','min','bars')
server('Retries and Duplicate Orders','Handle repeated deliveries of the same logical request.',
'A client might retry after a timeout even when the original write succeeded. A stable request key lets the server recognize the same operation.~Replay one request key.|Store one order under that key.|Return the existing order for repeats.',
('Attempts',1,7,1,'','Orders created'),'''orders = {}
for attempt in range(@v):
    orders.setdefault("cart-7", {"qty": 2})
view = [@v, len(orders)]
print(len(orders))''',('Send the same request five times.',5),'Why is only one order recorded?','The request key is reused|The client never retries|POST can never duplicate~This toy dictionary illustrates the idea. A real service needs durable, atomic coordination for simultaneous requests.','setdefault','bars')
server('Project · Order Report','Build a small API backed by a SQL query.',
'A report endpoint combines validation, database filtering and JSON serialization. This example builds a temporary database inside each call so the exercise stays independent.~Request a minimum quantity.|Validate it and bind it to the SQL query.|Return the count and total units as JSON.',
('Minimum',0,6,1,'','Response'),'''import sqlite3
from fastapi import FastAPI, Query
from fastapi.testclient import TestClient
app = FastAPI()
@app.get("/report")
def report(minimum: int = Query(ge=1)):
    with sqlite3.connect(":memory:") as db:
        db.execute("CREATE TABLE sales(qty INT)")
        db.executemany("INSERT INTO sales VALUES (?)", [(2,), (5,), (4,)])
        n, units = db.execute("SELECT count(*),coalesce(sum(qty),0) FROM sales WHERE qty>=?", (minimum,)).fetchone()
    return {"orders": n, "units": units}
r = TestClient(app).get("/report?minimum=@v")
view = ["GET","/report?minimum=@v","",r.status_code,r.json()]
print(r.status_code,r.json())''',('Find the highest minimum that returns nine units.',4),'Which quantities contributed?','4 and 5|2 and 5|2 and 4~The filter runs before aggregation. Two matching rows add up to nine units. An invalid minimum is rejected before querying.','coalesce','api')

assert len(labs)==42
Path('labs.json').write_text(json.dumps(labs,ensure_ascii=False,separators=(',',':')))
for i,l in enumerate(labs):
    group=['01-scikit-learn','02-deep-learning','03-fastapi','04-computer-vision'][i//3] if i<12 else ('05-pytorch' if i<27 else '06-backend')
    idx=(i%3+13) if i<12 else ((i-12)%15+1)
    p=Path('examples')/group/(f'{idx:02}-'+re.sub('[^a-z0-9]+','-',l['title'].lower())+'.py')
    p.parent.mkdir(exist_ok=True)
    p.write_text('# '+l['title']+'\n# '+l['summary']+'\n\n'+l['code'].replace('@v',str(l['start']))+'\n')
