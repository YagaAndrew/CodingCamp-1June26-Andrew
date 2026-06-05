# Design Document

## To Do List Life Dashboard

---

## Overview

To Do List Life Dashboard adalah aplikasi web mandiri (*standalone*) satu halaman yang berjalan seluruhnya di browser tanpa server atau framework. Aplikasi dibangun dengan HTML, CSS murni, dan Vanilla JavaScript, menggunakan Local Storage API browser sebagai satu-satunya mekanisme persistensi.

Tujuan desain utama:
- **Ringan dan cepat** – tidak ada dependensi eksternal, tidak ada permintaan jaringan.
- **Tahan-lama** – semua data pengguna (tugas, tautan, nama, tema) bertahan di Local Storage.
- **Modular** – JavaScript dipisah per domain fitur agar mudah dipelihara.
- **Kompatibel** – berjalan di Chrome, Firefox, Edge, dan Safari terkini.

---

## Architecture

Aplikasi mengikuti arsitektur **Module Pattern** murni di sisi klien. Tidak ada build step; seluruh file dimuat langsung oleh browser via `<script>` tags.

```
index.html
├── css/
│   ├── style.css          # variabel CSS, layout, komponen umum
│   └── themes.css         # class .dark dan override warna
└── js/
    ├── storage.js         # abstraksi baca/tulis Local Storage
    ├── greeting.js        # logika salam & jam
    ├── timer.js           # Pomodoro timer
    ├── todo.js            # CRUD tugas & sorting
    ├── quicklinks.js      # CRUD tautan cepat
    ├── theme.js           # toggle light/dark mode
    └── app.js             # inisialisasi & orkestrasi modul
```

### Aliran Data

```mermaid
flowchart TD
    Browser[Browser / User]
    LS[(Local Storage)]
    DOM[DOM / UI]

    Browser -->|event: klik, ketik| DOM
    DOM -->|panggil fungsi| JS[JS Modules]
    JS -->|baca/tulis| LS
    JS -->|mutasi DOM| DOM
    LS -->|muat saat init| JS
```

### Prinsip Arsitektur

1. **No framework** – manipulasi DOM langsung dengan `document.querySelector` / `getElementById`.
2. **Event delegation** – daftar tugas dan tautan memakai satu listener di elemen induk.
3. **Single source of truth** – state in-memory (`tasks[]`, `links[]`) selalu disinkronkan ke Local Storage setiap kali berubah.
4. **Graceful degradation** – semua operasi Local Storage dibungkus `try/catch`; kegagalan ditampilkan sebagai pesan error ke pengguna, bukan crash.

---

## Components and Interfaces

### 1. `storage.js` – Storage Abstraction

```js
// Baca nilai dari Local Storage; kembalikan null jika tidak ada / parse gagal
function storageGet(key)

// Tulis nilai ke Local Storage (JSON.stringify); lempar/tangkap error
function storageSet(key, value)
```

**Storage keys:**
| Key | Tipe | Deskripsi |
|---|---|---|
| `userName` | `string` | Nama pengguna |
| `theme` | `"light" \| "dark"` | Preferensi tema |
| `tasks` | `Task[]` (JSON) | Array tugas |
| `quickLinks` | `QuickLink[]` (JSON) | Array tautan cepat |

---

### 2. `greeting.js` – Greeting & Clock

```js
// Inisialisasi: muat nama dari storage, mulai setInterval 1 detik
function initGreeting()

// Hitung salam berdasarkan jam (0-4 → Malam, 5-11 → Pagi, 12-14 → Siang, 15-17 → Sore, 18-23 → Malam)
function getGreetingText(hour)   // pure function, return string

// Format Date menjadi "HH:MM:SS"
function formatTime(date)        // pure function, return string

// Format Date menjadi "DD/MM/YYYY"
function formatDate(date)        // pure function, return string

// Simpan nama pengguna; update tampilan salam
function saveUserName(name)
```

---

### 3. `timer.js` – Focus Timer

```js
// Inisialisasi tampilan timer (25:00) dan button state
function initTimer()

// Mulai countdown; disable tombol Start, enable Stop
function startTimer()

// Stop countdown; enable tombol Start, disable Stop
function stopTimer()

// Reset ke 25:00; hentikan interval jika aktif
function resetTimer()

// Format detik menjadi "MM:SS"
function formatTimerDisplay(totalSeconds)   // pure function, return string
```

