# REPORT STRUCTURE

Dokumen ini mendefinisikan struktur wajib yang harus diikuti saat menyusun Bab 4 dan Bab 5 laporan Proyek Penelitian.
AI tidak diperbolehkan mengubah urutan bab, subbab, maupun menambahkan subbab baru tanpa instruksi eksplisit.

---

# BAB IV ANALISIS DAN PERANCANGAN SISTEM

## 4.1 Analisis Sistem

### 4.1.1 Gambaran Umum

Menjelaskan:

- fenomena yang menjadi permasalahan
- Permasalahan yang diselesaikan
- Tujuan sistem yang dikembangkan

Fokus pada analisis kebutuhan sistem.

Jangan membahas implementasi.

### 4.1.2 Analisis Sistem yang berjalan

Mejelaskan :

- sistem yang digunakan sebelum adanya aplikasi yang telah dikembangkan!.

---

## 4.2 Analisis Kebutuhan Sistem

### 4.2.1 Kebutuhan Fungsional

Jelaskan seluruh kebutuhan fungsional berdasarkan feature-specification.md.

### 4.2.2 Kebutuhan Non-Fungsional

Jelaskan seluruh kebutuhan non-fungsional sistem.

---

## 4.3 Perancangan Sistem

[penjelasan singkat tentang sub bab "perancangan sistem" | buatkan narasi ilmiah dan juga tambahkan tahapan yang digunakan (penggunaan setiap diagram & struktur basis data)]

### 4.3.1 Use Case Diagram

Jelaskan:

- Aktor
- Use Case
- Hubungan antar use case

### 4.3.2 Deskripsi Use Case Diagram

mendekripsikan setiap use case menggunakan tabel dan penjelesan

[contoh:]

1. Deskripsi Use Case Login
   Berikut adalah pengguna sistem (aktor) berinteraksi dalam skenario yangtelah ditentukan di bawah ini. .....
   [tabel dari use case login]

### 4.3.3 Activity diagram

[narasi ilmiah yang menjelaskan secara singkat tetang activity diagram.]

harus berisi:

1. Activity Diagram Registrasi
   Jelaskan alur registrasi pengguna.
   [Diagram Acivity Registrasi]
2. Activity Diagram Login
   Jelaskan alur login pengguna.
   [Diagram Acivity login]
3. Activity Diagram Kelola Workspace
   Jelaskan alur pembuatan, perubahan, dan penghapusan workspace.
   [Diagram Acivity kelola workspace]
4. Activity Diagram Kelola Tugas
   Jelaskan alur CRUD tugas.
   [Diagram Acivity kelola CRUD Tugas]
5. Activity Diagram Perubahan Status Tugas
   Jelaskan proses perpindahan tugas antar kolom Kanban Board.
   [Diagram Acivity kelola Perubahan Status tugas]

### 4.3.8 Class Diagram

Jelaskan:

- Class
- Attribute
- Relationship

---

## 4.4 Perancangan Basis Data

### 4.4.1 Entity Relationship Diagram

Jelaskan relasi antar entitas.

### 4.4.2 Struktur Tabel

Jelaskan struktur tabel database yang digunakan.

---

## 4.5 Perancangan Antarmuka

### 4.5.1 Halaman Registrasi

### 4.5.2 Halaman Login

### 4.5.3 Halaman Workspace

### 4.5.4 Halaman Kanban Board

### 4.5.5 Form Manajemen Tugas

Setiap subbab wajib memuat:

- Tujuan halaman
- Komponen utama
- Deskripsi rancangan antarmuka

Jangan membahas hasil implementasi.

---

# BAB V IMPLEMENTASI DAN PENGUJIAN SISTEM

## Implementasi sistem

menjelaskan implementasi yang telah dilakukan.

### Implementasi tampilan output

menjelaskan tampilan output yang telah dicapai

1. form login
   Deskripsi singkat tentang apa yang sedang ditampilkan.
2. ....
   ...

## pengujian sistem

menejelaskan pengujian sistem menggunakan metode 'black box testing'.

## Analisis yang dicapai

menjelaskan analasis hasil yang ingin dicapat

1. Kelebihan
   menjelaskan tetang kelebihan dari program yang telah dikembangkan
2. kekurangan
   menjelaskan tentang kekurangan dari program yang telah dikembangkan.
