const db = require("../config/db");

exports.getHotelList = async (req, res) => {
  try {
    let sql = `SELECT * FROM hotels`;
    const [hotels] = await db.query(sql);
    res.status(200).json({
      success: true,
      message: `查询成功`,
      data: hotels,
    });
  } catch (error) {
    console.error("数据库查询失败:", error);
    res.status(500).json({
      success: false,
      message: `查询酒店详情失败`,
      error: error.message,
    });
  }
};

exports.changeHotelState = async (req, res) => {
  const { id, state } = req.body;
  
  if (!id || !state) {
    return res.status(400).json({ success: false, message: "参数不完整" });
  }

  try {
    const sql = `UPDATE hotels SET status = ? WHERE id = ?`;
    
    const [result] = await db.query(sql, [state, id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "未找到该酒店记录" });
    }

    res.status(200).json({
      success: true,
      message: "状态更新成功"
    });

  } catch (error) {
    console.error("数据库操作失败:", error);
    res.status(500).json({
      success: false,
      message: `修改状态失败`,
      error: error.message,
    });
  }
};
