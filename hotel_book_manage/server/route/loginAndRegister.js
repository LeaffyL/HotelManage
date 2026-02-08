const express = require("express")
const router = express.Router()

const loginAndRegister = require("../controller/loginAndRegisterCtrl")

router.post("/login",loginAndRegister.login)
router.post("/register",loginAndRegister.register)

module.exports = router;
