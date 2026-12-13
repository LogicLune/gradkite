# Your First Route
# Send a request and follow it from the browser to a Python function.
# Practice goal — Find the route that returns pong.

from fastapi import FastAPI, HTTPException, Depends, Query
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field

app = FastAPI()

@app.get("/hello")
def hello():
    return {"message": "Hello!"}

@app.get("/ping")
def ping():
    return {"reply": "pong"}

client = TestClient(app)
path = ["/hello", "/ping", "/unknown"][1 - 1]
r = client.get(path)
print(r.status_code, r.json())
