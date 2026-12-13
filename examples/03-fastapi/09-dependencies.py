# Dependencies
# Reuse a small piece of logic before the route runs.
# Practice goal — Find the page that skips the first 15 entries.

from fastapi import FastAPI, HTTPException, Depends, Query
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field

app = FastAPI()

def offset(page: int = Query(ge=1)):
    return (page - 1) * 5

@app.get("/feed")
def feed(start: int = Depends(offset)):
    return {"offset": start}

client = TestClient(app)
r = client.get("/feed?page=2")
print(r.status_code, r.json())
