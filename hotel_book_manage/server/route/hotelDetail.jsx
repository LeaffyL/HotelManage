const express = require("express")
const router = express.Router();

const hotelSearchCtrl = require("../controller/hotelSearchCtrl");
const loginCtrl = require("../controller/loginCtrl");
const hotelListCtrl = require("../controller/hotelListCtrl");
const hotelDetail = require("../controller/hotellDetailCtrl");
const register = require("../controller/registerCtrl");

router.get('/',hotelSearchCtrl.getAllHotelsByPramas)
router.get('/:id',hotelSearchCtrl.getHotelById)

module.exports = router;