# Backpropagation
# Trace how changing a weight would change the loss.
# Practice goal — Set the weight where the gradient is zero.

import torch

w = torch.tensor(float(6), requires_grad=True)
loss = (2 * w - 8) ** 2
loss.backward()
print(w.grad.item())
