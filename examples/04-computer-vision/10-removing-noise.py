# Removing Noise
# Use opening to clear isolated specks from a mask.
# Practice goal — Remove isolated specks while keeping all three blocks.

import cv2
import numpy as np

img = np.zeros((20,20), np.uint8)
img[4:9, 3:8] = 255
img[4:9, 12:17] = 255
img[13:17, 7:13] = 255
img[2,2] = img[16,3] = 255

k = 1
kernel = np.ones((k,k), np.uint8)
out = cv2.morphologyEx(img, cv2.MORPH_OPEN, kernel)
print(cv2.countNonZero(out))
