const db = require("./db");

async function getAllUsers() {
  const [rows] = await db.query("SELECT * FROM users");
  return rows;
}

async function getUserById(userId) {
  const [rows] = await db.query("SELECT * FROM users WHERE user_id = ?", [userId]);
  return rows[0] || null;
}

async function getUserByEmail(email) {
  const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
  return rows[0] || null;
}

async function createUser(name, email, password, phone, designation, role) {
  const [result] = await db.query(
    "INSERT INTO users (name, email, password, phone, designation, role) VALUES (?, ?, ?, ?, ?, ?)",
    [name, email, password, phone, designation, role]
  );
  return result.insertId;
}

async function updateUser(userId, name, phone, designation) {
  const [result] = await db.query(
    "UPDATE users SET name = ?, phone = ?, designation = ? WHERE user_id = ?",
    [name, phone, designation, userId]
  );
  return result.affectedRows;
}

async function updateUserStatus(userId, status) {
  const [result] = await db.query(
    "UPDATE users SET status = ? WHERE user_id = ?",
    [status, userId]
  );
  return result.affectedRows;
}

async function deleteUser(userId) {
  const [result] = await db.query("DELETE FROM users WHERE user_id = ?", [userId]);
  return result.affectedRows;
}

module.exports = {
  getAllUsers,
  getUserById,
  getUserByEmail,
  createUser,
  updateUser,
  updateUserStatus,
  deleteUser,
};
