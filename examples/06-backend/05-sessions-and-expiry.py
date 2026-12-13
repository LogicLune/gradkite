# Sessions and Expiry
# Watch a demonstration session expire between visits.

elapsed = 3
remaining = max(0, 6-elapsed)
view = [f"{elapsed} min", "6 min limit", f"{remaining} left"]
print("Active" if remaining else "Expired")
