# Gaussian Blur
# Soften noise by mixing nearby brightness values.
# Practice goal — Build a 7 by 7 smoothing kernel.

import cv2
import numpy as np

img = np.full((16, 16), 28, np.uint8)
img[7:14, 3:13] = 175
img[10:14, 7:9] = 55
img[9:11, 4:6] = img[9:11, 10:12] = 245
for y in range(1, 7):
    img[y, 7-y:9+y] = 216
img[2,2] = img[12,14] = img[3,13] = 255

k = 2 * 1 + 1
out = cv2.GaussianBlur(img, (k,k), 0)
print(int(out[2, 2]))
