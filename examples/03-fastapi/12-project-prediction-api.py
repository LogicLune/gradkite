# Project · Prediction API
# Serve a trained house-price model through a checked endpoint.
# Practice goal — Request the size that returns a price of $425,000.

from fastapi import FastAPI, HTTPException, Depends, Query
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field

app = FastAPI()

from sklearn.linear_model import LinearRegression

model = LinearRegression().fit(
    [[500],[1500],[3000]], [125000,275000,500000])

class House(BaseModel):
    size: int = Field(ge=500, le=3000)

@app.post("/predict")
def predict(house: House):
    price = model.predict([[house.size]])[0]
    return {"price": round(float(price))}

client = TestClient(app)
r = client.post("/predict", json={"size": 1500})
print(r.status_code, r.json())
