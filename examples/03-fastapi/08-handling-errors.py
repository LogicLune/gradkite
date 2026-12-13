# Handling Errors
# Explain what went wrong when a lookup fails.
# Practice goal — Look up the book called Moon.

from fastapi import FastAPI, HTTPException, Depends, Query
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field

app = FastAPI()

books = {2: "Sky", 4: "Moon"}

@app.get("/books/{i}")
def read(i: int):
    if i not in books:
        raise HTTPException(404, "Book missing")
    return {"title": books[i]}

client = TestClient(app)
r = client.get("/books/2")
print(r.status_code, r.json())
