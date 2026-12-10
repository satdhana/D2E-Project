<script setup>
import { ph } from '../paw.js'

defineProps({ members: Array })
defineEmits(['open'])
</script>

<template>
  <section id="trio">
    <h2>D2E's members</h2>
    <p class="lead">Klik kartu untuk kenalan lebih dekat.</p>
    <div class="grid3">
      <button
        v-for="(m, i) in members"
        :key="m.sign"
        class="member"
        @click="$emit('open', i)"
      >
        <div class="avatar" :style="{ background: m.color }">
          <img :src="m.img || ph(i + 1)" :alt="m.name">
        </div>
        <h3>{{ m.name }}</h3>
        <div class="sign">{{ m.symbol }} {{ m.sign }}</div>
        <div>{{ m.role }}</div>
        <div class="tap">Klik untuk detail</div>
      </button>
    </div>
  </section>
</template>
