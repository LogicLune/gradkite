# Train and Test Sets
# Set aside unseen examples to check how well a model learns.
# Practice goal — Keep 75% of the 20 rows for training.

from sklearn.model_selection import train_test_split

rows = list(range(20))
train, test = train_test_split(
    rows, test_size=4, random_state=7
)
print(len(train))
