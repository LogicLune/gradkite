# Transactions
# Keep two inventory changes together or undo both.

import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE stock(a INT,b INT)")
db.execute("INSERT INTO stock VALUES (5,0)")
db.commit()
n = 2
db.execute("UPDATE stock SET a=a-?", (n,))
a = db.execute("SELECT a FROM stock").fetchone()[0]
if a < 0:
    db.rollback()
else:
    db.execute("UPDATE stock SET b=b+?", (n,))
    db.commit()
view = list(db.execute("SELECT a,b FROM stock").fetchone())
print("Rolled back" if a<0 else "Committed")
