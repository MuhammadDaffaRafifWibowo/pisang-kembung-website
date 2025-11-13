<template>
  <div class="menu-page">
    <!-- Page Header -->
    <div class="page-header">
      <h1 class="page-title">📋 Menu Pisang Kembung</h1>
      <p class="page-subtitle">Pilihan terbaik gorengan premium dengan berbagai topping special</p>
    </div>

    <!-- Menu Categories -->
    <div class="menu-categories">
      <button 
        v-for="category in categories" 
        :key="category.id"
        :class="['category-btn', { active: activeCategory === category.id }]"
        @click="setActiveCategory(category.id)"
      >
        {{ category.icon }} {{ category.name }}
      </button>
    </div>

    <!-- Menu Items Grid -->
    <div class="menu-sections">
      
      <!-- Featured Section -->
      <section v-if="activeCategory === 'all' || activeCategory === 'featured'" class="menu-section">
        <h2 class="section-title">🔥 Orang-orang pada doyan ini</h2>
        <div class="menu-items-grid">
          <div 
            v-for="item in featuredItems" 
            :key="item.id"
            class="menu-item-card"
          >
            <div class="item-image">
              <img :src="item.image" :alt="item.name" class="product-image">
              <div v-if="item.isCustomizable" class="custom-badge">🛠️ Dapat dicustom</div>
            </div>
            
            <div class="item-content">
              <div class="item-header">
                <h3 class="item-name">{{ item.name }}</h3>
                <div class="item-badges">
                  <span v-if="item.isBestSeller" class="badge bestseller">🔥 Terlaris</span>
                  <span v-if="item.isNew" class="badge new">🆕 Baru</span>
                </div>
              </div>
              
              <p class="item-description">{{ item.description }}</p>
              
              <div class="item-price">
                <span class="current-price">Rp {{ formatPrice(item.price) }}</span>
                <span v-if="item.originalPrice" class="original-price">
                  Rp {{ formatPrice(item.originalPrice) }}
                </span>
              </div>

              <div class="item-actions">
                <button class="btn-order">
                  💛 Pesan Sekarang
                </button>
                <a :href="item.gofoodLink" target="_blank" class="btn-gofood">
                  <img src="/gofood-logo.png" alt="GoFood" class="delivery-icon">
                  GoFood
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Top Picks Section -->
      <section v-if="activeCategory === 'all' || activeCategory === 'toppicks'" class="menu-section">
        <h2 class="section-title">⭐ Resto's top picks</h2>
        <div class="menu-items-grid">
          <div 
            v-for="item in topPicksItems" 
            :key="item.id"
            class="menu-item-card"
          >
            <div class="item-image">
              <img :src="item.image" :alt="item.name" class="product-image">
            </div>
            
            <div class="item-content">
              <div class="item-header">
                <h3 class="item-name">{{ item.name }}</h3>
              </div>
              
              <p class="item-description">{{ item.description }}</p>
              
              <div class="item-price">
                <span class="current-price">Rp {{ formatPrice(item.price) }}</span>
              </div>

              <div class="item-actions">
                <button class="btn-order">
                  💛 Pesan Sekarang
                </button>
                <a :href="item.gofoodLink" target="_blank" class="btn-gofood">
                  <img src="/gofood-logo.png" alt="GoFood" class="delivery-icon">
                  GoFood
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Kotak Besar Section -->
      <section v-if="activeCategory === 'all' || activeCategory === 'kotakbesar'" class="menu-section">
        <h2 class="section-title">📦 Kotak Besar</h2>
        <div class="menu-items-grid">
          <div 
            v-for="item in kotakBesarItems" 
            :key="item.id"
            class="menu-item-card"
          >
            <div class="item-image">
              <img :src="item.image" :alt="item.name" class="product-image">
              <div v-if="item.isCustomizable" class="custom-badge">🛠️ Dapat dicustom</div>
            </div>
            
            <div class="item-content">
              <div class="item-header">
                <h3 class="item-name">{{ item.name }}</h3>
              </div>
              
              <p class="item-description">{{ item.description }}</p>
              
              <div class="item-price">
                <span class="current-price">Rp {{ formatPrice(item.price) }}</span>
              </div>

              <div class="item-actions">
                <button class="btn-order">
                  💛 Pesan Sekarang
                </button>
                <a :href="item.gofoodLink" target="_blank" class="btn-gofood">
                  <img src="/gofood-logo.png" alt="GoFood" class="delivery-icon">
                  GoFood
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Kotak Kecil Section -->
      <section v-if="activeCategory === 'all' || activeCategory === 'kotakkecil'" class="menu-section">
        <h2 class="section-title">📦 Kotak Kecil</h2>
        <div class="kotak-kecil-list">
          <div 
            v-for="item in kotakKecilItems" 
            :key="item.id"
            class="kotak-kecil-item"
          >
            <div class="item-info">
              <h4 class="item-name">{{ item.name }}</h4>
              <p class="item-description">{{ item.description }}</p>
              <div v-if="item.isCustomizable" class="custom-tag">🛠️ Dapat dicustom</div>
            </div>
            
            <div class="item-details">
              <div class="item-price">
                <span class="current-price">Rp {{ formatPrice(item.price) }}</span>
              </div>
              
              <div class="item-actions">
                <button class="btn-order-small">
                  💛 Pesan
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>

    <!-- Promo Section -->
    <div class="menu-promo">
      <div class="promo-card">
        <div class="promo-icon">🎁</div>
        <div class="promo-content">
          <h3>Special Bundle!</h3>
          <p>Dapatkan paket hemat dengan pembelian minimal 3 menu</p>
          <span class="promo-tag">Diskon 15%</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const activeCategory = ref('all')

