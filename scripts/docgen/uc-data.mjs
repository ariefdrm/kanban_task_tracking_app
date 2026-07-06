// Shared Use Case data — dipakai oleh generate-bab4-rev3.mjs dan
// generate-activity-diagrams.mjs. Field "slug" digunakan untuk nama file
// diagram (harus tanpa titik supaya PlantUML tidak memotong ekstensi).

export const useCases = [
  {
    kode: "UC-01",
    slug: "uc01_registrasi",
    nama: "Registrasi",
    aktor: "Pengguna",
    deskripsi:
      "Pengguna membuat akun baru pada sistem menggunakan nama, email, dan kata sandi.",
    preCondition:
      "Pengguna belum memiliki akun dan sedang berada pada halaman registrasi.",
    normal: [
      { side: "aktor", text: "Membuka halaman registrasi." },
      { side: "sistem", text: "Menampilkan formulir registrasi." },
      { side: "aktor", text: "Mengisi nama, email, dan kata sandi." },
      { side: "aktor", text: "Menekan tombol Daftar." },
      { side: "sistem", text: "Memvalidasi kelengkapan dan format data." },
      {
        side: "sistem",
        text: "Mengamankan kata sandi (bcrypt) dan menyimpan akun baru.",
      },
      {
        side: "sistem",
        text: "Menerbitkan sesi login dan mengarahkan ke halaman utama.",
      },
    ],
    alt: [
      {
        code: "5.a",
        text: "Data tidak valid — sistem menampilkan pesan kesalahan.",
      },
      {
        code: "5.b",
        text: "Email sudah terdaftar — sistem menampilkan pesan Duplicate data detected.",
      },
    ],
    postCondition:
      "Akun baru tersimpan di basis data dan pengguna berhasil masuk ke Dashboard.",
  },
  {
    kode: "UC-02",
    slug: "uc02_login_email",
    nama: "Login Email",
    aktor: "Pengguna",
    deskripsi:
      "Pengguna masuk ke sistem menggunakan email dan kata sandi yang telah terdaftar.",
    preCondition: "Pengguna telah memiliki akun terdaftar melalui jalur email.",
    normal: [
      { side: "aktor", text: "Membuka halaman login." },
      { side: "sistem", text: "Menampilkan formulir login." },
      { side: "aktor", text: "Mengisi email dan kata sandi." },
      { side: "aktor", text: "Menekan tombol Masuk." },
      { side: "sistem", text: "Memvalidasi kredensial pada basis data." },
      {
        side: "sistem",
        text: "Menerbitkan sesi login dan mengarahkan ke Dashboard.",
      },
    ],
    alt: [
      {
        code: "5.a",
        text: "Email tidak terdaftar atau kata sandi salah — sistem menampilkan pesan Invalid credentials.",
      },
      {
        code: "5.b",
        text: "Akun terdaftar melalui Google — sistem menampilkan pesan pengarahan untuk memakai Login dengan Google.",
      },
    ],
    postCondition:
      "Pengguna memiliki sesi login aktif dan dapat mengakses fitur inti.",
  },
  {
    kode: "UC-03",
    slug: "uc03_login_google",
    nama: "Login Google",
    aktor: "Pengguna, Google OAuth 2.0",
    deskripsi:
      "Pengguna masuk ke sistem menggunakan akun Google melalui protokol OAuth 2.0.",
    preCondition: "Pengguna memiliki akun Google yang aktif.",
    normal: [
      { side: "aktor", text: "Membuka halaman login." },
      { side: "aktor", text: "Menekan tombol Login dengan Google." },
      { side: "sistem", text: "Mengarahkan pengguna ke halaman izin Google." },
      { side: "aktor", text: "Memilih akun Google dan memberi izin." },
      {
        side: "sistem",
        text: "Menerima persetujuan Google dan mengambil profil pengguna.",
      },
      { side: "sistem", text: "Mencari atau membuat akun berdasarkan email Google." },
      {
        side: "sistem",
        text: "Menerbitkan sesi login dan mengarahkan ke Dashboard.",
      },
    ],
    alt: [
      {
        code: "4.a",
        text: "Pengguna menolak izin — sistem mengarahkan kembali ke /login?error=oauth.",
      },
    ],
    postCondition: "Pengguna memiliki sesi login aktif melalui akun Google.",
  },
  {
    kode: "UC-04",
    slug: "uc04_refresh_token",
    nama: "Refresh Token",
    aktor: "Pengguna",
    deskripsi:
      "Sistem memperbarui pasangan access token dan refresh token untuk memperpanjang sesi pengguna tanpa harus login ulang.",
    preCondition: "Pengguna memiliki refresh token valid yang belum kadaluarsa.",
    normal: [
      { side: "aktor", text: "Mengirim permintaan refresh dengan refresh_token cookie." },
      { side: "sistem", text: "Memvalidasi refresh_token pada tabel refresh_tokens." },
      { side: "sistem", text: "Menghapus refresh_token lama dari basis data (rotasi)." },
      {
        side: "sistem",
        text: "Menerbitkan pasangan token baru dan menyimpannya di basis data.",
      },
      { side: "sistem", text: "Mengirimkan token baru pada body response dan cookies." },
    ],
    alt: [
      {
        code: "2.a",
        text: "Refresh token tidak valid atau telah kadaluarsa — sistem menolak dengan 401 Invalid or expired refresh token.",
      },
    ],
    postCondition: "Sesi login pengguna diperpanjang dengan pasangan token baru.",
  },
  {
    kode: "UC-05",
    slug: "uc05_logout",
    nama: "Logout",
    aktor: "Pengguna",
    deskripsi: "Pengguna keluar dari sesi login yang sedang aktif.",
    preCondition: "Pengguna memiliki sesi login aktif.",
    normal: [
      { side: "aktor", text: "Menekan tombol Sign out pada halaman Profile." },
      { side: "sistem", text: "Menghapus refresh_token dari basis data." },
      { side: "sistem", text: "Mengosongkan cookies access_token dan refresh_token." },
      { side: "sistem", text: "Mengarahkan pengguna ke halaman login." },
    ],
    alt: [],
    postCondition: "Sesi login pengguna berakhir dan cookies terhapus.",
  },
  {
    kode: "UC-06",
    slug: "uc06_membuat_board",
    nama: "Membuat Board",
    aktor: "Pengguna",
    deskripsi:
      "Pengguna membuat Board baru untuk mengelompokkan tugas berdasarkan mata kuliah atau kebutuhan tertentu.",
    preCondition:
      "Pengguna telah login dan berada pada halaman Workspace atau Dashboard.",
    normal: [
      { side: "aktor", text: "Menekan tombol New board." },
      { side: "sistem", text: "Menampilkan modal pembuatan Board." },
      { side: "aktor", text: "Mengisi nama Board dan menekan Simpan." },
      { side: "sistem", text: "Memvalidasi nama Board (1–100 karakter)." },
      {
        side: "sistem",
        text: "Membuat Board baru beserta 3 kolom default (Todo, Doing, Done).",
      },
      { side: "sistem", text: "Mengarahkan pengguna ke halaman Board yang baru dibuat." },
    ],
    alt: [
      {
        code: "4.a",
        text: "Nama Board kosong atau melebihi 100 karakter — sistem menampilkan pesan kesalahan validasi.",
      },
    ],
    postCondition: "Board baru tersimpan di basis data beserta 3 kolom default.",
  },
  {
    kode: "UC-07",
    slug: "uc07_melihat_daftar_board",
    nama: "Melihat Daftar Board",
    aktor: "Pengguna",
    deskripsi: "Pengguna melihat daftar seluruh Board yang dimilikinya.",
    preCondition: "Pengguna telah login.",
    normal: [
      { side: "aktor", text: "Membuka halaman Workspace." },
      { side: "sistem", text: "Mengambil daftar Board milik pengguna dari basis data." },
      {
        side: "sistem",
        text: "Menampilkan grid kartu Board terurut berdasarkan waktu pembaruan.",
      },
    ],
    alt: [
      {
        code: "3.a",
        text: "Pengguna belum memiliki Board — sistem menampilkan empty state dengan ajakan membuat Board baru.",
      },
    ],
    postCondition: "Daftar Board pengguna tampil pada halaman Workspace.",
  },
  {
    kode: "UC-08",
    slug: "uc08_membuka_board",
    nama: "Membuka Board",
    aktor: "Pengguna",
    deskripsi:
      "Pengguna membuka Board tertentu untuk melihat detail dan tugas-tugas di dalamnya.",
    preCondition: "Pengguna telah login dan Board yang dituju milik pengguna.",
    normal: [
      { side: "aktor", text: "Menekan kartu Board di halaman Workspace." },
      { side: "sistem", text: "Mengambil detail Board beserta seluruh kolom dan tugas." },
      { side: "sistem", text: "Menampilkan halaman Kanban Board." },
    ],
    alt: [
      {
        code: "2.a",
        text: "Board tidak ditemukan — sistem menampilkan pesan Board not found.",
      },
      {
        code: "2.b",
        text: "Board bukan milik pengguna — sistem menampilkan pesan Forbidden.",
      },
    ],
    postCondition: "Halaman Kanban Board terbuka dengan tampilan kolom dan tugas.",
  },
  {
    kode: "UC-09",
    slug: "uc09_mengubah_nama_board",
    nama: "Mengubah Nama Board",
    aktor: "Pengguna",
    deskripsi: "Pengguna mengubah nama Board yang dimilikinya.",
    preCondition: "Pengguna telah login dan Board milik pengguna.",
    normal: [
      { side: "aktor", text: "Memilih menu Rename board." },
      { side: "sistem", text: "Menampilkan modal pergantian nama dengan nama saat ini." },
      { side: "aktor", text: "Mengisi nama baru dan menekan Save changes." },
      { side: "sistem", text: "Memvalidasi nama dan kepemilikan Board." },
      { side: "sistem", text: "Memperbarui nama Board di basis data." },
      { side: "sistem", text: "Memperbarui header Board dan daftar Workspace." },
    ],
    alt: [
      {
        code: "4.a",
        text: "Nama tidak valid — sistem menampilkan pesan kesalahan validasi.",
      },
      {
        code: "4.b",
        text: "Board bukan milik pengguna — sistem menolak dengan pesan Forbidden.",
      },
    ],
    postCondition: "Nama Board diperbarui pada basis data dan tampilan.",
  },
  {
    kode: "UC-10",
    slug: "uc10_menghapus_board",
    nama: "Menghapus Board",
    aktor: "Pengguna",
    deskripsi: "Pengguna menghapus Board beserta seluruh isinya.",
    preCondition: "Pengguna telah login dan Board milik pengguna.",
    normal: [
      { side: "aktor", text: "Memilih menu Delete board." },
      { side: "sistem", text: "Menampilkan dialog konfirmasi penghapusan." },
      { side: "aktor", text: "Mengonfirmasi penghapusan." },
      { side: "sistem", text: "Memvalidasi kepemilikan Board." },
      {
        side: "sistem",
        text: "Menghapus Board beserta kolom, tugas, dan riwayat aktivitas secara cascade.",
      },
      { side: "sistem", text: "Mengarahkan pengguna kembali ke halaman Workspace." },
    ],
    alt: [
      {
        code: "4.a",
        text: "Board bukan milik pengguna — sistem menolak dengan pesan Forbidden.",
      },
    ],
    postCondition: "Board terhapus permanen beserta seluruh data terkait.",
  },
  {
    kode: "UC-11",
    slug: "uc11_menambah_kolom",
    nama: "Menambah Kolom",
    aktor: "Pengguna",
    deskripsi: "Pengguna menambah kolom baru pada Board.",
    preCondition:
      "Pengguna telah login dan berada pada halaman Kanban Board miliknya.",
    normal: [
      { side: "aktor", text: "Menekan tombol tambah kolom pada Kanban Board." },
      { side: "sistem", text: "Menampilkan formulir kolom baru." },
      { side: "aktor", text: "Mengisi nama kolom dan memilih tipe kolom." },
      {
        side: "sistem",
        text: "Memvalidasi data dan menyimpan kolom baru di akhir daftar.",
      },
      { side: "sistem", text: "Menampilkan kolom baru pada Kanban Board." },
    ],
    alt: [
      {
        code: "4.a",
        text: "Data tidak valid — sistem menampilkan pesan kesalahan validasi.",
      },
    ],
    postCondition: "Kolom baru tersimpan dan tampil pada Kanban Board.",
  },
  {
    kode: "UC-12",
    slug: "uc12_mengubah_kolom",
    nama: "Mengubah Kolom",
    aktor: "Pengguna",
    deskripsi: "Pengguna mengubah nama atau tipe kolom pada Board.",
    preCondition: "Pengguna telah login dan kolom milik pengguna.",
    normal: [
      { side: "aktor", text: "Memilih menu Edit column." },
      { side: "sistem", text: "Menampilkan formulir dengan data kolom saat ini." },
      { side: "aktor", text: "Mengubah nama atau tipe kolom dan menekan Simpan." },
      { side: "sistem", text: "Memvalidasi data dan memperbarui kolom di basis data." },
      { side: "sistem", text: "Memperbarui tampilan kolom pada Kanban Board." },
    ],
    alt: [
      { code: "4.a", text: "Data tidak valid — sistem menampilkan pesan kesalahan." },
    ],
    postCondition: "Data kolom diperbarui pada basis data dan tampilan.",
  },
  {
    kode: "UC-13",
    slug: "uc13_menghapus_kolom",
    nama: "Menghapus Kolom",
    aktor: "Pengguna",
    deskripsi: "Pengguna menghapus kolom dari Board beserta tugas di dalamnya.",
    preCondition: "Pengguna telah login dan kolom milik pengguna.",
    normal: [
      { side: "aktor", text: "Memilih menu Delete column." },
      { side: "sistem", text: "Menampilkan dialog konfirmasi." },
      { side: "aktor", text: "Mengonfirmasi penghapusan." },
      { side: "sistem", text: "Memvalidasi kepemilikan kolom." },
      {
        side: "sistem",
        text: "Menghapus kolom beserta seluruh tugas di dalamnya secara cascade.",
      },
      { side: "sistem", text: "Memperbarui tampilan Board." },
    ],
    alt: [
      {
        code: "4.a",
        text: "Kolom bukan milik pengguna — sistem menolak dengan pesan Forbidden.",
      },
    ],
    postCondition: "Kolom dan seluruh tugas di dalamnya terhapus permanen.",
  },
  {
    kode: "UC-14",
    slug: "uc14_mengurutkan_ulang_kolom",
    nama: "Mengurutkan Ulang Kolom",
    aktor: "Pengguna",
    deskripsi:
      "Pengguna mengubah urutan kolom pada Board melalui interaksi drag and drop.",
    preCondition:
      "Pengguna telah login dan berada pada halaman Kanban Board miliknya.",
    normal: [
      { side: "aktor", text: "Menarik header kolom yang ingin dipindahkan." },
      { side: "aktor", text: "Melepas kolom pada posisi baru." },
      { side: "sistem", text: "Memperbarui posisi kolom pada basis data." },
      { side: "sistem", text: "Memperbarui tampilan urutan kolom pada Board." },
    ],
    alt: [],
    postCondition: "Urutan kolom pada Board diperbarui.",
  },
  {
    kode: "UC-15",
    slug: "uc15_membuat_tugas",
    nama: "Membuat Tugas",
    aktor: "Pengguna",
    deskripsi: "Pengguna menambah tugas baru pada kolom Kanban Board.",
    preCondition:
      "Pengguna telah login dan berada pada halaman Kanban Board miliknya.",
    normal: [
      { side: "aktor", text: "Menekan tombol + Add task pada kolom yang dituju." },
      { side: "sistem", text: "Menampilkan modal Form Manajemen Tugas." },
      {
        side: "aktor",
        text: "Mengisi judul, deskripsi, prioritas, tenggat, dan menekan Simpan.",
      },
      { side: "sistem", text: "Memvalidasi data dan kepemilikan kolom." },
      { side: "sistem", text: "Menghitung prioritas efektif berdasarkan tenggat." },
      { side: "sistem", text: "Menyimpan tugas baru di akhir kolom." },
      { side: "sistem", text: "Mencatat aktivitas TASK_CREATED pada tabel activities." },
      { side: "sistem", text: "Menambah kartu tugas pada tampilan Kanban Board." },
    ],
    alt: [
      {
        code: "4.a",
        text: "Judul kosong atau data tidak valid — sistem menampilkan pesan kesalahan validasi.",
      },
      {
        code: "4.b",
        text: "Kolom tidak ditemukan atau bukan milik pengguna — sistem menolak dengan pesan yang sesuai.",
      },
    ],
    postCondition:
      "Tugas baru tersimpan pada basis data dan tampil pada Kanban Board.",
  },
  {
    kode: "UC-16",
    slug: "uc16_melihat_detail_tugas",
    nama: "Melihat Detail Tugas",
    aktor: "Pengguna",
    deskripsi: "Pengguna melihat detail lengkap suatu tugas.",
    preCondition: "Pengguna telah login dan tugas milik pengguna.",
    normal: [
      { side: "aktor", text: "Menekan kartu tugas pada Kanban Board." },
      { side: "sistem", text: "Mengambil detail tugas dari basis data." },
      {
        side: "sistem",
        text: "Menampilkan Form Manajemen Tugas dalam mode penyuntingan berisi data tugas.",
      },
    ],
    alt: [
      {
        code: "2.a",
        text: "Tugas tidak ditemukan — sistem menampilkan pesan Task not found.",
      },
      {
        code: "2.b",
        text: "Tugas bukan milik pengguna — sistem menampilkan pesan Forbidden.",
      },
    ],
    postCondition: "Detail tugas terlihat pada modal.",
  },
  {
    kode: "UC-17",
    slug: "uc17_mengubah_tugas",
    nama: "Mengubah Tugas",
    aktor: "Pengguna",
    deskripsi: "Pengguna mengubah data tugas (judul, deskripsi, prioritas, tenggat).",
    preCondition: "Pengguna telah login dan tugas milik pengguna.",
    normal: [
      { side: "aktor", text: "Membuka detail tugas." },
      {
        side: "aktor",
        text: "Mengubah data pada Form Manajemen Tugas dan menekan Simpan.",
      },
      { side: "sistem", text: "Memvalidasi data dan kepemilikan tugas." },
      {
        side: "sistem",
        text: "Menghitung ulang prioritas efektif bila tenggat atau prioritas berubah.",
      },
      { side: "sistem", text: "Memperbarui data tugas pada basis data." },
      { side: "sistem", text: "Mencatat aktivitas TASK_UPDATED pada tabel activities." },
      { side: "sistem", text: "Memperbarui kartu tugas pada Kanban Board." },
    ],
    alt: [
      {
        code: "3.a",
        text: "Data tidak valid — sistem menampilkan pesan kesalahan validasi.",
      },
      {
        code: "3.b",
        text: "Tugas bukan milik pengguna — sistem menolak dengan pesan Forbidden.",
      },
    ],
    postCondition: "Data tugas diperbarui pada basis data dan tampilan.",
  },
  {
    kode: "UC-18",
    slug: "uc18_menghapus_tugas",
    nama: "Menghapus Tugas",
    aktor: "Pengguna",
    deskripsi: "Pengguna menghapus tugas dari Kanban Board.",
    preCondition: "Pengguna telah login dan tugas milik pengguna.",
    normal: [
      { side: "aktor", text: "Membuka detail tugas." },
      { side: "aktor", text: "Menekan tombol Hapus dan mengonfirmasi." },
      { side: "sistem", text: "Memvalidasi kepemilikan tugas." },
      {
        side: "sistem",
        text: "Menghapus tugas dan merapatkan posisi tugas lain di kolom.",
      },
      { side: "sistem", text: "Mencatat aktivitas TASK_DELETED." },
      { side: "sistem", text: "Menghapus kartu tugas dari Kanban Board." },
    ],
    alt: [
      {
        code: "3.a",
        text: "Tugas bukan milik pengguna — sistem menolak dengan pesan Forbidden.",
      },
    ],
    postCondition: "Tugas terhapus permanen dari basis data.",
  },
  {
    kode: "UC-19",
    slug: "uc19_memindahkan_antar_kolom",
    nama: "Memindahkan Antar Kolom",
    aktor: "Pengguna",
    deskripsi:
      "Pengguna memindahkan tugas dari satu kolom ke kolom lain pada Board yang sama melalui drag and drop.",
    preCondition: "Pengguna telah login dan tugas milik pengguna.",
    normal: [
      { side: "aktor", text: "Menarik kartu tugas dari kolom asal." },
      { side: "aktor", text: "Melepas kartu di kolom lain pada posisi tertentu." },
      { side: "sistem", text: "Memvalidasi kepemilikan tugas dan kolom tujuan." },
      { side: "sistem", text: "Merapatkan urutan tugas di kolom asal." },
      {
        side: "sistem",
        text: "Menyiapkan ruang dan menyisipkan tugas pada kolom tujuan.",
      },
      { side: "sistem", text: "Mencatat aktivitas TASK_MOVED pada tabel activities." },
      { side: "sistem", text: "Memperbarui tampilan kolom asal dan tujuan." },
    ],
    alt: [
      {
        code: "3.a",
        text: "Kolom tujuan berada pada Board lain — sistem menolak dengan pesan Cannot move task to a column on another board.",
      },
      {
        code: "3.b",
        text: "Kolom tujuan tidak ditemukan — sistem menolak dengan pesan Column not found.",
      },
      {
        code: "3.c",
        text: "Tugas bukan milik pengguna — sistem menolak dengan pesan Forbidden.",
      },
    ],
    postCondition: "Tugas berpindah ke kolom tujuan dan aktivitas tercatat.",
  },
  {
    kode: "UC-20",
    slug: "uc20_mengurutkan_ulang_tugas",
    nama: "Mengurutkan Ulang Tugas",
    aktor: "Pengguna",
    deskripsi:
      "Pengguna mengubah urutan tugas dalam kolom yang sama melalui drag and drop.",
    preCondition: "Pengguna telah login dan tugas milik pengguna.",
    normal: [
      { side: "aktor", text: "Menarik kartu tugas dalam kolom yang sama." },
      { side: "aktor", text: "Melepas kartu pada posisi baru." },
      { side: "sistem", text: "Menggeser posisi tugas lain untuk memberi ruang." },
      { side: "sistem", text: "Memperbarui posisi tugas pada basis data." },
      { side: "sistem", text: "Mencatat aktivitas TASK_REORDERED pada tabel activities." },
    ],
    alt: [
      {
        code: "2.a",
        text: "Posisi baru sama dengan posisi lama — sistem mengabaikan operasi tanpa perubahan dan tanpa aktivitas baru.",
      },
    ],
    postCondition: "Urutan tugas dalam kolom diperbarui.",
  },
  {
    kode: "UC-21",
    slug: "uc21_memantau_status_tugas",
    nama: "Memantau Status Tugas",
    aktor: "Pengguna",
    deskripsi:
      "Pengguna memantau posisi dan status tugas melalui tampilan Kanban Board.",
    preCondition: "Pengguna telah login dan memiliki minimal satu tugas.",
    normal: [
      { side: "aktor", text: "Membuka halaman Kanban Board." },
      { side: "sistem", text: "Menampilkan seluruh kolom dan kartu tugas." },
      { side: "aktor", text: "Melihat posisi tugas di kolom Todo, Doing, atau Done." },
    ],
    alt: [],
    postCondition: "Pengguna memahami status pengerjaan tiap tugas.",
  },
  {
    kode: "UC-22",
    slug: "uc22_dashboard",
    nama: "Dashboard",
    aktor: "Pengguna",
    deskripsi: "Pengguna melihat ringkasan produktivitas pada halaman Dashboard.",
    preCondition: "Pengguna telah login.",
    normal: [
      { side: "aktor", text: "Membuka halaman Dashboard." },
      {
        side: "sistem",
        text: "Mengambil statistik agregat pengguna dan daftar Board terbaru.",
      },
      {
        side: "sistem",
        text: "Menampilkan sapaan, kartu statistik, grafik tren dan distribusi status, serta daftar Board terbaru.",
      },
    ],
    alt: [],
    postCondition: "Ringkasan produktivitas terlihat pada halaman Dashboard.",
  },
  {
    kode: "UC-23",
    slug: "uc23_analitik",
    nama: "Analitik",
    aktor: "Pengguna",
    deskripsi:
      "Pengguna melihat analitik produktivitas dengan pemfilteran per-Board dan rentang waktu.",
    preCondition: "Pengguna telah login.",
    normal: [
      { side: "aktor", text: "Membuka halaman Analytics." },
      { side: "aktor", text: "Memilih Board dan rentang waktu (7, 14, atau 30 hari)." },
      { side: "sistem", text: "Mengambil data analitik sesuai filter." },
      {
        side: "sistem",
        text: "Menampilkan kartu statistik dan grafik tren serta distribusi status.",
      },
    ],
    alt: [],
    postCondition: "Data analitik sesuai filter terlihat pada halaman Analytics.",
  },
  {
    kode: "UC-24",
    slug: "uc24_riwayat_aktivitas",
    nama: "Riwayat Aktivitas",
    aktor: "Pengguna",
    deskripsi:
      "Pengguna melihat riwayat aktivitas pekerjaannya pada sistem berupa garis waktu dan insight.",
    preCondition: "Pengguna telah login.",
    normal: [
      { side: "aktor", text: "Membuka halaman Activities." },
      { side: "sistem", text: "Mengambil daftar aktivitas terurut terbaru." },
      {
        side: "sistem",
        text: "Menampilkan kartu insight, filter, garis waktu, heatmap 8 minggu, distribusi aksi, dan distribusi per-Board.",
      },
    ],
    alt: [
      {
        code: "2.a",
        text: "Pengguna belum melakukan aktivitas — sistem menampilkan empty state.",
      },
    ],
    postCondition: "Riwayat aktivitas terlihat pada halaman Activities.",
  },
  {
    kode: "UC-25",
    slug: "uc25_memperbarui_profil",
    nama: "Memperbarui Profil",
    aktor: "Pengguna",
    deskripsi: "Pengguna mengubah data profilnya (nama).",
    preCondition: "Pengguna telah login.",
    normal: [
      { side: "aktor", text: "Membuka halaman Profile." },
      { side: "aktor", text: "Mengubah nama pada Form Profil." },
      { side: "aktor", text: "Menekan tombol Simpan." },
      { side: "sistem", text: "Memvalidasi data profil." },
      { side: "sistem", text: "Memperbarui nama pengguna pada basis data." },
    ],
    alt: [
      { code: "4.a", text: "Data tidak valid — sistem menampilkan pesan kesalahan." },
    ],
    postCondition: "Data profil pengguna diperbarui pada basis data.",
  },
  {
    kode: "UC-26",
    slug: "uc26_mengubah_kata_sandi",
    nama: "Mengubah Kata Sandi",
    aktor: "Pengguna",
    deskripsi: "Pengguna mengubah kata sandi akunnya.",
    exception:
      "Akun yang didaftarkan melalui Google (provider='google') tidak dapat mengubah kata sandi karena tidak memiliki kata sandi lokal.",
    preCondition:
      "Pengguna telah login dengan akun yang didaftarkan melalui jalur email.",
    normal: [
      { side: "aktor", text: "Membuka halaman Profile." },
      {
        side: "aktor",
        text: "Mengisi kata sandi lama dan kata sandi baru pada Form Ganti Kata Sandi.",
      },
      { side: "aktor", text: "Menekan tombol Simpan." },
      { side: "sistem", text: "Memvalidasi kata sandi lama menggunakan bcrypt." },
      { side: "sistem", text: "Mengamankan kata sandi baru dengan bcrypt dan menyimpannya." },
    ],
    alt: [
      { code: "4.a", text: "Kata sandi lama salah — sistem menampilkan pesan kesalahan." },
      {
        code: "4.b",
        text: "Akun terdaftar melalui Google — sistem menolak dengan pesan bahwa akun Google tidak dapat mengubah kata sandi.",
      },
    ],
    postCondition: "Kata sandi pengguna diperbarui pada basis data.",
  },
];
