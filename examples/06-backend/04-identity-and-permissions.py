# Identity and Permissions
# Separate signing in from permission to edit.

role = ["guest","reader","owner"][1-1]
status = 401 if role=="guest" else 403 if role!="owner" else 200
view = [role, "Edit note", status]
print({401:"Sign in",403:"Forbidden",200:"Allowed"}[status])
