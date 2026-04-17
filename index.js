const express = require('express')
const bodyParser = require('body-parser')
const cors = require('cors');
const app = express()
const PORT = 3000;

const { errorMiddleWare } = require('./middleware/error.middleware');
const AuthRouter = require("./router/auth.router");
const MenuRouter = require("./router/menus.router")
const RoleMenuRouter = require("./router/rolemenu.router")
const UserRouter = require("./router/user.router")
const RoleRouter = require("./router/role.router")

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true })); 
app.use(cors());

app.use("/api/auth", AuthRouter)
app.use("/api/menu", MenuRouter)
app.use("/api/role-menu", RoleMenuRouter)
app.use("/api/user", UserRouter)
app.use("/api/role", RoleRouter)

app.use(errorMiddleWare)

app.listen(PORT, () => {
    console.log(`Server running on PORT ${PORT}`);
});