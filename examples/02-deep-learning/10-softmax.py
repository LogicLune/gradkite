# Softmax
# Turn three competing scores into a probability distribution.
# Practice goal — Find the lowest integer cat score that wins outright.

import torch

logits = torch.tensor([float(2), 2., 1.])
p = torch.softmax(logits, dim=0)
print(f"{p[0].item():.1%}")
