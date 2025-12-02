import { pool } from '../config/database';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export class MailboxRepository {
  async findByEmail(email: string) {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM mailbox_profiles WHERE email = ?',
      [email]
    );
    return rows[0];
  }

  async findByCallerId(callerId: number) {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM mailbox_profiles WHERE caller_id = ?',
      [callerId]
    );
    return rows;
  }

  async create(data: any) {
    const [result] = await pool.query<ResultSetHeader>(
      'INSERT INTO mailbox_profiles SET ?',
      [data]
    );
    return result.insertId;
  }

  async update(id: number, data: any) {
    const [result] = await pool.query<ResultSetHeader>(
      'UPDATE mailbox_profiles SET ? WHERE id = ?',
      [data, id]
    );
    return result.affectedRows;
  }

  async findAll() {
    const [rows] = await pool.query<RowDataPacket[]>('SELECT * FROM mailbox_profiles');
    return rows;
  }

  async findActiveMailboxes() {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM mailbox_profiles WHERE status = ?',
      ['active']
    );
    return rows;
  }
}
