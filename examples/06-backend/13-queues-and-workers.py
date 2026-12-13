# Queues and Workers
# Process waiting jobs without blocking the request.

completed = min(12, 2 * 2)
pending = 12 - completed
view = [completed, pending]
print(pending)
