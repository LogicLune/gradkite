# Create Your First Tensor
# Build a sequence with a precise stopping point.

import torch

x = torch.arange(0, 4)
view = x.tolist()
print(x.numel())
