const db = require("../config/db");
const fs = require("fs");
const path = require("path");

const deletePhysicalFile = (url) => {
  if (!url) return;
  try {
    const relativePath = url.replace(/^\//, ''); 
    const filePath = path.join(__dirname, "../", relativePath);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  } catch (err) {
    console.error("删除文件失败:", err);
  }
};

exports.hotels = async (req, res) => {
  const userId = req.user.id;
  try {
    const sql = `
            SELECT h.*, GROUP_CONCAT(t.name) AS tags 
            FROM hotels h
            LEFT JOIN \`hotels-hotel_tags\` hht ON h.id = hht.hotel_id
            LEFT JOIN hotel_tags t ON hht.hotel_tag_id = t.id
            WHERE h.merchant_id = ?
            GROUP BY h.id
        `;
    const [list] = await db.query(sql, [userId]);
    res.json({ success: true, data: list });
  } catch (error) {
    console.error("查询酒店失败:", error);
    res.status(500).json({ success: false, message: "查询失败" });
  }
};

exports.addhotel = async (req, res) => {
  const { name, stars, rating, tags, location } = req.body;
  const userId = req.user.id;
  const files = req.files;
  const conn = await db.getConnection();

  try {
    await conn.beginTransaction();
    const image_url =
      files && files.length > 0 ? `/upload_images/${files[0].filename}` : null;

    const sqlHotel = `INSERT INTO hotels (hotel_name, star, rating, location, merchant_id, image) VALUES (?, ?, ?, ?, ?, ?) `;
    const [hotelResult] = await conn.query(sqlHotel, [
      name,
      stars,
      rating,
      location,
      userId,
      image_url,
    ]);
    const newHotelId = hotelResult.insertId;

    if (tags && tags.trim() !== "") {
      const tagArray = tags.split(",").map((t) => t.trim());
      for (const tagName of tagArray) {
        await conn.query(
          `INSERT INTO hotel_tags (name) VALUES (?) ON DUPLICATE KEY UPDATE id=LAST_INSERT_ID(id)`,
          [tagName],
        );
        const [tagRes] = await conn.query(
          `SELECT id FROM hotel_tags WHERE name = ?`,
          [tagName],
        );
        const tagId = tagRes[0].id;
        await conn.query(
          `INSERT IGNORE INTO \`hotels-hotel_tags\` (hotel_id, hotel_tag_id) VALUES (?, ?)`,
          [newHotelId, tagId],
        );
      }
    }

    await conn.commit();
    res.status(201).json({ success: true, hotelId: newHotelId });
  } catch (error) {
    await conn.rollback();
    res.status(500).json({ success: false, message: error.message });
  } finally {
    conn.release();
  }
};

exports.updatehotel = async (req, res) => {
  const conn = await db.getConnection();
  try {
    const { hotelId, name, stars, rating, tags, location } = req.body;
    
    if (!hotelId) throw new Error("缺少酒店ID (hotelId is missing)");

    await conn.beginTransaction();
    let sqlHotel, paramsHotel;
    if (req.files && req.files.length > 0) {
      const newImageUrl = `/upload_images/${req.files[0].filename}`;
      sqlHotel = `UPDATE hotels SET hotel_name=?, star=?, rating=?, location=?, image=? WHERE id=?`;
      paramsHotel = [name, stars, rating, location, newImageUrl, hotelId];
    } else {
      sqlHotel = `UPDATE hotels SET hotel_name=?, star=?, rating=?, location=? WHERE id=?`;
      paramsHotel = [name, stars, rating, location, hotelId];
    }
    await conn.query(sqlHotel, paramsHotel);
    const incomingTagNames = tags ? tags.split(',').map(t => t.trim()).filter(t => t !== "") : [];
    const currentTagIds = [];
    for (const tagName of incomingTagNames) {
      await conn.query(
        `INSERT INTO hotel_tags (name) VALUES (?) ON DUPLICATE KEY UPDATE id=LAST_INSERT_ID(id)`,
        [tagName]
      );
      const [tagRes] = await conn.query(`SELECT id FROM hotel_tags WHERE name = ?`, [tagName]);
      currentTagIds.push(tagRes[0].id);
    }

    const [existingRows] = await conn.query(
      "SELECT hotel_tag_id FROM `hotels-hotel_tags` WHERE hotel_id = ?",
      [hotelId]
    );
    const existingTagIds = existingRows.map(row => row.hotel_tag_id);

    const toDelete = existingTagIds.filter(id => !currentTagIds.includes(id));
    const toAdd = currentTagIds.filter(id => !existingTagIds.includes(id));

    if (toDelete.length > 0) {
      await conn.query(
        "DELETE FROM `hotels-hotel_tags` WHERE hotel_id = ? AND hotel_tag_id IN (?)",
        [hotelId, toDelete]
      );
    }

    if (toAdd.length > 0) {
      const addValues = toAdd.map(tagId => [hotelId, tagId]);
      await conn.query(
        "INSERT INTO `hotels-hotel_tags` (hotel_id, hotel_tag_id) VALUES ?",
        [addValues]
      );
    }

    await conn.commit();
    res.json({ success: true, message: "酒店及标签更新成功" });

  } catch (error) {
    if (conn) await conn.rollback();
    res.status(500).json({ success: false, message: error.message });
  } finally {
    if (conn) conn.release();
  }
};

exports.rooms = async (req, res) => {
  const { hotelId } = req.query;
  try {
    const sql = `
      SELECT 
        r.*, 
        IF(COUNT(i.id) = 0, JSON_ARRAY(), JSON_ARRAYAGG(
          JSON_OBJECT('id', i.id, 'url', i.image_url)
        )) AS images
      FROM rooms r
      LEFT JOIN images i ON r.id = i.room_id
      WHERE r.hotel_id = ?
      GROUP BY r.id
    `;
    const [rooms] = await db.query(sql, [hotelId]);
    res.json({ success: true, data: rooms });
  } catch (error) {
    res.status(500).json({ success: false, message: "查询失败" });
  }
};

exports.addroom = async (req, res) => {
  const { hotelId, roomName, price } = req.body;
  const files = req.files;
  let connection;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();

    const [rRows] = await connection.query(
      `INSERT INTO rooms (hotel_id, price, room_name) VALUES (?, ?, ?)`,
      [hotelId, price, roomName],
    );
    const roomId = rRows.insertId;

    if (files && files.length > 0) {
      const imgData = files.map((f) => [
        `/upload_images/${f.filename}`,
        roomId,
      ]);
      await connection.query(
        `INSERT INTO images (image_url, room_id) VALUES ?`,
        [imgData],
      );
    }

    await connection.commit();
    res.json({ success: true, message: "添加成功" });
  } catch (error) {
    await connection.rollback();
    res.status(500).json({ success: false, message: "添加失败" });
  } finally {
    connection.release();
  }
};

