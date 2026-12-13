# Device and Memory
# Estimate storage before moving a batch to an accelerator.

import torch

x = torch.zeros((3,8), device="cpu", dtype=torch.float32)
print(x.numel() * x.element_size())
