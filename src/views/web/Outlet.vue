<template>
  <div class="outlet-page">
    <!-- Page Header -->
    <div class="page-header">
      <h1 class="page-title">🏪 Outlet Pisang Kembung</h1>
      <p class="page-subtitle">Kunjungi outlet terdekat dan rasakan kenikmatan pisang goreng premium kami</p>
    </div>

    <!-- Outlet List -->
    <div class="outlet-list">
      <div 
        v-for="outlet in outlets" 
        :key="outlet.id"
        class="outlet-card"
      >
        <div class="outlet-header">
          <div class="outlet-icon">🏪</div>
          <div class="outlet-info">
            <h3 class="outlet-name">{{ outlet.name }}</h3>
            <div class="outlet-status" :class="outlet.status">
              {{ outlet.status === 'open' ? '🟢 Buka' : '🔴 Tutup' }}
            </div>
          </div>
        </div>

        <div class="outlet-details">
          <div class="detail-item">
            <span class="detail-icon">📍</span>
            <span class="detail-text">{{ outlet.address }}</span>
          </div>
          
          <div class="detail-item">
            <span class="detail-icon">🕒</span>
            <span class="detail-text">{{ outlet.hours }}</span>
          </div>
        </div>

        <div class="outlet-actions">
          <a 
            :href="outlet.mapsLink" 
            target="_blank" 
            class="btn btn-maps"
          >
            🗺️ Buka Maps
          </a>
          <a 
            :href="outlet.gofoodLink" 
            target="_blank" 
            class="btn btn-order"
          >
            📱 Pesan Online
          </a>
        </div>

        <div class="outlet-features">
          <span 
            v-for="feature in outlet.features" 
            :key="feature"
            class="feature-tag"
          >
            {{ feature }}
          </span>
        </div>
      </div>
    </div>

    <!-- Delivery Info -->
    <div class="delivery-info">
      <div class="info-card">
        <div class="info-icon">🚚</div>
        <div class="info-content">
          <h3>Pesan Delivery</h3>
          <p>Kami tersedia di platform delivery favorit Anda</p>
          <div class="delivery-platforms">
            <a href="https://gofood.co.id/bandar-lampung/restaurant/pisang-kembung-tanjung-senang-27a6e46e-bfdc-4217-8205-c194c5b45c08" target="_blank" class="platform-link">🍔 GoFood</a>
            <a href="#" class="platform-link">🟢 GrabFood</a>
            <a href="#" class="platform-link">🟠 ShopeeFood</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

interface Outlet {
  id: number;
  name: string;
  address: string;
  hours: string;
  status: 'open' | 'closed';
  mapsLink: string;
  gofoodLink: string;
  features: string[];
  openTime: number; // Format: 1600 untuk 16:00
  closeTime: number; // Format: 2300 untuk 23:00
}

const outlets = ref<Outlet[]>([
  {
    id: 1,
    name: 'Pisang Kembung Tanjung Senang',
    address: 'Jl. Ratu Dibalau No.35, Tj. Senang, Kec. Tj. Senang, Kota Bandar Lampung, Lampung',
    hours: '16:00 - 23:00 (Setiap Hari)',
    status: 'open',
    mapsLink: 'https://goo.gl/maps/QpDeF4UvTbTVNkem9',
    gofoodLink: 'https://gofood.co.id/bandar-lampung/restaurant/pisang-kembung-tanjung-senang-27a6e46e-bfdc-4217-8205-c194c5b45c08',
    features: ['🏠 Dine-in', '🚗 Takeaway', '🚚 Delivery', '💳 QRIS'],
    openTime: 1600,
    closeTime: 2300
  },
  {
    id: 2,
    name: 'Pisang Kembung Kedaton',
    address: 'Jl. Panglima Polim No.75, Gedong Air, Kec. Tj. Karang Bar., Kota Bandar Lampung',
    hours: '15:00 - 23:00 (Setiap Hari)',
    status: 'open',
    mapsLink: 'https://maps.app.goo.gl/VW7hjxZnEyVCNcdy8',
    gofoodLink: 'https://gofood.co.id/bandar-lampung/restaurant/pisang-kembung-kedaton-11360861-514e-45ad-904c-44f909ee2ccb',
    features: ['🏠 Dine-in', '🚗 Takeaway', '🚚 Delivery', '💳 QRIS'],
    openTime: 1500,
    closeTime: 2300
  }
])

