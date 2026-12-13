# Partial Updates
# Compare a single-field change with the rest of a record.

from fastapi import FastAPI, APIRouter
from fastapi.testclient import TestClient
app = FastAPI()

from pydantic import BaseModel
class Change(BaseModel):
    qty: int = 1
@app.patch("/order")
def edit(change: Change):
    order = {"name":"tea", "qty":3}
    order.update(change.model_dump(exclude_unset=True))
    return order
r = TestClient(app).patch("/order", json={"qty":2})
view = [r.request.method, r.request.url.path, r.request.content.decode(), r.status_code, r.json()]
print(r.status_code, r.json())
