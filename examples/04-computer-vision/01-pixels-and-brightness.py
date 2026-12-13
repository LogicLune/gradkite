# Pixels and Brightness
# Change the numbers that control how light an image looks.
# Practice goal — Darken the window from 245 to 195.

import cv2
import numpy as np

img = np.full((16, 16), 28, np.uint8)
img[7:14, 3:13] = 175
img[10:14, 7:9] = 55
img[9:11, 4:6] = img[9:11, 10:12] = 245
for y in range(1, 7):
    img[y, 7-y:9+y] = 216

out = np.clip(img.astype(int) + 20, 0, 255).astype(np.uint8)
print(int(out[9, 4]))
