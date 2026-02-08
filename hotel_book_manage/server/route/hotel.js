const express = require("express")
const router = express.Router();
const verifyToken = require('../auth')

const hotelListCtrl = require("../controller/hotelListCtrl")

router.get('/list',hotelListCtrl.getHotelList)
router.get('/:id',verifyToken,hotelListCtrl.getHotelById)

module.exports = router;