const categories = [
  { id: 'all', name: 'Semua Menu', icon: '🍽️' },
  { id: 'featured', name: 'Favorit', icon: '🔥' },
  { id: 'toppicks', name: 'Top Picks', icon: '⭐' },
  { id: 'kotakbesar', name: 'Kotak Besar', icon: '📦' },
  { id: 'kotakkecil', name: 'Kotak Kecil', icon: '📦' }
]

// Define proper TypeScript interfaces
interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  isCustomizable?: boolean;
  isBestSeller?: boolean;
  isNew?: boolean;
  originalPrice?: number;
  gofoodLink: string;
}

interface KotakKecilItem {
  id: number;
  name: string;
  description: string;
  price: number;
  isCustomizable?: boolean;
}

// GoFood base URL
const GOFOOD_BASE_URL = 'https://gofood.co.id/bandar-lampung/restaurant/pisang-kembung-tanjung-senang-27a6e46e-bfdc-4217-8205-c194c5b45c08'

// Featured Items - Orang-orang pada doyan ini
const featuredItems: MenuItem[] = [
  {
    id: 1,
    name: 'Kotak Besar Mix Gabung',
    description: 'Pisang goreng kembung + 2 topping mix gabung, diatas pisang topping berpadu, nikmat!!!',
    price: 38000,
    image: '/menu/Kotak Besar Mix Gabung.webp',
    isCustomizable: true,
    isBestSeller: true,
    gofoodLink: GOFOOD_BASE_URL
  },
  {
    id: 2,
    name: 'Kotak Besar Gula Aren',
    description: 'Pisang Kembung Favorit yang Ditaburi Gula Aren Pilihan',
    price: 32000,
    image: '/menu/Kotak Besar Gula Aren.webp',
    isCustomizable: false,
    gofoodLink: GOFOOD_BASE_URL
  },
  {
    id: 3,
    name: 'Pisang Kembung Tiramisu',
    description: 'Pisang Goreng Kembung dengan Topping Tiramisu Nikmat',
    price: 35000,
    image: '/menu/Pisang Kembung Tiramisu.webp',
    isCustomizable: false,
    gofoodLink: GOFOOD_BASE_URL
  },
  {
    id: 4,
    name: 'Kotak Besar Coklat',
    description: 'Pisang Kembung Dengan Coklat Favoritmu',
    price: 35000,
    image: '/menu/Kotak Besar Coklat.webp',
    isCustomizable: false,
    gofoodLink: GOFOOD_BASE_URL
  },
  {
    id: 5,
    name: 'Kotak Besar Krim Keju',
    description: 'Pisang Kembung Dengan Keju Cair yang Nikmat',
    price: 35000,
    image: '/menu/Kotak Besar Krim Keju.webp',
    isCustomizable: false,
    gofoodLink: GOFOOD_BASE_URL
  }
]

// Top Picks Items - Resto's top picks
const topPicksItems: MenuItem[] = [
  {
    id: 6,
    name: 'Kotak Besar Original',
    description: 'Pisang goreng kembung tanpa topping, crunchy!!!',
    price: 32000,
    image: '/menu/Kotak Besar Original.webp',
    gofoodLink: GOFOOD_BASE_URL
  },
  {
    id: 7,
    name: 'Kotak Besar Gula Aren',
    description: 'Pisang Kembung Favorit yang Ditaburi Gula Aren Pilihan',
    price: 32000,
    image: '/menu/Kotak Besar Gula Aren.webp',
    gofoodLink: GOFOOD_BASE_URL
  }
]

