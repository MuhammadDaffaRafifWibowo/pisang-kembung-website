<template>
  <div class="about-page">
    <!-- Hero Section -->
    <section class="about-hero">
      <div class="hero-content">
        <h1 class="hero-title">Tentang <span class="highlight">Pisang Kembung</span></h1>
        <p class="hero-subtitle">Gorengan Premium dengan Cita Rasa Tak Terlupakan</p>
      </div>
    </section>

    <!-- Story Section -->
    <section class="story-section">
      <div class="container">
        <div class="story-content">
          <div class="story-text">
            <h2>🍌 Cerita Kami</h2>
            <p>
              Pisang Kembung lahir dari passion untuk menciptakan gorengan yang berbeda dan premium. 
              Dimulai dari warung kecil di Tanjung Senang, kami berkomitmen untuk menghadirkan pisang goreng 
              dengan kualitas terbaik dan inovasi topping yang unik.
            </p>
            <p>
              Nama "Kembung" terinspirasi dari bentuk pisang goreng kami yang mengembang sempurna, 
              menciptakan tekstur luar yang renyah dan dalam yang lembut.
            </p>
          </div>
          <div class="story-image">
            <div class="image-placeholder">📖</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Values Section -->
    <section class="values-section">
      <div class="container">
        <h2 class="section-title">⭐ Nilai Kami</h2>
        <div class="values-grid">
          <div class="value-card">
            <div class="value-icon">🌱</div>
            <h3>Kualitas Terbaik</h3>
            <p>Menggunakan pisang pilihan dan bahan-bahan premium untuk rasa yang konsisten</p>
          </div>
          <div class="value-card">
            <div class="value-icon">💡</div>
            <h3>Inovasi Rasa</h3>
            <p>Terus berinovasi dengan topping dan varian rasa yang unik dan menggugah selera</p>
          </div>
          <div class="value-card">
            <div class="value-icon">❤️</div>
            <h3>Dibuat dengan Cinta</h3>
            <p>Setiap pisang goreng dibuat dengan perhatian dan passion untuk memberikan yang terbaik</p>
          </div>
          <div class="value-card">
            <div class="value-icon">🤝</div>
            <h3>Komitmen pada Pelanggan</h3>
            <p>Kepuasan pelanggan adalah prioritas utama dalam setiap layanan kami</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section class="team-section">
      <div class="container">
        <h2 class="section-title">👨‍🍳 Tim Kami</h2>
        <div class="team-grid">
          <div class="team-card">
            <div class="team-avatar">👨‍🍳</div>
            <h3>Chef Andi</h3>
            <p class="team-role">Head Chef & Founder</p>
            <p class="team-desc">Pencipta resep rahasia Pisang Kembung dengan pengalaman 10 tahun di dunia kuliner</p>
          </div>
          <div class="team-card">
            <div class="team-avatar">👩‍💼</div>
            <h3>Manager Sari</h3>
            <p class="team-role">Operations Manager</p>
            <p class="team-desc">Mengelola operasional harian dan memastikan kualitas layanan terbaik</p>
          </div>
          <div class="team-card">
            <div class="team-avatar">👨‍💻</div>
            <h3>Tim Marketing</h3>
            <p class="team-role">Digital Team</p>
            <p class="team-desc">Membawa Pisang Kembung lebih dekat dengan pelanggan melalui platform digital</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Milestones -->
    <section class="milestones-section">
      <div class="container">
        <h2 class="section-title">📈 Pencapaian</h2>
        <div class="milestones">
          <div class="milestone">
            <div class="milestone-number">4</div>
            <div class="milestone-text">Outlet</div>
          </div>
          <div class="milestone">
            <div class="milestone-number">10K+</div>
            <div class="milestone-text">Pelanggan Setia</div>
          </div>
          <div class="milestone">
            <div class="milestone-number">50K+</div>
            <div class="milestone-text">Pisang Terjual</div>
          </div>
          <div class="milestone">
            <div class="milestone-number">⭐ 4.9</div>
            <div class="milestone-text">Rating GoFood</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.about-page {
  min-height: 100vh;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

/* Hero Section */
.about-hero {
  background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
  padding: 4rem 0;
  text-align: center;
  border-bottom: 3px solid #f59e0b;
}

.hero-title {
  font-size: 3rem;
  color: #f8fafc;
  margin-bottom: 1rem;
  font-weight: bold;
}

.highlight {
  color: #f59e0b;
}

.hero-subtitle {
  font-size: 1.25rem;
  color: #cbd5e1;
}

/* Story Section */
.story-section {
  padding: 4rem 0;
  background: #0f172a;
}

.story-content {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  align-items: center;
}

.story-text h2 {
  font-size: 2rem;
  color: #f59e0b;
  margin-bottom: 1.5rem;
  font-weight: bold;
}

.story-text p {
  font-size: 1.1rem;
  color: #cbd5e1;
  margin-bottom: 1.5rem;
  line-height: 1.6;
}

.story-image .image-placeholder {
  background: #334155;
  border: 3px solid #f59e0b;
  border-radius: 20px;
  padding: 4rem 2rem;
  text-align: center;
  font-size: 4rem;
  color: #f59e0b;
}

/* Values Section */
.values-section {
  padding: 4rem 0;
  background: #1e293b;
}

.section-title {
  font-size: 2.5rem;
  color: #f59e0b;
  text-align: center;
  margin-bottom: 3rem;
  font-weight: bold;
}

.values-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

.value-card {
  background: #334155;
  padding: 2rem;
  border-radius: 20px;
  text-align: center;
  border: 2px solid #475569;
  transition: all 0.3s;
}

.value-card:hover {
  border-color: #f59e0b;
  transform: translateY(-5px);
}

.value-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.value-card h3 {
  font-size: 1.5rem;
  color: #f8fafc;
  margin-bottom: 1rem;
  font-weight: bold;
}

.value-card p {
  color: #cbd5e1;
  line-height: 1.6;
}

/* Team Section */
.team-section {
  padding: 4rem 0;
  background: #0f172a;
}

.team-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

.team-card {
  background: #334155;
  padding: 2rem;
  border-radius: 20px;
  text-align: center;
  border: 2px solid #475569;
  transition: all 0.3s;
}

.team-card:hover {
  border-color: #f59e0b;
  transform: translateY(-3px);
}

.team-avatar {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.team-card h3 {
  font-size: 1.5rem;
  color: #f8fafc;
  margin-bottom: 0.5rem;
  font-weight: bold;
}

.team-role {
  color: #f59e0b;
  font-weight: 600;
  margin-bottom: 1rem;
}

.team-desc {
  color: #cbd5e1;
  line-height: 1.6;
}

/* Milestones Section */
.milestones-section {
  padding: 4rem 0;
  background: #1e293b;
}

.milestones {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
}

.milestone {
  background: #334155;
  padding: 2rem;
  border-radius: 20px;
  text-align: center;
  border: 2px solid #f59e0b;
}

.milestone-number {
  font-size: 2.5rem;
  color: #f59e0b;
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.milestone-text {
  color: #cbd5e1;
  font-size: 1.1rem;
}

/* Responsive */
@media (max-width: 767px) {
  .hero-title {
    font-size: 2rem;
  }
  
  .section-title {
    font-size: 2rem;
  }
  
  .milestones {
    grid-template-columns: 1fr;
  }
}

@media (min-width: 768px) {
  .story-content {
    grid-template-columns: 1fr 1fr;
  }
  
  .values-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .team-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  
  .milestones {
    grid-template-columns: repeat(4, 1fr);
  }
}

@media (min-width: 1024px) {
  .values-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
</style>