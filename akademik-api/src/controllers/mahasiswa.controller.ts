import { NextFunction, Request, Response } from 'express';
import { mahasiswaService } from '../services/mahasiswa.service';

export async function create(req: Request, res: Response, next: NextFunction) {
  const { nama, nim } = req.body ?? {};
  if (!nama || !nim) {
    return res.status(400).json({ error: 'nama dan nim wajib diisi' });
  }
  try {
    const mahasiswa = await mahasiswaService.create({ nama, nim });
    return res.status(201).json(mahasiswa);
  } catch (error) {
    return next(error);
  }
}

export async function list(_req: Request, res: Response, next: NextFunction) {
  try {
    return res.json(await mahasiswaService.list());
  } catch (error) {
    return next(error);
  }
}

export async function update(req: Request, res: Response, next: NextFunction) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: 'id harus berupa angka' });
  }
  const { nama, nim } = req.body ?? {};
  if (!nama && !nim) {
    return res.status(400).json({ error: 'isi minimal nama atau nim' });
  }
  try {
    return res.json(await mahasiswaService.update(id, { nama, nim }));
  } catch (error) {
    return next(error);
  }
}

export async function remove(req: Request, res: Response, next: NextFunction) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: 'id harus berupa angka' });
  }
  try {
    await mahasiswaService.remove(id);
    return res.json({ message: `Mahasiswa dengan id ${id} berhasil dihapus` });
  } catch (error) {
    return next(error);
  }
}

export async function addToMataKuliah(req: Request, res: Response, next: NextFunction) {
  const mahasiswaId = Number(req.params.id);
  const { matakuliahId, tanggalKelas, jamKelas } = req.body ?? {};

  if (!Number.isInteger(mahasiswaId) || !Number.isInteger(matakuliahId)) {
    return res.status(400).json({ error: 'id mahasiswa dan matakuliahId harus berupa angka' });
  }
  if (!tanggalKelas || !jamKelas) {
    return res.status(400).json({ error: 'tanggalKelas dan jamKelas wajib diisi' });
  }
  const tanggal = new Date(tanggalKelas);
  if (isNaN(tanggal.getTime())) {
    return res.status(400).json({ error: 'tanggalKelas harus format YYYY-MM-DD' });
  }

  try {
    const kelas = await mahasiswaService.addToMataKuliah(mahasiswaId, matakuliahId, tanggal, jamKelas);
    return res.status(201).json(kelas);
  } catch (error: any) {
    if (error?.code === 'P2003') {
      return res.status(404).json({ error: 'Mahasiswa atau Mata Kuliah tidak ditemukan' });
    }
    return next(error);
  }
}