// Kotak Besar Items
const kotakBesarItems: MenuItem[] = [
  {
    id: 8,
    name: 'Kotak Besar Original',
    description: 'Pisang goreng kembung tanpa topping, crunchy!!!',
    price: 32000,
    image: '/menu/Kotak Besar Original.webp',
    gofoodLink: GOFOOD_BASE_URL
  },
  {
    id: 9,
    name: 'Kotak Besar Gula Aren',
    description: 'Pisang Kembung Favorit yang Ditaburi Gula Aren Pilihan',
    price: 32000,
    image: '/menu/Kotak Besar Gula Aren.webp',
    gofoodLink: GOFOOD_BASE_URL
  },
  {
    id: 10,
    name: 'Kotak Besar Coklat',
    description: 'Pisang Kembung Dengan Coklat Favoritmu',
    price: 35000,
    image: '/menu/Kotak Besar Coklat.webp',
    gofoodLink: GOFOOD_BASE_URL
  },
  {
    id: 11,
    name: 'Kotak Besar Keju',
    description: 'Pisang Kembung dengan Keju Gurih yang Nikmat',
    price: 35000,
    image: '/menu/Kotak Besar Keju.webp',
    gofoodLink: GOFOOD_BASE_URL
  },
  {
    id: 12,
    name: 'Kotak Besar Krim Keju',
    description: 'Pisang Kembung Dengan Keju Cair yang Nikmat',
    price: 35000,
    image: '/menu/Kotak Besar Krim Keju.webp',
    gofoodLink: GOFOOD_BASE_URL
  },
  {
    id: 13,
    name: 'Pisang Kembung Tiramisu',
    description: 'Pisang Goreng Kembung dengan Topping Tiramisu Nikmat',
    price: 35000,
    image: '/menu/Pisang Kembung Tiramisu.webp',
    gofoodLink: GOFOOD_BASE_URL
  },
  {
    id: 14,
    name: 'Kotak Besar Greentea',
    description: 'Pisang Kembung dengan Topping Greentea Favoritmu!',
    price: 35000,
    image: '/menu/Kotak Besar Greentea.webp',
    gofoodLink: GOFOOD_BASE_URL
  },
  {
    id: 15,
    name: 'Kotak Besar Mix Gabung',
    description: 'Pisang goreng kembung + 2 topping mix gabung, diatas pisang topping berpadu, nikmat!!!',
    price: 38000,
    image: '/menu/Kotak Besar Mix Gabung.webp',
    isCustomizable: true,
    gofoodLink: GOFOOD_BASE_URL
  },
  {
    id: 16,
    name: 'Kotak Besar Mix Pisah',
    description: 'Pisang goreng kembung + 2 topping mix pisah, diatas pisang yang sejajar, nikmat!!!',
    price: 38000,
    image: '/menu/Kotak Besar Mix Pisah.webp',
    isCustomizable: true,
    gofoodLink: GOFOOD_BASE_URL
  },
  {
    id: 17,
    name: 'Kotak Besar 3 Topping',
    description: 'Pisang goreng kembung + 3 topping sejajar yang nikmat!!!',
    price: 40000,
    image: '/menu/Kotak Besar 3 Topping.webp',
    isCustomizable: true,
    gofoodLink: GOFOOD_BASE_URL
  },
  {
    id: 18,
    name: 'Kotak Besar Redvelvet',
    description: 'Pisang goreng kembung + topping redvelvet, nikmat!!!',
    price: 35000,
    image: '/menu/Kotak Besar Redvelvet.webp',
    gofoodLink: GOFOOD_BASE_URL
  },
  {
    id: 19,
    name: 'Kotak Besar Vanilla',
    description: 'Pisang goreng kembung + topping vanilla, nikmat!!!',
    price: 35000,
    image: '/menu/Kotak Besar Vanilla.webp',
    gofoodLink: GOFOOD_BASE_URL
  },
  {
    id: 20,
    name: 'Kotak Besar Taro',
    description: 'Pisang goreng kembung + topping taro, nikmat!!!',
    price: 35000,
    image: '/menu/Kotak Besar Taro.webp',
    gofoodLink: GOFOOD_BASE_URL
  },
  {
    id: 21,
    name: 'Kotak Besar Strawberry',
    description: 'Pisang goreng kembung + topping strawberry, nikmat!!!',
    price: 35000,
    image: '/menu/Kotak Besar Strawberry.webp',
    gofoodLink: GOFOOD_BASE_URL
  }
]

