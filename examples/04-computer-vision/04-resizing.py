# Resizing
# Reduce the image and watch fine details disappear.
# Practice goal — Keep exactly 64 pixels.

import cv2
import numpy as np

img = np.full((16, 16), 28, np.uint8)
img[7:14, 3:13] = 175
img[10:14, 7:9] = 55
img[9:11, 4:6] = img[9:11, 10:12] = 245
for y in range(1, 7):
    img[y, 7-y:9+y] = 216

side = 12
out = cv2.resize(img, (side, side), interpolation=cv2.INTER_AREA)
print(out.size)
