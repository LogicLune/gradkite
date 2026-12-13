# Sobel Gradients
# Detect abrupt changes in brightness along one direction.
# Practice goal — Highlight the long vertical walls using a left-to-right difference.

import cv2
import numpy as np

img = np.full((16, 16), 28, np.uint8)
img[7:14, 3:13] = 175
img[10:14, 7:9] = 55
img[9:11, 4:6] = img[9:11, 10:12] = 245
for y in range(1, 7):
    img[y, 7-y:9+y] = 216

dx = 0
dy = 1 - dx
grad = cv2.Sobel(img, cv2.CV_32F, dx, dy, ksize=3)
out = cv2.convertScaleAbs(grad)
print("Left to right" if dx else "Top to bottom")
