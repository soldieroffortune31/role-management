const express = require('express')
const router = express.Router()
const AuthController = require("../controller/auth.controller")
const { VerifyTempToken } = require("../middleware/auth.middleware")

router.post("/login", AuthController.Login)
router.post("/select-role", VerifyTempToken, AuthController.SelectRole)

module.exports = router