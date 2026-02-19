const express = require("express")
const app = express();
const cors = require('cors');
const path = require('path')

const hotel = require("./route/hotel");
const loginAndRegister = require("./route/loginAndRegister");
const manage = require("./route/manage")
const merchant = require("./route/merchant")


app.use(cors());
app.use(express.json());
app.use('/api/hotel',hotel);
app.use("/api/user",loginAndRegister);
app.use("/api/merchant",merchant);
app.use("/api/manage",manage);
app.use("/upload_images", express.static(path.join(__dirname, "upload_images")));

const port = 3000;
app.listen(port,() => {
    console.log(`服务器已启动，端口号${port}`);
})