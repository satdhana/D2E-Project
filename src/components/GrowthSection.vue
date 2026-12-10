<script setup>
import CountUp from './CountUp.vue'
defineProps({ growth: Object })
</script>
<template>
  <section id="growth">
    <h2>Our Growth</h2>
    <p class="lead">Perjalanan kami sejauh ini.</p>
    <div class="stats">
      <div v-for="s in growth.stats" :key="s.label" class="stat">
        <CountUp :value="s.value" :suffix="s.suffix" :decimals="s.decimals || 0" /><span>{{ s.label }}</span>
      </div>
    </div>
    <ul class="timeline">
      <li v-for="m in growth.milestones" :key="m.title"><b>{{ m.year }} · {{ m.title }}</b><br>{{ m.text }}</li>
    </ul>
  </section>
</template>
