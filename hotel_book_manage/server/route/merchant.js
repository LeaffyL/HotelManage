const express = require("express");
const verifyToken = require("../auth");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "upload_images");
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(
      null,
      file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname),
    );
  },
});
const fileFilter = (req, file, cb) => {
  const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
  
  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('不支持的文件类型！仅限 JPG, PNG, GIF, WEBP'), false);
  }
};
const upload_rgn = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 1024 * 1024 * 5,
    files: 10
  }
});
const merchant = require("../controller/merchantCtrl");

router.post("/addhotel", verifyToken, upload_rgn.array('pics', 1), merchant.addhotel);
router.patch("/updatehotel", verifyToken, upload_rgn.array('pics', 1), merchant.updatehotel);
router.get("/hotels", verifyToken, merchant.hotels);


router.get("/rooms", verifyToken, merchant.rooms);
router.post("/addroom", verifyToken, upload_rgn.array('pics', 10), merchant.addroom);
router.patch("/updateroom", verifyToken, upload_rgn.array('pics', 10), merchant.updateroom);
router.delete("/deleteroom", verifyToken, merchant.deleteroom);


module.exports = router;
