# Worklog

## 2026-12-01 21:43 WIB
- When: 2026-12-01 21:43 WIB
- Done:
  - Mengoreksi jenjang, program studi, dan fakultas pada kedua versi CV sesuai dokumen pendidikan.
- Next:
  - Tinjau koreksi pendidikan di PR.

## 2026-12-01 21:36 WIB
- When: 2026-12-01 21:36 WIB
- Done:
  - Menyelaraskan profil, pengalaman, kontribusi pilihan, dan keahlian pada CV Indonesia dan Inggris.
  - Memperlebar ringkasan profil dan memverifikasi hasil cetak serta ekspor PDF satu halaman A4.
- Next:
  - Tinjau perubahan di PR ke branch `source`.

## 2026-11-29 14:55 WIB
- When: 2026-11-29 14:55 WIB
- Done:
  - Project Pilihan: P3K PW, New e-Office, Error Definition Framework, Sistem Akademis, Database Workbench (ID + EN). SIMPEG dihapus.
- Next:
  - bom-mastery belum masuk, nunggu deskripsi.
- Ref: branch `claude/project-thread-p0d31n`

## 2026-11-29 14:50 WIB
- When: 2026-11-29 14:50 WIB
- Done:
  - Tagline tanpa Laravel/Vue, tambah antusias AI coding agent.
  - CV dua bahasa: `cvData.id.json` dan `cvData.en.json` (simple English), tombol ID/EN, `?lang=en`.
- Next:
  - Tambah project P3K PW, EDF, bom-mastery, sistem akademis setelah ada deskripsi.
- Ref: branch `claude/project-thread-p0d31n`

## 2026-11-29 14:45 WIB
- When: 2026-11-29 14:45 WIB
- Done:
  - Palet diganti putih/abu-abu (hijau dan tangerine dibuang).
  - Dark theme balik (abu-abu gelap), cuma buat layar; print dan PDF selalu terang.
- Next:
  - Tambah project P3K PW, EDF, bom-mastery, sistem akademis setelah ada deskripsi.
- Ref: branch `claude/project-thread-p0d31n`

## 2026-11-29 14:40 WIB
- When: 2026-11-29 14:40 WIB
- Done:
  - Redesign CV jadi lembar A4 tetap: layar, print, dan PDF hasilnya sama persis.
  - Palet baru Warm Ivory x Forest Green x Tangerine, font IBM Plex (self-hosted).
  - PDF export pindah ke `html-to-image` + `jspdf`, hapus html2pdf CDN dan dark mode.
  - Ganti project template dengan SIMPEG, New e-Office, Database Workbench; update interests.
- Next:
  - Review isi project dan skill (Go, Redis/RabbitMQ) oleh pemilik CV.
- Ref: branch `claude/project-thread-p0d31n`

## 2026-11-29 14:17 WIB
- When: 2026-11-29 14:17 WIB
- Done:
  - Update pengalaman Pemprov DKI (Software Programmer, Des 2019 - sekarang) sesuai LinkedIn.
  - Ganti tagline jadi Full Stack Developer (Laravel & Vue.js).
  - Tambah grup skill Frameworks & Frontend.
- Next:
  - Ganti selected projects dan interests yang masih isi template.
  - Deploy ke `main` via `yarn deploy:manual`.
- Ref: branch `claude/project-thread-p0d31n`

## 2026-11-29 14:20 WIB
- When: 2026-11-29 14:20 WIB
- Done:
  - Ganti nomor HP dummy dengan nomor asli.
  - Tambah link LinkedIn di kontak (`cvData.json`, `cvData.ts`, `App.vue`).
  - Ganti pengalaman Apple (sisa template) dengan TDI, Bank Bukopin, dan Raksa Baksya Sandika.
- Next:
  - Konfirmasi tanggal mulai di Pemprov DKI (masih tertulis Jun 2021).
  - Ganti bullet Pemprov, skills, project, dan interests yang masih isi template.
- Ref: branch `claude/project-thread-p0d31n`

## 2026-02-10 22:26 WIB
- When: 2026-02-10 22:26 WIB
- Done:
  - Audit kesesuaian implementasi terhadap `rules.md`.
  - Tambah `.yarnrc` untuk cache lokal (`.yarn-cache`).
  - Update `.gitignore` dengan `.yarn-cache/`.
  - Verifikasi `yarn lint` clean tanpa warning cache.
- Next:
  - Commit perubahan di branch aktif jika sudah final.
- Ref: belum ada commit baru pada sesi ini.
