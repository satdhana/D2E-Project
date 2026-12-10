<script setup>
defineProps({ brand: String, nav: Array, socials: Array, text: String })
</script>
<template>
  <footer>
    <div class="foot">
      <div><a class="logo" href="#home">{{ brand }}</a><p style="max-width:30ch">{{ text }}</p></div>
      <nav style="flex-direction:column"><a v-for="n in nav" :key="n.href" :href="n.href">{{ n.label }}</a></nav>
      <div class="socials" style="align-content:flex-start"><a v-for="s in socials" :key="s.name" class="chip" :href="s.url" target="_blank" rel="noopener">{{ s.name }}</a></div>
    </div>
    <div class="copy">© {{ new Date().getFullYear() }} {{ brand }}. All rights reserved.</div>
  </footer>
</template>
