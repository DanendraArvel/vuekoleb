<script setup>
import { ref } from 'vue'

const isDropdownOpen = ref(false)

const toggleDropdown = () => {
  isDropdownOpen.value = !isDropdownOpen.value
}
</script>

<template>
  <div class="dropdown">
    <button @click="toggleDropdown">
      Menu Lomba
    </button>

    <ul v-if="isDropdownOpen" class="menu-list">
      <li><router-link to="/lomba-band">Lomba Band</router-link></li>
      <li><router-link to="/lomba-basket">Lomba puisi</router-link></li>
      <li><router-link to="/lomba-puisi">Lomba puisi</router-link></li>
    </ul>
  </div>

  <nav>
    <router-link to="/">Beranda</router-link> |
    <router-link to="/jadwal">Jadwal</router-link>  |
    <router-link to="/galeri">Galeri</router-link>  |
    <router-link to="/daftar">Daftar Sekarang</router-link>
  </nav>

  <hr>

  <router-view></router-view>
</template>

<style scoped>
.dropdown {
  position: relative;
  display: inline-block;
}
.menu-list {
  position: absolute;
  background: white;
  border: 1px solid #ccc;
  list-style: none;
  padding: 10px;
  box-shadow: 0px 4px 6px rgba(0,0,0,0.1);
  z-index: 100;
}
.menu-list li {
  margin: 5px 0;
}
nav {
  padding: 30px;
  font-family: sans-serif;
}
nav a {
  text-decoration: none;
  color: blue;
  font-weight: bold;
}
.router-link-active {
  color: red;
}
</style>
