import db from "../../configs/database.js";
import bcrypt from 'bcrypt'

class UserRepository {
  async create(data, connection) {
    const { email, password } = data;
    const hashedPassword = await bcrypt.hash(password, 10)
    const sql = `INSERT INTO users(
            email,
            password) values (?, ?)`;
    const [result] = await connection.execute(sql, [email, hashedPassword]);
    return {id: result.insertId}
  }

  async findById(id) {
    const sql = `SELECT * FROM users WHERE id=?`;
    const result = await db.execute(sql, [id]);
    return result
  }

  async findAll({ query, page, limit, offset }) {
    const { email } = query;
    const conditions = [];
    if (email) {
      conditions.push('email=?');
    }
    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const sql = `SELECT email FROM Users ${whereClause} ORDER BY e.created_at DESC, e.id DESC
            LIMIT ? OFFSET ?`;
    const [result] = await db.execute(sql, [email, limit, offset]);
    return {data: result}
  }

  summarizeTasksByUser = (userId) =>{
    const sql = ``
  }
}

export default UserRepository;
