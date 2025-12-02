import { pool } from '../config/database';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export class AvailabilityRepository {
  async create(data: any) {
    const [result] = await pool.query<ResultSetHeader>(
      'INSERT INTO caller_availability SET ?',
      [data]
    );
    return result.insertId;
  }

  async findByCallerAndDate(callerId: number, date: string) {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM caller_availability WHERE caller_id = ? AND date = ?',
      [callerId, date]
    );
    return rows;
  }

  async findByCallerId(callerId: number) {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM caller_availability WHERE caller_id = ?',
      [callerId]
    );
    return rows;
  }

  async delete(id: number) {
    const [result] = await pool.query<ResultSetHeader>(
      'DELETE FROM caller_availability WHERE id = ?',
      [id]
    );
    return result.affectedRows;
  }
}
