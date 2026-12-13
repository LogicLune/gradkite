# Hidden Layers
# See how two simple features combine into a new shape.
# Practice goal — Find where both hidden units are silent.

import torch

x = torch.tensor(float(1))
hidden = torch.relu(torch.stack([x - 3, 3 - x]))
print(hidden.sum().item())
