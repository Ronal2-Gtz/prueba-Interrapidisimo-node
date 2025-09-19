import express from 'express';
import cors from 'cors';
import subjectsRouter from './routes/subjects';
import studentsRouter from './routes/students';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/subjects', subjectsRouter);
app.use('/students', studentsRouter);

app.get('/', (_req, res) => res.json({ ok: true, message: 'API escolar funcionando' }));

export default app;
