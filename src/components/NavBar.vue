<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { pawSVG } from '../paw.js'
defineProps({ brand: String, nav: Array })
const open = ref(false), left = ref('0px')
const walk = () => { left.value = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight) * (innerWidth - 26) + 'px' }
onMounted(() => { addEventListener('scroll', walk, { passive: true }); walk() })
onBeforeUnmount(() => removeEventListener('scroll', walk))
</script>
<template>
  <header>
    <div class="bar">
      <a class="logo" href="#home">{{ brand }}</a>
      <button class="btn alt" id="menuBtn" :aria-expanded="open" @click="open = !open">Menu</button>
      <nav :class="{ open }" aria-label="Navigasi utama" @click="open = false">
        <a v-for="n in nav" :key="n.href" :href="n.href">{{ n.label }}</a>
      </nav>
    </div>
    <div class="walk" aria-hidden="true"><span id="walker" :style="{ left }" v-html="pawSVG()"></span></div>
  </header>
</template>
