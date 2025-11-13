<template>
  <div class="beranda">
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-container">
        <div class="hero-content">
          <div class="hero-text">
            <div class="hero-badge">
              <span class="badge-icon">🔥</span>
              <span>Gorengan Premium No. 1 di Bandar Lampung</span>
            </div>
            
            <h1 class="hero-title">
              Pisang Goreng <span class="highlight">Kembung</span> 
              <br>Rasa <span class="highlight">Nyembung</span> di Hati
            </h1>
            
            <p class="hero-description">
              Nikmati sensasi pisang goreng kembung dengan berbagai topping premium 
              yang bikin nagih. Tekstur renyah di luar, lembut di dalam, bikin kamu 
              ketagihan!
            </p>
            
            <div class="hero-buttons">
              <router-link to="/menu" class="btn btn-primary">
                <span class="btn-icon">🍽️</span>
                Lihat Menu
              </router-link>
              <a href="https://gofood.co.id/bandar-lampung/restaurant/pisang-kembung-tanjung-senang-27a6e46e-bfdc-4217-8205-c194c5b45c08" class="btn btn-secondary" target="_blank">
                <img src="/gofood-logo.png" alt="GoFood" class="delivery-icon">
                Pesan Sekarang
              </a>
            </div>
            
            <div class="hero-stats">
              <div class="stat">
                <div class="stat-number">2</div>
                <div class="stat-label">Outlet</div>
              </div>
              <div class="stat">
                <div class="stat-number">4.8⭐</div>
                <div class="stat-label">Rating</div>
              </div>
              <div class="stat">
                <div class="stat-number">15.00</div>
                <div class="stat-label">Buka Setiap Hari</div>
              </div>
            </div>
          </div>
          
          <div class="hero-visual">
            <div class="hero-image">
              <div class="floating-element element-1">
                <img src="/logo-pisbung.png" alt="Pisang Kembung" class="floating-logo">
              </div>
              <div class="floating-element element-2">✨</div>
              <div class="floating-element element-3">🔥</div>
              <div class="image-main">
                <div class="image-placeholder">
                  <img src="/logo-pisbung.png" alt="Pisang Kembung" class="main-logo">
                  <p>Pisang Kembung Premium</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="featured">
      <div class="section-container">
        <div class="section-header">
          <h2 class="section-title">🎯 Menu Andalan</h2>
          <p class="section-subtitle">Pilihan terbaik dari Pisang Kembung</p>
        </div>
        
        <div class="products-grid">
          <!-- Kotak Besar Mix Gabung -->
          <div class="product-card featured-card">
            <div class="product-badge">🔥 Terlaris</div>
            <div class="product-image">
              <img src="/menu/Kotak Besar Mix Gabung.webp" alt="Kotak Besar Mix Gabung" class="product-img">
            </div>
            <div class="product-info">
              <h4 class="product-name">Kotak Besar Mix Gabung</h4>
              <p class="product-description">Pisang goreng kembung + 2 topping mix gabung, diatas pisang topping berpadu, nikmat!!!</p>
              <div class="product-price">
                <span class="price">Rp 38.000</span>
                <span class="original-price">Rp 45.000</span>
              </div>
              <a href="https://gofood.co.id/bandar-lampung/restaurant/pisang-kembung-tanjung-senang-27a6e46e-bfdc-4217-8205-c194c5b45c08" target="_blank" class="btn-order">
                <img src="/gofood-logo.png" alt="GoFood" class="delivery-icon">
                Pesan Sekarang
              </a>
            </div>
          </div>

          <!-- Kotak Besar Gula Aren -->
          <div class="product-card">
            <div class="product-badge">🆕 Baru</div>
            <div class="product-image">
              <img src="/menu/Kotak Besar Gula Aren.webp" alt="Kotak Besar Gula Aren" class="product-img">
            </div>
            <div class="product-info">
              <h4 class="product-name">Kotak Besar Gula Aren</h4>
              <p class="product-description">Pisang Kembung Favorit yang Ditaburi Gula Aren Pilihan</p>
              <div class="product-price">
                <span class="price">Rp 32.000</span>
                <span class="original-price">Rp 38.000</span>
              </div>
              <a href="https://gofood.co.id/bandar-lampung/restaurant/pisang-kembung-tanjung-senang-27a6e46e-bfdc-4217-8205-c194c5b45c08" target="_blank" class="btn-order">
                <img src="/gofood-logo.png" alt="GoFood" class="delivery-icon">
                Pesan Sekarang
              </a>
            </div>
          </div>

          <!-- Pisang Kembung Tiramisu -->
          <div class="product-card">
            <div class="product-image">
              <img src="/menu/Pisang Kembung Tiramisu.webp" alt="Pisang Kembung Tiramisu" class="product-img">
            </div>
            <div class="product-info">
              <h4 class="product-name">Pisang Kembung Tiramisu</h4>
              <p class="product-description">Pisang Goreng Kembung dengan Topping Tiramisu Nikmat</p>
              <div class="product-price">
                <span class="price">Rp 35.000</span>
                <span class="original-price">Rp 42.000</span>
              </div>
              <a href="https://gofood.co.id/bandar-lampung/restaurant/pisang-kembung-tanjung-senang-27a6e46e-bfdc-4217-8205-c194c5b45c08" target="_blank" class="btn-order">
                <img src="/gofood-logo.png" alt="GoFood" class="delivery-icon">
                Pesan Sekarang
              </a>
            </div>
          </div>

          <!-- Kotak Besar Coklat -->
          <div class="product-card">
            <div class="product-image">
              <img src="/menu/Kotak Besar Coklat.webp" alt="Kotak Besar Coklat" class="product-img">
            </div>
            <div class="product-info">
              <h4 class="product-name">Kotak Besar Coklat</h4>
              <p class="product-description">Pisang Kembung Dengan Coklat Favoritmu</p>
              <div class="product-price">
                <span class="price">Rp 35.000</span>
                <span class="original-price">Rp 42.000</span>
              </div>
              <a href="https://gofood.co.id/bandar-lampung/restaurant/pisang-kembung-tanjung-senang-27a6e46e-bfdc-4217-8205-c194c5b45c08" target="_blank" class="btn-order">
                <img src="/gofood-logo.png" alt="GoFood" class="delivery-icon">
                Pesan Sekarang
              </a>
            </div>
          </div>

          <!-- Kotak Besar Krim Keju -->
          <div class="product-card">
            <div class="product-image">
              <img src="/menu/Kotak Besar Krim Keju.webp" alt="Kotak Besar Krim Keju" class="product-img">
            </div>
            <div class="product-info">
              <h4 class="product-name">Kotak Besar Krim Keju</h4>
              <p class="product-description">Pisang Kembung Dengan Keju Cair yang Nikmat</p>
              <div class="product-price">
                <span class="price">Rp 35.000</span>
                <span class="original-price">Rp 42.000</span>
              </div>
              <a href="https://gofood.co.id/bandar-lampung/restaurant/pisang-kembung-tanjung-senang-27a6e46e-bfdc-4217-8205-c194c5b45c08" target="_blank" class="btn-order">
                <img src="/gofood-logo.png" alt="GoFood" class="delivery-icon">
                Pesan Sekarang
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>


    <!-- Featured Products -->
    <section class="featured">
      <div class="section-container">
        <div class="section-header">
          <h2 class="section-title">🎯 Menu Andalan</h2>
          <p class="section-subtitle">Pilihan terbaik dari Pisang Kembung</p>
        </div>
        
        <div class="products-grid">
          <!-- Kotak Besar Mix Gabung -->
          <div class="product-card featured-card">
            <div class="product-badge">🔥 Terlaris</div>
            <div class="product-image">
              <img src="/menu/Kotak Besar Mix Gabung.webp" alt="Kotak Besar Mix Gabung" class="product-img">
            </div>
            <div class="product-info">
              <h4 class="product-name">Kotak Besar Mix Gabung</h4>
              <p class="product-description">Pisang goreng kembung + 2 topping mix gabung, diatas pisang topping berpadu, nikmat!!!</p>
              <div class="product-price">
                <span class="price">Rp 38.000</span>
                <span class="original-price">Rp 45.000</span>
              </div>
              <a href="https://gofood.link/pisang-kembung" target="_blank" class="btn-order">
                <img src="/gofood-logo.png" alt="GoFood" class="delivery-icon">
                Pesan Sekarang
              </a>
            </div>
          </div>

          <!-- Kotak Besar Gula Aren -->
          <div class="product-card">
            <div class="product-badge">🆕 Baru</div>
            <div class="product-image">
              <img src="/menu/Kotak Besar Gula Aren.webp" alt="Kotak Besar Gula Aren" class="product-img">
            </div>
            <div class="product-info">
              <h4 class="product-name">Kotak Besar Gula Aren</h4>
              <p class="product-description">Pisang Kembung Favorit yang Ditaburi Gula Aren Pilihan</p>
              <div class="product-price">
                <span class="price">Rp 32.000</span>
                <span class="original-price">Rp 38.000</span>
              </div>
              <a href="https://gofood.link/pisang-kembung" target="_blank" class="btn-order">
                <img src="/gofood-logo.png" alt="GoFood" class="delivery-icon">
                Pesan Sekarang
              </a>
            </div>
          </div>

          <!-- Pisang Kembung Tiramisu -->
          <div class="product-card">
            <div class="product-image">
              <img src="/menu/Pisang Kembung Tiramisu.webp" alt="Pisang Kembung Tiramisu" class="product-img">
            </div>
            <div class="product-info">
              <h4 class="product-name">Pisang Kembung Tiramisu</h4>
              <p class="product-description">Pisang Goreng Kembung dengan Topping Tiramisu Nikmat</p>
              <div class="product-price">
                <span class="price">Rp 35.000</span>
                <span class="original-price">Rp 42.000</span>
              </div>
              <a href="https://gofood.link/pisang-kembung" target="_blank" class="btn-order">
                <img src="/gofood-logo.png" alt="GoFood" class="delivery-icon">
                Pesan Sekarang
              </a>
            </div>
          </div>

          <!-- Kotak Besar Coklat -->
          <div class="product-card">
            <div class="product-image">
              <img src="/menu/Kotak Besar Coklat.webp" alt="Kotak Besar Coklat" class="product-img">
            </div>
            <div class="product-info">
              <h4 class="product-name">Kotak Besar Coklat</h4>
              <p class="product-description">Pisang Kembung Dengan Coklat Favoritmu</p>
              <div class="product-price">
                <span class="price">Rp 35.000</span>
                <span class="original-price">Rp 42.000</span>
              </div>
              <a href="https://gofood.link/pisang-kembung" target="_blank" class="btn-order">
                <img src="/gofood-logo.png" alt="GoFood" class="delivery-icon">
                Pesan Sekarang
              </a>
            </div>
          </div>

          <!-- Kotak Besar Krim Keju -->
          <div class="product-card">
            <div class="product-image">
              <img src="/menu/Kotak Besar Krim Keju.webp" alt="Kotak Besar Krim Keju" class="product-img">
            </div>
            <div class="product-info">
              <h4 class="product-name">Kotak Besar Krim Keju</h4>
              <p class="product-description">Pisang Kembung Dengan Keju Cair yang Nikmat</p>
              <div class="product-price">
                <span class="price">Rp 35.000</span>
                <span class="original-price">Rp 42.000</span>
              </div>
              <a href="https://gofood.link/pisang-kembung" target="_blank" class="btn-order">
                <img src="/gofood-logo.png" alt="GoFood" class="delivery-icon">
                Pesan Sekarang
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Promo Banner -->
    <section class="promo-banner">
      <div class="promo-container">
        <div class="banner-content">
          <div class="banner-text">
            <h3>🎊 Special Promo Weekend!</h3>
            <p>Diskon 20% untuk semua menu setiap Sabtu & Minggu</p>
            <span class="promo-code">Kode: <strong>WEEKEND20</strong></span>
          </div>
          <div class="banner-illustration">
            🎉
          </div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="features">
      <div class="section-container">
        <div class="section-header">
          <h2 class="section-title">⭐ Kenapa Pilih Pisang Kembung?</h2>
        </div>
        
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">🌱</div>
            <h4>Bahan Premium</h4>
            <p>Menggunakan pisang pilihan dan bahan-bahan berkualitas terbaik</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">⚡</div>
            <h4>Proses Cepat</h4>
            <p>Pesanan diproses dengan cepat tanpa mengurangi kualitas rasa</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">💝</div>
            <h4>Topping Special</h4>
            <p>Berbagai pilihan topping premium yang tidak ditemukan di tempat lain</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">🚚</div>
            <h4>Bisa Delivery</h4>
            <p>Tersedia di GoFood, GrabFood, dan ShopeeFood untuk kemudahan Anda</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="cta-container">
        <div class="cta-content">
          <h2 class="cta-title">Siap Menikmati Kelezatan Pisang Kembung?</h2>
          <p class="cta-description">Pesan sekarang dan rasakan sensasi gorengan premium terbaik di Bandar Lampung</p>
          <div class="cta-buttons">
            <router-link to="/menu" class="btn btn-primary large">
              <span class="btn-icon">🍽️</span>
              Lihat Menu Lengkap
            </router-link>
            <router-link to="/outlet" class="btn btn-secondary large">
              <span class="btn-icon">🏪</span>
              Cari Outlet Terdekat
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// Homepage logic
</script>