// Function to check if outlet is currently open based on hours
const checkOutletStatus = () => {
  const now = new Date()
  const currentTime = now.getHours() * 100 + now.getMinutes() // Format: 1430 for 14:30
  
  outlets.value.forEach(outlet => {
    outlet.status = (currentTime >= outlet.openTime && currentTime <= outlet.closeTime) ? 'open' : 'closed'
  })
}

onMounted(() => {
  checkOutletStatus()
  // Update status every minute
  const interval = setInterval(checkOutletStatus, 60000)
  
  onUnmounted(() => {
    clearInterval(interval)
  })
})
</script>

<style scoped>
.outlet-page {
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

/* Outlet List */
.outlet-list {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  margin-bottom: 3rem;
}

.outlet-card {
  background: #334155;
  border-radius: 20px;
  padding: 2rem;
  border: 2px solid #475569;
  transition: all 0.3s;
}

.outlet-card:hover {
  border-color: #f59e0b;
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(245, 158, 11, 0.1);
}

.outlet-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.outlet-icon {
  font-size: 2.5rem;
}

.outlet-info {
  flex: 1;
}

.outlet-name {
  font-size: 1.5rem;
  color: #f8fafc;
  margin-bottom: 0.5rem;
  font-weight: bold;
}

.outlet-status {
  display: inline-block;
  padding: 0.25rem 1rem;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: bold;
}

.outlet-status.open {
  background: #16a34a;
  color: white;
}

.outlet-status.closed {
  background: #dc2626;
  color: white;
}

/* Outlet Details */
.outlet-details {
  margin-bottom: 1.5rem;
}

.detail-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1rem;
}

.detail-icon {
  font-size: 1.25rem;
  flex-shrink: 0;
}

.detail-text {
  color: #cbd5e1;
  line-height: 1.5;
}

/* Outlet Actions */
.outlet-actions {
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.btn {
  padding: 0.75rem 1.5rem;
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

.btn-maps {
  background: #3b82f6;
  color: white;
}

.btn-maps:hover {
  background: #2563eb;
  transform: translateY(-2px);
}

.btn-order {
  background: #f59e0b;
  color: #1e293b;
}

.btn-order:hover {
  background: #d97706;
  transform: translateY(-2px);
}

/* Outlet Features */
.outlet-features {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.feature-tag {
  background: #475569;
  color: #cbd5e1;
  padding: 0.5rem 1rem;
  border-radius: 15px;
  font-size: 0.875rem;
  font-weight: 500;
}

/* Delivery Info */
.delivery-info {
  margin-top: 3rem;
}

.info-card {
  background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
  border-radius: 20px;
  padding: 2rem;
  display: flex;
  align-items: center;
  gap: 2rem;
  border: 2px solid #f59e0b;
}

.info-icon {
  font-size: 3rem;
}

.info-content h3 {
  color: #f59e0b;
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
  font-weight: bold;
}

.info-content p {
  color: #cbd5e1;
  margin-bottom: 1rem;
}

.delivery-platforms {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.platform-link {
  background: #475569;
  color: #f59e0b;
  padding: 0.75rem 1.5rem;
  border-radius: 10px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s;
  border: 2px solid transparent;
}

.platform-link:hover {
  background: #f59e0b;
  color: #1e293b;
  border-color: #f59e0b;
  transform: translateY(-2px);
}

/* Responsive */
@media (max-width: 767px) {
  .outlet-page {
    padding: 0 0.5rem;
  }
  
  .page-title {
    font-size: 2rem;
  }
  
  .outlet-actions {
    flex-direction: column;
  }
  
  .info-card {
    flex-direction: column;
    text-align: center;
    gap: 1rem;
  }
  
  .delivery-platforms {
    justify-content: center;
  }
  
  .outlet-card {
    padding: 1.5rem;
  }
}

@media (min-width: 768px) {
  .outlet-list {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .outlet-list {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>