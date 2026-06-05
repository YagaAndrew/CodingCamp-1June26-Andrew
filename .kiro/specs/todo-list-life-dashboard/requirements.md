# Requirements Document

## Introduction

**To Do List Life Dashboard** adalah aplikasi web mandiri (*standalone*) berbasis browser yang membantu pengguna mengelola aktivitas harian mereka dalam satu halaman yang bersih dan intuitif. Aplikasi ini menampilkan salam personal berdasarkan waktu hari, timer fokus (Pomodoro), daftar tugas interaktif, dan tautan cepat ke situs favorit.

Seluruh data disimpan di sisi klien menggunakan browser Local Storage API, tanpa memerlukan server atau database eksternal. Aplikasi dibangun dengan HTML, CSS murni, dan Vanilla JavaScript tanpa framework sehingga ringan, cepat, dan mudah dijalankan langsung dari browser maupun sebagai browser extension.

---

## Glossary

- **Dashboard**: Halaman utama tunggal yang menampilkan semua fitur aplikasi.
- **Timer**: Komponen penghitung mundur waktu dengan durasi 25 menit.
- **Tugas**: Satu item pekerjaan yang dapat ditambah, diedit, ditandai selesai, atau dihapus.
- **Tautan_Cepat**: Entri berisi judul dan URL yang membuka situs web favorit pada tab baru.
- **Local_Storage**: API penyimpanan browser untuk menyimpan data secara persisten di sisi klien.
- **Mode_Tampilan**: Pilihan antara tampilan terang (light mode) dan gelap (dark mode).
- **Nama_Pengguna**: Nama yang dimasukkan pengguna dan ditampilkan pada salam personal.
- **Salam**: Pesan waktu-hari (pagi/siang/sore/malam) yang ditampilkan bersama nama pengguna.
- **Sistem**: Keseluruhan aplikasi To Do List Life Dashboard.
- **Antarmuka**: Bagian tampilan visual yang berinteraksi langsung dengan pengguna.

---

## Requirements

### Requirement 1: Salam Personal (Greeting)

**User Story:** Sebagai pengguna, saya ingin melihat salam berdasarkan waktu hari beserta nama saya, agar saya merasa disambut secara personal setiap kali membuka dashboard.

#### Acceptance Criteria

1. WHEN halaman dimuat, THE Sistem SHALL menampilkan waktu saat ini dalam format HH:MM:SS dan tanggal dalam format DD/MM/YYYY, diperbarui setiap detik menggunakan setInterval.
2. WHEN waktu saat ini berada antara pukul 05:00:00 dan 11:59:59, THE Sistem SHALL menampilkan salam "Selamat Pagi".
3. WHEN waktu saat ini berada antara pukul 12:00:00 dan 14:59:59, THE Sistem SHALL menampilkan salam "Selamat Siang".
4. WHEN waktu saat ini berada antara pukul 15:00:00 dan 17:59:59, THE Sistem SHALL menampilkan salam "Selamat Sore".
5. WHEN waktu saat ini berada antara pukul 18:00:00 dan 23:59:59, THE Sistem SHALL menampilkan salam "Selamat Malam".
6. WHEN waktu saat ini berada antara pukul 00:00:00 dan 04:59:59, THE Sistem SHALL menampilkan salam "Selamat Malam".
7. WHEN pengguna memasukkan nama (maksimal 50 karakter) melalui antarmuka dan menekan tombol simpan, THE Sistem SHALL menyimpan nama tersebut ke Local_Storage dengan key userName.
8. WHEN Nama_Pengguna berhasil disimpan ke Local_Storage, THE Sistem SHALL segera menampilkan nama tersebut pada teks salam.
9. WHEN halaman dimuat ulang, THE Sistem SHALL membaca nilai dari Local_Storage key userName dan menampilkannya pada salam tanpa meminta input ulang.
10. IF Local_Storage key userName tidak ditemukan atau bernilai kosong saat halaman dimuat, THEN THE Sistem SHALL menampilkan teks placeholder "Nama Kamu" pada salam.

---

### Requirement 2: Timer Fokus (Focus Timer)

**User Story:** Sebagai pengguna, saya ingin menggunakan timer 25 menit untuk sesi fokus bekerja, agar saya dapat mengelola waktu dengan teknik Pomodoro.

#### Acceptance Criteria

