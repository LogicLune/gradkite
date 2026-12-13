# JSON and Validation
# Reject an invalid cart quantity before storing it.

import json
raw = '{"qty": 0}'
qty = json.loads(raw)["qty"]
ok = type(qty) is int and 1 <= qty <= 4
view = [raw, "1 to 4", "Pass" if ok else "Reject"]
print("Accepted" if ok else "Invalid quantity")
