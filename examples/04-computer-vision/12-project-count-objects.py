# Project · Count Objects
# Build a small pipeline to count bright pieces on a tray.
# Practice goal — Find the largest available threshold that keeps all three pieces.

import cv2
import numpy as np

img = np.full((24,24), 35, np.uint8)
for x,y,level in [(6,6,120),(17,7,180),(11,17,230)]:
    cv2.circle(img, (x,y), 4, level, -1)
img[1,20] = img[19,3] = 255

_, mask = cv2.threshold(img, 180, 255, cv2.THRESH_BINARY)
kernel = np.ones((3,3), np.uint8)
out = cv2.morphologyEx(mask, cv2.MORPH_OPEN, kernel)
n, labels = cv2.connectedComponents(out)
print(n - 1)
