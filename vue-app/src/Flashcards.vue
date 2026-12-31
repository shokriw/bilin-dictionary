<script setup>
import { ref, computed } from 'vue'
const props = defineProps({ entries: { type: Array, required: true } })

const deck = ref([])
const index = ref(0)
const flipped = ref(false)
const known = ref(0)
const missed = ref([])
const streak = ref(0)
const bestStreak = ref(0)
const finished = ref(false)

function shuffle(a) {
  const arr = [...a]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}
function start(size, source = props.entries) {
  deck.value = shuffle(source).slice(0, size || source.length)
  index.value = 0; flipped.value = false; known.value = 0
  missed.value = []; streak.value = 0; bestStreak.value = 0; finished.value = false
}
const card = computed(() => deck.value[index.value])
const progress = computed(() => deck.value.length ? Math.round(index.value / deck.value.length * 100) : 0)

function grade(ok) {
  if (!card.value) return
  if (ok) { known.value++; streak.value++; bestStreak.value = Math.max(bestStreak.value, streak.value) }
  else { missed.value.push(card.value); streak.value = 0 }
  flipped.value = false
  if (index.value + 1 >= deck.value.length) finished.value = true
  else index.value++
}
function onKey(e) {
  if (finished.value || !card.value) return
  if (e.code === 'Space') { e.preventDefault(); flipped.value = !flipped.value }
  else if (e.key === 'ArrowRight') grade(true)
  else if (e.key === 'ArrowLeft') grade(false)
}
start(50)
</script>

<template>
  <section tabindex="0" @keydown="onKey">
    <div class="controls">
      <button @click="start(20)">Random 20</button>
      <button @click="start(50)">Random 50</button>
      <button @click="start(0)">All {{ entries.length.toLocaleString() }}</button>
      <button @click="start(deck.length)">Shuffle / Restart</button>
    </div>

    <div v-if="finished" class="card summary">
      <h2>انتهت الجولة</h2>
      <p>عرفت {{ known }} من {{ deck.length }}
         ({{ Math.round(known / deck.length * 100) }}٪) · أفضل سلسلة: {{ bestStreak }}</p>
      <button v-if="missed.length" @click="start(missed.length, missed)">
        مراجعة ما فاتك ({{ missed.length }})
      </button>
      <button @click="start(50)">جولة جديدة</button>
    </div>

    <template v-else-if="card">
      <p>بطاقة {{ index + 1 }} من {{ deck.length }} · عرفت {{ known }} · سلسلة {{ streak }}</p>
      <div class="bar"><div class="fill" :style="{ width: progress + '%' }"></div></div>
      <div class="card flash" @click="flipped = !flipped">
        <template v-if="!flipped">
          <div class="word">{{ card.Word }} <span class="pos">{{ card['Part of Speech'] }}</span></div>
          <div class="trans">{{ card['Arabic Transcription'] }}</div>
          <div class="hint">اضغط لقلب البطاقة</div>
        </template>
        <template v-else>
          <div class="meaning">{{ card['Arabic Meaning'] }}</div>
          <div v-if="card['Arabic Equivalent']" class="eq">المقابل المطبوع: {{ card['Arabic Equivalent'] }}</div>
          <div class="en">{{ card['English Meaning'] }}</div>
          <div class="page">صفحة {{ card.Page }}</div>
        </template>
      </div>
      <div class="grade">
        <button class="no" @click="grade(false)">لا أعرف ←</button>
        <button class="yes" @click="grade(true)">أعرف →</button>
      </div>
      <p class="hint">Space للقلب · الأسهم للتقييم</p>
    </template>
  </section>
</template>

<style scoped>
.controls, .grade { display: flex; gap: .5rem; flex-wrap: wrap; margin: .8rem 0; }
button { padding: .7rem 1.1rem; border-radius: 10px; border: 1px solid #bbb; background: #fff; cursor: pointer; font-size: 1rem; }
.bar { height: 12px; background: #e7dfcd; border-radius: 6px; overflow: hidden; }
.fill { height: 100%; background: #7a4b00; transition: width .3s; }
.card { background: #fff; border: 1px solid #e3dccb; border-radius: 12px; padding: 1rem; margin: .7rem 0; }
.flash { min-height: 220px; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; cursor: pointer; user-select: none; }
.word { font-size: 2rem; font-weight: 700; direction: ltr; }
.trans { font-size: 2rem; color: #7a4b00; }
.pos { color: #666; font-size: 1rem; font-weight: 400; }
.meaning { font-size: 1.6rem; }
.en { color: #777; direction: ltr; }
.eq { color: #0a6b3a; font-weight: 600; }
.page, .hint { color: #999; font-size: .9rem; }
.grade button { flex: 1; padding: 1rem; font-weight: 700; }
.yes { background: #e6f4ea; } .no { background: #fdecea; }
.summary { text-align: center; }
section:focus { outline: none; }
</style>
