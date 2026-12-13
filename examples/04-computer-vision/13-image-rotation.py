# Image Rotation
# Rotate a letter around its center in quarter turns.

import numpy as np
import cv2
img = np.zeros((16,16),np.uint8)
img[3:13,3:6] = 180
img[3:6,3:12] = 245
img[8:10,3:10] = 220
out = np.rot90(img, 1)
print(1*90)
view = [img.tolist(), out.tolist()]
