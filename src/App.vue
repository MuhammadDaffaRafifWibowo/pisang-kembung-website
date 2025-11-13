<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script setup lang="ts">
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #f8f9fa;
  font-size: 16px;
  line-height: 1.5;
}

/* Responsive base styles */
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

/* Mobile First Approach */
@media (max-width: 767px) {
  .container {
    padding: 0 0.5rem;
  }
}

/* Tablet */
@media (min-width: 768px) {
  .container {
    padding: 0 1.5rem;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .container {
    padding: 0 2rem;
  }
}

/* Widescreen */
@media (min-width: 1440px) {
  .container {
    max-width: 1400px;
  }
}
</style>