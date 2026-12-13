# Pair Inputs and Labels
# Fetch the matching target for a sample.

import torch

from torch.utils.data import TensorDataset
ds = TensorDataset(torch.tensor([5,9,2,8]), torch.tensor([0,1,0,1]))
x, y = ds[1]
view = [x.item(), y.item()]
print(y.item())
