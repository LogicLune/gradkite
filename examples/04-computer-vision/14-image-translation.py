# Image Translation
# Move the letter sideways and inspect the border.

import numpy as np
import cv2
img = np.zeros((16,16),np.uint8)
img[3:13,3:6] = 180
img[3:6,3:12] = 245
img[8:10,3:10] = 220
mat = np.float32([[1,0,0],[0,1,0]])
out = cv2.warpAffine(img,mat,(16,16))
print(cv2.countNonZero(out))
view = [img.tolist(), out.tolist()]
