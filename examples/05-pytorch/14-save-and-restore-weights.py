# Save and Restore Weights
# Restore a small model from an in-memory checkpoint.

import torch

import io
m = torch.nn.Linear(1,1,bias=False)
with torch.no_grad():
    m.weight.fill_(2)
buf = io.BytesIO()
torch.save(m.state_dict(),buf)
buf.seek(0)
copy = torch.nn.Linear(1,1,bias=False)
copy.load_state_dict(torch.load(buf,weights_only=True))
print(int(copy(torch.tensor([[3.]])).item()))
