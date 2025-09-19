import { Request, Response } from 'express';
import pool from '../db';
import { v4 as uuidv4 } from 'uuid';

export const getStudents = async (_req: Request, res: Response) => {
  try {
    const [rows] = await pool.query<any[]>(
      `SELECT id, first_name, last_name, email, document_type, document_number FROM students`
    );

    const data = rows.map(r => ({
      id: r.id,
      name: r.first_name,
      lastName: r.last_name,
      email: r.email,
      documentType: r.document_type,
      documentNumber: r.document_number
    }));

    res.json({ ok: true, data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, data: [] });
  }
};

export const createStudent = async (req: Request, res: Response) => {
  try {
    const { name, lastName, email, documentType, documentNumber } = req.body;
    if (!name || !lastName) return res.status(400).json({ ok: false, data: [] });

    const id = uuidv4();
    await pool.query(
      `INSERT INTO students (id, first_name, last_name, email, document_type, document_number)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [id, name, lastName, email || null, documentType || null, documentNumber || null]
    );

    const student = { id, name, lastName, email, documentType, documentNumber };
    res.status(201).json({ ok: true, data: student });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, data: [] });
  }
};

export const assignSubjectsToStudent = async (req: Request, res: Response) => {
  try {
    const studentId = req.params.id;
    const { subjects } = req.body;
    if (!Array.isArray(subjects)) return res.status(400).json({ ok: false, data: {} });

    await pool.query(`DELETE FROM student_subjects WHERE student_id = ?`, [studentId]);

    const insertPromises = subjects.map((subId: string) =>
      pool.query(`INSERT INTO student_subjects (student_id, subject_id) VALUES (?, ?)`, [studentId, subId])
    );
    await Promise.all(insertPromises);

    const [rows] = await pool.query<any[]>(
      `SELECT s.id, s.name, s.credits, t.id as teacher_id, t.name as teacher_name
       FROM subjects s
       LEFT JOIN teachers t ON s.teacher_id = t.id
       WHERE s.id IN (?)`, [subjects.length ? subjects : ['-none-']]
    );

    const assigned = rows.map(r => ({
      id: r.id,
      name: r.name,
      credits: r.credits,
      teacher: { id: r.teacher_id, name: r.teacher_name }
    }));

    res.json({ ok: true, data: { student_id: studentId, subjects: assigned } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, data: {} });
  }
};
