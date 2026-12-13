# A Single Neuron
# Combine a signal, a weight and a starting offset.
# Practice goal — Make the neuron output −4.

import torch

x = torch.tensor(3.)
weight = torch.tensor(2)
bias = 2
print((x * weight + bias).item())