1. THE Timer SHALL menampilkan hitungan mundur dengan format MM:SS, dimulai dari 25:00 saat halaman pertama kali dimuat.
2. WHEN pengguna menekan tombol "Start" dan Timer tidak sedang berjalan, THE Timer SHALL memulai hitungan mundur satu detik per detik menggunakan setInterval.
3. WHEN pengguna menekan tombol "Stop" selama Timer sedang berjalan, THE Timer SHALL menghentikan setInterval dan mempertahankan sisa waktu yang ditampilkan.
4. WHEN pengguna menekan tombol "Reset", THE Timer SHALL membatalkan setInterval yang aktif (jika ada) dan mengembalikan tampilan ke 25:00.
5. WHEN hitungan mundur Timer mencapai 00:00, THE Timer SHALL menghentikan setInterval dan menampilkan notifikasi visual yang jelas bahwa sesi 25 menit telah selesai.
6. WHILE Timer sedang berjalan, THE Antarmuka SHALL menonaktifkan tombol "Start" agar tidak dapat ditekan kembali.
7. WHILE Timer sedang berhenti atau belum dimulai, THE Antarmuka SHALL menonaktifkan tombol "Stop" agar tidak dapat ditekan kembali.
8. WHEN Timer selesai mencapai 00:00, THE Antarmuka SHALL menonaktifkan tombol "Stop" dan mengaktifkan kembali tombol "Start" untuk memungkinkan sesi baru dimulai setelah Reset.

---

### Requirement 3: Daftar Tugas (To-Do List)

**User Story:** Sebagai pengguna, saya ingin mengelola daftar tugas harian saya, agar saya dapat melacak apa yang perlu dan sudah diselesaikan.

#### Acceptance Criteria

1. WHEN pengguna memasukkan teks Tugas (non-kosong dan bukan hanya spasi) dan menekan tombol "Tambah" atau tombol Enter, THE Sistem SHALL menambahkan Tugas baru ke daftar dengan status belum selesai.
2. IF pengguna menekan tombol "Tambah" atau Enter dengan kolom input kosong atau hanya berisi spasi, THEN THE Sistem SHALL tidak menambahkan Tugas dan menampilkan pesan validasi kepada pengguna.
3. WHEN pengguna menekan tombol centang pada sebuah Tugas yang belum selesai, THE Sistem SHALL menandai Tugas tersebut sebagai selesai dan memberikan tampilan visual teks dicoret (strikethrough).
4. WHEN pengguna menekan tombol centang pada Tugas yang sudah selesai, THE Sistem SHALL mengembalikan status Tugas ke belum selesai dan menghapus tampilan teks dicoret.
5. WHEN pengguna menekan tombol "Edit" pada sebuah Tugas, THE Sistem SHALL mengaktifkan mode edit pada Tugas tersebut sehingga teks dapat diubah secara langsung.
6. WHEN pengguna menekan tombol "Simpan" atau Enter dalam mode edit dengan teks non-kosong dan bukan hanya spasi, THE Sistem SHALL memperbarui teks Tugas dengan nilai yang baru.
7. WHEN pengguna menekan tombol "Batal" dalam mode edit, THE Sistem SHALL menutup mode edit dan mengembalikan tampilan ke teks Tugas semula tanpa menyimpan perubahan.
8. IF pengguna menekan tombol "Simpan" atau Enter dalam mode edit dengan teks kosong atau hanya berisi spasi, THEN THE Sistem SHALL tidak menyimpan perubahan dan menampilkan pesan validasi.
9. WHEN pengguna menekan tombol "Hapus" pada sebuah Tugas, THE Sistem SHALL menghapus Tugas tersebut dari daftar.
10. WHEN daftar Tugas mengalami perubahan (tambah, edit, hapus, atau ubah status), THE Sistem SHALL menyimpan seluruh daftar Tugas ke Local_Storage secara otomatis.
11. IF operasi penyimpanan ke Local_Storage gagal, THEN THE Sistem SHALL menampilkan pesan kesalahan kepada pengguna.
12. WHEN halaman dimuat ulang, THE Sistem SHALL memuat daftar Tugas dari Local_Storage dan menampilkannya kembali.
13. WHEN pengguna memilih opsi "Urutkan berdasarkan status", THE Sistem SHALL menampilkan Tugas belum selesai terlebih dahulu, diikuti Tugas yang sudah selesai, tanpa mengubah data yang tersimpan di Local_Storage.

---

### Requirement 4: Tautan Cepat (Quick Links)

**User Story:** Sebagai pengguna, saya ingin menyimpan dan mengakses tautan ke situs web favorit saya, agar saya dapat membukanya dengan satu klik langsung dari dashboard.

#### Acceptance Criteria

