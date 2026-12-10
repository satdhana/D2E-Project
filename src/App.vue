<script setup>
import { ref, onMounted } from 'vue'
import { siteData as D } from './data/siteData.js'
import { installPawTexture } from './paw.js'
import PawTrail from './components/PawTrail.vue'
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import TickerStrip from './components/TickerStrip.vue'
import TrioSection from './components/TrioSection.vue'
import QuizSection from './components/QuizSection.vue'
import GallerySection from './components/GallerySection.vue'
import GrowthSection from './components/GrowthSection.vue'
import CollabSection from './components/CollabSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import MemberModal from './components/MemberModal.vue'

const active = ref(null) // index member yang sedang dibuka
onMounted(installPawTexture)
</script>

<template>
  <PawTrail />
  <NavBar :brand="D.brand" :nav="D.nav" />
  <main>
    <HeroSection :hero="D.hero" :socials="D.socials" />
    <TickerStrip :items="D.ticker" />
    <div class="about-wrap">
      <div class="about" id="about">
        <h2>{{ D.about.title }}</h2>
        <p
          v-for="(paragraph, index) in D.about.text.split('\n\n')"
          :key="index"
        >
          {{ paragraph }}
        </p>
      </div>
    </div>
    <TrioSection :members="D.members" @open="active = $event" />
    <QuizSection :quiz="D.quiz" :members="D.members" @open="active = $event" />
    <GallerySection :gallery="D.gallery" />
    <GrowthSection :growth="D.growth" />
    <CollabSection :collab="D.collab" :brand="D.brand" />
  </main>
  <SiteFooter :brand="D.brand" :nav="D.nav" :socials="D.socials" :text="D.footerText" />
  <MemberModal :member="active === null ? null : D.members[active]" @close="active = null" />
</template>
