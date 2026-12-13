# Gradient Descent
# Take repeated steps toward a lower loss.
# Practice goal — Find the first update when the weight passes 4.

import torch

w = torch.tensor(0., requires_grad=True)
opt = torch.optim.SGD([w], lr=0.2)
for _ in range(2):
    opt.zero_grad()
    loss = (w - 5)**2
    loss.backward()
    opt.step()
print(round(w.item(), 3))
