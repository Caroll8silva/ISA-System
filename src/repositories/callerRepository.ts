import { pool } from '../config/database';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export class CallerRepository {
  async findByEmail(email: string) {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM callers WHERE email = ?',
      [email]
    );
    return rows[0];
  }

  async findById(id: number) {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM callers WHERE id = ?',
      [id]
    );
    return rows[0];
  }

  async create(data: any) {
    const [result] = await pool.query<ResultSetHeader>(
      'INSERT INTO callers SET ?',
      [data]
    );
    return result.insertId;
  }

  async update(id: number, data: any) {
    const [result] = await pool.query<ResultSetHeader>(
      'UPDATE callers SET ? WHERE id = ?',
      [data, id]
    );
    return result.affectedRows;
  }

  async findAll() {
    const [rows] = await pool.query<RowDataPacket[]>('SELECT * FROM callers');
    return rows;
  }
}
