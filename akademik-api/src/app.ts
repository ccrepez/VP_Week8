import cors from 'cors';
import express, { NextFunction, Request, Response } from 'express';
import { Prisma } from '@prisma/client';
import mahasiswaRoutes from './routes/mahasiswa.routes';
import matakuliahRoutes from './routes/matakuliah.routes';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({ message: 'Akademik API is running' });
});

app.use('/mahasiswa', mahasiswaRoutes);
app.use('/matakuliah', matakuliahRoutes);

app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((error: any, _req: Request, res: Response, _next: NextFunction) => {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Data tidak ditemukan' });
    }
    if (error.code === 'P2002') {
      return res.status(400).json({ error: 'Data sudah ada (nim / kode harus unik)' });
    }
  }
  if (error instanceof SyntaxError) {
    return res.status(400).json({ error: 'Format JSON tidak valid' });
  }
  console.error(error);
  return res.status(500).json({ error: 'Internal server error' });
});

export default app;
