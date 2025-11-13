<template>
  <div class="not-found">
    <h1>404 - Halaman Tidak Ditemukan</h1>
    <p>Halaman yang Anda cari tidak ada.</p>
    <router-link to="/" class="btn">Kembali ke Beranda</router-link>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.not-found {
  min-height: 60vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 2rem;
}

.not-found h1 {
  color: #dc2626;
  margin-bottom: 1rem;
}

.btn {
  display: inline-block;
  padding: 0.75rem 2rem;
  background: #f59e0b;
  color: white;
  text-decoration: none;
  border-radius: 5px;
  margin-top: 1rem;
}
</style>