**State internal timer (in-memory):**
```js
let intervalId = null;
let remainingSeconds = 1500;   // 25 * 60
```

---

### 4. `todo.js` – To-Do List

```js
// Inisialisasi: muat tasks dari storage, render ke DOM
function initTodo()

// Tambah tugas baru; validasi input; simpan ke storage
function addTask(text)

// Toggle status selesai/belum selesai; simpan ke storage
function toggleTask(id)

// Aktifkan mode edit pada tugas id
function editTask(id)

// Simpan perubahan edit; validasi; simpan ke storage
function saveTaskEdit(id, newText)

// Batalkan mode edit; kembalikan tampilan semula
function cancelTaskEdit(id)

// Hapus tugas; simpan ke storage
function deleteTask(id)

// Urutkan tampilan: belum selesai dulu, lalu selesai (tidak ubah data)
function sortTasksByStatus()

// Render ulang seluruh daftar tugas ke DOM
function renderTasks(taskList)

// Validasi: non-kosong dan bukan hanya spasi
function isValidText(text)   // pure function, return boolean

// Simpan tasks[] ke Local Storage; tangkap error
function persistTasks()
```

---

### 5. `quicklinks.js` – Quick Links

```js
// Inisialisasi: muat links dari storage, render ke DOM
function initQuickLinks()

// Tambah tautan baru; validasi; tambah "https://" jika perlu; simpan
function addLink(title, url)

// Hapus tautan; simpan ke storage
function deleteLink(id)

// Render ulang seluruh daftar tautan ke DOM
function renderLinks(linkList)

// Normalkan URL: tambah "https://" bila tidak diawali http:// atau https://
function normalizeUrl(url)   // pure function, return string

// Cek apakah URL diawali http:// atau https://
function hasValidScheme(url)   // pure function, return boolean

// Simpan links[] ke Local Storage; tangkap error
function persistLinks()
```

---

### 6. `theme.js` – Light / Dark Mode

```js
// Inisialisasi: baca tema dari storage, terapkan ke body
function initTheme()

// Toggle tema; simpan ke storage
function toggleTheme()

// Terapkan kelas CSS ke body dan update label tombol
function applyTheme(theme)   // "light" | "dark"
```

---

### 7. `app.js` – Entry Point

```js
// DOMContentLoaded handler: panggil semua init fungsi
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initGreeting();
    initTimer();
    initTodo();
    initQuickLinks();
});
```

---

## Data Models

### Task

```js
{
    id: string,          // crypto.randomUUID() atau Date.now().toString()
    text: string,        // teks tugas, 1–200 karakter
    completed: boolean,  // false = belum selesai, true = selesai
    createdAt: number    // timestamp Unix (ms)
}
```

### QuickLink

```js
{
    id: string,          // crypto.randomUUID() atau Date.now().toString()
    title: string,       // judul tautan, 1–50 karakter
    url: string,         // URL lengkap (selalu diawali http:// atau https://), maks 2048 karakter
    createdAt: number    // timestamp Unix (ms)
}
```

### Skema Local Storage

```
localStorage.getItem("userName")    → string | null
localStorage.getItem("theme")       → "light" | "dark" | null
localStorage.getItem("tasks")       → JSON string of Task[] | null
localStorage.getItem("quickLinks")  → JSON string of QuickLink[] | null
```

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Salam sesuai jam — `getGreetingText` mengembalikan nilai yang benar

*For any* jam dalam rentang 0–23, fungsi `getGreetingText(hour)` SHALL mengembalikan salah satu dari empat string salam yang valid, dan hasilnya HARUS konsisten dengan rentang jam yang ditentukan (0–4 & 18–23 → "Selamat Malam", 5–11 → "Selamat Pagi", 12–14 → "Selamat Siang", 15–17 → "Selamat Sore").

**Validates: Requirements 1.2, 1.3, 1.4, 1.5, 1.6**

---

### Property 2: Format waktu — round-trip parseable

*For any* objek `Date` yang valid, `formatTime(date)` SHALL menghasilkan string dalam format `HH:MM:SS` (dua digit per komponen) yang dapat di-parse kembali ke nilai jam, menit, dan detik yang sama.

**Validates: Requirements 1.1**

---

### Property 3: Penambahan tugas — invariant panjang daftar

*For any* daftar tugas yang ada dan teks tugas non-kosong (bukan hanya spasi), memanggil `addTask(text)` SHALL meningkatkan panjang daftar tugas tepat sebesar 1.

**Validates: Requirements 3.1**

