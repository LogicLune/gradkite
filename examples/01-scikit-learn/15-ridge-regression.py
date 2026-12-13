# Ridge Regression
# Shrink a fitted weight by raising a penalty.

from sklearn.linear_model import Ridge
model = Ridge(alpha=0, fit_intercept=False)
model.fit([[1],[2],[3]], [2,4,6])
print(round(float(model.coef_[0]), 3))
