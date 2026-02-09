const db = require("../config/db");
const bcrypt = require("bcryptjs");
require("dotenv").config();
const jwt = require("jsonwebtoken");

const jwt_key = process.env.JWT_SECRET;

exports.register = async (req, res) => {
  const { user_name, password, role } = req.body;
  try {
    const [exstingUser] = await db.query(
      `SELECT * FROM users WHERE user_name = ?`,
      [user_name]
    );
    if (exstingUser.length > 0) {
      return res.status(400).json({
        message: "用户名已被占用",
      });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const sql = `INSERT INTO users (user_name,password,role) VALUES (?,?,?)`;
    await db.query(sql, [user_name, hashedPassword, role]);
    res.status(201).json({
      success: true,
      message: "注册成功!",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "注册失败，服务器内部错误",
    });
  }
};
exports.login = async (req, res) => {
  const { user_name, password } = req.body;
  try {
    const [users] = await db.query(`SELECT * FROM users WHERE user_name = ?`, [
      user_name,
    ]);
    if (users.length === 0) {
      return res
        .status(400)
        .json({ message: "错误，请检查输入的账号或密码是否正确" });
    }
    const user = users[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(400)
        .json({ message: "错误，请检查输入的账号或密码是否正确" });
    }

    const token = jwt.sign(
      { id: user.id, user_name: user.user_name, role: user.role },
      jwt_key,
      { expiresIn: "24h" },
    );

    return res.status(200).json({
      success: true,
      message: "登录成功",
      user: { id: user.id, user_name: user.user_name, role: user.role},
      token: token,
    });
  } catch(error) {
    console.error(error);
    res.status(500).json({
      message: "登录失败，服务器内部错误",
    });
  }
};
