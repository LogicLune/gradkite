# Loss Functions
# Measure the cost of missing a target.
# Practice goal — Minimize the squared loss.

import torch

target = torch.tensor(6.)
prediction = torch.tensor(float(3))
loss = torch.nn.functional.mse_loss(prediction, target)
print(loss.item())
