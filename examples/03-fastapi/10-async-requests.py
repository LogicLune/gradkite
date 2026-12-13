# Async Requests
# Overlap the waiting time for independent tasks.
# Practice goal — Make the ideal serial duration 9 ticks.

from fastapi import FastAPI, HTTPException, Depends, Query
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field

app = FastAPI()

import asyncio

@app.get("/timing")
async def timing(n: int):
    await asyncio.gather(asyncio.sleep(.003), asyncio.sleep(n/1000))
    return {"serial": 3+n, "overlap": max(3,n)}

client = TestClient(app)
r = client.get("/timing?n=2")
print(r.status_code, r.json())
