const express = require('express')
const router = express.Router()
const RoleController = require("../controller/role.controller")

router.post("/", RoleController.Create)
router.get("/", RoleController.GetAll)

module.exports = router