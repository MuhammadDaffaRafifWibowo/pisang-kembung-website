<template>
  <div class="layout-web">
    <!-- Top Header -->
    <header class="header">
      <div class="main-container">
        <div class="header-content">
          <!-- Logo Section -->
          <div class="logo-section">
            <h1 class="logo">
              <img src="/logo-pisbung.png" alt="Pisang Kembung" class="logo-image">
              Pisang Kembung
            </h1>
            <p class="tagline">Gorengan Premium Rasa Juara!</p>
          </div>
          
          <!-- Desktop Navigation -->
          <nav class="desktop-nav">
            <router-link to="/" class="nav-link">🏠 Beranda</router-link>
            <router-link to="/menu" class="nav-link">📋 Menu</router-link>
            <router-link to="/outlet" class="nav-link">🏪 Outlet</router-link>
            <router-link to="/tentang" class="nav-link">👥 Tentang</router-link>
            <router-link to="/kontak" class="nav-link">📞 Kontak</router-link>
          </nav>

          <!-- CTA Buttons -->
          <div class="header-actions">
            <a href="https://gofood.co.id/bandar-lampung/restaurant/pisang-kembung-tanjung-senang-27a6e46e-bfdc-4217-8205-c194c5b45c08" target="_blank" class="btn-order">
              <img src="/gofood-logo.png" alt="GoFood" class="delivery-icon">
              Pesan Sekarang
            </a>
          </div>

          <!-- Mobile Menu Button -->
          <button class="mobile-menu-btn" @click="toggleMobileMenu" :class="{ 'active': isMobileMenuOpen }">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="main-content">
      <div class="main-container">
        <router-view />
      </div>
    </main>

    <!-- Bottom Navigation - Mobile Only -->
    <nav class="bottom-nav">
      <router-link to="/" class="nav-item">
        <span class="nav-icon">🏠</span>
        <span class="nav-label">Beranda</span>
      </router-link>
      <router-link to="/menu" class="nav-item">
        <span class="nav-icon">📋</span>
        <span class="nav-label">Menu</span>
      </router-link>
      <router-link to="/outlet" class="nav-item">
        <span class="nav-icon">🏪</span>
        <span class="nav-label">Outlet</span>
      </router-link>
      <router-link to="/kontak" class="nav-item">
        <span class="nav-icon">📞</span>
        <span class="nav-label">Kontak</span>
      </router-link>
    </nav>

    <!-- PWA Install Banner -->
    <PWAInstall />

    <!-- Footer -->
    <footer class="footer">
      <div class="main-container">
        <div class="footer-content">
          <!-- Brand Info -->
          <div class="footer-brand">
            <div class="brand-logo">
              <img src="/logo-pisbung.png" alt="Pisang Kembung" class="footer-logo">
            </div>
            <h3>Pisang Kembung</h3>
            <p>Gorengan premium dengan cita rasa terbaik yang bikin nagih!</p>
            <div class="social-links">
              <a href="https://www.instagram.com/pisangkembung/" target="_blank" class="social-link">
                <img src="/instagram-logo.png" alt="Instagram" class="social-icon">
                Instagram
              </a>
            </div>
          </div>

          <!-- Quick Links -->
          <div class="footer-links">
            <h4>Quick Links</h4>
            <router-link to="/menu">📋 Menu Kami</router-link>
            <router-link to="/outlet">🏪 Outlet</router-link>
            <router-link to="/tentang">👥 Tentang Kami</router-link>
            <router-link to="/kontak">📞 Kontak</router-link>
          </div>

          <!-- Contact Info -->
          <div class="footer-contact">
            <h4>Follow Kami</h4>
            <div class="contact-item">
              <img src="/instagram-logo.png" alt="Instagram" class="contact-icon-img">
              <a href="https://www.instagram.com/pisangkembung/" target="_blank" class="instagram-link">@pisangkembung</a>
            </div>
            <div class="contact-item">
              <img src="/gofood-logo.png" alt="GoFood" class="contact-icon-img">
              <span>GoFood: Pisang Kembung</span>
            </div>
            <div class="contact-item">
              <span class="contact-icon">🕒</span>
              <span>15:00 - 23:00 WIB</span>
            </div>
          </div>

          <!-- Delivery Platforms -->
          <div class="footer-delivery">
            <h4>Pesan Via</h4>
            <div class="delivery-badges">
              <a href="https://gofood.co.id/bandar-lampung/restaurant/pisang-kembung-tanjung-senang-27a6e46e-bfdc-4217-8205-c194c5b45c08" target="_blank" class="delivery-badge">
                <img src="/gofood-logo.png" alt="GoFood" class="delivery-logo">
                GoFood
              </a>
              <a href="#" class="delivery-badge">
                <img src="/grabfood-logo.png" alt="GrabFood" class="delivery-logo">
                GrabFood
              </a>
              <a href="#" class="delivery-badge">
                <img src="/shopeefood-logo.png" alt="ShopeeFood" class="delivery-logo">
                ShopeeFood
              </a>
            </div>
          </div>
        </div>
        
        <!-- Footer Bottom -->
        <div class="footer-bottom">
          <p>&copy; 2024 Pisang Kembung. All rights reserved.</p>
          <p>Dibuat dengan ❤️ untuk pecinta gorengan premium</p>
          <p class="credit">Developed by <a href="https://mdrwb.web.id" target="_blank" class="credit-link">mdrwb.web.id</a> - Tim IT Rajanet-2</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import PWAInstall from '@/components/PWAInstall.vue'

