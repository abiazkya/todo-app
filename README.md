# Pengingat Tugas (Todo App)

Aplikasi web statis untuk mengelola daftar tugas. Dibangun dengan **HTML + CSS + JavaScript murni**, tanpa framework, dengan data tersimpan di `localStorage`.

## Fitur

- Tambah tugas baru
- Tandai tugas selesai
- Hapus tugas
- Data tersimpan otomatis di `localStorage` (tidak hilang saat refresh)
- Tampilan bersih, responsif, dan aksesibel
- Logika inti dipisah ke `todo-core.js` dan diuji (TDD)

## Cara Menjalankan

Cukup buka `index.html` di browser, atau jalankan server lokal:

```bash
# opsi 1: buka langsung
open index.html

# opsi 2: server lokal
python3 -m http.server 8000
# buka http://localhost:8000
```

## Struktur File

```
.
├── index.html       # struktur halaman
├── style.css        # gaya/tampilan
├── todo-core.js     # logika inti murni (add/toggle/remove/count)
├── script.js        # pemasangan DOM + localStorage
└── test/
    ├── todo-core.test.js   # unit test logika inti
    └── smoke.js            # smoke test DOM (tambah/toggle/hapus)
```

## Menjalankan Tes

```bash
node test/todo-core.test.js   # unit test (10 kasus)
node test/smoke.js            # smoke test alur DOM
```

## Teknologi

- HTML5
- CSS3 (Flexbox, responsive media query, CSS custom properties)
- Vanilla JavaScript (ES6+)
- Web Storage API (`localStorage`)
- Test: Node.js `node:assert` (tanpa dependency eksternal)