exports.updateroom = async (req, res) => {
  const { roomId, roomName, price, deleteImageIds } = req.body;
  const newFiles = req.files;
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();
    await connection.query(
      `UPDATE rooms SET room_name = ?, price = ? WHERE id = ?`,
      [roomName, price, roomId],
    );

    if (deleteImageIds) {
      const ids = JSON.parse(deleteImageIds);
      if (ids.length > 0) {
        const [oldImgs] = await connection.query(
          `SELECT image_url FROM images WHERE id IN (?)`,
          [ids],
        );
        oldImgs.forEach((img) => deletePhysicalFile(img.image_url));

        await connection.query(`DELETE FROM images WHERE id IN (?)`, [ids]);
      }
    }

    if (newFiles && newFiles.length > 0) {
      const newImgs = newFiles.map((f) => [
        `/upload_images/${f.filename}`,
        roomId,
      ]);
      await connection.query(
        `INSERT INTO images (image_url, room_id) VALUES ?`,
        [newImgs],
      );
    }

    await connection.commit();
    res.json({ success: true, message: "修改成功" });
  } catch (error) {
    console.error(error);
    await connection.rollback();
    res.status(500).json({ success: false, message: "修改失败" });
  } finally {
    connection.release();
  }
};

exports.deleteroom = async (req, res) => {
  const { roomId } = req.query;
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();
    const [imgs] = await connection.query(
      `SELECT image_url FROM images WHERE room_id = ?`,
      [roomId],
    );
    imgs.forEach((img) => deletePhysicalFile(img.image_url));

    await connection.query(`DELETE FROM images WHERE room_id = ?`, [roomId]);

    await connection.query(`DELETE FROM rooms WHERE id = ?`, [roomId]);

    await connection.commit();
    res.json({ success: true, message: "删除成功" });
  } catch (error) {
    await connection.rollback();
    console.error(error);
    res.status(500).json({ success: false, message: "删除失败" });
  } finally {
    connection.release();
  }
};
