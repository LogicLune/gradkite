# Request Bodies
# Send a structured order using POST and JSON.
# Practice goal — Get a quote totaling $20.

from fastapi import FastAPI, HTTPException, Depends, Query
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field

app = FastAPI()

class Order(BaseModel):
    product: str
    quantity: int

@app.post("/quote")
def quote(order: Order):
    return {"total": order.quantity * 4}

client = TestClient(app)
r = client.post("/quote", json={"product": "tea", "quantity": 2})
print(r.status_code, r.json())
