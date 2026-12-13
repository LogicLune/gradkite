# Erosion
# Peel a pixel layer from the edges of a letter.

import numpy as np
import cv2
img = np.zeros((16,16),np.uint8)
img[3:13,3:6] = 180
img[3:6,3:12] = 245
img[8:10,3:10] = 220
kernel = np.ones((3,3),np.uint8)
out = cv2.erode(img,kernel,iterations=0)
print(cv2.countNonZero(out))
view = [img.tolist(), out.tolist()]
