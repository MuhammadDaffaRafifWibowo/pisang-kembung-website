<template>
  <div class="contact-page">
    <!-- Page Header -->
    <div class="page-header">
      <h1 class="page-title">📞 Hubungi Kami</h1>
      <p class="page-subtitle">Butuh bantuan atau ingin memberikan masukan? Kami siap melayani Anda</p>
    </div>

    <!-- Contact Content -->
    <div class="contact-content">
      <!-- Contact Info -->
      <div class="contact-info">
        <div class="info-card">
          <div class="info-icon">🕒</div>
          <div class="info-content">
            <h3>Jam Operasional</h3>
            <p><strong>Senin - Minggu:</strong> 15:00 - 23:00 WIB</p>
            <p><strong>Hari Libur:</strong> Tetap Buka</p>
          </div>
        </div>

        <div class="info-card">
          <div class="info-icon">📧</div>
          <div class="info-content">
            <h3>Follow Kami</h3>
            <p>Instagram: @pisangkembung</p>
            <p>Untuk info terbaru dan promo</p>
          </div>
        </div>
      </div>

      <!-- Contact Form -->
      <div class="contact-form-section">
        <div class="form-card">
          <h2 class="form-title">✉️ Kirim Pesan</h2>
          <p class="form-subtitle">Isi form di bawah ini dan kami akan merespons secepatnya</p>

          <form @submit.prevent="submitForm" class="contact-form">
            <div class="form-group">
              <label for="name" class="form-label">Nama Lengkap *</label>
              <input
                type="text"
                id="name"
                v-model="form.name"
                required
                class="form-input"
                placeholder="Masukkan nama lengkap"
              >
            </div>

            <div class="form-group">
              <label for="email" class="form-label">Email *</label>
              <input
                type="email"
                id="email"
                v-model="form.email"
                required
                class="form-input"
                placeholder="nama@email.com"
              >
            </div>

            <div class="form-group">
              <label for="subject" class="form-label">Subjek *</label>
              <select
                id="subject"
                v-model="form.subject"
                required
                class="form-select"
              >
                <option value="">Pilih subjek</option>
                <option value="complaint">Keluhan</option>
                <option value="suggestion">Saran</option>
                <option value="partnership">Kerjasama</option>
                <option value="catering">Catering</option>
                <option value="other">Lainnya</option>
              </select>
            </div>

            <div class="form-group">
              <label for="message" class="form-label">Pesan *</label>
              <textarea
                id="message"
                v-model="form.message"
                required
                class="form-textarea"
                rows="5"
                placeholder="Tulis pesan Anda di sini..."
              ></textarea>
            </div>

            <button type="submit" class="btn-submit" :disabled="isSubmitting">
              {{ isSubmitting ? '🔄 Mengirim...' : '📤 Kirim Pesan' }}
            </button>
          </form>
        </div>
      </div>
    </div>

    <!-- Quick Actions -->
    <div class="quick-actions">
      <h2 class="actions-title">🚀 Akses Cepat</h2>
      <div class="actions-grid">
        <a href="https://www.instagram.com/pisangkembung/" target="_blank" class="action-card">
          <div class="action-icon">📷</div>
          <h3>Instagram</h3>
          <p>Follow kami untuk info terbaru dan promo</p>
        </a>

        <a href="https://gofood.co.id/bandar-lampung/restaurant/pisang-kembung-tanjung-senang-27a6e46e-bfdc-4217-8205-c194c5b45c08" target="_blank" class="action-card">
          <div class="action-icon">🍔</div>
          <h3>Pesan GoFood</h3>
          <p>Pesan makanan favorit Anda melalui GoFood</p>
        </a>

        <a href="https://maps.app.goo.gl/VW7hjxZnEyVCNcdy8" target="_blank" class="action-card">
          <div class="action-icon">🗺️</div>
          <h3>Lihat Lokasi</h3>
          <p>Temukan outlet terdekat di Google Maps</p>
        </a>

        <router-link to="/outlet" class="action-card">
          <div class="action-icon">🏪</div>
          <h3>Semua Outlet</h3>
          <p>Lihat daftar lengkap outlet Pisang Kembung</p>
        </router-link>
      </div>
    </div>

    <!-- FAQ Section -->
    <div class="faq-section">
      <h2 class="faq-title">❓ Pertanyaan Umum</h2>
      <div class="faq-list">
        <div class="faq-item">
          <button class="faq-question" @click="toggleFAQ(0)">
            🕒 Berapa lama waktu pengiriman?
            <span class="faq-icon">{{ activeFAQ === 0 ? '➖' : '➕' }}</span>
          </button>
          <div v-if="activeFAQ === 0" class="faq-answer">
            <p>Waktu pengiriman tergantung lokasi Anda. Rata-rata 30-45 menit untuk area dekat outlet, dan 45-60 menit untuk area yang lebih jauh.</p>
          </div>
        </div>

        <div class="faq-item">
          <button class="faq-question" @click="toggleFAQ(1)">
            💰 Apa saja metode pembayaran yang diterima?
            <span class="faq-icon">{{ activeFAQ === 1 ? '➖' : '➕' }}</span>
          </button>
          <div v-if="activeFAQ === 1" class="faq-answer">
            <p>Kami menerima pembayaran tunai, QRIS, transfer bank, dan pembayaran melalui aplikasi delivery (GoPay, OVO, Dana, dll).</p>
          </div>
        </div>

        <div class="faq-item">
          <button class="faq-question" @click="toggleFAQ(2)">
            🎂 Apakah tersedia untuk acara catering?
            <span class="faq-icon">{{ activeFAQ === 2 ? '➖' : '➕' }}</span>
          </button>
          <div v-if="activeFAQ === 2" class="faq-answer">
            <p>Ya, kami melayani catering untuk acara ulang tahun, meeting, atau acara lainnya. Minimal order 50 pcs dengan pemesanan H-2.</p>
          </div>
        </div>

        <div class="faq-item">
          <button class="faq-question" @click="toggleFAQ(3)">
            🌱 Apakah ada menu vegetarian?
            <span class="faq-icon">{{ activeFAQ === 3 ? '➖' : '➕' }}</span>
          </button>
          <div v-if="activeFAQ === 3" class="faq-answer">
            <p>Semua menu kami menggunakan bahan nabati. Pisang goreng original kami 100% vegetarian friendly.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'

