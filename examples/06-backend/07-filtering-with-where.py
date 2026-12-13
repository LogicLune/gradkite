# Filtering with WHERE
# Return only orders that meet a minimum quantity.

import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE orders(id INTEGER PRIMARY KEY, buyer TEXT, qty INTEGER)")
db.executemany("INSERT INTO orders VALUES (?,?,?)",
    [(1,"Ari",2),(2,"Bo",5),(3,"Ari",4),(4,"Cy",1),(5,"Bo",3)])
cursor = db.execute(
    "SELECT id,buyer,qty FROM orders WHERE qty>=? ORDER BY id", (1,))
view = [list(row) for row in cursor.fetchall()]
print(len(view))
