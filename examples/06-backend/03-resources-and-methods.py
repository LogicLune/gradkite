# Resources and Methods
# Match a user action to a request method.

actions = [("GET","/books","List"), ("POST","/books","Create"),
 ("PUT","/books/2","Replace"), ("PATCH","/books/2","Edit title"),
 ("DELETE","/books/2","Remove")]
method, path, action = actions[1-1]
view = [method,path,action]
print(action)
