# Project · Forecast Sales
# Fit a demand rule and check a held-out prediction.

import torch

x = torch.tensor([[1.],[2.],[3.]])
model = torch.nn.Linear(1,1,bias=False)
with torch.no_grad():
    model.weight.zero_()
opt = torch.optim.SGD(model.parameters(),lr=0.05)
for i in range(1):
    opt.zero_grad()
    loss = torch.nn.functional.mse_loss(model(x),2*x)
    loss.backward()
    opt.step()
model.eval()
with torch.inference_mode():
    print(round(model(torch.tensor([[4.]])).item(),3))
