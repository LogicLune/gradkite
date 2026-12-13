# Nearest Neighbors
# Classify a new fruit by asking its closest neighbors.
# Practice goal — Give just the closest fruit a vote.

from sklearn.neighbors import KNeighborsClassifier

weights = [110, 120, 132, 144, 150, 172, 175, 182, 196]
labels = ["Apple"]*4 + ["Orange"]*5
model = KNeighborsClassifier(n_neighbors=3)
model.fit([[w] for w in weights], labels)
near = model.kneighbors([[151]], return_distance=False)
print(model.predict([[151]])[0])
