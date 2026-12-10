<script setup>
import { ref, computed } from 'vue'
const props = defineProps({ quiz: Object, members: Array })
defineEmits(['open'])
const zero = () => props.members.map(() => 0)
const qi = ref(0), score = ref(zero())
const done = computed(() => qi.value >= props.quiz.questions.length)
const winner = computed(() => score.value.indexOf(Math.max(...score.value)))
const pick = m => { score.value[m]++; qi.value++ }
const again = () => { qi.value = 0; score.value = zero() }
</script>
<template>
  <section id="quiz">
    <h2>{{ quiz.title }}</h2>
    <div class="quiz">
      <template v-if="!done">
        <p class="tap">Pertanyaan {{ qi + 1 }} dari {{ quiz.questions.length }}</p>
        <h3>{{ quiz.questions[qi].q }}</h3>
        <div class="opts"><button v-for="o in quiz.questions[qi].options" :key="o.t" class="btn alt" @click="pick(o.m)">{{ o.t }}</button></div>
      </template>
      <template v-else>
        <div class="avatar res" :style="{ background: members[winner].color }">{{ members[winner].symbol }}</div>
        <h3>Kamu paling mirip {{ members[winner].name }}!</h3>
        <p>{{ members[winner].symbol }} {{ members[winner].sign }} · {{ members[winner].role }}</p>
        <div class="cta" style="margin:0">
          <button class="btn" @click="$emit('open', winner)">Kenalan sama dia</button>
          <button class="btn alt" @click="again">Ulangi</button>
        </div>
      </template>
    </div>
  </section>
</template>
