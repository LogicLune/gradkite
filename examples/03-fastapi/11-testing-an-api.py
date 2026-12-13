# Testing an API
# Use a test client to check the result of a request.
# Practice goal — Test the invalid value closest to zero.

from fastapi import FastAPI, HTTPException, Depends, Query
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field

app = FastAPI()

@app.get("/double")
def double(n: int = Query(ge=0)):
    return {"value": 2*n}

client = TestClient(app)
n = 2
r = client.get(f"/double?n={n}")
assert r.status_code == (200 if n >= 0 else 422)
if n >= 0:
    assert r.json() == {"value": n * 2}
print(r.status_code, r.json())
