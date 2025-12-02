import { pool } from '../config/database';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export class LogRepository {
  async create(data: any) {
    const [result] = await pool.query<ResultSetHeader>(
      'INSERT INTO system_logs SET ?',
      [data]
    );
    return result.insertId;
  }

  async findAll(limit = 100) {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM system_logs ORDER BY created_at DESC LIMIT ?',
      [limit]
    );
    return rows;
  }

  async findByType(type: string, limit = 100) {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM system_logs WHERE type = ? ORDER BY created_at DESC LIMIT ?',
      [type, limit]
    );
    return rows;
  }
}
