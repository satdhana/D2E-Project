<script setup>
import { ref, computed } from 'vue'
import { ph } from '../paw.js'
const props = defineProps({ gallery: Object })
const cat = ref(props.gallery.categories[0]), lb = ref(null), cur = ref(null)
const photos = computed(() => props.gallery.photos.map((p, i) => ({ ...p, src: p.img || ph(i) }))
  .filter(p => cat.value === props.gallery.categories[0] || p.category === cat.value))
const show = p => { cur.value = p; lb.value.showModal() }
const backdrop = e => { if (e.target === lb.value) lb.value.close() }
</script>
<template>
  <section id="gallery">
    <h2>Togetherness Gallery</h2>
    <p class="lead">Potongan momen kami bertiga.</p>
    <div class="filters">
      <button v-for="c in gallery.categories" :key="c" class="btn alt" :aria-pressed="c === cat" @click="cat = c">{{ c }}</button>
    </div>
    <div class="masonry">
      <button v-for="p in photos" :key="p.src + p.caption" class="polaroid" @click="show(p)">
        <img :src="p.src" :alt="p.caption" loading="lazy"><span>{{ p.caption }}</span>
      </button>
    </div>
    <dialog ref="lb" @click="backdrop">
      <div class="dlg" v-if="cur">
        <button class="btn x" aria-label="Tutup" @click="lb.close()">✕</button>
        <img id="lbImg" :src="cur.src" :alt="cur.caption">
        <p style="margin:12px 0 0;font-weight:700">{{ cur.caption }} · {{ cur.category }}</p>
      </div>
    </dialog>
  </section>
</template>
