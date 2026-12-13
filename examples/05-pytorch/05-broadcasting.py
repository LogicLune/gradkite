# Broadcasting
# Add one bias vector across several rows.

import torch

x = torch.tensor([[1,2,3],[4,5,6]])
bias = torch.tensor([0,2,0])
y = x + bias
view = y.tolist()
print(y[1,1].item())
