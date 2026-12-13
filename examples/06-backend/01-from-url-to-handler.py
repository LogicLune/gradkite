# From URL to Handler
# Follow a browser request into a tiny Python router.

routes = {("GET","/menu"):"Tea", ("POST","/orders"):"Created"}
req = [("GET","/menu"), ("GET","/missing"),
       ("POST","/orders"), ("GET","/orders")][1-1]
body = routes.get(req)
status = 404 if not body else 201 if req[0]=="POST" else 200
view = [req[0],req[1],str(status)]
print(body or "No route")
