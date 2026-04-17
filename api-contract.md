List API

1. Login

Method : POST

End Point : /api/auth/login

Request :

```
{
  "username": "alief",
  "password": "test123"
}
```

Response : 

```
{
  "code": 200,
  "message": "Success login",
  "data": {
    "user_id": 1,
    "username": "alief",
    "roles": [
      {
        "role_id": 1,
        "name": "Super Admin"
      },
      {
        "role_id": 2,
        "name": "Admin"
      }
    ],
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoxLCJ1c2VybmFtZSI6ImFsaWVmIiwicm9sZV9pZCI6bnVsbCwicm9sZV9uYW1lIjpudWxsLCJpYXQiOjE3NzYzOTMzNzZ9.ThfsaWaZUgOpzjHzdctwGjIiyWYiPGb2HMr2EqhDCYI",
    "role_id": null,
    "role_name": null
  }
}
```

2. Select Role 

Method : POST

End Point : /api/auth/select-role

Auth : Bearer Token

Request :

```
{
  "user_id": 1,
  "role_id": 1
}
```

Response : 

```
{
  "code": 200,
  "message": "Success login",
  "data": {
    "user_id": 1,
    "username": "alief",
    "roles": [
      {
        "role_id": 1,
        "name": "Super Admin"
      }
    ],
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoxLCJ1c2VybmFtZSI6ImFsaWVmIiwicm9sZV9pZCI6MSwicm9sZV9uYW1lIjoiU3VwZXIgQWRtaW4iLCJpYXQiOjE3NzY0MTAwMDZ9.sXmzwC9UT30fsqVyk79ksqUx6S6Fha8rsIBxMaRufV8",
    "role_id": 1,
    "role_name": "Super Admin"
  }
}
```

3. Create Menu

Method : POST

End Point : /api/menu

Auth : Bearer Token

Request : 

```
{
  "name": "Menu 1.3.1",
  "parent_id": 6,
  "path": "menu-1-3-1",
  "order_no": 1
}
```

Response : 
```
{
  "code": 200,
  "message": "Success create menu"
}
```

4. Get All Menus

Method : GET

End Point : /api/menu

Auth : Bearer Token

Response : 

```
{
  "code": 200,
  "message": "Success get all menus",
  "data": [
    {
      "menu_id": 1,
      "name": "Menu 1",
      "parent_id": null,
      "path": null,
      "order_no": 1
    }
  ]
}
```

5. Get All Menus By Parent

Method : GET

End Point : /api/menu/parent/:parentId

Auth : Bearer Token

Response : 
```
{
  "code": 200,
  "message": "Success get all menus",
  "data": [
    {
      "menu_id": 3,
      "name": "Menu 1.2",
      "parent_id": 1,
      "path": null,
      "order_no": 2
    }
  ]
}
```

6. Create Role

Method : POST

End Point : /api/role

Auth : Bearer Token

Request :

```
{
  "name": "Kasir"
}
```

Response :

```
{
  "code": 200,
  "message": "Success crete role"
}
```

7. Get All Roles

Method : GET

End Point : /api/role

Auth : Bearer Token

Response :

```
{
  "code": 200,
  "message": "Success get all roles",
  "data": [
    {
      "role_id": 1,
      "name": "Super Admin"
    }
  ]
}
```

8. Create Role Menu

Method : POST

End Point : /api/menu/role

Auth : Bearer Token

Request : 

```
{
  "role_id": 1,
  "menu_id": 19
}
```

Response : 
```
{
  "code": 200,
  "message": "Success create role menu"
}
```

9. Create User

Method : POST

End Point : /api/user

Request :

```
{
  "username": "uzan",
  "password": "test123"
}
```

Response :

```
{
  "code": 200,
  "message": "Success create user"
}
```

10. Create User Role

Method : POST

End Point : /api/user/role

Request :

```
{
  "user_id": 1,
  "role_id": 2
}
```

Response : 

```
{
  "code": 200,
  "message": "Success create user role"
}
```


11. Get Menu By Role

Method : GET

End Point : /api/menu/role

Auth : Bearer Token

Response :

```
{
  "code": 200,
  "message": "Success get menus",
  "data": [
    {
      "menu_id": 1,
      "name": "Menu 1",
      "parent_id": null,
      "order_no": 1,
      "children": []
    }
  ]
}
```