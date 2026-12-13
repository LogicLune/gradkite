# Project · Price Model
# Compare tree depths on held-out examples before making a final estimate.
# Practice goal — Find the shallowest depth with the lowest validation error.

from sklearn.tree import DecisionTreeRegressor
from sklearn.metrics import mean_absolute_error

X = [[s] for s in range(600, 2200, 100)]
y = [120,146,162,158,138,165,195,189,225,221,201,234,268,252,235,285]
m = DecisionTreeRegressor(max_depth=1, random_state=7)
m.fit(X[::2], y[::2])
train = mean_absolute_error(y[::2], m.predict(X[::2]))
val = mean_absolute_error(y[1::2], m.predict(X[1::2]))
print(f"${val:.2f}k")
