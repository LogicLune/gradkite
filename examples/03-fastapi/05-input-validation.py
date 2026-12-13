# Input Validation
# Stop invalid values before they reach a route.
# Practice goal — Try the first whole number above the maximum.

from fastapi import FastAPI, HTTPException, Depends, Query
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field

app = FastAPI()

@app.get("/page")
def page(limit: int = Query(ge=1, le=5)):
    return {"limit": limit}

client = TestClient(app)
r = client.get("/page?limit=3")
print(r.status_code, r.json())
