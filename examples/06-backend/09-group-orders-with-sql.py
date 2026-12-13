# Group Orders with SQL
# Add quantities per buyer before applying a threshold.

import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE orders(id INTEGER PRIMARY KEY, buyer TEXT, qty INTEGER)")
db.executemany("INSERT INTO orders VALUES (?,?,?)",
    [(1,"Ari",2),(2,"Bo",5),(3,"Ari",4),(4,"Cy",1),(5,"Bo",3)])
cursor = db.execute(
    "SELECT buyer,SUM(qty) FROM orders GROUP BY buyer "
    "HAVING SUM(qty)>=? ORDER BY buyer", (1,))
view = [list(row) for row in cursor.fetchall()]
print(len(view))
