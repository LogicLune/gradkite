# Embeddings
# Look up a learned vector using a token ID.

import torch

weights = torch.tensor([[1.,0.],[0.,1.],[2.,2.],[3.,1.]])
table = torch.nn.Embedding.from_pretrained(weights)
view = table(torch.tensor(0)).int().tolist()
print(view)
