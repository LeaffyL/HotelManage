const express =require("express");
const verifyToken = require("../auth");
const router =express.Router();

const manage = require("../controller/manageCtrl")

router.patch("/change",verifyToken,manage.changeHotelState);
router.get("/list",verifyToken,manage.getHotelList);

module.exports = router;