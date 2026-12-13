# Attention Weights
# Let a query choose between three pieces of information.

import torch

keys = torch.tensor([-1.,0.,1.])
weights = torch.softmax(keys * -2, dim=0)
view = weights.tolist()
values = torch.tensor([10.,20.,30.])
print(round(float(weights @ values),2))
