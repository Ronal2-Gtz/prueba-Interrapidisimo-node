import { Router } from 'express';
import { createStudent, getStudents, assignSubjectsToStudent } from '../controllers/studentsController';

const router = Router();

router.get('/', getStudents);
router.post('/', createStudent);
router.post('/:id/subjects', assignSubjectsToStudent);

export default router;