---

### Property 4: Penolakan tugas kosong — daftar tidak berubah

*For any* string yang terdiri seluruhnya dari spasi (atau string kosong), memanggil `addTask(text)` SHALL menolak penambahan sehingga panjang daftar tugas tetap tidak berubah.

**Validates: Requirements 3.2**

---

### Property 5: Toggle tugas — idempoten dua kali toggle

*For any* tugas dalam daftar, memanggil `toggleTask(id)` dua kali berturut-turut SHALL mengembalikan status `completed` tugas ke nilai semula.

**Validates: Requirements 3.3, 3.4**

---

### Property 6: Persistensi tugas — round-trip Local Storage

*For any* daftar tugas yang valid, menyimpan daftar ke Local Storage lalu membacanya kembali dan mem-parse-nya SHALL menghasilkan daftar yang structurally equivalent (sama id, text, completed, createdAt).

**Validates: Requirements 3.10, 3.12**

---

### Property 7: Sorting tugas — semua tugas tetap ada, urutan benar

*For any* daftar tugas campuran (selesai dan belum selesai), memanggil `sortTasksByStatus()` SHALL menghasilkan tampilan di mana semua tugas yang belum selesai muncul sebelum tugas yang selesai, dan jumlah total tugas yang ditampilkan tetap sama.

**Validates: Requirements 3.13**

---

### Property 8: Normalisasi URL — skema selalu ada

*For any* URL yang tidak diawali `http://` atau `https://`, fungsi `normalizeUrl(url)` SHALL mengembalikan URL yang diawali `https://` dan sisanya identik dengan input.

*For any* URL yang sudah diawali `http://` atau `https://`, fungsi `normalizeUrl(url)` SHALL mengembalikan URL tanpa perubahan.

**Validates: Requirements 4.4**

---

### Property 9: Batas maksimum tautan — tombol dinonaktifkan

*For any* daftar tautan yang telah mencapai 20 entri, mencoba memanggil `addLink(title, url)` SHALL tidak menambahkan entri baru sehingga panjang daftar tetap 20.

**Validates: Requirements 4.8**

---

### Property 10: Persistensi tautan — round-trip Local Storage

*For any* daftar tautan yang valid, menyimpan ke Local Storage lalu membacanya kembali SHALL menghasilkan daftar yang structurally equivalent.

**Validates: Requirements 4.7, 4.10**

---

### Property 11: Format timer — `formatTimerDisplay` akurat

*For any* nilai `totalSeconds` dalam rentang 0–1500 (inklusif), fungsi `formatTimerDisplay(totalSeconds)` SHALL mengembalikan string format `MM:SS` yang merepresentasikan nilai yang sama jika di-parse kembali (menit * 60 + detik === totalSeconds).

**Validates: Requirements 2.1**

---

### Property 12: Tema — round-trip preferensi tersimpan

*For any* nilai tema ("light" atau "dark"), menyimpan preferensi ke Local Storage lalu membacanya kembali SHALL mengembalikan nilai tema yang sama.

**Validates: Requirements 5.3, 5.4**

---

## Error Handling

### Local Storage Errors

Semua operasi `localStorage.setItem` dibungkus `try/catch`:
- **QuotaExceededError** (storage penuh) – tampilkan pesan: *"Gagal menyimpan data: penyimpanan browser penuh."*
- **SecurityError** (mode private/incognito di beberapa browser) – tampilkan pesan: *"Gagal mengakses penyimpanan browser."*
- Pesan error ditampilkan dalam elemen `<div id="error-toast">` yang muncul sementara (3 detik) di bagian bawah layar.

### Input Validation Errors

| Skenario | Pesan yang Ditampilkan |
|---|---|
| Tugas kosong / hanya spasi | "Tugas tidak boleh kosong." |
| Edit tugas jadi kosong / hanya spasi | "Teks tugas tidak boleh kosong." |
| Judul tautan kosong | "Kolom Judul tidak boleh kosong." |
| URL tautan kosong | "Kolom URL tidak boleh kosong." |
| Batas 20 tautan tercapai | "Batas maksimum 20 tautan telah tercapai." |
| Nama pengguna > 50 karakter | Dipotong otomatis di level HTML (`maxlength="50"`) |

### Timer Edge Cases

- `startTimer()` hanya bekerja jika `intervalId === null` dan `remainingSeconds > 0`.
- `resetTimer()` selalu memanggil `clearInterval(intervalId)` sebelum reset state.

---

