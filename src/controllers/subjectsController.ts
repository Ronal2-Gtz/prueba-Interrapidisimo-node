import { Request, Response } from 'express';
import pool from '../db';

export const getSubjects = async (_req: Request, res: Response) => {
  try {
    const [rows] = await pool.query<any[]>(
      `SELECT s.id, s.name, s.credits, t.id as teacher_id, t.name as teacher_name
       FROM subjects s
       LEFT JOIN teachers t ON s.teacher_id = t.id`
    );

    const data = rows.map(r => ({
      id: r.id,
      name: r.name,
      credits: r.credits,
      teacher: {
        id: r.teacher_id,
        name: r.teacher_name
      }
    }));

    res.json({ ok: true, data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false });
  }
};

export const getSubjectStudents = async (req: Request, res: Response) => {
  const subjectId = req.params.id;
  try {
    const [rows] = await pool.query<any[]>(
      `SELECT st.id, st.first_name, st.last_name
       FROM students st
       INNER JOIN student_subjects ss ON ss.student_id = st.id
       WHERE ss.subject_id = ?`, [subjectId]
    );

    const data = rows.map(r => ({
      id: r.id,
      first_name: r.first_name,
      last_name: r.last_name
    }));

    res.json({ ok: true, data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false });
  }
};
