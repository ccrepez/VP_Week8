# VP_Week8

API MataKuliah & Mahasiswa (many to many lewat tabel Kelas) pakai Express, Prisma, dan PostgreSQL.

## Cara menjalankan

```
cd akademik-api
cp .env.example .env
pnpm install
pnpm prisma:migrate
pnpm seed
pnpm dev
```

Isi password PostgreSQL di `.env` dulu sebelum migrate.

## Endpoint

Mahasiswa
- `POST /mahasiswa`
- `GET /mahasiswa`
- `PUT /mahasiswa/:id`
- `DELETE /mahasiswa/:id`
- `POST /mahasiswa/:id/kelas`

MataKuliah
- `POST /matakuliah`
- `GET /matakuliah`
- `GET /matakuliah/:id/jadwal`
- `PUT /matakuliah/:id`
- `DELETE /matakuliah/:id`
