<script setup>
import { ref, watch, nextTick } from 'vue'
import { ph } from '../paw.js'

const props = defineProps({ member: Object })
const emit = defineEmits(['close'])
const dlg = ref(null)

watch(() => props.member, async m => {
  await nextTick()
  if (m) dlg.value.showModal()
  else if (dlg.value && dlg.value.open) dlg.value.close()
})

const backdrop = e => {
  if (e.target === dlg.value) dlg.value.close()
}
</script>

<template>
  <dialog ref="dlg" @close="emit('close')" @click="backdrop">
    <div v-if="member" class="dlg">
      <button class="btn x" aria-label="Tutup" @click="dlg.close()">✕</button>

      <div class="dgrid">
        <!-- Kolom kiri: Foto + Fun fact + Skills -->
        <div class="dside">
          <div class="avatar" :style="{ background: member.color, margin: 0 }">
            <img v-if="member.img" :src="member.img" :alt="member.name">
            <template v-else>{{ member.symbol }}</template>
          </div>

          <h4>Fun fact</h4>
          <p style="margin:0">{{ member.funFact }}</p>

          <h4>Skills</h4>
          <ul class="tags">
            <li v-for="s in member.skills" :key="s">{{ s }}</li>
          </ul>
        </div>

        <!-- Kolom kanan: Info utama, bio, sosial media, konten favorit -->
        <div>
          <h2 style="font-size:2rem">{{ member.name }}</h2>
          <div class="sign">{{ member.symbol }} {{ member.sign }} · {{ member.role }}</div>
          <p>{{ member.bio }}</p>
          <a class="chip" :href="member.social.url" target="_blank" rel="noopener">{{ member.social.label }}</a>

          <h4>Konten favorit</h4>
          <div class="mini">
            <img
              v-for="(f, i) in member.favorites"
              :key="i"
              :src="f || ph(i + 1)"
              :alt="'Konten favorit ' + (i + 1)"
            >
          </div>
        </div>
      </div>
    </div>
  </dialog>
</template>