<style scoped>
/* ===== RESET CONTAINERS ===== */
.beranda {
  min-height: 100vh;
  overflow-x: hidden;
  margin: 0;
  padding: 0;
}

/* Full width containers for mobile */
.hero-container,
.promo-container {
  width: 100%;
  padding: 0;
  margin: 0;
}

.section-container,
.cta-container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 0.75rem;
}

/* ===== HERO SECTION - FULL BLEED ===== */
.hero {
  background: linear-gradient(135deg, #000000 0%, #1A1A1A 50%, #DC2626 100%);
  padding: 0;
  margin: 0;
  position: relative;
  overflow: hidden;
  min-height: 100vh;
  display: flex;
  align-items: center;
}

.hero::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"><polygon fill="%23FFD700" fill-opacity="0.05" points="0,1000 1000,0 1000,1000"/></svg>');
  background-size: cover;
}

.hero-content {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  align-items: center;
  position: relative;
  z-index: 2;
  width: 100%;
  padding: 1rem 0.75rem;
  max-width: 1200px;
  margin: 0 auto;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  background: linear-gradient(45deg, #DC2626, #FFD700);
  color: #000000;
  padding: 0.375rem 0.75rem;
  border-radius: 50px;
  font-weight: 700;
  font-size: 0.75rem;
  margin-bottom: 1rem;
  box-shadow: 0 4px 15px rgba(220, 38, 38, 0.3);
}

.badge-icon {
  font-size: 0.875rem;
}

.hero-title {
  font-size: 1.75rem;
  color: #FFFFFF;
  margin-bottom: 1rem;
  line-height: 1.2;
  font-weight: 800;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
}

.highlight {
  background: linear-gradient(45deg, #FFD700, #DC2626);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-description {
  font-size: 0.95rem;
  color: #E5E5E5;
  margin-bottom: 1.5rem;
  line-height: 1.5;
  max-width: 600px;
}

.hero-buttons {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.btn {
  padding: 0.875rem 1.25rem;
  border: none;
  border-radius: 50px;
  font-size: 0.9rem;
  font-weight: 700;
  text-decoration: none;
  text-align: center;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  border: 2px solid transparent;
  width: 100%;
}

.btn-primary {
  background: linear-gradient(45deg, #FFD700, #DC2626);
  color: #000000;
  box-shadow: 0 4px 15px rgba(220, 38, 38, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px) scale(1.05);
  box-shadow: 0 6px 20px rgba(220, 38, 38, 0.5);
}

.btn-secondary {
  background: rgba(255, 255, 255, 0.1);
  color: #FFFFFF;
  border: 2px solid #FFD700;
  backdrop-filter: blur(10px);
}

.btn-secondary:hover {
  background: #FFD700;
  color: #000000;
  transform: translateY(-2px);
}

.btn.large {
  padding: 1rem 1.5rem;
  font-size: 0.95rem;
}

.btn-icon {
  font-size: 1.1rem;
}

.delivery-icon {
  width: 20px;
  height: 20px;
  object-fit: contain;
  border-radius: 4px;
}

.hero-stats {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: center;
}

.stat {
  text-align: center;
  flex: 1;
  min-width: 70px;
}

.stat-number {
  font-size: 1.25rem;
  font-weight: 800;
  color: #FFD700;
  margin-bottom: 0.125rem;
}

.stat-label {
  font-size: 0.7rem;
  color: #E5E5E5;
  font-weight: 600;
}

/* Hero Visual */
.hero-visual {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 0.5rem;
}

.hero-image {
  position: relative;
  width: 100%;
  max-width: 320px;
}

.image-main {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border: 2px solid #FFD700;
  border-radius: 15px;
  padding: 1.5rem 1rem;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.image-main::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: linear-gradient(45deg, transparent, rgba(255, 215, 0, 0.1), transparent);
  animation: shine 3s infinite;
}

@keyframes shine {
  0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
  100% { transform: translateX(100%) translateY(100%) rotate(45deg); }
}

.main-logo {
  width: 80px;
  height: 80px;
  object-fit: contain;
  margin-bottom: 0.75rem;
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-8px) scale(1.05); }
}

.image-placeholder p {
  color: #FFD700;
  font-weight: 700;
  font-size: 0.9rem;
}

.floating-element {
  position: absolute;
  animation: float 3s ease-in-out infinite;
}

.floating-logo {
  width: 32px;
  height: 32px;
  object-fit: contain;
}

.element-1 {
  top: -10px;
  left: 10%;
  animation-delay: 0s;
}

.element-2 {
  top: 20%;
  right: 10%;
  animation-delay: 1s;
  font-size: 1.5rem;
}

.element-3 {
  bottom: -5px;
  left: 50%;
  animation-delay: 2s;
  font-size: 1.5rem;
}

@keyframes float {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-10px) rotate(10deg); }
}

