<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const menuOpen = ref(false)

const pageTitle = computed(() => ({
  home: 'Your learning space',
  lessons: 'Explore lessons',
  practice: 'Daily practice',
  vocabulary: 'Your word bank',
}[route.name] || 'Your learning space'))

const navigation = [
  { name: 'home', label: 'Overview', icon: 'grid' },
  { name: 'lessons', label: 'Lessons', icon: 'book' },
  { name: 'practice', label: 'Practice', icon: 'spark' },
  { name: 'vocabulary', label: 'Vocabulary', icon: 'bookmark' },
]
</script>

<template>
  <div class="app-shell">
    <button class="mobile-menu-toggle" type="button" aria-label="Toggle navigation" @click="menuOpen = !menuOpen">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
    </button>
    <aside class="sidebar" :class="{ 'sidebar-open': menuOpen }">
      <RouterLink class="brand" to="/" @click="menuOpen = false">
        <span class="brand-mark">ស</span>
        <span class="brand-name">sabay<span>.</span><small>LANGUAGE STUDIO</small></span>
      </RouterLink>

      <div class="sidebar-label">YOUR SPACE</div>
      <nav class="main-nav" aria-label="Main navigation">
        <RouterLink
          v-for="item in navigation"
          :key="item.name"
          :to="{ name: item.name }"
          class="nav-link"
          :class="{ 'nav-link-active': route.name === item.name }"
          @click="menuOpen = false"
        >
          <svg v-if="item.icon === 'grid'" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" /><rect x="4" y="14" width="6" height="6" rx="1" /><rect x="14" y="14" width="6" height="6" rx="1" /></svg>
          <svg v-else-if="item.icon === 'book'" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z" /><path d="M4 5.5v16M8 7h8" /></svg>
          <svg v-else-if="item.icon === 'spark'" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" /></svg>
          <svg v-else viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4.5A2.5 2.5 0 0 1 8.5 2H20v17H8.5A2.5 2.5 0 0 0 6 21.5z" /><path d="M6 4.5v17M10 7h6" /></svg>
          <span>{{ item.label }}</span>
          <span v-if="item.name === 'practice'" class="nav-dot"></span>
        </RouterLink>
      </nav>

      <div class="sidebar-spacer"></div>
      <div class="streak-card">
        <div class="streak-icon">✦</div>
        <div><strong>You're on a roll!</strong><p>Keep your 5-day streak going.</p></div>
        <div class="streak-days"><span class="streak-day done">M</span><span class="streak-day done">T</span><span class="streak-day done">W</span><span class="streak-day done">T</span><span class="streak-day today">F</span><span class="streak-day">S</span><span class="streak-day">S</span></div>
      </div>
      <button class="profile-button" type="button">
        <span class="avatar">S</span>
        <span class="profile-copy"><strong>Sophea Chan</strong><small>Beginner · Level 2</small></span>
        <svg class="profile-more" viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></svg>
      </button>
    </aside>

    <main class="main-panel">
      <header class="topbar">
        <div class="breadcrumb"><span>My learning</span><span class="breadcrumb-slash">/</span><strong>{{ pageTitle }}</strong></div>
        <div class="topbar-actions">
          <button class="icon-button notification-button" aria-label="Notifications" type="button">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4" /></svg>
            <span class="notification-dot"></span>
          </button>
          <div class="topbar-divider"></div>
          <div class="language-switch"><span class="language-flag">🇰🇭</span><span>English</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5" /></svg></div>
        </div>
      </header>
      <div class="page-content">
        <RouterView />
      </div>
    </main>
  </div>
</template>
