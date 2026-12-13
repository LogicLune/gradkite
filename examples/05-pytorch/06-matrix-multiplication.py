# Matrix Multiplication
# Watch a row combine with a column.

import torch

x = torch.tensor([[2,3],[1,4]])
w = torch.tensor([[1],[2]])
out = x @ w
view = out.tolist()
print(out[0,0].item())
