# Joining Two Tables
# Attach a city to each buyer without losing unmatched orders.

import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE orders(id INTEGER PRIMARY KEY, buyer TEXT, qty INTEGER)")
db.executemany("INSERT INTO orders VALUES (?,?,?)",
    [(1,"Ari",2),(2,"Bo",5),(3,"Ari",4),(4,"Cy",1),(5,"Bo",3)])
db.execute("CREATE TABLE cities(buyer TEXT PRIMARY KEY, city TEXT)")
db.executemany("INSERT INTO cities VALUES (?,?)",[("Ari","Pune"),("Bo","Kochi")])
cursor = db.execute(
    "SELECT o.id,o.buyer,c.city FROM orders o LEFT JOIN cities c "
    "ON c.buyer=o.buyer WHERE o.id<=? ORDER BY o.id", (1,))
view = [list(row) for row in cursor.fetchall()]
print(len(view))
