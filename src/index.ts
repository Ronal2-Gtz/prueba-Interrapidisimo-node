import app from './app';
import dotenv from 'dotenv';
dotenv.config();

const port = Number(process.env.PORT || 8080);

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