/* ===== SECTION STYLES ===== */
.featured,
.features,
.cta-section {
  padding: 2rem 0;
}

.section-header {
  text-align: center;
  margin-bottom: 1.5rem;
  padding: 0 0.5rem;
}

.section-title {
  font-size: 1.5rem;
  color: #FFD700;
  margin-bottom: 0.5rem;
  font-weight: 800;
}

.section-subtitle {
  font-size: 0.9rem;
  color: #E5E5E5;
}

/* ===== FEATURED PRODUCTS ===== */
.featured {
  background: linear-gradient(135deg, #1A1A1A 0%, #000000 100%);
}

.products-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  padding: 0 0.5rem;
}

.product-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border-radius: 15px;
  padding: 1.25rem;
  border: 2px solid rgba(255, 215, 0, 0.2);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.product-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(45deg, #FFD700, #DC2626);
  transform: scaleX(0);
  transition: transform 0.3s;
}

.product-card:hover::before {
  transform: scaleX(1);
}

.product-card:hover {
  transform: translateY(-5px);
  border-color: #FFD700;
  box-shadow: 0 10px 25px rgba(220, 38, 38, 0.2);
}

.featured-card {
  border-color: #FFD700;
  background: linear-gradient(135deg, rgba(255, 215, 0, 0.1), rgba(220, 38, 38, 0.1));
}

