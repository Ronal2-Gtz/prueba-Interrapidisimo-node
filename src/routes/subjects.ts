import { Router } from 'express';
import { getSubjects, getSubjectStudents } from '../controllers/subjectsController';

const router = Router();

router.get('/', getSubjects);
router.get('/:id/students', getSubjectStudents);

export default router;
