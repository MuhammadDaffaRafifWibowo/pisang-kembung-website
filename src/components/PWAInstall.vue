<template>
  <div v-if="showInstallBanner" class="pwa-install-banner">
    <div class="pwa-content">
      <div class="pwa-icon">📱</div>
      <div class="pwa-text">
        <h4>Install Pisang Kembung App</h4>
        <p>Dapatkan pengalaman terbaik dengan aplikasi kami</p>
      </div>
      <div class="pwa-actions">
        <button @click="installApp" class="btn-install">Install</button>
        <button @click="dismissBanner" class="btn-dismiss">Nanti</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const showInstallBanner = ref(false)
let deferredPrompt: any = null

onMounted(() => {
  // Listen for beforeinstallprompt event
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    deferredPrompt = e
    showInstallBanner.value = true
  })

  // Check if app is already installed
  window.addEventListener('appinstalled', () => {
    console.log('✅ PWA installed successfully')
    showInstallBanner.value = false
    deferredPrompt = null
  })
})

const installApp = async () => {
  if (deferredPrompt) {
    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice
    if (outcome === 'accepted') {
      console.log('✅ User accepted PWA install')
    }
    showInstallBanner.value = false
    deferredPrompt = null
  }
}

const dismissBanner = () => {
  showInstallBanner.value = false
  // Store dismissal in localStorage
  localStorage.setItem('pwaBannerDismissed', 'true')
}
</script>

<style scoped>
.pwa-install-banner {
  position: fixed;
  bottom: 80px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
  border: 2px solid #f59e0b;
  border-radius: 15px;
  padding: 1rem;
  margin: 1rem;
  max-width: 400px;
  width: calc(100% - 2rem);
  box-shadow: 0 10px 25px rgba(245, 158, 11, 0.3);
  z-index: 10000;
  animation: slideUp 0.3s ease-out;
}

@keyframes slideUp {
  from {
    transform: translateX(-50%) translateY(100%);
    opacity: 0;
  }
  to {
    transform: translateX(-50%) translateY(0);
    opacity: 1;
  }
}

.pwa-content {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.pwa-icon {
  font-size: 2rem;
  flex-shrink: 0;
}

.pwa-text {
  flex: 1;
}

.pwa-text h4 {
  color: #f59e0b;
  margin-bottom: 0.25rem;
  font-weight: bold;
}

.pwa-text p {
  color: #cbd5e1;
  font-size: 0.9rem;
  margin: 0;
}

.pwa-actions {
  display: flex;
  gap: 0.5rem;
  flex-shrink: 0;
}

.btn-install {
  background: #f59e0b;
  color: #1e293b;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-install:hover {
  background: #d97706;
  transform: translateY(-2px);
}

.btn-dismiss {
  background: transparent;
  color: #cbd5e1;
  border: 1px solid #475569;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-dismiss:hover {
  background: #475569;
  color: #f8fafc;
}

/* Mobile responsive */
@media (max-width: 767px) {
  .pwa-content {
    flex-direction: column;
    text-align: center;
    gap: 0.75rem;
  }
  
  .pwa-actions {
    width: 100%;
  }
  
  .btn-install,
  .btn-dismiss {
    flex: 1;
  }
}
</style>