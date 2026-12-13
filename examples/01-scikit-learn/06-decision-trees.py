# Decision Trees
# Follow simple yes or no questions to a delivery quote.
# Practice goal — Find the lightest whole parcel charged $12.

from sklearn.tree import DecisionTreeRegressor

X = [[i] for i in range(1, 11)]
y = [4, 4, 4, 8, 8, 8, 8, 12, 12, 12]
tree = DecisionTreeRegressor(max_depth=2, random_state=0)
tree.fit(X, y)
print(f"${tree.predict([[2]])[0]:.0f}")
