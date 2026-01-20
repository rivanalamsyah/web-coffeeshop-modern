# Nyhavn Coffee - Situs Web Kopi Skandinavia Modern

## Deskripsi Proyek

Nyhavn Coffee adalah situs web modern yang dirancang untuk memberikan pengalaman kopi Skandinavia yang autentik dan kontemporer. Proyek ini menggabungkan desain Nordik yang elegan dengan teknologi web terkini untuk menciptakan platform yang menarik bagi para pecinta kopi. Situs ini menampilkan berbagai fitur seperti menu kopi spesial, promosi musiman, galeri interior, testimonial pelanggan, dan informasi lokasi serta jam operasional.

## Teknologi yang Digunakan

Proyek ini dibangun menggunakan stack teknologi modern berikut:

### Frontend
- **Next.js 15.3.5** - Framework React untuk aplikasi web full-stack
- **React 19.0.0** - Library JavaScript untuk membangun antarmuka pengguna
- **TypeScript 5** - Superset JavaScript dengan tipe statis
- **Tailwind CSS 4** - Framework CSS utility-first
- **Framer Motion 12.23.2** - Library animasi untuk React

### UI Components
- **Radix UI** - Komponen primitif yang dapat diakses
- **Lucide React** - Ikon SVG yang indah
- **Sonner** - Toast notifications
- **Embla Carousel** - Carousel yang dapat diakses

### Backend & Database
- **Prisma 6.11.1** - ORM untuk database
- **SQLite** - Database relasional ringan
- **NextAuth.js 4.24.11** - Autentikasi untuk Next.js

### Development Tools
- **ESLint 9** - Linting untuk JavaScript/TypeScript
- **PostCSS** - Tool untuk transformasi CSS
- **Sharp** - Pemrosesan gambar

## Fitur Utama

### Halaman Utama
- **Hero Section**: Pengantar dengan desain yang menarik dan tombol pesan via WhatsApp
- **Tentang Kami**: Informasi tentang filosofi dan nilai Nyhavn Coffee
- **Sorotan Menu**: Tampilan menu kopi unggulan
- **Promosi Khusus**: Penawaran dan diskon spesial
- **Minuman Musiman**: Koleksi minuman terbatas waktu
- **Galeri Interior**: Tampilan foto kafe yang indah
- **Testimonial**: Ulasan dari pelanggan
- **Lokasi & Jam**: Informasi kontak dan waktu operasional

### Komponen Interaktif
- **Navbar Responsif**: Navigasi dengan highlight section aktif
- **Tombol WhatsApp Sticky**: Akses cepat untuk pemesanan
- **Popup Keanggotaan**: Promosi program loyalitas
- **Animasi Halus**: Transisi dan efek visual yang menarik

### Sistem Database
- Model User untuk manajemen pengguna
- Model Post untuk konten dinamis
- Skema Prisma yang dapat dikembangkan

## Cara Menjalankan Proyek

### Prasyarat
- Node.js (versi 18 atau lebih baru)
- npm atau yarn

### Instalasi

1. **Clone repositori**
   ```bash
   git clone <repository-url>
   cd nyhavn-coffee
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup database**
   ```bash
   # Generate Prisma client
   npm run db:generate

   # Push schema ke database
   npm run db:push
   ```

4. **Jalankan development server**
   ```bash
   npm run dev
   ```

   Server akan berjalan di `http://localhost:3000`

### Build untuk Production

```bash
npm run build
npm run start
```

## Struktur Proyek

```
nyhavn-coffee/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── api/            # API routes
│   │   ├── globals.css     # Global styles
│   │   └── layout.tsx      # Root layout
│   ├── components/
│   │   ├── sections/       # Komponen section halaman
│   │   └── ui/             # Komponen UI reusable
│   ├── hooks/              # Custom React hooks
│   └── lib/                # Utility functions
├── prisma/
│   └── schema.prisma       # Database schema
├── public/                 # Static assets
└── package.json            # Dependencies & scripts
```

## Kontribusi

Proyek ini dikembangkan oleh:

- **Nama**: Alamsyah Rivan
- **Email**: alamsyahrivan14@gmail.com
- **Telepon**: 085591142923
- **GitHub**: [rivanalamsyah](https://github.com/rivanalamsyah)

Untuk pertanyaan atau kolaborasi, silakan hubungi melalui email atau telepon di atas.

## Lisensi

Proyek ini adalah milik pribadi dan tidak tersedia untuk distribusi publik.
