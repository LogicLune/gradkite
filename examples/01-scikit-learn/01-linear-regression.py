# Linear Regression
# Predict the price of a house based on its size.
# Practice goal — Find the house size with a predicted price of $350,000.

from sklearn.linear_model import LinearRegression

sizes = [600, 750, 870, 1020, 1130, 1300, 1460, 1600, 1750, 1900, 2040, 2200, 2370, 2480, 2630, 2750, 2900]
X = [[size] for size in sizes]
y = [118000, 201500, 171500, 165000, 236500, 279000, 246000, 292000, 312500, 337000, 333000, 414000, 422500, 384000, 435500, 501500, 463000]
model = LinearRegression().fit(X, y)

size = 1800
price = model.predict([[size]])[0]
print(f"${price:,.0f}")
