import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter ({
    history: createWebHistory(),
    routes: [
        { path: '/', component: HomeView },
        { path: '/jadwal', component: () => import('../views/JadwalView.vue') },
        { path: '/galeri', component: () => import('../views/GaleriDisnatalis.vue') },
        { path: '/lomba-band', component: () => import('../views/LombaBand.vue') },
        { path: '/lomba-basket', component: () => import('../views/LombaBasket.vue') },
        { path: '/lomba-puisi', component: () => import('../views/LombaPuisi.vue') },
        { path: '/daftar', component: () => import('../views/DaftarLomba.vue') }
    ]
})


export default router