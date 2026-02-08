const express = require("express")
const app = express();
const cors = require('cors');

const hotel = require("./route/hotel");
const loginAndRegister = require("./route/loginAndRegister");


app.use(cors());
app.use(express.json());
app.use('/api/hotel',hotel);
app.use("/api/user",loginAndRegister);


const port = 3000;
app.listen(port,() => {
    console.log(`服务器已启动，端口号${port}`);
})