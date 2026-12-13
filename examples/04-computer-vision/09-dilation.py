# Dilation
# Grow the white regions of a binary mask.
# Practice goal — Bridge the four-column gap between the top two blocks in the fewest passes.

import cv2
import numpy as np

img = np.zeros((20,20), np.uint8)
img[4:9, 3:8] = 255
img[4:9, 12:17] = 255
img[13:17, 7:13] = 255
img[2,2] = img[16,3] = 255

kernel = np.ones((3,3), np.uint8)
out = cv2.dilate(img, kernel, iterations=1)
print(cv2.countNonZero(out))
