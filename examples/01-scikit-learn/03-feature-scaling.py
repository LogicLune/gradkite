# Feature Scaling
# Compare measurements that use different units.
# Practice goal — Find the age with a standard score of zero.

from sklearn.preprocessing import StandardScaler

scale = StandardScaler().fit([[20], [30], [40]])
score = scale.transform([[40]])[0, 0]
print(round(float(score), 2))
