import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import apiRouter from './routes/api.js';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use('/api', apiRouter);

app.get('/health', (_req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`UIID backend running on http://localhost:${PORT}`);
});
