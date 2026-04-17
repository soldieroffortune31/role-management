const express = require('express')
const router = express.Router()
const UserController = require("../controller/user.controller")

router.post("/", UserController.Create)
router.post("/role", UserController.CreateUserRole)

module.exports = router