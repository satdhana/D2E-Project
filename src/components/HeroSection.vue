<script setup>
defineProps({ hero: Object, socials: Array })
// stiker zodiak bisa digeser
function grab(e) {
  const el = e.currentTarget, h = el.parentElement.getBoundingClientRect(), r = el.getBoundingClientRect()
  const ox = e.clientX - r.left, oy = e.clientY - r.top
  el.setPointerCapture(e.pointerId); el.style.right = 'auto'; el.style.cursor = 'grabbing'; el.style.animationPlayState = 'paused'
  el.onpointermove = m => { el.style.left = (m.clientX - ox - h.left) + 'px'; el.style.top = (m.clientY - oy - h.top) + 'px' }
  el.onpointerup = () => { el.onpointermove = null; el.style.cursor = 'grab'; el.style.animationPlayState = 'running' }
}
</script>
<template>
  <section class="hero" id="home">
    <div v-for="(s, i) in ['♑', '♍', '♉']" :key="s" :class="['float', 'f' + (i + 1)]" @pointerdown="grab">{{ s }}</div>
    <h1>{{ hero.headline }}</h1>
    <p>{{ hero.sub }}</p>
    <div class="cta">
      <a class="btn" :href="hero.cta1.href">{{ hero.cta1.label }}</a>
      <a class="btn alt" :href="hero.cta2.href">{{ hero.cta2.label }}</a>
    </div>
    <div class="socials"><a v-for="s in socials" :key="s.name" class="chip" :href="s.url" target="_blank" rel="noopener">{{ s.name }}</a></div>
    <div class="note">psst… stiker zodiaknya bisa digeser!</div>
  </section>
</template>
