# Organizing Routes
# Attach related endpoints under one URL prefix.

from fastapi import FastAPI, APIRouter
from fastapi.testclient import TestClient
app = FastAPI()

router = APIRouter()
@router.get("/items")
def items():
    return {"count": 4}
app.include_router(router, prefix="/v2")
r = TestClient(app).get("/v1/items")
view = [r.request.method, r.request.url.path, r.request.content.decode(), r.status_code, r.json()]
print(r.status_code, r.json())
