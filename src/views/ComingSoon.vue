<template>
  <div class="coming-soon">
    <div class="content">
      <h1>🛠️ Sedang Dalam Pengembangan</h1>
      <p>Halaman {{ pageName }} akan segera hadir!</p>
      <router-link to="/" class="btn">Kembali ke Beranda</router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  pageName: string
}>()
</script>

<style scoped>
.coming-soon {
  min-height: 60vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 2rem;
}

.content h1 {
  font-size: 2rem;
  color: #2d5016;
  margin-bottom: 1rem;
}

.content p {
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 2rem;
}

.btn {
  display: inline-block;
  padding: 0.75rem 2rem;
  background: #f59e0b;
  color: white;
  text-decoration: none;
  border-radius: 5px;
  transition: background 0.3s;
}

.btn:hover {
  background: #d97706;
}
</style>