# K-Means Clustering
# Group nearby data points without starting labels.
# Practice goal — Place one center in each of the three natural groups.

from sklearn.cluster import KMeans

stops = [[1,2],[2,1],[2,3],[3,2],[4,7],[5,8],
         [6,7],[5,6],[8,2],[9,3],[8,4],[7,3]]
km = KMeans(n_clusters=2, n_init=10, random_state=2)
km.fit(stops)
print(round(float(km.inertia_), 1))
