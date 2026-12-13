# Model Metrics
# Choose how sure a classifier must be before it flags spam.
# Practice goal — Find the highest available cutoff that catches all spam.

from sklearn.metrics import precision_score, recall_score

truth = [0,0,1,0,1,0,1,1,0,1]
scores = [5,15,25,35,45,55,65,75,85,95]
pred = [s >= 50 for s in scores]
print(f"{precision_score(truth,pred):.0%} / {recall_score(truth,pred):.0%}")
