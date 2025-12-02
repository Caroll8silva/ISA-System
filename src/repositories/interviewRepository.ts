import { pool } from '../config/database';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export class InterviewRepository {
  async create(data: any) {
    const [result] = await pool.query<ResultSetHeader>(
      'INSERT INTO interview_schedules SET ?',
      [data]
    );
    return result.insertId;
  }

  async findById(id: number) {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM interview_schedules WHERE id = ?',
      [id]
    );
    return rows[0];
  }

  async findAll() {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM interview_schedules'
    );
    return rows;
  }

  async findUnassigned() {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM interview_schedules WHERE caller_id IS NULL'
    );
    return rows;
  }

  async findByCallerId(callerId: number) {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM interview_schedules WHERE caller_id = ?',
      [callerId]
    );
    return rows;
  }

  async update(id: number, data: any) {
    const [result] = await pool.query<ResultSetHeader>(
      'UPDATE interview_schedules SET ? WHERE id = ?',
      [data, id]
    );
    return result.affectedRows;
  }

  async findByRawEmailId(rawEmailId: string) {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM interview_schedules WHERE raw_email_id = ?',
      [rawEmailId]
    );
    return rows[0];
  }
}
