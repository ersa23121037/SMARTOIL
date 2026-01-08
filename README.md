# 🛢️ Smart Oil - AI Rekomendasi Oli

**Smart Oil** adalah aplikasi desktop berbasis kecerdasan buatan (AI) yang dirancang untuk memberikan rekomendasi oli mesin terbaik sesuai dengan spesifikasi kendaraan Anda. Aplikasi ini dibangun untuk memenuhi Tugas Akhir Akademik Program Studi Sistem Teknologi Informasi.

![Smart Oil App](https://via.placeholder.com/800x500.png?text=Smart+Oil+Desktop+App)

## ✨ Fitur Utama

-   **Rekomendasi Cerdas**: Menggunakan AI untuk menganalisa jenis, merek, model, tahun, dan kapasitas mesin (CC) kendaraan.
-   **Mode Presentasi (Demo Mode)**: Dapat berjalan **tanpa koneksi internet** atau **API Key** menggunakan mode simulasi cerdas. Jaminan lancar saat sidang/presentasi!
-   **Tampilan Premium**: Desain antarmuka modern (Glassmorphism), bersih, dan mudah digunakan.
-   **Multi-Platform**: Berbasis Electron, dapat dijalankan di Windows, macOS, dan Linux.

## 🚀 Cara Menjalankan Aplikasi

Pastikan Anda sudah menginstall [Node.js](https://nodejs.org/) di komputer Anda.

1.  **Buka Folder Proyek**
    Buka terminal atau CMD di dalam folder `SMARTOIL`.

2.  **Install Dependensi** (Hanya perlu sekali di awal)
    ```bash
    npm install
    ```

3.  **Jalankan Aplikasi**
    ```bash
    npm start
    ```
    *Atau jika ingin mode developer:*
    ```bash
    npm run dev
    ```

## ⚙️ Konfigurasi API (Opsional)

Secara default, aplikasi berjalan di **Demo Mode** sehingga Anda tidak perlu melakukan pengaturan apa pun. Namun, jika ingin menggunakan AI asli dari OpenRouter:

1.  Jalankan aplikasi.
2.  Klik ikon **Gerigi (Pengaturan)** di pojok kanan atas.
3.  Masukkan **API Key OpenRouter** Anda.
4.  Klik **Simpan**.

## 🛠️ Teknologi yang Digunakan

-   **Electron**: Framework aplikasi desktop.
-   **HTML5 & CSS3**: Desain antarmuka modern.
-   **JavaScript (Node.js)**: Logika aplikasi.
-   **OpenRouter API**: (Opsional) Otak kecerdasan buatan.

## 📝 Catatan Tugas Akhir

Aplikasi ini telah dioptimalkan untuk kemudahan penggunaan. Jika jaringan internet tidak stabil saat presentasi, **Demo Mode** akan otomatis menangani permintaan rekomendasi secara simulasi agar presentasi tetap berjalan lancar tanpa error.

---
*Dibuat oleh Mahasiswa Sistem Teknologi Informasi*
