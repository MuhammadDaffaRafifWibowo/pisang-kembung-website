<template>
  <div class="kasir-layout">
    <header>
      <h1>Point of Sale - Pisang Kembung</h1>
    </header>
    <main>
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.kasir-layout {
  min-height: 100vh;
  background: #f3f4f6;
}

header {
  background: #065f46;
  color: white;
  padding: 1rem 2rem;
  text-align: center;
}

main {
  padding: 2rem;
}
</style>