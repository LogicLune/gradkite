# Missing Values
# Repair gaps in a column without changing its known values.

import numpy as np
from sklearn.impute import SimpleImputer

x = np.array([[3.], [6.], [10], [np.nan]])
imputer = SimpleImputer(strategy="median")
view = imputer.fit_transform(x).ravel().tolist()
print(int(view[-1]))
