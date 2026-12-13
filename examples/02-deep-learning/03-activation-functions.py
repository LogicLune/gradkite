# Activation Functions
# Pass a signal through a ReLU gate.
# Practice goal — Find the input that produces an output of 4.

import torch

signal = torch.tensor(float(-3))
print(torch.relu(signal).item())