.product-badge {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  background: linear-gradient(45deg, #DC2626, #FFD700);
  color: #000000;
  padding: 0.375rem 0.75rem;
  border-radius: 15px;
  font-size: 0.7rem;
  font-weight: 800;
  z-index: 2;
}

.product-image {
  text-align: center;
  margin-bottom: 0.75rem;
}

.product-img {
  width: 100%;
  height: 200px;
  object-fit: contain;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.05);
  padding: 0.5rem;
}

.product-info {
  text-align: center;
}

.product-name {
  font-size: 1.1rem;
  color: #FFFFFF;
  margin-bottom: 0.5rem;
  font-weight: 700;
}

.product-description {
  color: #E5E5E5;
  margin-bottom: 0.75rem;
  line-height: 1.4;
  font-size: 0.8rem;
}

.product-price {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.price {
  font-size: 1.25rem;
  color: #FFD700;
  font-weight: 800;
}

.original-price {
  font-size: 0.85rem;
  color: #94A3B8;
  text-decoration: line-through;
}

.btn-order {
  width: 100%;
  padding: 0.75rem 1rem;
  background: linear-gradient(45deg, #FFD700, #DC2626);
  color: #000000;
  border: none;
  border-radius: 50px;
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.375rem;
  text-decoration: none;
}

.btn-order:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(220, 38, 38, 0.4);
}

/* ===== PROMO BANNER ===== */
.promo-banner {
  background: linear-gradient(135deg, #FFD700 0%, #DC2626 100%);
  padding: 2rem 0;
  margin: 0;
  position: relative;
  overflow: hidden;
}

.promo-banner::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="2" fill="%23FFFFFF" fill-opacity="0.2"/></svg>');
  background-size: 50px 50px;
}

.banner-content {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  align-items: center;
  text-align: center;
  position: relative;
  z-index: 2;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 0.75rem;
}

.banner-text h3 {
  font-size: 1.5rem;
  color: #000000;
  margin-bottom: 0.75rem;
  font-weight: 800;
}

.banner-text p {
  font-size: 0.9rem;
  color: #000000;
  margin-bottom: 0.75rem;
  opacity: 0.9;
}

.promo-code {
  display: inline-block;
  background: #000000;
  color: #FFD700;
  padding: 0.5rem 1rem;
  border-radius: 50px;
  font-weight: 800;
  font-size: 0.85rem;
}

.banner-illustration {
  font-size: 2.5rem;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

/* ===== FEATURES SECTION ===== */
.features {
  background: linear-gradient(135deg, #000000 0%, #1A1A1A 100%);
}

.features-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  padding: 0 0.5rem;
}

.feature-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  padding: 1.5rem 1rem;
  border-radius: 15px;
  text-align: center;
  border: 2px solid rgba(255, 215, 0, 0.2);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.feature-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 215, 0, 0.1), transparent);
  transition: left 0.5s;
}

