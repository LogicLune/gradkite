# Query Parameters
# Limit a list without changing the resource path.
# Practice goal — Request exactly three titles.

from fastapi import FastAPI, HTTPException, Depends, Query
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field

app = FastAPI()

@app.get("/books")
def books(limit: int = 2):
    return ["Sun", "Sky", "Rain", "Wind"][:limit]

client = TestClient(app)
r = client.get("/books?limit=2")
print(r.status_code, r.json())
