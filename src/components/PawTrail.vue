<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { pawSVG } from '../paw.js'
const root = ref(null)
const still = matchMedia('(prefers-reduced-motion:reduce)').matches
let lx = null, ly = 0, foot = 1
function step(x, y, ang) {
  if (still || !root.value) return
  foot *= -1
  const s = document.createElement('i'); s.className = 'step'; s.innerHTML = pawSVG()
  s.style.left = (x - 11 - Math.sin(ang) * 11 * foot) + 'px'
  s.style.top = (y - 11 + Math.cos(ang) * 11 * foot) + 'px'
  s.style.transform = `rotate(${ang * 180 / Math.PI + 90}deg)`
  root.value.append(s); setTimeout(() => s.remove(), 1800)
}
const move = e => {
  if (lx === null) { lx = e.clientX; ly = e.clientY; return }
  const dx = e.clientX - lx, dy = e.clientY - ly
  if (Math.hypot(dx, dy) < 60) return
  step(e.clientX, e.clientY, Math.atan2(dy, dx)); lx = e.clientX; ly = e.clientY
}
const down = e => step(e.clientX, e.clientY, -Math.PI / 2)
onMounted(() => { addEventListener('pointermove', move); addEventListener('pointerdown', down) })
onBeforeUnmount(() => { removeEventListener('pointermove', move); removeEventListener('pointerdown', down) })
</script>
<template><div id="trail" ref="root" aria-hidden="true"></div></template>
