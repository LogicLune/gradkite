# Project · Order Report
# Build a small API backed by a SQL query.

import sqlite3
from fastapi import FastAPI, Query
from fastapi.testclient import TestClient
app = FastAPI()
@app.get("/report")
def report(minimum: int = Query(ge=1)):
    with sqlite3.connect(":memory:") as db:
        db.execute("CREATE TABLE sales(qty INT)")
        db.executemany("INSERT INTO sales VALUES (?)", [(2,), (5,), (4,)])
        n, units = db.execute("SELECT count(*),coalesce(sum(qty),0) FROM sales WHERE qty>=?", (minimum,)).fetchone()
    return {"orders": n, "units": units}
r = TestClient(app).get("/report?minimum=1")
view = ["GET","/report?minimum=1","",r.status_code,r.json()]
print(r.status_code,r.json())
