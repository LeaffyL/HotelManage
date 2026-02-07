const express = require("express")
const app = express();

const hotelDetail = require("./route/hotelDetail");
const hotelList = require("./route/hotelList");
const hotelSearch = require("./route/hotelSearch");
const login = require("./route/login");
const register = require("./route/register");

app.use('/api/hotelsearch',hotelSearch);
app.use('/api/hotellist',hotelList);
app.use('/api/hoteldetail',hotelDetail);
app.use("/api/login",login);
app.use('/api/register',register);

const port = 3000;
app/listen(port,() => {
    console.log(`服务器已启动，端口号${port}`);
})