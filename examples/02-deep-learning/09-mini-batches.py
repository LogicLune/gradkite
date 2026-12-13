# Mini-Batches
# Group examples before making a training update.
# Practice goal — Make four equal groups of six.

import torch

from torch.utils.data import DataLoader

loader = DataLoader(torch.arange(24), batch_size=4)
sizes = [len(batch) for batch in loader]
print(len(sizes))
