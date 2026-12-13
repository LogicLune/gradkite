# Slicing a Batch
# Select a row while preserving its batch dimension.

import torch

x = torch.arange(12).reshape(4,3)
i = 0
batch = x[i:i+1]
view = batch.tolist()
print(batch.sum().item())
