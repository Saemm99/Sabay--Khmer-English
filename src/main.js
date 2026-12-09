import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import DashboardView from './views/DashboardView.vue'
import LessonsView from './views/LessonsView.vue'
import PracticeView from './views/PracticeView.vue'
import VocabularyView from './views/VocabularyView.vue'
import './assets/main.css'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: DashboardView },
    { path: '/lessons', name: 'lessons', component: LessonsView },
    { path: '/practice', name: 'practice', component: PracticeView },
    { path: '/vocabulary', name: 'vocabulary', component: VocabularyView },
  ],
})

createApp(App).use(router).mount('#app')
