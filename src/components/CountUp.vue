<script setup>
import { ref, onMounted } from 'vue'
const props = defineProps({ value: Number, suffix: { type: String, default: '' }, decimals: { type: Number, default: 0 } })
const el = ref(null), n = ref(props.value)
onMounted(() => {
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches
  const io = new IntersectionObserver(([en]) => {
    if (!en.isIntersecting) return
    io.disconnect(); const t0 = performance.now()
    const tick = t => { const p = reduce ? 1 : Math.min((t - t0) / 1200, 1); n.value = props.value * (1 - (1 - p) ** 3); if (p < 1) requestAnimationFrame(tick) }
    requestAnimationFrame(tick)
  }, { threshold: .4 })
  io.observe(el.value)
})
</script>
<template><b ref="el">{{ n.toFixed(decimals) }}{{ suffix }}</b></template>
