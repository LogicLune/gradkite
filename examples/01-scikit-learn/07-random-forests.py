# Random Forests
# Watch several decision trees vote on one prediction.
# Practice goal — Combine the predictions of ten trees.

from sklearn.ensemble import RandomForestRegressor

forest = RandomForestRegressor(n_estimators=5,
    max_depth=2, random_state=4)
forest.fit([[i] for i in range(1, 11)], [1,1,3,2,4,5,3,6,8,6])
votes = [t.predict([[6]])[0] for t in forest.estimators_]
print(round(float(forest.predict([[6]])[0]), 2))
