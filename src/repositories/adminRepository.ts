import { pool } from '../config/database';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export class AdminRepository {
  async findByEmail(email: string) {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM admins WHERE email = ?',
      [email]
    );
    return rows[0];
  }

  async findById(id: number) {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM admins WHERE id = ?',
      [id]
    );
    return rows[0];
  }
}
