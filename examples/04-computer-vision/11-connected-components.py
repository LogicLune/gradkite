# Connected Components
# Assign one label to every connected white region.
# Practice goal — Find the shortest bridge that leaves only two groups.

import cv2
import numpy as np

img = np.zeros((20,20), np.uint8)
img[4:9, 3:8] = 255
img[4:9, 12:17] = 255
img[13:17, 7:13] = 255

img[6, 8:8+1] = 255
n, labels = cv2.connectedComponents(img, connectivity=8)
out = (labels * 75).astype(np.uint8)
print(n - 1)
