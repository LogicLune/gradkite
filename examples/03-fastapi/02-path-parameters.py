# Path Parameters
# Put the identity of an item directly in its address.
# Practice goal — Request book number 7.

from fastapi import FastAPI, HTTPException, Depends, Query
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field

app = FastAPI()

@app.get("/books/{book_id}")
def book(book_id: int):
    return {"id": book_id}

client = TestClient(app)
r = client.get("/books/2")
print(r.status_code, r.json())
