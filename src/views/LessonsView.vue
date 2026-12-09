<script setup>
import { computed, ref } from 'vue'

const activeFilter = ref('All')
const filters = ['All', 'Khmer', 'English']
const lessons = [
  { title: 'Warm hellos', subtitle: 'Make a lovely first impression.', language: 'Khmer', level: 'FOUNDATIONS', duration: '8 min', icon: '👋', theme: 'lesson-peach', progress: 100 },
  { title: 'At the market', subtitle: 'Find your favorites and ask the price.', language: 'Khmer', level: 'EVERYDAY LIFE', duration: '12 min', icon: '🥭', theme: 'lesson-green', progress: 32 },
  { title: 'Coffee & conversation', subtitle: 'Order up and keep the chat flowing.', language: 'English', level: 'EVERYDAY LIFE', duration: '10 min', icon: '☕', theme: 'lesson-lilac', progress: 0 },
  { title: 'Getting around', subtitle: 'Navigate your way around town.', language: 'Khmer', level: 'ON THE GO', duration: '14 min', icon: '🛺', theme: 'lesson-yellow', progress: 0 },
  { title: 'Tell your story', subtitle: 'Share a little about who you are.', language: 'English', level: 'CONVERSATION', duration: '11 min', icon: '📖', theme: 'lesson-blue', progress: 0 },
  { title: 'A table for two', subtitle: 'The delicious language of dining out.', language: 'Khmer', level: 'EVERYDAY LIFE', duration: '9 min', icon: '🍜', theme: 'lesson-pink', progress: 0 },
]

const visibleLessons = computed(() => activeFilter.value === 'All' ? lessons : lessons.filter((lesson) => lesson.language === activeFilter.value))
</script>

<template>
  <section class="page-intro">
    <div><p class="eyebrow">LEARN AT YOUR OWN PACE</p><h1>A world of words<br class="mobile-break" /> awaits.</h1><p class="welcome-subtitle">Thoughtful little lessons for the things you do every day.</p></div>
    <div class="lesson-count"><strong>24</strong><span>lessons<br />to explore</span><span class="count-star">✳</span></div>
  </section>
  <section class="lesson-toolbar">
    <div class="filter-tabs" role="tablist" aria-label="Filter lessons by language">
      <button v-for="filter in filters" :key="filter" type="button" role="tab" :aria-selected="activeFilter === filter" :class="{ 'filter-active': activeFilter === filter }" @click="activeFilter = filter">{{ filter }}<span v-if="filter === 'Khmer'"> 🇰🇭</span><span v-else-if="filter === 'English'"> 🇬🇧</span></button>
    </div>
    <div class="sort-label">SORT BY <button type="button">Recommended <span>⌄</span></button></div>
  </section>
  <section class="lesson-grid">
    <article v-for="(lesson, index) in visibleLessons" :key="lesson.title" class="lesson-card">
      <div class="lesson-art" :class="lesson.theme">
        <span class="lesson-number">0{{ index + 1 }}</span><span class="lesson-language">{{ lesson.language === 'Khmer' ? '🇰🇭 KHMER' : '🇬🇧 ENGLISH' }}</span><span class="lesson-emoji">{{ lesson.icon }}</span>
        <span class="lesson-spark spark-a">✳</span><span class="lesson-spark spark-b">✦</span>
      </div>
      <div class="lesson-card-copy"><div class="lesson-meta"><span>{{ lesson.level }}</span><i></i><span>{{ lesson.duration }}</span></div><h2>{{ lesson.title }}</h2><p>{{ lesson.subtitle }}</p></div>
      <div class="lesson-card-footer">
        <div v-if="lesson.progress" class="lesson-progress-wrap"><div class="lesson-progress"><i :style="{ width: `${lesson.progress}%` }"></i></div><span>{{ lesson.progress }}% complete</span></div>
        <span v-else class="lesson-status">Ready when you are</span>
        <RouterLink class="lesson-open" to="/practice" :aria-label="`Open ${lesson.title}`">↗</RouterLink>
      </div>
    </article>
  </section>
</template>
