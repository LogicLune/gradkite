# Dropout
# Temporarily switch off hidden signals during training.
# Practice goal — Set each unit’s chance of dropping to one half.

import torch

torch.manual_seed(4)
layer = torch.nn.Dropout(p=30 / 100)
layer.train()
y = layer(torch.ones(12))
print(int(torch.count_nonzero(y)))
