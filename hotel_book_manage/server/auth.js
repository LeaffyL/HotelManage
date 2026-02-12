const jwt = require('jsonwebtoken')
require('dotenv').config();
const jwt_key = process.env.JWT_SECRET;

const verifyToken = (req,res,next) => {
    console.log("当前使用的密钥是:", jwt_key);
    const authHeader = req.headers['authorization'];
    const token = authHeader.split(' ')[1];

    if(!token) {
        return res.status(401).json({message: '未授权，请登录', success: 'false'});
    }

    try {
        const decoded = jwt.verify(token,jwt_key);
        req.user = decoded;
        next();
    } catch (error) {
        console.log("JWT校验失败原因:", error.message);
            return res.status(403).json({success: false, message: "登录已过期，请重新登录"});
    }
}

module.exports = verifyToken;