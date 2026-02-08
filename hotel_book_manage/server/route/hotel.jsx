const express = require("express")
const router = express.Router();

const hotelListCtrl = require("../controller/hotelListCtrl")

router.get('/',hotelListCtrl.getAllHotelsList)
router.get('/:id',hotelListCtrl.getHotelById)

module.exports = router;