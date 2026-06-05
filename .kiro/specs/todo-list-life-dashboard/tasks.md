# Implementation Plan: To Do List Life Dashboard

## Overview

Implementasi aplikasi web mandiri satu halaman menggunakan HTML, CSS murni, dan Vanilla JavaScript. Seluruh data disimpan di Local Storage browser. JavaScript diorganisasi dalam modul-modul terpisah sesuai domain fitur, tanpa build tool atau framework eksternal.

## Tasks

- [x] 1. Siapkan struktur proyek dan fondasi HTML
  - Buat file `index.html` di folder root dengan struktur halaman lengkap (section greeting, timer, todo list, quick links)
  - Buat folder `css/` dan `js/` sesuai persyaratan struktur kode
  - Buat file `css/style.css` dengan variabel CSS, layout grid/flexbox, dan komponen dasar
  - Buat file `css/themes.css` dengan kelas `.dark` dan override warna untuk dark mode
  - Buat file `js/app.js` sebagai entry point dengan `DOMContentLoaded` handler
  - _Requirements: 7.1, 7.2, 7.3, 7.4_

- [x] 2. Implementasi storage abstraction (`storage.js`)
  - [x] 2.1 Implementasi fungsi `storageGet(key)` dan `storageSet(key, value)`
    - Tulis fungsi `storageGet` yang membaca dari Local Storage dan mengembalikan `null` jika key tidak ada atau parse gagal
    - Tulis fungsi `storageSet` yang menyimpan nilai ke Local Storage dengan `JSON.stringify` dan membungkus operasi dalam `try/catch`
    - Implementasi error toast `<div id="error-toast">` yang muncul sementara 3 detik untuk menampilkan error ke pengguna
    - _Requirements: 3.10, 3.11, 3.12, 4.7, 4.9, 4.10, 7.5_

 

- [x] 3. Implementasi modul tema (`theme.js`)
  - [x] 3.1 Implementasi fungsi `initTheme()`, `toggleTheme()`, dan `applyTheme(theme)`
    - Tulis `applyTheme(theme)` yang menambah/menghapus kelas CSS pada `body` dan memperbarui label tombol toggle
    - Tulis `initTheme()` yang membaca nilai dari Local Storage key `theme` saat halaman dimuat; terapkan `"light"` sebagai default jika key tidak ditemukan
    - Tulis `toggleTheme()` yang beralih antara `"light"` dan `"dark"`, menyimpan preferensi ke Local Storage, dan memanggil `applyTheme`
    - Sambungkan event listener tombol toggle ke `toggleTheme()` di `app.js`
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

  

- [x] 4. Implementasi modul salam dan jam (`greeting.js`)
  - [x] 4.1 Implementasi pure functions `getGreetingText(hour)`, `formatTime(date)`, dan `formatDate(date)`
    - Tulis `getGreetingText(hour)` yang memetakan jam 0–4 & 18–23 → "Selamat Malam", 5–11 → "Selamat Pagi", 12–14 → "Selamat Siang", 15–17 → "Selamat Sore"
    - Tulis `formatTime(date)` yang menghasilkan string `"HH:MM:SS"` dengan dua digit per komponen
    - Tulis `formatDate(date)` yang menghasilkan string `"DD/MM/YYYY"`
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6_

  

  - [x] 4.4 Implementasi `initGreeting()` dan `saveUserName(name)`
    - Tulis `initGreeting()` yang memuat nama dari Local Storage key `userName`, memulai `setInterval` 1 detik untuk memperbarui jam, tanggal, dan salam
    - Tulis `saveUserName(name)` yang menyimpan nama ke Local Storage dan segera memperbarui tampilan salam; tampilkan "Nama Kamu" jika nama kosong
    - Sambungkan event listener tombol simpan nama ke `saveUserName` di `app.js`
    - _Requirements: 1.7, 1.8, 1.9, 1.10_

- [ ] 5. Checkpoint — Pastikan semua test lulus
  - Pastikan semua test lulus, tanyakan kepada pengguna jika ada pertanyaan.

