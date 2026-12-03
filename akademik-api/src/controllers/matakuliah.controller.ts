import { NextFunction, Request, Response } from 'express';
import { matakuliahService } from '../services/matakuliah.service';

export async function create(req: Request, res: Response, next: NextFunction) {
  const { nama, kode, namaDosen, imageUrl } = req.body ?? {};
  if (!nama || !kode || !namaDosen || !imageUrl) {
    return res.status(400).json({ error: 'nama, kode, namaDosen, dan imageUrl wajib diisi' });
  }
  try {
    const mk = await matakuliahService.create({ nama, kode, namaDosen, imageUrl });
    return res.status(201).json(mk);
  } catch (error) {
    return next(error);
  }
}

export async function list(_req: Request, res: Response, next: NextFunction) {
  try {
    return res.json(await matakuliahService.listWithMahasiswa());
  } catch (error) {
    return next(error);
  }
}

export async function jadwal(req: Request, res: Response, next: NextFunction) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: 'id harus berupa angka' });
  }
  try {
    const data = await matakuliahService.jadwal(id);
    if (!data) {
      return res.status(404).json({ error: 'Mata kuliah tidak ditemukan' });
    }
    return res.json(data);
  } catch (error) {
    return next(error);
  }
}

export async function update(req: Request, res: Response, next: NextFunction) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: 'id harus berupa angka' });
  }
  const { nama, kode, namaDosen, imageUrl } = req.body ?? {};
  if (!nama && !kode && !namaDosen && !imageUrl) {
    return res.status(400).json({ error: 'isi minimal satu field yang mau diubah' });
  }
  try {
    return res.json(await matakuliahService.update(id, { nama, kode, namaDosen, imageUrl }));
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
    await matakuliahService.remove(id);
    return res.json({ message: `Mata kuliah dengan id ${id} berhasil dihapus` });
  } catch (error) {
    return next(error);
  }
}
