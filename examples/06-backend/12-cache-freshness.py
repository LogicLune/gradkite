# Cache Freshness
# Balance a fast response with how old a saved value can be.

age = 1
hit = age < 4
price = 40 if hit else 45
view = [f"{age} min", "Cache" if hit else "Database", price]
print(price)
