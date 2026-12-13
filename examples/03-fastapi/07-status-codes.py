# Status Codes
# Tell a caller that a resource was created.
# Practice goal — Find the smallest ID that returns Created.

from fastapi import FastAPI, HTTPException, Depends, Query
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field

app = FastAPI()

used = {1, 2}

@app.post("/items/{i}", status_code=201)
def create(i: int):
    if i in used:
        raise HTTPException(409, "Already exists")
    used.add(i)
    return {"id": i}

client = TestClient(app)
r = client.post("/items/1")
print(r.status_code, r.json())
