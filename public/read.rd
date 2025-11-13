aplikasi-pisang-kembung/
│   App.vue
│   main.ts
│   style.css
│   vue-shims.d.ts
│
├───assets
│   │   base.css
│   │   main.css
│   │
│   ├───galeri
│   │       pisang-kembung-1.jpg
│   │       pisang-kembung-2.jpg
│   │       outlet-bsd.jpg
│   │       outlet-alam-sutera.jpg
│   │       outlet-serpong.jpg
│   │
│   └───img
│           logo-pisang-kembung.png
│           favicon.ico
│
├───components
│   │   KartuProduk.vue
│   │   RingkasanPesanan.vue
│   │   CetakStruk.vue
│   │   PilihOutlet.vue              # 🆕 Komponen pilih outlet
│   │   PilihGudang.vue              # 🆕 Komponen pilih gudang
│   │
│   └───icons
│           IconTunai.vue
│           IconQRIS.vue
│           IconTransfer.vue
│
├───composables
│       useSupabase.ts
│       useAuth.ts
│       useProduk.ts
│       useOutlet.ts                 # 🆕 Logic multi-outlet
│       useGudang.ts                 # 🆕 Logic multi-gudang
│
├───router
│       index.ts
│
├───stores
│       auth.ts
│       produk.ts
│       penjualan.ts
│       inventory.ts
│       outlet.ts                    # 🆕 Store data outlet
│       gudang.ts                    # 🆕 Store data gudang
│
└───views
    │   LayoutAdmin.vue
    │   LayoutKasir.vue
    │   LayoutGudang.vue
    │   Login.vue
    │   HalamanTidakDitemukan.vue
    │   LayoutWeb.vue
    │
    ├───admin
    │   │   Dashboard.vue
    │   │   Produk.vue
    │   │   Outlet.vue                # 🆕 Kelola multi-outlet
    │   │   Gudang.vue                # 🆕 Kelola multi-gudang
    │   │   Laporan.vue
    │   │   Pengaturan.vue
    │   │   ManajemenUser.vue
    │   │   TransferStok.vue          # 🆕 Transfer antar gudang
    │   │
    │   └───website
    │           PengaturanBeranda.vue
    │           PengaturanMenu.vue
    │           PengaturanPromo.vue
    │           PengaturanKontak.vue
    │
    ├───kasir
    │       Dashboard.vue
    │       POS.vue
    │       Pesanan.vue
    │       Laporan.vue
    │       LaporanOutlet.vue         # 🆕 Laporan per outlet
    │
    ├───gudang
    │       Dashboard.vue
    │       Stok.vue
    │       StokSemuaGudang.vue       # 🆕 Lihat stok semua gudang
    │       Pembelian.vue
    │       Transfer.vue
    │       PermintaanTransfer.vue    # 🆕 Request transfer
    │
    └───web
            Beranda.vue
            Menu.vue
            Outlet.vue                # 🆕 List semua outlet
            DetailOutlet.vue          # 🆕 Detail outlet spesifik
            Tentang.vue
            Kontak.vue