# aveska-web

Situs unduhan dan panduan pasang [Aveska](https://github.com/fndiamd/aveska). Astro statis dan Tailwind CSS, di-deploy ke GitHub Pages.

```
npm install
npm run dev        # http://localhost:4321
npm run check      # cek tipe
npm run build      # hasil di dist/
```

## Yang perlu diketahui

- **Binary collector dan watcher** dibaca dari GitHub Releases terbaru saat build (`src/lib/releases.ts`). Kalau GitHub tidak bisa dibaca, build gagal dan situs lama tetap tayang.
- **APK** ada di `public/apk/`. Untuk versi baru, ganti filenya lalu ubah `bundled` di `src/lib/releases.ts`. Begitu repo `aveska` punya GitHub Release berisi `.apk`, situs memakai rilis itu. GitHub menolak file di atas 100 MB, dan setiap versi APK menambah ukuran riwayat repo, jadi GitHub Release lebih cocok untuk jangka panjang.
- **Deploy** berjalan saat push ke `main`, sekali sehari, atau manual (`.github/workflows/deploy.yml`). Setelah merilis versi baru, jalankan manual kalau tidak mau menunggu. Di repo GitHub, pilih Settings → Pages → Source: GitHub Actions.
- **Panduan** di `src/content/panduan/` disalin dari `docs/07` dan `docs/11` di repo `aveska-collector`, dengan link yang disesuaikan. Kalau dokumen sumbernya berubah, perbarui juga di sini.
- **Warna, radius, dan ukuran teks** di `src/styles/global.css` sama dengan `design/tokens.json` di repo `aveska`. Tema mengikuti perangkat sampai pengguna menekan tombol tema di header.
- **Ikon** digambar khusus di `src/icons/icons.json` dengan gaya ikon aplikasi, lalu dipakai lewat `<Icon name="..." />`.
- **Tangkapan layar** di `src/assets/shots/` berasal dari golden test repo `aveska` dan memakai data contoh.
