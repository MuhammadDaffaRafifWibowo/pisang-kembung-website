<template>
  <div class="admin-layout">
    <header>
      <h1>Dashboard Admin - Pisang Kembung</h1>
    </header>
    <nav>
      <router-link to="/admin/dashboard">Dashboard</router-link>
      <router-link to="/admin/produk">Produk</router-link>
      <router-link to="/admin/outlet">Outlet</router-link>
    </nav>
    <main>
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.admin-layout {
  min-height: 100vh;
}

/* Mobile Header */
header {
  background: #1f2937;
  color: white;
  padding: 1rem;
}

header h1 {
  font-size: 1.2rem;
  text-align: center;
}

/* Mobile Navigation */
nav {
  background: #374151;
  padding: 0.75rem 1rem;
  display: flex;
  flex-direction: column; /* Stack on mobile */
  gap: 0.5rem;
  overflow-x: auto; /* Scroll horizontal jika perlu */
}

nav a {
  color: white;
  text-decoration: none;
  padding: 0.5rem;
  border-radius: 5px;
  text-align: center;
  white-space: nowrap;
}

main {
  padding: 1rem;
}

/* ===== TABLET ===== */
@media (min-width: 768px) {
  header {
    padding: 1rem 2rem;
  }
  
  header h1 {
    font-size: 1.5rem;
    text-align: left;
  }
  
  nav {
    flex-direction: row; /* Side by side on tablet */
    gap: 1rem;
  }
  
  main {
    padding: 1.5rem;
  }
}

/* ===== DESKTOP ===== */
@media (min-width: 1024px) {
  nav {
    gap: 2rem;
  }
  
  nav a {
    padding: 0.5rem 1rem;
  }
  
  main {
    padding: 2rem;
  }
}
</style>