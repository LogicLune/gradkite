# Exploding Gradients
# Trace a gradient as it travels through repeated multiplication.

import torch

x = torch.tensor(1., requires_grad=True)
out = x
for step in range(2):
    out = 2 * out
out.backward()
print(int(x.grad.item()))