const isMobileMenuOpen = ref(false)

// Console log credits dengan style yang keren
const showConsoleCredits = () => {
  console.log(`%c
 🍌 PISANG KEMBUNG 🍌
 
 Website developed with ❤️
 By mdrwb.web.id - Tim IT Rajanet-2
 https://mdrwb.web.id
 
 Gorengan Premium Rasa Juara!
  `, 
  'background: linear-gradient(45deg, #FFD700, #DC2626); color: #000; font-weight: bold; font-size: 14px; padding: 20px; border-radius: 10px;'
  )
}

// PWA Detection dengan TypeScript fix
const checkPWA = () => {
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches
  
  // Type-safe check for standalone mode (iOS)
  const isIOSStandalone = 'standalone' in window.navigator && (window.navigator as any).standalone
  
  const isPWA = isStandalone || isIOSStandalone
  
  if (isPWA) {
    console.log('📱 Running as PWA')
    document.documentElement.classList.add('pwa-mode')
  }
  
  return isPWA
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

const handleEscapeKey = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    closeMobileMenu()
  }
}

const handleResize = () => {
  if (window.innerWidth >= 768) {
    closeMobileMenu()
  }
}

onMounted(() => {
  showConsoleCredits()
  checkPWA()
  
  window.addEventListener('keydown', handleEscapeKey)
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleEscapeKey)
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
/* ===== VARIABLES & RESET ===== */
.layout-web {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg, #1A1A1A 0%, #000000 100%);
  color: #FFFFFF;
  font-family: 'Segoe UI', system-ui, sans-serif;
}

.main-container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

/* ===== HEADER ===== */
.header {
  background: rgba(0, 0, 0, 0.95);
  backdrop-filter: blur(20px);
  border-bottom: 3px solid #FFD700;
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 4px 20px rgba(220, 38, 38, 0.2);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;
  position: relative;
}

.logo-section {
  flex: 1;
}

.logo {
  font-size: 1.75rem;
  background: linear-gradient(45deg, #FFD700, #DC2626);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 0.25rem;
  font-weight: 800;
  text-shadow: 0 2px 10px rgba(255, 215, 0, 0.3);
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.logo-image {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  object-fit: contain; 
  background: transparent; 
}

.tagline {
  font-size: 0.875rem;
  color: #FFD700;
  opacity: 0.9;
  font-weight: 500;
}

/* ===== DESKTOP NAVIGATION ===== */
.desktop-nav {
  display: none;
  gap: 0.5rem;
  align-items: center;
}

.nav-link {
  color: #FFFFFF;
  text-decoration: none;
  padding: 0.75rem 1.25rem;
  border-radius: 50px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  font-weight: 600;
  border: 2px solid transparent;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
}

.nav-link:hover {
  background: linear-gradient(45deg, #DC2626, #FFD700);
  color: #000000;
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(220, 38, 38, 0.4);
}

.nav-link.router-link-active {
  background: linear-gradient(45deg, #FFD700, #DC2626);
  color: #000000;
  font-weight: 700;
  box-shadow: 0 4px 15px rgba(255, 215, 0, 0.4);
}

/* ===== HEADER ACTIONS ===== */
.header-actions {
  display: none;
}

.btn-order {
  background: linear-gradient(45deg, #DC2626, #FFD700);
  color: #000000;
  padding: 0.75rem 1.5rem;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 700;
  border: none;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 15px rgba(220, 38, 38, 0.3);
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.btn-order:hover {
  transform: translateY(-2px) scale(1.05);
  box-shadow: 0 8px 25px rgba(220, 38, 38, 0.5);
}

.delivery-icon {
  width: 20px;
  height: 20px;
  border-radius: 4px;
  object-fit: contain;
  background: transparent;
}

/* ===== MOBILE MENU BUTTON ===== */
.mobile-menu-btn {
  display: flex;
  flex-direction: column;
  background: linear-gradient(45deg, #FFD700, #DC2626);
  border: none;
  cursor: pointer;
  padding: 0.75rem;
  gap: 4px;
  border-radius: 8px;
  transition: all 0.3s;
  width: 44px;
  height: 44px;
  justify-content: center;
  align-items: center;
}

.mobile-menu-btn span {
  width: 20px;
  height: 2px;
  background: #000000;
  transition: 0.3s;
  border-radius: 2px;
}

.mobile-menu-btn.active span:nth-child(1) {
  transform: rotate(45deg) translate(6px, 6px);
}

.mobile-menu-btn.active span:nth-child(2) {
  opacity: 0;
}

.mobile-menu-btn.active span:nth-child(3) {
  transform: rotate(-45deg) translate(6px, -6px);
}

/* ===== BOTTOM NAVIGATION ===== */
.bottom-nav {
  display: none;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.95);
  backdrop-filter: blur(20px);
  border-top: 2px solid #FFD700;
  padding: 0.75rem 1rem;
  z-index: 1000;
  box-shadow: 0 -4px 20px rgba(220, 38, 38, 0.2);
}

.bottom-nav .nav-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-decoration: none;
  padding: 0.5rem;
  border-radius: 12px;
  transition: all 0.3s;
  color: #FFFFFF;
  background: rgba(255, 255, 255, 0.05);
}

.bottom-nav .nav-item:hover {
  background: linear-gradient(45deg, #DC2626, #FFD700);
  color: #000000;
  transform: translateY(-3px);
}

.bottom-nav .nav-item.router-link-active {
  background: linear-gradient(45deg, #FFD700, #DC2626);
  color: #000000;
  font-weight: 700;
}

.bottom-nav .nav-icon {
  font-size: 1.25rem;
  margin-bottom: 0.25rem;
}

.bottom-nav .nav-label {
  font-size: 0.75rem;
  font-weight: 600;
}

/* ===== MAIN CONTENT ===== */
.main-content {
  flex: 1;
  padding: 1rem 0;
  background: linear-gradient(135deg, #1A1A1A 0%, #000000 100%);
  padding-bottom: 80px;
}

/* ===== FOOTER ===== */
.footer {
  background: rgba(0, 0, 0, 0.95);
  border-top: 3px solid #FFD700;
  padding: 3rem 0 1rem;
  margin-top: auto;
  backdrop-filter: blur(20px);
}

.footer-content {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  margin-bottom: 2rem;
}

.footer-brand {
  text-align: center;
}

.brand-logo {
  margin-bottom: 1rem;
}

.footer-logo {
  width: 80px;
  height: 80px;
  border-radius: 12px;
  object-fit: contain;
  background: transparent;
}

.footer-brand h3 {
  color: #FFD700;
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
  font-weight: 700;
}

.footer-brand p {
  color: #FFFFFF;
  margin-bottom: 1.5rem;
  opacity: 0.9;
}

.social-links {
  display: flex;
  justify-content: center;
  gap: 1rem;
}

.social-link {
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(45deg, #DC2626, #FFD700);
  color: #000000;
  padding: 0.75rem 1.5rem;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s;
  border: 2px solid transparent;
  gap: 0.5rem;
}

.social-link:hover {
  transform: translateY(-3px) scale(1.05);
  box-shadow: 0 8px 20px rgba(220, 38, 38, 0.4);
}

.social-icon {
  width: 20px;
  height: 20px;
  object-fit: contain;
}

.footer-links h4,
.footer-contact h4,
.footer-delivery h4 {
  color: #FFD700;
  margin-bottom: 1rem;
  font-size: 1.2rem;
  font-weight: 700;
}

.footer-links a {
  display: block;
  color: #FFFFFF;
  text-decoration: none;
  padding: 0.5rem 0;
  transition: all 0.3s;
  opacity: 0.9;
}

.footer-links a:hover {
  color: #FFD700;
  transform: translateX(5px);
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
  color: #FFFFFF;
  opacity: 0.9;
}

.contact-icon {
  font-size: 1.1rem;
  width: 20px;
  text-align: center;
  color: #FFD700;
}

.contact-icon-img {
  width: 20px;
  height: 20px;
  object-fit: contain;
}

.instagram-link {
  color: #FFFFFF;
  text-decoration: none;
  transition: color 0.3s;
}

.instagram-link:hover {
  color: #FFD700;
}

.delivery-badges {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.delivery-badge {
  background: linear-gradient(45deg, #DC2626, #FFD700);
  color: #000000;
  padding: 0.75rem 1rem;
  border-radius: 10px;
  text-decoration: none;
  font-weight: 700;
  text-align: center;
  transition: all 0.3s;
  border: 2px solid transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.delivery-badge:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(220, 38, 38, 0.4);
}

.delivery-logo {
  width: 24px;
  height: 24px;
  border-radius: 4px;
  object-fit: contain;
  background: transparent;
}

.footer-bottom {
  border-top: 1px solid rgba(255, 215, 0, 0.3);
  padding-top: 1.5rem;
  text-align: center;
  color: #FFD700;
  font-size: 0.875rem;
}

.footer-bottom p {
  margin-bottom: 0.5rem;
  opacity: 0.8;
}

.credit {
  font-size: 0.8rem;
  color: #FFD700;
  opacity: 0.7;
  margin-top: 0.5rem;
}

.credit-link {
  color: #FFD700;
  text-decoration: none;
  transition: all 0.3s;
}

.credit-link:hover {
  color: #FFFFFF;
  text-decoration: underline;
}

/* ===== MOBILE FIX - SEMBUNYIKAN SEMUA HEADER MENU ===== */
@media (max-width: 767px) {
  /* Sembunyikan desktop nav */
  .desktop-nav {
    display: none !important;
  }
  
  /* Sembunyikan header actions */
  .header-actions {
    display: none !important;
  }
  
  /* Sembunyikan mobile menu button juga */
  .mobile-menu-btn {
    display: none !important;
  }
  
  /* Logo section full width */
  .logo-section {
    flex: 1;
    text-align: center;
  }
  
  /* Logo compact */
  .logo {
    font-size: 1.4rem !important;
    margin-bottom: 0 !important;
    justify-content: center;
  }
  
  .logo-image {
    width: 28px;
    height: 28px;
  }
  
  /* Sembunyikan tagline */
  .tagline {
    display: none !important;
  }
  
  /* Header super minimal */
  .header {
    min-height: 50px;
  }
  
  .header-content {
    padding: 0.5rem 0 !important;
    min-height: 50px;
    justify-content: center;
  }
  
  /* Bottom nav tetap muncul */
  .bottom-nav {
    display: flex !important;
  }
  
  /* Main content adjustment untuk bottom nav */
  .main-content {
    padding-bottom: 80px !important;
  }
  
  /* Footer adjustment untuk bottom nav */
  .footer {
    padding-bottom: 80px !important;
  }
}

/* ===== RESPONSIVE DESIGN ===== */

/* TABLET (768px+) */
@media (min-width: 768px) {
  .main-container {
    padding: 0 1.5rem;
  }

  .desktop-nav {
    display: flex;
  }

  .header-actions {
    display: block;
  }

  .mobile-menu-btn {
    display: none;
  }

  .bottom-nav {
    display: none;
  }

  .main-content {
    padding-bottom: 2rem;
  }

  .footer-content {
    grid-template-columns: repeat(2, 1fr);
  }

  .footer-brand {
    text-align: left;
  }

  .social-links {
    justify-content: flex-start;
  }

  .delivery-badges {
    flex-direction: row;
  }

  .delivery-badge {
    flex: 1;
  }
}

/* DESKTOP (1024px+) */
@media (min-width: 1024px) {
  .main-container {
    padding: 0 2rem;
  }

  .logo {
    font-size: 2rem;
  }

  .logo-image {
    width: 36px;
    height: 36px;
  }

  .tagline {
    font-size: 1rem;
  }

  .footer-content {
    grid-template-columns: repeat(4, 1fr);
  }

  .main-content {
    padding: 3rem 0;
  }

  .desktop-nav {
    gap: 1rem;
  }

  .nav-link {
    padding: 0.75rem 1.5rem;
  }
}

/* WIDESCREEN (1440px+) */
@media (min-width: 1440px) {
  .main-container {
    max-width: 1400px;
  }

  .header-content {
    padding: 1.25rem 0;
  }

  .logo {
    font-size: 2.25rem;
  }

  .logo-image {
    width: 40px;
    height: 40px;
  }

  .main-content {
    padding: 4rem 0;
  }
}

@media (min-width: 1920px) {
  .main-container {
    max-width: 1600px;
  }

  .logo {
    font-size: 2.5rem;
  }

  .logo-image {
    width: 44px;
    height: 44px;
  }

  .nav-link {
    padding: 1rem 2rem;
    font-size: 1.1rem;
  }

  .btn-order {
    padding: 1rem 2rem;
    font-size: 1.1rem;
  }
}

/* EXTRA SMALL MOBILE */
@media (max-width: 360px) {
  .main-container {
    padding: 0 0.75rem;
  }

  .logo {
    font-size: 1.2rem;
  }

  .logo-image {
    width: 24px;
    height: 24px;
  }

  .bottom-nav .nav-label {
    font-size: 0.7rem;
  }

  .bottom-nav {
    padding: 0.5rem 0.5rem;
  }
}

/* PWA MODE STYLES */
:global(.pwa-mode) .header {
  padding-top: env(safe-area-inset-top);
}

:global(.pwa-mode) .bottom-nav {
  padding-bottom: env(safe-area-inset-bottom);
}

/* SMOOTH SCROLLING */
html {
  scroll-behavior: smooth;
}

/* CUSTOM SCROLLBAR */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #1A1A1A;
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(45deg, #FFD700, #DC2626);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(45deg, #DC2626, #FFD700);
}
</style>