# Cropping
# Move a square window across an image to isolate a region.
# Practice goal — Center an 8-pixel crop in the 16-pixel image.

import cv2
import numpy as np

img = np.full((16, 16), 28, np.uint8)
img[7:14, 3:13] = 175
img[10:14, 7:9] = 55
img[9:11, 4:6] = img[9:11, 10:12] = 245
for y in range(1, 7):
    img[y, 7-y:9+y] = 216

x = 0
out = img[6:14, x:x+8]
print(out.shape)
