import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  // ===== WEBSITE PUBLIC ROUTES DENGAN LAYOUT =====
  {
    path: '/',
    component: () => import('@/views/LayoutWeb.vue'),
    children: [
      {
        path: '',
        name: 'Beranda',
        component: () => import('@/views/web/Beranda.vue')
      },
      {
        path: 'menu',
        name: 'Menu',
        component: () => import('@/views/web/Menu.vue')
      },
      {
        path: 'outlet',
        name: 'Outlet',
        component: () => import('@/views/web/Outlet.vue')
      },
      {
        path: 'tentang',
        name: 'Tentang',
        component: () => import('@/views/web/Tentang.vue')
      },
      {
        path: 'kontak',
        name: 'Kontak',
        component: () => import('@/views/web/Kontak.vue')
      }
    ]
  },

  // ===== AUTH ROUTES =====
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue')
  },

  // ===== ADMIN DASHBOARD ROUTES =====
  {
    path: '/admin',
    name: 'AdminLayout',
    component: () => import('@/views/LayoutAdmin.vue'),
    children: [
      {
        path: 'dashboard',
        name: 'AdminDashboard',
        component: () => import('@/views/admin/Dashboard.vue')
      },
      {
        path: 'produk',
        name: 'AdminProduk',
        component: () => import('@/views/admin/Produk.vue')
      },
      {
        path: 'outlet',
        name: 'AdminOutlet',
        component: () => import('@/views/admin/Outlet.vue')
      },
      {
        path: 'laporan',
        name: 'AdminLaporan',
        component: () => import('@/views/admin/Laporan.vue')
      },
      {
        path: 'pengaturan',
        name: 'AdminPengaturan',
        component: () => import('@/views/admin/Pengaturan.vue')
      }
    ]
  },

  // ===== KASIR DASHBOARD ROUTES =====
  {
    path: '/kasir',
    name: 'KasirLayout',
    component: () => import('@/views/LayoutKasir.vue'),
    children: [
      {
        path: 'pos',
        name: 'KasirPOS',
        component: () => import('@/views/kasir/POS.vue')
      },
      {
        path: 'pesanan',
        name: 'KasirPesanan',
        component: () => import('@/views/kasir/Pesanan.vue')
      },
      {
        path: 'laporan',
        name: 'KasirLaporan',
        component: () => import('@/views/kasir/Laporan.vue')
      }
    ]
  },

  // ===== GUDANG DASHBOARD ROUTES =====
  {
    path: '/gudang',
    name: 'GudangLayout',
    component: () => import('@/views/LayoutGudang.vue'),
    children: [
      {
        path: 'dashboard',
        name: 'GudangDashboard',
        component: () => import('@/views/gudang/Dashboard.vue')
      },
      {
        path: 'stok',
        name: 'GudangStok',
        component: () => import('@/views/gudang/Stok.vue')
      },
      {
        path: 'pembelian',
        name: 'GudangPembelian',
        component: () => import('@/views/gudang/Pembelian.vue')
      },
      {
        path: 'transfer',
        name: 'GudangTransfer',
        component: () => import('@/views/gudang/Transfer.vue')
      }
    ]
  },

  // ===== 404 NOT FOUND =====
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/HalamanTidakDitemukan.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // Scroll to top on every route change
    // Smooth behavior untuk animasi yang halus
    return { 
      top: 0, 
      behavior: 'smooth' 
    }
  }
})

export default router