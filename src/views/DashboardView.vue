<script setup>
const weeklyProgress = [
  { day: 'M', height: 45, active: false },
  { day: 'T', height: 70, active: false },
  { day: 'W', height: 55, active: false },
  { day: 'T', height: 86, active: true },
  { day: 'F', height: 62, active: false },
  { day: 'S', height: 36, active: false },
  { day: 'S', height: 48, active: false },
]

const activities = [
  { title: 'Greetings & introductions', meta: 'Lesson 04 · 8 min', progress: 68, color: 'peach', icon: '👋' },
  { title: 'At the market', meta: 'Lesson 05 · 12 min', progress: 32, color: 'lavender', icon: '🥭' },
]
</script>

<template>
  <section class="welcome-row">
    <div>
      <p class="eyebrow">FRIDAY, OCTOBER 24, 2025 <span class="eyebrow-spark">✦</span></p>
      <h1>សួស្តី, Sophea <span class="wave">✦</span></h1>
      <p class="welcome-subtitle">A little practice today goes a long way.</p>
    </div>
    <RouterLink class="button button-dark" to="/practice"><span>Continue learning</span><span class="button-arrow">↗</span></RouterLink>
  </section>

  <section class="hero-card">
    <div class="hero-copy">
      <span class="hero-tag"><span class="live-dot"></span> YOUR NEXT LESSON</span>
      <h2>Small talk,<br />big connections.</h2>
      <p>Learn how to introduce yourself and make someone feel welcome.</p>
      <RouterLink to="/lessons" class="hero-link">Pick up where you left off <span>→</span></RouterLink>
    </div>
    <div class="hero-art" aria-hidden="true">
      <div class="sun-disc"></div>
      <div class="speech-bubble bubble-one">ជំរាបសួរ!</div>
      <div class="speech-bubble bubble-two">Hello there!</div>
      <div class="art-person"><div class="person-hair"></div><div class="person-face"></div><div class="person-body"></div></div>
      <div class="art-flower flower-one">✳</div><div class="art-flower flower-two">✿</div>
      <div class="hero-art-caption">Say it with a smile</div>
    </div>
  </section>

  <section class="stats-grid" aria-label="Learning statistics">
    <article class="stat-card">
      <div class="stat-icon stat-icon-green">◷</div>
      <div class="stat-label">LEARNING TIME</div>
      <div class="stat-value">2.4 <span>hrs</span></div>
      <div class="stat-note"><span class="positive">↗ 18%</span> vs last week</div>
      <div class="mini-bars"><i style="height: 34%"></i><i style="height: 52%"></i><i style="height: 45%"></i><i style="height: 75%"></i><i style="height: 58%"></i><i style="height: 90%"></i><i style="height: 66%"></i><i style="height: 100%"></i></div>
    </article>
    <article class="stat-card">
      <div class="stat-icon stat-icon-yellow">✦</div>
      <div class="stat-label">WORDS LEARNED</div>
      <div class="stat-value">128 <span>words</span></div>
      <div class="stat-note"><span class="positive">+12 new</span> this week</div>
      <div class="word-dots"><i v-for="dot in 24" :key="dot" :class="{ 'dot-filled': dot < 17 }"></i></div>
    </article>
    <article class="stat-card progress-stat">
      <div class="stat-icon stat-icon-lilac">◎</div>
      <div class="stat-label">WEEKLY GOAL</div>
      <div class="stat-value">4 <span>of 5 days</span></div>
      <div class="stat-note">One more day to hit your goal!</div>
      <div class="goal-track"><span></span></div>
    </article>
  </section>

  <section class="lower-grid">
    <div class="panel activity-panel">
      <div class="section-heading">
        <div><h2>Pick up where you left off</h2><p>Your learning journey, one step at a time.</p></div>
        <RouterLink class="text-link" to="/lessons">All lessons <span>→</span></RouterLink>
      </div>
      <div class="activity-list">
        <article v-for="(activity, index) in activities" :key="activity.title" class="activity-item">
          <div class="activity-number">0{{ index + 4 }}</div>
          <div class="activity-emoji" :class="`activity-${activity.color}`">{{ activity.icon }}</div>
          <div class="activity-main"><h3>{{ activity.title }}</h3><span>{{ activity.meta }}</span><div class="activity-progress"><i :style="{ width: `${activity.progress}%` }"></i></div></div>
          <button class="activity-play" type="button" :aria-label="`Continue ${activity.title}`">→</button>
        </article>
      </div>
    </div>

    <div class="panel week-panel">
      <div class="section-heading"><div><h2>Your week</h2><p>You're building a lovely habit.</p></div><button class="quiet-button" type="button">This week <span>⌄</span></button></div>
      <div class="week-chart">
        <div class="chart-lines"><i></i><i></i><i></i></div>
        <div v-for="(item, index) in weeklyProgress" :key="index" class="chart-column">
          <span class="chart-bar" :class="{ 'chart-bar-active': item.active }" :style="{ height: `${item.height}%` }"></span>
          <span class="chart-day" :class="{ 'chart-day-active': item.active }">{{ item.day }}</span>
        </div>
      </div>
      <div class="chart-footer"><span><i class="chart-legend"></i> Minutes practiced</span><strong>+24% <span>this week</span></strong></div>
    </div>
  </section>

  <section class="quote-strip"><span class="quote-mark">“</span><p>Every word you learn is a new way to connect.</p><span class="quote-source">A LITTLE REMINDER FOR TODAY</span><span class="quote-flower">✿</span></section>
</template>