// Kotak Kecil Items - Text only list
const kotakKecilItems: KotakKecilItem[] = [
  {
    id: 22,
    name: 'Kotak Kecil Original',
    description: 'Pisang Goreng Kembung Tanpa Topping, Crunchy!!!',
    price: 24000
  },
  {
    id: 23,
    name: 'Kotak Kecil Gula Aren',
    description: 'Pisang goreng kembung + gula aren nikmat!!!',
    price: 24000
  },
  {
    id: 24,
    name: 'Kotak Kecil Cokelat',
    description: 'Pisang goreng kembung dengan coklat lezat',
    price: 27000
  },
  {
    id: 25,
    name: 'Kotak Kecil Keju',
    description: 'Pisang goreng kembung dengan keju gurih',
    price: 27000
  },
  {
    id: 26,
    name: 'Kotak Kecil Krim Keju',
    description: 'Pisang goreng kembung dengan krim keju',
    price: 27000
  },
  {
    id: 27,
    name: 'Kotak Kecil Tiramisu',
    description: 'Pisang goreng kembung dengan tiramisu',
    price: 27000
  },
  {
    id: 28,
    name: 'Kotak Kecil Greentea',
    description: 'Pisang goreng kembung dengan greentea',
    price: 27000
  },
  {
    id: 29,
    name: 'Kotak Kecil Mix Gabung',
    description: 'Pisang goreng kembung + 2 topping mix gabung',
    price: 29000,
    isCustomizable: true
  },
  {
    id: 30,
    name: 'Kotak Kecil Mix Pisah',
    description: 'Pisang goreng kembung + 2 topping mix pisah',
    price: 29000,
    isCustomizable: true
  },
  {
    id: 31,
    name: 'Kotak Kecil Redvelvet',
    description: 'Pisang goreng kembung + topping redvelvet, nikmat!!!',
    price: 27000
  },
  {
    id: 32,
    name: 'Kotak Kecil Vanilla',
    description: 'Pisang goreng kembung dengan vanilla',
    price: 27000
  },
  {
    id: 33,
    name: 'Kotak Kecil Taro',
    description: 'Pisang goreng kembung dengan taro',
    price: 27000
  },
  {
    id: 34,
    name: 'Kotak Kecil Strawberry',
    description: 'Pisang goreng kembung dengan strawberry',
    price: 27000
  }
]

const setActiveCategory = (categoryId: string) => {
  activeCategory.value = categoryId
}

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('id-ID').format(price)
}
</script>

<style scoped>
/* CSS tetap sama seperti sebelumnya */
.menu-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 0.75rem;
}

.page-header {
  text-align: center;
  margin-bottom: 3rem;
  padding-top: 1rem;
}

.page-title {
  font-size: 2.5rem;
  color: #f59e0b;
  margin-bottom: 0.5rem;
  font-weight: bold;
}

.page-subtitle {
  font-size: 1.1rem;
  color: #cbd5e1;
}

/* Categories */
.menu-categories {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;
  justify-content: center;
  padding: 0 0.5rem;
}

.category-btn {
  background: #334155;
  color: #cbd5e1;
  border: 2px solid #475569;
  padding: 0.75rem 1.25rem;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 0.9rem;
  font-weight: 500;
  white-space: nowrap;
}

.category-btn:hover {
  border-color: #f59e0b;
  color: #f59e0b;
}

.category-btn.active {
  background: #f59e0b;
  color: #1e293b;
  border-color: #f59e0b;
  font-weight: bold;
}

/* Menu Sections */
.menu-sections {
  display: flex;
  flex-direction: column;
  gap: 3rem;
  margin-bottom: 3rem;
}

.menu-section {
  padding: 0 0.5rem;
}

.section-title {
  font-size: 1.75rem;
  color: #f59e0b;
  margin-bottom: 1.5rem;
  font-weight: bold;
  text-align: center;
}

/* Menu Items Grid */
.menu-items-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

.menu-item-card {
  background: #334155;
  border-radius: 20px;
  padding: 1.5rem;
  border: 2px solid #475569;
  transition: all 0.3s;
  overflow: hidden;
}

.menu-item-card:hover {
  border-color: #f59e0b;
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(245, 158, 11, 0.1);
}

.item-image {
  position: relative;
  margin-bottom: 1rem;
  border-radius: 15px;
  overflow: hidden;
}

.product-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 15px;
}

