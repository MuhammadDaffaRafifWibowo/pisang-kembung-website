<template>
  <div class="gudang-layout">
    <header>
      <h1>Manajemen Gudang - Pisang Kembung</h1>
    </header>
    <main>
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.gudang-layout {
  min-height: 100vh;
  background: #fef3c7;
}

header {
  background: #92400e;
  color: white;
  padding: 1rem 2rem;
  text-align: center;
}

main {
  padding: 2rem;
}
</style>