- [x] 6. Implementasi modul timer (`timer.js`)
  - [x] 6.1 Implementasi pure function `formatTimerDisplay(totalSeconds)`
    - Tulis `formatTimerDisplay(totalSeconds)` yang mengonversi total detik menjadi string `"MM:SS"` dengan dua digit per komponen
    - _Requirements: 2.1_

  

  - [x] 6.3 Implementasi `initTimer()`, `startTimer()`, `stopTimer()`, dan `resetTimer()`
    - Tulis state internal `intervalId` dan `remainingSeconds = 1500`
    - Tulis `startTimer()` yang memulai countdown hanya jika `intervalId === null` dan `remainingSeconds > 0`; disable tombol Start, enable tombol Stop
    - Tulis `stopTimer()` yang menghentikan interval; enable tombol Start, disable tombol Stop
    - Tulis `resetTimer()` yang selalu memanggil `clearInterval(intervalId)` sebelum reset ke 25:00
    - Tulis `initTimer()` yang menginisialisasi tampilan dan state tombol
    - Ketika countdown mencapai `00:00`, hentikan interval dan tampilkan notifikasi visual sesi selesai; disable Stop, enable Start
    - Sambungkan event listener tombol Start/Stop/Reset ke fungsi timer di `app.js`
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8_

  
- [x] 7. Implementasi modul daftar tugas (`todo.js`)
  - [x] 7.1 Implementasi pure function `isValidText(text)` dan data model Task
    - Tulis `isValidText(text)` yang mengembalikan `false` untuk string kosong atau yang hanya berisi spasi
    - Definisikan struktur data Task dengan `id` (crypto.randomUUID()), `text`, `completed`, dan `createdAt`
    - _Requirements: 3.1, 3.2_

  

  - [x] 7.4 Implementasi `addTask(text)` dengan validasi dan penyimpanan
    - Tulis `addTask(text)` yang memvalidasi input dengan `isValidText`, membuat Task baru, menambahkannya ke array `tasks[]`, memanggil `persistTasks()`, dan me-render ulang daftar
    - Tampilkan pesan validasi "Tugas tidak boleh kosong." jika input invalid
    - _Requirements: 3.1, 3.2_

  

  - [x] 7.6 Implementasi `toggleTask(id)`, `deleteTask(id)`, dan `persistTasks()`
    - Tulis `toggleTask(id)` yang membalik nilai `completed` pada tugas dengan id yang cocok, menyimpan ke storage, dan me-render ulang
    - Tulis `deleteTask(id)` yang menghapus tugas dari array `tasks[]`, menyimpan ke storage, dan me-render ulang
    - Tulis `persistTasks()` yang menyimpan `tasks[]` ke Local Storage dengan `storageSet` dan menangani error
    - _Requirements: 3.3, 3.4, 3.9, 3.10, 3.11_

  - [x] 7.7 Implementasi mode edit: `editTask(id)`, `saveTaskEdit(id, newText)`, `cancelTaskEdit(id)`
    - Tulis `editTask(id)` yang mengaktifkan mode edit pada tugas yang sesuai di DOM
    - Tulis `saveTaskEdit(id, newText)` yang memvalidasi teks baru, memperbarui `tasks[]`, menyimpan ke storage; tampilkan "Teks tugas tidak boleh kosong." jika invalid
    - Tulis `cancelTaskEdit(id)` yang menutup mode edit dan mengembalikan tampilan semula tanpa menyimpan
    - _Requirements: 3.5, 3.6, 3.7, 3.8_

  - [x] 7.8 Implementasi `renderTasks(taskList)`, `sortTasksByStatus()`, dan `initTodo()`
    - Tulis `renderTasks(taskList)` yang merender ulang seluruh daftar tugas ke DOM menggunakan event delegation pada elemen induk
    - Tulis `sortTasksByStatus()` yang mengurutkan tampilan (belum selesai dulu, lalu selesai) tanpa mengubah data di Local Storage
    - Tulis `initTodo()` yang memuat `tasks[]` dari storage dan me-render daftar; sambungkan tombol "Tambah" dan opsi sort
    - _Requirements: 3.1, 3.12, 3.13_

  

- [ ] 8. Checkpoint — Pastikan semua test lulus
  - Pastikan semua test lulus, tanyakan kepada pengguna jika ada pertanyaan.

