# Response Models
# Choose which fields a client receives.
# Practice goal — Set stock to 8 and inspect the visible fields.

from fastapi import FastAPI, HTTPException, Depends, Query
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field

app = FastAPI()

class PublicBook(BaseModel):
    title: str

@app.get("/book", response_model=PublicBook)
def book():
    return {"title": "Rain", "stock": 2}

client = TestClient(app)
r = client.get("/book")
print(r.status_code, r.json())
