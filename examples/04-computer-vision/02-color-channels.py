# Color Channels
# Mix a third channel into an image to change its color.
# Practice goal — Make the center a neutral gray.

import cv2
import numpy as np

img = np.full((16,16,3), [100,65,50], np.uint8)
img[3:13, 3:13] = [150,150,0]

out = img.copy()
out[3:13, 3:13, 2] = 80
print(out[8,8].tolist())
