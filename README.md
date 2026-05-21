# 💳 DompetKu — Aplikasi Pencatat Keuangan Pribadi

> **UTS Praktikum Pemrograman Mobile** | React Native (Expo)

---

## 📋 Deskripsi

**DompetKu** adalah aplikasi *expense tracker* sederhana yang memungkinkan pengguna mencatat transaksi keuangan pribadi — baik pemasukan maupun pengeluaran — secara real-time. Saldo total diperbarui otomatis setiap kali transaksi baru ditambahkan.

---

## 📸 Screenshot Aplikasi

| Tampilan Utama | Setelah Tambah Transaksi |
|:-:|:-:|
| ![alt text](<tampilan awal.jpeg>) | ![alt text](input.jpeg) |

---

## ✅ Fitur yang Diimplementasikan

| Fitur | Status |
|-------|--------|
| Header saldo total (otomatis update) | ✅ |
| Ringkasan total pemasukan & pengeluaran | ✅ |
| Form input keterangan dan nominal | ✅ |
| Dua tombol: Pemasukan & Pengeluaran | ✅ |
| FlatList riwayat transaksi | ✅ |
| Warna hijau untuk pemasukan | ✅ |
| Warna merah untuk pengeluaran | ✅ |
| Validasi input (keterangan & nominal) | ✅ |
| Format mata uang Rupiah | ✅ |

---

## 🚀 Cara Menjalankan

### Prasyarat
- Node.js (versi 18 ke atas)
- Expo CLI: `npm install -g expo-cli`
- Aplikasi **Expo Go** di HP (Android/iOS)

### Langkah

```bash
# 1. Clone repository
git clone https://github.com/meyclaudya/DompetKu.git
cd DompetKu

# 2. Install dependencies
npm install

# 3. Jalankan
npx expo start
```

Scan QR code yang muncul menggunakan aplikasi **Expo Go** di HP.

---

## 🛠 Tech Stack

- **Framework**: React Native
- **Platform**: Expo (Managed Workflow)
- **State Management**: React Hooks (`useState`)
- **Komponen Utama**: `FlatList`, `TextInput`, `TouchableOpacity`, `KeyboardAvoidingView`

---

*Dibuat untuk UTS Praktikum Pemrograman Mobile*