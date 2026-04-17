const express = require('express')
const router = express.Router()
const MenuController = require("../controller/menu.controller")
const { AuthMiddleware } = require("../middleware/auth.middleware")

router.get("/role", AuthMiddleware, MenuController.GetMenusByRoleId)
router.post("/", AuthMiddleware, MenuController.CreateMenu)
router.get("/", AuthMiddleware, MenuController.GetAll)
router.get("/parent/:parentId", AuthMiddleware, MenuController.GetAllByParent)

module.exports = router