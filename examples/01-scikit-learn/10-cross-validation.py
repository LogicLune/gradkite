# Cross-Validation
# Rotate the examples used for checking a model.
# Practice goal — Use six folds so each check sees 25 of 150 flowers.

from sklearn.datasets import load_iris
from sklearn.tree import DecisionTreeClassifier
from sklearn.model_selection import cross_val_score

X, y = load_iris(return_X_y=True)
model = DecisionTreeClassifier(max_depth=3, random_state=1)
scores = cross_val_score(model, X, y, cv=5)
print(f"{scores.mean():.1%}")
