# Convolution Filters
# Scan a short signal with a two-value filter.

import torch

x = torch.tensor([[[0.,1.,float(3),1.,0.]]])
k = torch.tensor([[[-1.,1.]]])
y = torch.nn.functional.conv1d(x,k)
view = y.flatten().tolist()
print(int(y.max().item()))
