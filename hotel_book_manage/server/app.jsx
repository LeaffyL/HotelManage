const express = require("express")
const app = express();

const hotel = require("./route/hotel");
const loginAndRegister = require("./route/loginAndRegister");



app.use('/api/hotel',hotel);
app.use("/api/user",loginAndRegister);


const port = 3000;
app/listen(port,() => {
    console.log(`服务器已启动，端口号${port}`);
})