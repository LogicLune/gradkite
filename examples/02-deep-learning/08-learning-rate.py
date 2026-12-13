# Learning Rate
# Compare slow steps, direct hits and overshooting.
# Practice goal — Find the rate that reaches 4 in a single step.

import torch

rate = 80 / 100
w = torch.tensor(0.)
history = [0.]
for _ in range(6):
    w = w - rate * 2 * (w - 4)
    history.append(w.item())
print(round(w.item(), 3))
