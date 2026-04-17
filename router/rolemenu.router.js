const express = require('express')
const router = express.Router()
const RoleMenuController = require("../controller/rolemenu.controller")
const { AuthMiddleware } = require("../middleware/auth.middleware")

router.post("/", AuthMiddleware, RoleMenuController.CreateRoleMenu)

module.exports = router