1. WHEN pengguna memasukkan judul (maksimal 50 karakter) dan URL (maksimal 2048 karakter) Tautan_Cepat lalu menekan tombol "Tambah Tautan", THE Sistem SHALL menambahkan Tautan_Cepat baru ke daftar.
2. IF pengguna mencoba menambahkan Tautan_Cepat dengan kolom judul kosong, THEN THE Sistem SHALL tidak menyimpan Tautan_Cepat dan menampilkan pesan validasi yang menyebutkan kolom "Judul" yang kosong.
3. IF pengguna mencoba menambahkan Tautan_Cepat dengan kolom URL kosong, THEN THE Sistem SHALL tidak menyimpan Tautan_Cepat dan menampilkan pesan validasi yang menyebutkan kolom "URL" yang kosong.
4. IF pengguna memasukkan URL yang tidak diawali dengan "http://" atau "https://", THEN THE Sistem SHALL menambahkan awalan "https://" secara otomatis sebelum menyimpan.
5. WHEN pengguna mengklik sebuah Tautan_Cepat, THE Sistem SHALL membuka URL tersebut di tab browser baru.
6. WHEN pengguna menekan tombol "Hapus" pada sebuah Tautan_Cepat, THE Sistem SHALL menghapus Tautan_Cepat tersebut dari daftar.
7. WHEN daftar Tautan_Cepat mengalami perubahan (tambah atau hapus), THE Sistem SHALL menyimpan seluruh daftar Tautan_Cepat ke Local_Storage secara otomatis.
8. IF jumlah Tautan_Cepat yang tersimpan telah mencapai 20 entri, THEN THE Sistem SHALL menonaktifkan tombol "Tambah Tautan" dan menampilkan pesan informasi bahwa batas maksimum telah tercapai.
9. IF operasi penyimpanan ke Local_Storage gagal, THEN THE Sistem SHALL menampilkan pesan kesalahan kepada pengguna.
10. WHEN halaman dimuat ulang, THE Sistem SHALL memuat daftar Tautan_Cepat dari Local_Storage dan menampilkannya kembali.

---

### Requirement 5: Toggle Mode Tampilan (Light / Dark Mode)

**User Story:** Sebagai pengguna, saya ingin dapat beralih antara tampilan terang dan gelap, agar saya dapat menyesuaikan tampilan dashboard dengan preferensi atau kondisi pencahayaan.

#### Acceptance Criteria

1. THE Antarmuka SHALL menampilkan tombol toggle yang terlihat jelas (dengan ikon atau label "Light"/"Dark") untuk beralih antara light mode dan dark mode.
2. WHEN pengguna menekan tombol toggle, THE Antarmuka SHALL menerapkan kelas CSS yang sesuai ke elemen body sehingga seluruh elemen halaman berubah tampilan.
3. WHEN pengguna menekan tombol toggle, THE Sistem SHALL menyimpan preferensi Mode_Tampilan ke Local_Storage dengan key theme (nilai: "light" atau "dark").
4. WHEN halaman dimuat ulang, THE Sistem SHALL membaca nilai dari Local_Storage key theme dan menerapkan Mode_Tampilan yang tersimpan secara otomatis sebelum merender konten.
5. IF Local_Storage key theme tidak ditemukan saat halaman dimuat, THEN THE Sistem SHALL menerapkan light mode sebagai tampilan default.

---

### Requirement 6: Kinerja dan Kompatibilitas

**User Story:** Sebagai pengguna, saya ingin aplikasi berjalan dengan cepat dan responsif di berbagai browser modern, agar pengalaman menggunakan dashboard terasa mulus.

#### Acceptance Criteria

1. THE Sistem SHALL memuat semua aset (HTML, CSS, JavaScript) dan merender Antarmuka awal dalam waktu kurang dari 2 detik pada koneksi jaringan lokal.
2. WHEN pengguna berinteraksi dengan elemen Antarmuka (klik, ketik, toggle), THE Antarmuka SHALL memperbarui tampilan dalam waktu kurang dari 100 milidetik.
3. THE Sistem SHALL berfungsi dengan benar pada browser Chrome, Firefox, Edge, dan Safari versi terkini.
4. THE Sistem SHALL dapat dijalankan sebagai standalone web app dengan membuka file index.html langsung di browser tanpa memerlukan server web.

---

### Requirement 7: Struktur dan Pemeliharaan Kode

**User Story:** Sebagai pengembang, saya ingin kode aplikasi diorganisir dalam struktur folder yang terpisah, agar mudah dibaca, dipelihara, dan dikembangkan lebih lanjut.

#### Acceptance Criteria

1. THE Sistem SHALL menggunakan file index.html di folder root sebagai titik masuk aplikasi.
2. THE Sistem SHALL menempatkan semua file CSS di dalam folder css/.
3. THE Sistem SHALL menempatkan semua file JavaScript di dalam folder js/.
4. THE Sistem SHALL dibangun hanya menggunakan HTML, CSS murni, dan Vanilla JavaScript tanpa ketergantungan pada framework atau library eksternal.
5. THE Sistem SHALL menyimpan semua data pengguna (Tugas, Tautan_Cepat, Nama_Pengguna, preferensi Mode_Tampilan) secara eksklusif di Local_Storage browser tanpa melakukan komunikasi jaringan ke server eksternal.
