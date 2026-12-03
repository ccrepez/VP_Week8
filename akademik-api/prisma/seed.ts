import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.kelas.deleteMany();
  await prisma.mahasiswa.deleteMany();
  await prisma.mataKuliah.deleteMany();

  const vp = await prisma.mataKuliah.create({
    data: {
      nama: 'Visual Programming',
      kode: 'VP101',
      namaDosen: 'Pak Budi',
      imageUrl: 'https://picsum.photos/seed/vp/400/200',
    },
  });
  const basdat = await prisma.mataKuliah.create({
    data: {
      nama: 'Basis Data',
      kode: 'BD201',
      namaDosen: 'Bu Sari',
      imageUrl: 'https://picsum.photos/seed/basdat/400/200',
    },
  });

  const andi = await prisma.mahasiswa.create({ data: { nama: 'Andi', nim: '0706012410001' } });
  const bella = await prisma.mahasiswa.create({ data: { nama: 'Bella', nim: '0706012410002' } });
  const citra = await prisma.mahasiswa.create({ data: { nama: 'Citra', nim: '0706012410003' } });
  const dimas = await prisma.mahasiswa.create({ data: { nama: 'Dimas', nim: '0706012410004' } });
  const eka = await prisma.mahasiswa.create({ data: { nama: 'Eka', nim: '0706012410005' } });

  await prisma.kelas.createMany({
    data: [
      { matakuliahId: vp.id, mahasiswaId: andi.id, tanggalKelas: new Date('2026-12-07'), jamKelas: '08:00' },
      { matakuliahId: vp.id, mahasiswaId: bella.id, tanggalKelas: new Date('2026-12-07'), jamKelas: '08:00' },
      { matakuliahId: vp.id, mahasiswaId: eka.id, tanggalKelas: new Date('2026-12-07'), jamKelas: '08:00' },
      { matakuliahId: vp.id, mahasiswaId: andi.id, tanggalKelas: new Date('2026-12-14'), jamKelas: '08:00' },
      { matakuliahId: vp.id, mahasiswaId: bella.id, tanggalKelas: new Date('2026-12-14'), jamKelas: '08:00' },
      { matakuliahId: vp.id, mahasiswaId: eka.id, tanggalKelas: new Date('2026-12-14'), jamKelas: '08:00' },

      { matakuliahId: basdat.id, mahasiswaId: citra.id, tanggalKelas: new Date('2026-12-08'), jamKelas: '13:00' },
      { matakuliahId: basdat.id, mahasiswaId: dimas.id, tanggalKelas: new Date('2026-12-08'), jamKelas: '13:00' },
      { matakuliahId: basdat.id, mahasiswaId: eka.id, tanggalKelas: new Date('2026-12-08'), jamKelas: '13:00' },
      { matakuliahId: basdat.id, mahasiswaId: citra.id, tanggalKelas: new Date('2026-12-15'), jamKelas: '13:00' },
      { matakuliahId: basdat.id, mahasiswaId: dimas.id, tanggalKelas: new Date('2026-12-15'), jamKelas: '13:00' },
      { matakuliahId: basdat.id, mahasiswaId: eka.id, tanggalKelas: new Date('2026-12-15'), jamKelas: '13:00' },
    ],
  });

  console.log('Seed selesai: 2 mata kuliah, 5 mahasiswa, 12 data kelas');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
