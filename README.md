# 📋 Pengingat Tugas (Todo App)

Aplikasi web statis sederhana untuk mengelola daftar tugas. Dibangun dengan **HTML + CSS + JavaScript murni**, tanpa framework.

## Fitur

- ➕ Tambah tugas baru
- ✅ Tandai tugas selesai
- 🗑️ Hapus tugas
- 💾 Data tersimpan otomatis di `localStorage`, tidak hilang saat halaman di-refresh
- 📱 Tampilan bersih dan responsif

## Cara Menjalankan

Cukup buka file `index.html` di browser:

```bash
# opsi 1: buka langsung
open index.html

# opsi 2: jalankan server lokal
python3 -m http.server 8000
# lalu buka http://localhost:8000
```

## Struktur File

```
.
├── index.html   # struktur halaman
├── style.css    # gaya/tampilan
└── script.js    # logika todo list + localStorage
```

## Teknologi

- HTML5
- CSS3 (Flexbox, responsive media query)
- Vanilla JavaScript (ES6+)
- Web Storage API (`localStorage`)
