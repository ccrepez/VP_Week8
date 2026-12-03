import { prisma } from '../prisma';

type MataKuliahInput = {
  nama: string;
  kode: string;
  namaDosen: string;
  imageUrl: string;
};

export const matakuliahService = {
  create(data: MataKuliahInput) {
    return prisma.mataKuliah.create({ data });
  },

  async listWithMahasiswa() {
    const list = await prisma.mataKuliah.findMany({
      orderBy: { id: 'asc' },
      include: { kelas: { include: { mahasiswa: true } } },
    });

    return list.map((mk) => {
      const mahasiswaMap = new Map<number, { id: number; nama: string; nim: string }>();
      for (const k of mk.kelas) {
        mahasiswaMap.set(k.mahasiswa.id, k.mahasiswa);
      }

      return {
        id: mk.id,
        nama: mk.nama,
        kode: mk.kode,
        namaDosen: mk.namaDosen,
        imageUrl: mk.imageUrl,
        mahasiswa: Array.from(mahasiswaMap.values()),
      };
    });
  },

  async jadwal(id: number) {
    const mk = await prisma.mataKuliah.findUnique({
      where: { id },
      include: {
        kelas: {
          include: { mahasiswa: true },
          orderBy: [{ tanggalKelas: 'asc' }, { jamKelas: 'asc' }],
        },
      },
    });
    if (!mk) return null;

    return {
      id: mk.id,
      nama: mk.nama,
      kode: mk.kode,
      jadwal: mk.kelas.map((k) => ({
        kelasId: k.id,
        tanggalKelas: k.tanggalKelas.toISOString().slice(0, 10),
        jamKelas: k.jamKelas,
        mahasiswa: k.mahasiswa.nama,
      })),
    };
  },

  update(id: number, data: Partial<MataKuliahInput>) {
    return prisma.mataKuliah.update({ where: { id }, data });
  },

  remove(id: number) {
    return prisma.mataKuliah.delete({ where: { id } });
  },
};
