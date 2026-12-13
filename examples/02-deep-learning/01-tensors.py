# Tensors
# Arrange measurements in a grid of numbers.
# Practice goal — Build a tensor that holds 20 values.

import torch

rows = 3
x = torch.arange(rows * 4).reshape(rows, 4)
print(tuple(x.shape))
