# Binary Cross-Entropy
# Measure how costly a wrong confident prediction can be.

import torch

p = torch.tensor(3/10)
loss = torch.nn.functional.binary_cross_entropy(p, torch.tensor(1.))
print(round(loss.item(),3))
