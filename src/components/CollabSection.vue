<script setup>
import { ref } from 'vue'
const props = defineProps({ collab: Object, brand: String })
const name = ref(''), msg = ref(''), via = ref('wa')
function send() {
  const c = props.collab, t = `Halo ${props.brand}, saya ${name.value}. ${msg.value}`
  const url = via.value === 'wa'
    ? `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(t)}`
    : `mailto:${c.email}?subject=${encodeURIComponent('Inquiry kolaborasi – ' + name.value)}&body=${encodeURIComponent(t)}`
  window.open(url, '_blank', 'noopener')
}
</script>
<template>
  <section id="collab">
    <div class="banner">
      <h2>{{ collab.title }}</h2><p>{{ collab.text }}</p>
      <div class="svc"><span v-for="s in collab.services" :key="s">{{ s }}</span></div>
    </div>
    <h3 style="margin-bottom:14px">Pernah bekerja sama dengan</h3>
    <div class="brands"><div v-for="b in collab.brands" :key="b">{{ b }}</div></div>
    <h3 style="margin-bottom:14px">Kirim inquiry</h3>
    <form @submit.prevent="send">
      <label>Nama / brand<input v-model="name" required></label>
      <label>Pesan<textarea v-model="msg" rows="4" required placeholder="Ceritakan kebutuhan kolaborasi kamu"></textarea></label>
      <div class="row">
        <button class="btn" type="submit" @click="via = 'wa'">Kirim lewat WhatsApp</button>
        <button class="btn alt" type="submit" @click="via = 'mail'">Kirim lewat email</button>
      </div>
    </form>
  </section>
</template>
