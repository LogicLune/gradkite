# Reshape and Infer
# Split a dozen elements into equal rows.

import torch

rows = [1,2,3,4,6,12][2-1]
x = torch.arange(12).reshape(rows,-1)
view = x.tolist()
print(x.shape[1])
