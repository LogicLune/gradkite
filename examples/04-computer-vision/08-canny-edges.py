# Canny Edges
# Keep strong outlines and connected weaker edges.
# Practice goal — Set the low threshold to 350.

import cv2
import numpy as np

img = np.full((16, 16), 28, np.uint8)
img[7:14, 3:13] = 175
img[10:14, 7:9] = 55
img[9:11, 4:6] = img[9:11, 10:12] = 245
for y in range(1, 7):
    img[y, 7-y:9+y] = 216

high = 300
out = cv2.Canny(img, high // 2, high)
print(cv2.countNonZero(out))