.feature-card:hover::before {
  left: 100%;
}

.feature-card:hover {
  border-color: #FFD700;
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(220, 38, 38, 0.2);
}

.feature-icon {
  font-size: 2.5rem;
  margin-bottom: 0.75rem;
}

.feature-card h4 {
  font-size: 1.1rem;
  color: #FFD700;
  margin-bottom: 0.5rem;
  font-weight: 700;
}

.feature-card p {
  color: #E5E5E5;
  line-height: 1.4;
  font-size: 0.8rem;
}

/* ===== CTA SECTION ===== */
.cta-section {
  background: linear-gradient(135deg, #DC2626 0%, #000000 100%);
  text-align: center;
  padding: 2rem 0;
}

.cta-title {
  font-size: 1.5rem;
  color: #FFFFFF;
  margin-bottom: 0.75rem;
  font-weight: 800;
}

.cta-description {
  font-size: 0.9rem;
  color: #E5E5E5;
  margin-bottom: 1.5rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.cta-buttons {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  justify-content: center;
  align-items: center;
  max-width: 350px;
  margin: 0 auto;
}

/* ===== MOBILE FIXES - FULL BLEED ===== */
@media (max-width: 767px) {
  /* Remove all padding/margin for full bleed */
  .beranda {
    margin: 0;
    padding: 0;
  }
  
  .hero {
    padding: 0;
    margin: 0;
  }
  
  .hero-container {
    padding: 0 !important;
    margin: 0 !important;
    max-width: 100% !important;
  }
  
  .hero-content {
    padding: 1rem 0.75rem !important;
    margin: 0 auto !important;
  }
  
  .featured,
  .features,
  .cta-section {
    padding: 2rem 0;
    margin: 0;
  }
  
  .section-container,
  .cta-container {
    padding: 0 0.75rem !important;
    margin: 0 auto !important;
    max-width: 100% !important;
  }
  
  .promo-banner {
    padding: 2rem 0;
    margin: 0;
  }
  
  .banner-content {
    padding: 0 0.75rem !important;
  }
  
  /* Ensure content doesn't touch edges */
  .products-grid,
  .features-grid {
    padding: 0 0.5rem;
  }
  
  .section-header {
    padding: 0 0.5rem;
  }
  
  /* Adjust logo sizes for mobile */
  .main-logo {
    width: 60px;
    height: 60px;
  }
  
  .floating-logo {
    width: 24px;
    height: 24px;
  }
  
  .product-img {
    height: 160px;
  }
}

/* ===== RESPONSIVE DESIGN ===== */

/* Tablet */
@media (min-width: 768px) {
  .hero-content {
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
    padding: 2rem 1rem;
  }
  
  .hero-buttons {
    flex-direction: row;
  }
  
  .btn {
    width: auto;
    min-width: 140px;
  }
  
  .products-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
    padding: 0 1rem;
  }
  
  .features-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
    padding: 0 1rem;
  }
  
  .banner-content {
    grid-template-columns: 2fr 1fr;
    text-align: left;
    padding: 0 1rem;
  }
  
  .cta-buttons {
    flex-direction: row;
    max-width: none;
  }
  
  .hero-title {
    font-size: 2.25rem;
  }
  
  .section-title {
    font-size: 2rem;
  }
  
  .featured,
  .features,
  .cta-section {
    padding: 3rem 0;
  }
  
  /* Reset mobile full bleed for tablet */
  .section-container,
  .cta-container {
    padding: 0 1.5rem;
    max-width: 1200px;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .hero-content {
    padding: 3rem 1.5rem;
  }
  
  .products-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  
  .features-grid {
    grid-template-columns: repeat(4, 1fr);
  }
  
  .hero-title {
    font-size: 2.75rem;
  }
  
  .section-container,
  .cta-container {
    padding: 0 1.5rem;
  }
}

/* Widescreen */
@media (min-width: 1440px) {
  .hero-title {
    font-size: 3.25rem;
  }
  
  .section-title {
    font-size: 2.5rem;
  }
  
  .hero-content,
  .section-container,
  .cta-container {
    max-width: 1200px;
  }
}
</style>