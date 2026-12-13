# Load a Final Batch
# See why a loader can produce a short batch.

import torch

from torch.utils.data import DataLoader
batches = list(DataLoader(torch.arange(10),batch_size=3))
view = [len(b) for b in batches]
print(view[-1])
