# Pipelines
# Keep preprocessing and prediction together.
# Practice goal — Predict for a flower with a 6 cm petal.

from sklearn.datasets import load_iris
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier

iris = load_iris()
pipe = make_pipeline(StandardScaler(), KNeighborsClassifier(5))
pipe.fit(iris.data, iris.target)
sample = [[5.8, 3.0, 4, 1.2]]
label = pipe.predict(sample)[0]
print(iris.target_names[label])
