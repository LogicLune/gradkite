# Logistic Regression
# Turn a study time into a probability of passing.
# Practice goal — Find the first whole hour above 50% probability.

from sklearn.linear_model import LogisticRegression

hours = [[h] for h in range(1, 9)]
passed = [0, 0, 0, 0, 1, 1, 1, 1]
model = LogisticRegression().fit(hours, passed)
p = model.predict_proba([[3]])[0, 1]
print(f"{p:.1%}")
