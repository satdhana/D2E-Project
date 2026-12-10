<script setup>
import { pawSVG } from '../paw.js'
defineProps({ items: Array })
const paw = pawSVG('width="22" height="22"')
</script>
<template>
  <div class="ticker" aria-hidden="true">
    <div id="tick"><span v-for="(t, i) in [...items, ...items]" :key="i">{{ t }} <i v-html="paw"></i></span></div>
  </div>
</template>