- [x] 9. Implementasi modul tautan cepat (`quicklinks.js`)
  - [x] 9.1 Implementasi pure functions `normalizeUrl(url)` dan `hasValidScheme(url)`
    - Tulis `hasValidScheme(url)` yang mengembalikan `true` jika URL diawali `http://` atau `https://`
    - Tulis `normalizeUrl(url)` yang menambahkan `"https://"` di depan jika URL tidak memiliki skema yang valid; jika sudah ada skema, kembalikan tanpa perubahan
    - _Requirements: 4.4_

  

  - [x] 9.3 Implementasi `addLink(title, url)` dengan validasi dan batas maksimum
    - Tulis `addLink(title, url)` yang memvalidasi judul non-kosong (tampilkan "Kolom Judul tidak boleh kosong.") dan URL non-kosong (tampilkan "Kolom URL tidak boleh kosong.")
    - Panggil `normalizeUrl` sebelum menyimpan
    - Cek batas 20 entri; jika tercapai, tampilkan "Batas maksimum 20 tautan telah tercapai." dan nonaktifkan tombol "Tambah Tautan"
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.8_

  - [x] 9.5 Implementasi `deleteLink(id)`, `renderLinks(linkList)`, `persistLinks()`, dan `initQuickLinks()`
    - Tulis `deleteLink(id)` yang menghapus tautan dari `links[]`, menyimpan ke storage, dan me-render ulang; aktifkan kembali tombol "Tambah Tautan" jika jumlah < 20
    - Tulis `renderLinks(linkList)` yang merender daftar tautan ke DOM; setiap tautan membuka URL di tab baru (`target="_blank"`) menggunakan event delegation
    - Tulis `persistLinks()` yang menyimpan `links[]` ke Local Storage dan menangani error
    - Tulis `initQuickLinks()` yang memuat `links[]` dari storage dan me-render daftar; sambungkan tombol "Tambah Tautan"
    - _Requirements: 4.5, 4.6, 4.7, 4.9, 4.10_

- [x] 10. Integrasi akhir dan pengkabelan (`app.js`)
  - [x] 10.1 Sambungkan semua modul di `app.js` dan verifikasi aliran data end-to-end
    - Pastikan urutan inisialisasi di `DOMContentLoaded`: `initTheme()` → `initGreeting()` → `initTimer()` → `initTodo()` → `initQuickLinks()`
    - Pastikan semua event listener terdaftar dengan benar dan tidak ada modul yang saling bergantung secara sirkular
    - Verifikasi bahwa perubahan state selalu disinkronkan ke Local Storage (single source of truth)
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 7.1, 7.2, 7.3, 7.4, 7.5_

  

- [ ] 11. Checkpoint akhir — Pastikan semua test lulus
  - Pastikan semua test lulus, tanyakan kepada pengguna jika ada pertanyaan.

## Notes

- Task yang ditandai `*` bersifat opsional dan dapat dilewati untuk MVP yang lebih cepat
- Setiap task mereferensikan persyaratan spesifik untuk keterlacakan (traceability)
- Library property-based testing yang digunakan: **fast-check** (dapat dijalankan dengan Node.js atau via CDN di browser)
- Setiap property test harus menggunakan minimum 100 iterasi
- Tag format setiap test: `// Feature: todo-list-life-dashboard, Property {N}: {judul properti}`
- Checkpoints memastikan validasi inkremental selama implementasi
- Semua operasi Local Storage harus dibungkus `try/catch` untuk graceful degradation

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["2.1"] },
    { "id": 1, "tasks": ["3.1", "4.1", "6.1", "7.1", "9.1"] },
    { "id": 2, "tasks": ["2.2", "2.3", "2.4", "3.2", "4.2", "4.3", "6.2", "7.2", "7.3", "9.2"] },
    { "id": 3, "tasks": ["4.4", "6.3", "7.4", "9.3"] },
    { "id": 4, "tasks": ["6.4", "7.5", "7.6", "9.4"] },
    { "id": 5, "tasks": ["7.7", "7.8", "9.5"] },
    { "id": 6, "tasks": ["7.9", "10.1"] },
    { "id": 7, "tasks": ["10.2"] }
  ]
}
```
