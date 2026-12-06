# 🌸 PipeCleanerFlower Studio - Website Landing Page

Website Landing Page modern, estetik, dan responsif untuk toko buket bunga kawat bulu (*pipe cleaner craft*). 

Dibangun menggunakan **HTML5**, **Tailwind CSS**, Google Fonts (**Playfair Display** & **Poppins**), serta ikon **Lucide Icons** dengan integrasi langsung ke **WhatsApp Checkout**.

---

## 🚀 Fitur Utama

1. **Desain Elegan & Responsif:**
   - Tipografi premium Playfair Display & Poppins dengan tema warna Dusty Rose (`#d9777f`).
   - Tampilan optimal di smartphone (layar HP), tablet, maupun laptop/desktop.
   - Menu drawer navigasi mobile ramah sentuhan.

2. **Video Background Banner Otomatis (Cinematic Hero):**
   - Banner hero dilengkapi video background bunga estetik yang otomatis berputar (*autoplay, muted, loop*) tepat di balik teks utama *"Bunga Abadi yang Tak Pernah Layu untuk Momen Berhargamu"*.
   - Dilengkapi lapisan gradasi lembut untuk menjamin keterbacaan teks dan tombol **"Tonton Video & Musik Santai"** untuk memutar di modal layar penuh Full HD.

3. **Direct WhatsApp Checkout:**
   - Pengunjung cukup mengeklik tombol **"Pesan via WA"** pada setiap produk, dan sistem akan langsung membuka WhatsApp dengan format nama produk dan harga otomatis.

3. **Formulir Custom Buket Interaktif:**
   - Pengunjung dapat mengisi Nama, Pilihan Buket, Request Warna Bunga, dan Isi Pesan Kartu Ucapan Gratis yang kemudian otomatis tersusun rapi di WhatsApp Admin.

4. **Katalog Pilihan & Filter Kategori:**
   - Filter instan antara *Bloom Box*, *Buket Tangkai*, atau *Semua Produk*.

5. **Accordion FAQ & Testimoni:**
   - Menjawab pertanyaan pelanggan umum seputar keawetan kawat bulu, pengiriman luar kota, dan metode pembayaran.

6. **Floating WhatsApp Button:**
   - Tombol mengambang di pojok kanan bawah untuk memudahkan calon pembeli berkonsultasi kapan saja.

---

## ⚙️ Cara Mengubah Nomor WhatsApp Bisnis

Buka file [index.html](file:///d:/PipeCleanerFlowerWEB/index.html), gulir ke bagian paling bawah pada tag `<script>` (sekitar baris 488):

```javascript
// Ganti nomor di bawah ini dengan nomor WhatsApp aktif toko Anda:
const WHATSAPP_PHONE = "6281234567890"; // Format: kode negara 62 tanpa tanda +
```

Ganti `"6281234567890"` dengan nomor WhatsApp toko Anda (misalnya `"6281987654321"`).

---

## 🎥 Cara Mengubah Video Banner Beranda

Banner hero saat ini menggunakan video kreasi buket bunga kawat bulu estetik dari YouTube. Jika Anda ingin menggantinya dengan video buatan Anda sendiri:

### Opsi A: Mengganti Video YouTube
Buka [index.html](file:///d:/PipeCleanerFlowerWEB/index.html), cari kode video ID YouTube (`oSfVgn7oC_I`) dan ganti dengan ID video YouTube baru Anda:
```html
<iframe src="https://www.youtube-nocookie.com/embed/ID_VIDEO_BARU?autoplay=1&mute=1&loop=1&playlist=ID_VIDEO_BARU&controls=0&showinfo=0&rel=0" ...>
```

### Opsi B: Menggunakan File Video MP4 Lokal Sendiri
1. Simpan video MP4 buatan Anda di folder `assets/videos/` (misalnya: `assets/videos/bunga-kawat.mp4`).
2. Ganti tag `<iframe>` di banner hero dengan tag `<video>` berikut:
```html
<video autoplay loop muted playsinline class="w-full h-full object-cover">
    <source src="assets/videos/bunga-kawat.mp4" type="video/mp4">
</video>
```

---

## 🖼️ Cara Mengganti Foto Produk

Pada file [index.html](file:///d:/PipeCleanerFlowerWEB/index.html) di bagian `<section id="katalog">`, cari tag `<img>` pada masing-masing produk:

```html
<img src="URL_FOTO_ANDA_DISINI" alt="Nama Produk" class="...">
```

Anda bisa menggunakan foto produk asli yang disimpan di folder lokal (misalnya buat folder `images/` lalu masukkan file `produk-1.jpg` dan panggil dengan `<img src="images/produk-1.jpg">`).

---

## 🌐 Rekomendasi Deploy Online (100% Gratis & Bebas Masalah)

Untuk menghindari masalah SSL dan proteksi bot seperti di hosting sebelumnya, Anda sangat disarankan mengunggah folder ini ke salah satu platform gratis berikut:

1. **Netlify Drop (Paling Mudah - 1 Menit):**
   - Buka [app.netlify.com/drop](https://app.netlify.com/drop)
   - Tarik (*drag & drop*) folder `PipeCleanerFlowerWEB` ke browser.
   - Website langsung aktif dengan alamat HTTPS resmi gratis.

2. **Vercel:**
   - Buka [vercel.com](https://vercel.com) dan impor folder proyek Anda.

3. **GitHub Pages:**
   - Unggah repositori ke GitHub dan aktifkan GitHub Pages dari menu Settings.
