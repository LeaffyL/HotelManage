const db = require("../config/db");

exports.getAllHotelsByPramas = async (req, res) => {
  try {
    let { page = 1, pageSize = 10, tags, keyword } = req.query;
    page = parseInt(page);
    size = parseInt(pageSize);
    const offset = (page - 1) * size;
    let sql = `
                    SELECT DISTINCT h.* FROM hotels h
                    LEFT JOIN hotels-hotel_tags ht ON h.id = ht.hotel_id
                    LEFT JOIN tags t ON ht.tag_id = t.id
                    WHERE 1=1
        `;
    let params = [];

    // 这里是关键词的查询
    if (keyword) {
      sql += "AND (name LIKE ? OR description LIKE ?)";
      const searchKeyword = `%${keyword}%`;
      params.push(searchKeyword, searchKeyword);
    }

    // 这里是tag的查询
    if (tags) {
      const tags = Array.isArray(tag) ? tag : [tag];
      const placeholders = tags.map(() => "?").join(",");
      sql += `AND t.name IN %(${placeholders})%`;
      params.push(...tags);
    }

    // 这里处理分页查询
    sql += ` LIMIT ? OFFSET ?`;
    params.push(size, offset);
    const [rows] = await db.query(sql, params);
    res.status(200).json({
      success: true,
      data: rows,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "数据查询失败",
    });
  }
};
// 这里是id查询
exports.getHotelById = async (req, res) => {
  try {
    let { id } = req.params;
    id = parseInt(id);

    if (isNaN(id)) {
      return res.status(400).json({ success: false, message: "无效的 ID" });
    }

    const sql = `SELECT * FROM hotels WHERE id = ?`;

    const [rows] = await db.query(sql, [id]);

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: "未找到该酒店" });
    }

    res.status(200).json({
      success: true,
      data: rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "数据查询失败" });
  }
};
