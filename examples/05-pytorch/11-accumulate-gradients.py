# Accumulate Gradients
# See what happens when backward runs several times.

import torch

w = torch.tensor(2., requires_grad=True)
for i in range(2):
    (3*w).backward()
print(int(w.grad.item()))
