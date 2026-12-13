# Project · Train a Network
# Train a tiny neural network to learn an exclusive-or rule.
# Practice goal — Train for 80 full passes. Compare the four outputs.

import torch

torch.manual_seed(7)
nn = torch.nn
x = torch.tensor([[0.,0.],[0.,1.],[1.,0.],[1.,1.]])
y = torch.tensor([[0.],[1.],[1.],[0.]])
net = nn.Sequential(nn.Linear(2, 4), nn.Tanh(), nn.Linear(4, 1))
opt = torch.optim.Adam(net.parameters(), lr=0.1)
loss_fn = nn.BCEWithLogitsLoss()
for _ in range(10):
    opt.zero_grad()
    loss_fn(net(x), y).backward()
    opt.step()
with torch.no_grad():
    p = torch.sigmoid(net(x))
    print(round(loss_fn(net(x), y).item(), 4))
