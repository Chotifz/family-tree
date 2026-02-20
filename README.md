<<<<<<< HEAD
# Silsilah Keluarga Besar - Family Tree Website

Website modern untuk menampilkan silsilah keluarga besar Kasid bin Talam & Sugri binti Surya dengan Material Design.

## Fitur Utama

✨ **Tampilan Modern**
- Material Design dengan Tailwind CSS
- Animasi smooth dan transisi yang halus
- Responsive untuk semua ukuran layar
- Gradient background yang menarik

👨‍👩‍👧‍👦 **Family Tree Interaktif**
- Klik untuk expand/collapse keturunan
- Foto untuk setiap anggota keluarga
- Informasi pasangan dan jumlah anak
- Organisasi berdasarkan generasi

🛠️ **Admin Dashboard**
- Tambah anggota keluarga baru
- Edit informasi anggota
- Hapus anggota (dengan konfirmasi)
- Upload foto anggota
- Atur relasi orang tua-anak

## Teknologi yang Digunakan

- **Next.js 14** - React framework dengan App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **React Icons** - Icon library
- **Material Design** - Design system

## Cara Menjalankan

### 1. Install Dependencies

```bash
npm install
```

### 2. Jalankan Development Server

```bash
npm run dev
```

Website akan berjalan di `http://localhost:3000`

### 3. Build untuk Production

```bash
npm run build
npm start
```

## Struktur Folder

```
family-tree/
├── app/
│   ├── admin/
│   │   └── page.tsx          # Halaman admin dashboard
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Halaman utama family tree
├── components/
│   └── FamilyTreeNode.tsx     # Komponen node pohon keluarga
├── lib/
│   └── familyData.ts          # Data struktur keluarga
├── public/
│   └── images/
│       └── default-avatar.svg # Avatar default
└── [config files]
```

## Cara Menggunakan

### Halaman Utama (Family Tree)

1. Buka website di browser
2. Lihat silsilah dimulai dari kakek (Kasid bin Talam)
3. Klik pada nama anggota keluarga untuk melihat keturunannya
4. Klik lagi untuk collapse/tutup

### Admin Dashboard

1. Klik tombol "Admin" di header
2. Lihat daftar semua anggota keluarga
3. Untuk **menambah anggota baru**:
   - Klik tombol "Tambah Anggota"
   - Isi form (nama, pasangan, orang tua, foto)
   - Klik "Simpan"
4. Untuk **edit anggota**:
   - Klik tombol "Edit" pada card anggota
   - Ubah informasi yang diperlukan
   - Klik "Simpan"
5. Untuk **hapus anggota**:
   - Klik tombol "Hapus" pada card anggota
   - Konfirmasi penghapusan

## Menambahkan Foto

Ada beberapa cara untuk menambahkan foto:

1. **Upload ke hosting**:
   - Upload foto ke image hosting (Imgur, Cloudinary, dll)
   - Copy URL gambar
   - Paste di field "URL Foto"

2. **Simpan di folder public**:
   - Simpan foto di `public/images/`
   - Gunakan path relatif: `/images/nama-foto.jpg`

3. **Menggunakan URL eksternal**:
   - Gunakan URL langsung dari internet
   - Pastikan URL valid dan dapat diakses

## Customisasi

### Mengubah Warna Theme

Edit file `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Ubah nilai hex color di sini
        500: '#2196f3',
        600: '#1e88e5',
        // dst...
      },
    },
  },
}
```

### Menambah Data Keluarga

Edit file `lib/familyData.ts` dan tambahkan anggota baru dalam struktur yang ada.

## Integrasi Database (Untuk Development Lanjut)

Untuk production, website ini bisa diintegrasikan dengan:

- **Firebase** - Real-time database
- **Supabase** - PostgreSQL database
- **MongoDB** - NoSQL database
- **Prisma + PostgreSQL** - ORM database

Fitur yang bisa ditambahkan:
- Authentication untuk admin
- Upload foto langsung
- Export family tree ke PDF
- Fitur pencarian anggota
- Timeline sejarah keluarga
- Comments/notes untuk setiap anggota

## Support

Untuk pertanyaan dan bantuan, silakan buat issue di repository ini.

---

Dibuat dengan ❤️ untuk Keluarga Besar Kasid bin Talam & Sugri binti Surya
=======
# family-tree
>>>>>>> 4121dbb4e1c2d2c9bc27511bb457fdc7e6ec3605
# family-tree
