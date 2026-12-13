# Response Headers
# Follow a request identifier through middleware.

from fastapi import FastAPI, APIRouter
from fastapi.testclient import TestClient
app = FastAPI()

from fastapi import Request
@app.middleware("http")
async def tag(request, call_next):
    request.state.tag = request.headers["X-Demo"]
    response = await call_next(request)
    response.headers["X-Demo"] = request.state.tag
    return response
@app.get("/status")
def read(request: Request):
    return {"tag":request.state.tag}
r = TestClient(app).get("/status", headers={"X-Demo":"3"})
assert r.headers["X-Demo"] == "3"
view = [r.request.method, r.request.url.path, r.request.content.decode(), r.status_code, r.json()]
print(r.status_code, r.json())
