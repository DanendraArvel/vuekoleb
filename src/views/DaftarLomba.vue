<script setup>
import { ref } from 'vue'

const listLomba = ref ([
    { id: 1, nama: 'Lomba Band', kouta: 10, pendaftar: 8 },
    { id: 2, nama: 'E-Sport Mobile Legends', kouta: 32, pendaftar: 30 },
    { id: 3, nama: 'Basket 3on3', kouta: 16, pendaftar: 5 },
])

const cekKouta = (lomba) => {
    if (lomba.pendaftar >= lomba.kouta) {
        alert("Maaf, " + lomba.nama + " sudah penuh!");
    } else {
        alert("Silahkan daftar untuk " + lomba.nama)
    }
}
</script>

<template>
    <div class="p-4">
        <h1>Daftar Lomba Diesnatalis</h1>

        <div v-for="item in listLomba" :key="item.id" class="card-lomba">
            <h3>{{ item.nama }}</h3>
            <p>Pendaftar: {{ item.pendaftar }} / {{ item.kouta }}</p>

            <button @click="cekKouta(item)">Daftar Sekarang</button>
        </div>
    </div>
</template>

<style scoped>
.card-lomba {
    border: 1 solid #acc;
    padding: 15px;
    margin-bottom: 10px;
    border-radius: px;
}
</style>