.custom-badge {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  background: linear-gradient(45deg, #3b82f6, #1d4ed8);
  color: white;
  padding: 0.375rem 0.75rem;
  border-radius: 15px;
  font-size: 0.7rem;
  font-weight: 800;
  z-index: 2;
}

.item-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 0.5rem;
  gap: 0.5rem;
}

.item-name {
  font-size: 1.25rem;
  color: #f8fafc;
  font-weight: bold;
  margin: 0;
  flex: 1;
}

.item-badges {
  display: flex;
  gap: 0.5rem;
  flex-shrink: 0;
}

.badge {
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: bold;
  white-space: nowrap;
}

.badge.bestseller {
  background: #dc2626;
  color: white;
}

.badge.new {
  background: #16a34a;
  color: white;
}

.item-description {
  color: #cbd5e1;
  margin-bottom: 1rem;
  line-height: 1.5;
  font-size: 0.9rem;
}

.item-price {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

.current-price {
  font-size: 1.5rem;
  color: #f59e0b;
  font-weight: bold;
}

.original-price {
  font-size: 1rem;
  color: #94a3b8;
  text-decoration: line-through;
}

.item-actions {
  display: flex;
  gap: 0.75rem;
}

.btn-order, .btn-gofood {
  padding: 0.75rem 1rem;
  border: none;
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  text-decoration: none;
  text-align: center;
  flex: 1;
}

.btn-order {
  background: #f59e0b;
  color: #1e293b;
}

.btn-order:hover {
  background: #d97706;
  transform: translateY(-2px);
}

.btn-gofood {
  background: transparent;
  color: #f59e0b;
  border: 2px solid #f59e0b;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.btn-gofood:hover {
  background: #f59e0b;
  color: #1e293b;
}

.delivery-icon {
  width: 16px;
  height: 16px;
  border-radius: 3px;
  object-fit: contain;
}

/* Kotak Kecil List */
.kotak-kecil-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.kotak-kecil-item {
  background: #334155;
  border-radius: 15px;
  padding: 1.25rem;
  border: 2px solid #475569;
  transition: all 0.3s;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.kotak-kecil-item:hover {
  border-color: #f59e0b;
  transform: translateY(-2px);
}

.item-info {
  flex: 1;
}

.kotak-kecil-item .item-name {
  font-size: 1.1rem;
  margin-bottom: 0.25rem;
}

.kotak-kecil-item .item-description {
  font-size: 0.8rem;
  margin-bottom: 0.5rem;
  color: #94a3b8;
}

.custom-tag {
  display: inline-block;
  background: #3b82f6;
  color: white;
  padding: 0.25rem 0.5rem;
  border-radius: 8px;
  font-size: 0.7rem;
  font-weight: 600;
}

.item-details {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.75rem;
  flex-shrink: 0;
}

.kotak-kecil-item .item-price {
  margin-bottom: 0;
}

.kotak-kecil-item .current-price {
  font-size: 1.25rem;
}

.btn-order-small {
  background: #f59e0b;
  color: #1e293b;
  border: none;
  border-radius: 8px;
  padding: 0.5rem 1rem;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  white-space: nowrap;
}

.btn-order-small:hover {
  background: #d97706;
  transform: translateY(-1px);
}

/* Promo Section */
.menu-promo {
  margin-top: 3rem;
  padding: 0 0.5rem;
}

.promo-card {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  border-radius: 20px;
  padding: 2rem;
  display: flex;
  align-items: center;
  gap: 2rem;
}

.promo-icon {
  font-size: 3rem;
}

.promo-content h3 {
  color: #1e293b;
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
  font-weight: bold;
}

.promo-content p {
  color: #1e293b;
  margin-bottom: 1rem;
  opacity: 0.9;
}

.promo-tag {
  background: #1e293b;
  color: #f59e0b;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: bold;
  font-size: 0.9rem;
}

/* Responsive */
@media (max-width: 767px) {
  .menu-page {
    padding: 0 0.5rem;
  }
  
  .page-title {
    font-size: 2rem;
  }
  
  .menu-categories {
    gap: 0.5rem;
  }
  
  .category-btn {
    padding: 0.6rem 1rem;
    font-size: 0.8rem;
  }
  
  .item-actions {
    flex-direction: column;
  }
  
  .kotak-kecil-item {
    flex-direction: column;
    align-items: flex-start;
    text-align: left;
  }
  
  .item-details {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    width: 100%;
  }
  
  .promo-card {
    flex-direction: column;
    text-align: center;
    gap: 1rem;
  }
}

@media (min-width: 768px) {
  .menu-items-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .section-title {
    text-align: left;
  }
}

@media (min-width: 1024px) {
  .menu-items-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>