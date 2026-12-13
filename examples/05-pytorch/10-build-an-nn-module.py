# Build an nn.Module
# Count parameters as a linear layer gets wider.

import torch

from torch import nn
model = nn.Linear(3,2)
print(sum(p.numel() for p in model.parameters()))
