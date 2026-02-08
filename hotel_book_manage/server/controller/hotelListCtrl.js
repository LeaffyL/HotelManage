const db = require("../config/db");

exports.getHotelList = async (req, res) => {
  try {
    let {
      page = 1,
      pageSize = 10,
      keyword,
      tags,
      minPrice,
      maxPrice,
      minStar
    } = req.query;

    const currentPage = Math.max(1, parseInt(page) || 1);
    const limitSize = Math.max(1, parseInt(pageSize) || 10);
    const offset = (currentPage - 1) * limitSize;

    let sql = `
      SELECT DISTINCT h.* 
      FROM hotels h
      LEFT JOIN \`hotels-hotel_tags\` ht ON h.id = ht.hotel_id
      LEFT JOIN tags t ON ht.tag_id = t.id
      WHERE 1=1
    `;
    

    let queryParams = []; 

    // 关键词查询
    if (keyword) {
      sql += " AND (h.name LIKE ? OR h.description LIKE ?)";
      const searchKeyword = `%${keyword}%`;
      queryParams.push(searchKeyword, searchKeyword);
    }

    //Tag查询
    if (tags) {
      const tagList = Array.isArray(tags) ? tags : tags.split(','); 
      if (tagList.length > 0) {
          const placeholders = tagList.map(() => "?").join(",");
          sql += ` AND t.name IN (${placeholders})`;
          queryParams.push(...tagList);
      }
    }

    //价格查询
    if (maxPrice) {
      sql += ` AND h.price <= ?`;
      queryParams.push(parseFloat(maxPrice));
    }
    if (minPrice) {
      sql += ` AND h.price >= ?`;
      queryParams.push(parseFloat(minPrice));
    }

    //星级查询
    if (minStar) {
      sql += ` AND h.star >= ?`;
      queryParams.push(parseInt(minStar));
    }

    //执行总数查询
    const fromIndex = sql.indexOf("FROM");
    const sqlBody = sql.substring(fromIndex); // 获取 "FROM hotels h ...."
    const countSql = `SELECT COUNT(DISTINCT h.id) as total ${sqlBody}`;
    const [countRows] = await db.query(countSql, queryParams);
    const total = countRows[0]?.total || 0;
    const totalPages = Math.ceil(total / limitSize);

    // 执行查询

    // 在原有 sql 基础上追加分页
    sql += ` LIMIT ? OFFSET ?`;
    

    const finalParams = [...queryParams, limitSize, offset];

    const [rows] = await db.query(sql, finalParams);

    //返回结果
    res.status(200).json({
      success: true,
      data: rows,
      pagination: {
        total,
        totalPages,
        currentPage,
        pageSize: limitSize,
      },
    });

  } catch (error) {
    console.error("查询酒店列表失败:", error);
    res.status(500).json({
      success: false,
      message: "服务器内部错误",
    });
  }
};

//根据 ID 获取详情
exports.getHotelById = async (req, res) => {
  try {
    let { id } = req.params;
    id = parseInt(id);

    if (isNaN(id)) {
      return res.status(400).json({ success: false, message: "无效的 ID" });
    }

    const sql = `
        SELECT h.*, 
        GROUP_CONCAT(t.name) as tag_names 
        FROM hotels h
        LEFT JOIN \`hotels-hotel_tags\` ht ON h.id = ht.hotel_id
        LEFT JOIN tags t ON ht.tag_id = t.id
        WHERE h.id = ?
        GROUP BY h.id
    `;

    const [rows] = await db.query(sql, [id]);

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: "未找到该酒店" });
    }

    const hotel = rows[0];
    if(hotel.tag_names) {
        hotel.tags = hotel.tag_names.split(',');
    } else {
        hotel.tags = [];
    }

    res.status(200).json({
      success: true,
      data: hotel,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "数据查询失败" });
  }
};