<script setup>
import { computed, ref } from 'vue'

const questions = [
  { prompt: 'How do you say “thank you” in Khmer?', choices: ['សូមទោស', 'អរគុណ', 'ជំរាបសួរ', 'លាហើយ'], answer: 1, hint: 'It starts with the sound “aw-kun”.' },
  { prompt: 'What does “ជំរាបសួរ” mean?', choices: ['Good morning', 'Please', 'Hello', 'Goodbye'], answer: 2, hint: 'It’s a polite greeting you can use when you meet someone.' },
  { prompt: 'Choose the Khmer word for “water”.', choices: ['ទឹក', 'ផ្ទះ', 'សៀវភៅ', 'មិត្ត'], answer: 0, hint: 'You might ask for it at a café: “Som ... muoy.”' },
]

const questionIndex = ref(0)
const selectedAnswer = ref(null)
const checkedAnswer = ref(false)
const score = ref(0)
const finished = ref(false)
const currentQuestion = computed(() => questions[questionIndex.value])
const isCorrect = computed(() => selectedAnswer.value === currentQuestion.value.answer)

function checkAnswer() {
  if (selectedAnswer.value === null || checkedAnswer.value) return
  checkedAnswer.value = true
  if (isCorrect.value) score.value += 1
}

function nextQuestion() {
  if (questionIndex.value === questions.length - 1) {
    finished.value = true
    return
  }
  questionIndex.value += 1
  selectedAnswer.value = null
  checkedAnswer.value = false
}

function restartPractice() {
  questionIndex.value = 0
  selectedAnswer.value = null
  checkedAnswer.value = false
  score.value = 0
  finished.value = false
}
</script>

<template>
  <section class="practice-heading"><p class="eyebrow">A FEW MINUTES, A BIG DIFFERENCE</p><h1>Let’s get those<br />words flowing.</h1><p class="welcome-subtitle">A quick, no-pressure check-in with your Khmer basics.</p></section>
  <div class="practice-layout">
    <section class="quiz-card">
      <template v-if="!finished">
        <div class="quiz-topline"><span class="quiz-label"><span class="quiz-spark">✦</span> QUICK QUIZ</span><span class="quiz-counter">0{{ questionIndex + 1 }} <i>/</i> 0{{ questions.length }}</span></div>
        <div class="quiz-progress"><i :style="{ width: `${((questionIndex + 1) / questions.length) * 100}%` }"></i></div>
        <div class="quiz-content">
          <div class="question-kicker">PICK THE RIGHT MEANING</div>
          <h2>{{ currentQuestion.prompt }}</h2>
          <div class="answer-list">
            <button v-for="(choice, index) in currentQuestion.choices" :key="choice" type="button" class="answer-option" :class="{ 'answer-selected': selectedAnswer === index, 'answer-correct': checkedAnswer && index === currentQuestion.answer, 'answer-wrong': checkedAnswer && selectedAnswer === index && !isCorrect }" :disabled="checkedAnswer" @click="selectedAnswer = index">
              <span class="answer-letter">{{ String.fromCharCode(65 + index) }}</span><span>{{ choice }}</span><span v-if="checkedAnswer && index === currentQuestion.answer" class="answer-result">✓</span><span v-else-if="checkedAnswer && selectedAnswer === index" class="answer-result">×</span>
            </button>
          </div>
          <div v-if="checkedAnswer" class="answer-feedback" :class="{ 'feedback-correct': isCorrect, 'feedback-incorrect': !isCorrect }">
            <strong>{{ isCorrect ? 'Lovely work!' : 'Not quite, but you’re learning!' }}</strong><span>{{ isCorrect ? 'That’s the one.' : currentQuestion.hint }}</span>
          </div>
          <button v-if="!checkedAnswer" class="button button-dark quiz-submit" type="button" :disabled="selectedAnswer === null" @click="checkAnswer">Check answer <span class="button-arrow">→</span></button>
          <button v-else class="button button-dark quiz-submit" type="button" @click="nextQuestion">{{ questionIndex === questions.length - 1 ? 'See my results' : 'Next question' }} <span class="button-arrow">→</span></button>
        </div>
      </template>
      <div v-else class="quiz-finished">
        <div class="finished-icon">✦</div><p class="eyebrow">PRACTICE COMPLETE</p><h2>You showed up.<br />That’s what counts.</h2><p>You got <strong>{{ score }} out of {{ questions.length }}</strong> right. Every try makes the next word a little easier.</p><button class="button button-dark" type="button" @click="restartPractice">Practice again <span class="button-arrow">↻</span></button>
      </div>
    </section>
    <aside class="practice-aside">
      <div class="aside-illustration"><div class="aside-sun"></div><div class="aside-flower">✿</div><div class="aside-book">ក ខ</div><div class="aside-star">✦</div></div>
      <div class="practice-aside-copy"><span class="aside-label">A FRIENDLY REMINDER</span><h2>There’s no rush.</h2><p>Learning a language is a lot like planting a garden. A little care each day, and soon things bloom.</p><div class="aside-rule"></div><div class="aside-stat"><span class="aside-stat-icon">◷</span><span><strong>Just 3 questions</strong><small>About 2 minutes to finish</small></span></div></div>
    </aside>
  </div>
  <div class="practice-footnote"><span>✿</span> Be curious. Be kind to yourself. Keep going.</div>
</template>
