import { prisma } from '../prisma';

export const mahasiswaService = {
  create(data: { nama: string; nim: string }) {
    return prisma.mahasiswa.create({ data });
  },

  list() {
    return prisma.mahasiswa.findMany({ orderBy: { id: 'asc' } });
  },

  update(id: number, data: { nama?: string; nim?: string }) {
    return prisma.mahasiswa.update({ where: { id }, data });
  },

  remove(id: number) {
    return prisma.mahasiswa.delete({ where: { id } });
  },

  addToMataKuliah(mahasiswaId: number, matakuliahId: number, tanggalKelas: Date, jamKelas: string) {
    return prisma.kelas.create({
      data: { mahasiswaId, matakuliahId, tanggalKelas, jamKelas },
      include: { mahasiswa: true, matakuliah: true },
    });
  },
};
