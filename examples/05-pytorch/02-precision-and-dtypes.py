# Precision and Dtypes
# See what casting decimal values to integers removes.

import torch

x = torch.tensor([7/10, 2.8, 4.1])
y = x.to(torch.int64)
view = y.tolist()
print(y[0].item())