const activeFAQ = ref<number | null>(null)
const isSubmitting = ref(false)

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const toggleFAQ = (index: number) => {
  activeFAQ.value = activeFAQ.value === index ? null : index
}

const submitForm = async () => {
  isSubmitting.value = true
  
  // Simulate form submission
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  alert('Pesan berhasil dikirim! Kami akan merespons secepatnya.')
  
  // Reset form
  Object.assign(form, {
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  
  isSubmitting.value = false
}
</script>

<style scoped>
.contact-page {
  max-width: 1200px;
  margin: 0 auto;
  padding-bottom: 3rem;
}

.page-header {
  text-align: center;
  margin-bottom: 3rem;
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

/* Contact Content */
.contact-content {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  margin-bottom: 4rem;
}

/* Contact Info */
.contact-info {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

.info-card {
  background: #334155;
  border-radius: 15px;
  padding: 1.5rem;
  border: 2px solid #475569;
  transition: all 0.3s;
  display: flex;
  align-items: flex-start;
  gap: 1rem;
}

.info-card:hover {
  border-color: #f59e0b;
  transform: translateY(-3px);
}

.info-icon {
  font-size: 2rem;
  flex-shrink: 0;
}

.info-content h3 {
  color: #f59e0b;
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
  font-weight: bold;
}

.info-content p {
  color: #cbd5e1;
  margin-bottom: 0.25rem;
  line-height: 1.5;
}

/* Contact Form */
.form-card {
  background: #334155;
  border-radius: 20px;
  padding: 2rem;
  border: 2px solid #475569;
}

.form-title {
  color: #f59e0b;
  font-size: 1.75rem;
  margin-bottom: 0.5rem;
  font-weight: bold;
}

.form-subtitle {
  color: #cbd5e1;
  margin-bottom: 2rem;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-label {
  color: #f8fafc;
  margin-bottom: 0.5rem;
  font-weight: 600;
}

.form-input,
.form-select,
.form-textarea {
  background: #475569;
  border: 2px solid #64748b;
  border-radius: 10px;
  padding: 0.75rem 1rem;
  color: #f8fafc;
  font-size: 1rem;
  transition: all 0.3s;
}

.form-input:focus,
.form-select:focus,
.form-textarea:focus {
  outline: none;
  border-color: #f59e0b;
  background: #4b5563;
}

.form-input::placeholder {
  color: #94a3b8;
}

.form-textarea {
  resize: vertical;
  min-height: 120px;
  font-family: inherit;
}

.btn-submit {
  background: #f59e0b;
  color: #1e293b;
  border: none;
  border-radius: 10px;
  padding: 1rem 2rem;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s;
  margin-top: 1rem;
}

.btn-submit:hover:not(:disabled) {
  background: #d97706;
  transform: translateY(-2px);
}

.btn-submit:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  transform: none;
}

/* Quick Actions */
.quick-actions {
  margin-bottom: 4rem;
}

.actions-title {
  color: #f59e0b;
  font-size: 2rem;
  text-align: center;
  margin-bottom: 2rem;
  font-weight: bold;
}

.actions-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

.action-card {
  background: #334155;
  border-radius: 15px;
  padding: 2rem;
  text-decoration: none;
  border: 2px solid #475569;
  transition: all 0.3s;
  text-align: center;
}

.action-card:hover {
  border-color: #f59e0b;
  transform: translateY(-5px);
  background: #3b4252;
}

.action-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.action-card h3 {
  color: #f8fafc;
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
  font-weight: bold;
}

.action-card p {
  color: #cbd5e1;
  line-height: 1.5;
}

/* FAQ Section */
.faq-section {
  background: #1e293b;
  border-radius: 20px;
  padding: 3rem 2rem;
  border: 2px solid #334155;
}

.faq-title {
  color: #f59e0b;
  font-size: 2rem;
  text-align: center;
  margin-bottom: 2rem;
  font-weight: bold;
}

.faq-list {
  max-width: 800px;
  margin: 0 auto;
}

.faq-item {
  border-bottom: 1px solid #334155;
}

.faq-item:last-child {
  border-bottom: none;
}

.faq-question {
  background: none;
  border: none;
  color: #f8fafc;
  font-size: 1.1rem;
  padding: 1.5rem 0;
  width: 100%;
  text-align: left;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: color 0.3s;
}

.faq-question:hover {
  color: #f59e0b;
}

.faq-icon {
  color: #f59e0b;
  font-size: 1.25rem;
  font-weight: bold;
}

.faq-answer {
  padding: 0 0 1.5rem 0;
}

.faq-answer p {
  color: #cbd5e1;
  line-height: 1.6;
  margin: 0;
}

/* Responsive */
@media (max-width: 767px) {
  .page-title {
    font-size: 2rem;
  }
  
  .form-card {
    padding: 1.5rem;
  }
  
  .info-card {
    flex-direction: column;
    text-align: center;
  }
  
  .faq-section {
    padding: 2rem 1rem;
  }
}

@media (min-width: 768px) {
  .contact-content {
    grid-template-columns: 1fr 1fr;
  }
  
  .contact-info {
    grid-template-columns: 1fr;
  }
  
  .actions-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .actions-grid {
    grid-template-columns: repeat(4, 1fr);
  }
  
  .contact-info {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>