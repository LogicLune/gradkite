# One-Hot Encoding
# Represent color labels as separate indicator columns.

from sklearn.preprocessing import OneHotEncoder
enc = OneHotEncoder(handle_unknown="ignore", sparse_output=False)
enc.fit([["red"], ["blue"], ["green"]])
color = ["red", "blue", "green", "gold"][1-1]
view = enc.transform([[color]])[0].astype(int).tolist()
print(view)
