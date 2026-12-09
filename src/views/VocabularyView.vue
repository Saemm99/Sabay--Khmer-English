<script setup>
import { computed, ref } from 'vue'

const search = ref('')
const activeCategory = ref('All words')
const categories = ['All words', 'Greetings', 'Food & drink', 'Everyday']
const words = [
  { khmer: 'សួស្តី', latin: 'suos-dei', english: 'Hello', category: 'Greetings', note: 'A friendly, everyday hello.', tone: 'word-peach' },
  { khmer: 'អរគុណ', latin: 'aw-kun', english: 'Thank you', category: 'Greetings', note: 'A little gratitude goes a long way.', tone: 'word-yellow' },
  { khmer: 'ទឹក', latin: 'tuk', english: 'Water', category: 'Food & drink', note: 'Essential for a hot afternoon.', tone: 'word-blue' },
  { khmer: 'ឆ្ងាញ់', latin: 'chnganh', english: 'Delicious', category: 'Food & drink', note: 'Use this when you love the food.', tone: 'word-green' },
  { khmer: 'មិត្ត', latin: 'mit', english: 'Friend', category: 'Everyday', note: 'Someone to share a good story with.', tone: 'word-lilac' },
  { khmer: 'ផ្ទះ', latin: 'pteah', english: 'Home', category: 'Everyday', note: 'A place to feel at ease.', tone: 'word-pink' },
]

const filteredWords = computed(() => words.filter((word) => {
  const matchesCategory = activeCategory.value === 'All words' || word.category === activeCategory.value
  const query = search.value.trim().toLowerCase()
  return matchesCategory && (!query || `${word.khmer} ${word.latin} ${word.english}`.toLowerCase().includes(query))
}))
</script>

<template>
  <section class="page-intro vocab-intro">
    <div><p class="eyebrow">WORDS WORTH KEEPING</p><h1>Good words<br class="mobile-break" /> to know.</h1><p class="welcome-subtitle">Your collection of little words with a lot of meaning.</p></div>
    <div class="vocab-tally"><span class="tally-icon">▤</span><strong>128</strong><span>words saved</span></div>
  </section>
  <section class="vocab-toolbar">
    <div class="filter-tabs vocab-tabs" role="tablist" aria-label="Filter vocabulary by category">
      <button v-for="category in categories" :key="category" type="button" role="tab" :aria-selected="activeCategory === category" :class="{ 'filter-active': activeCategory === category }" @click="activeCategory = category">{{ category }}</button>
    </div>
    <label class="search-box"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg><input v-model="search" type="search" placeholder="Find a word..." aria-label="Search vocabulary" /></label>
  </section>
  <section class="word-grid">
    <article v-for="word in filteredWords" :key="word.english" class="word-card">
      <div class="word-topline"><span>{{ word.category.toUpperCase() }}</span><button type="button" :aria-label="`Save ${word.english}`">♡</button></div>
      <div class="word-script" :class="word.tone" lang="km">{{ word.khmer }}</div>
      <div class="word-pronunciation">{{ word.latin }} <span>·</span> {{ word.english }}</div>
      <p>{{ word.note }}</p>
      <div class="word-card-bottom"><span class="word-audio">♫ <span>Listen</span></span><span class="word-learned"><i></i> LEARNING</span></div>
    </article>
  </section>
  <div v-if="filteredWords.length === 0" class="empty-state"><span>⌕</span><h2>No words found just yet.</h2><p>Try another search or choose a different category.</p></div>
  <section class="vocab-note"><span class="note-icon">✦</span><div><strong>Little tip</strong><p>Say each new word out loud. The more you hear it, the more it feels like yours.</p></div><span class="note-flower">✿</span></section>
</template>
