<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
const props = defineProps({ entries: { type: Array, required: true } })

const categories = computed(() => ['الكل', ...new Set(props.entries.map(e => e['Part of Speech']).filter(Boolean))])
const category = ref('الكل')
const pool = computed(() => category.value === 'الكل'
  ? props.entries
  : props.entries.filter(e => e['Part of Speech'] === category.value))

const deck = ref([])
const index = ref(0)
const flipped = ref(false)
const known = ref(new Set())
const unknown = ref(new Set())
const shuffleMode = ref(true)
const finished = ref(false)

function shuffle(a) {
  const arr = [...a]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}
function start(source = pool.value) {
  deck.value = shuffleMode.value ? shuffle(source) : [...source]
  index.value = 0; flipped.value = false; finished.value = false
}
function randomCard() {
  if (!pool.value.length) return
  const pick = pool.value[Math.floor(Math.random() * pool.value.length)]
  deck.value = [pick]; index.value = 0; flipped.value = false; finished.value = false
}
const card = computed(() => deck.value[index.value])
const key = e => e.Word + '|' + e.Page
const learned = computed(() => known.value.size)
const toReview = computed(() => unknown.value.size)
const percent = computed(() => props.entries.length
  ? Math.round(learned.value / props.entries.length * 100) : 0)
const deckProgress = computed(() => deck.value.length
  ? Math.round((index.value + 1) / deck.value.length * 100) : 0)

function next() {
  flipped.value = false
  if (index.value + 1 >= deck.value.length) finished.value = true
  else index.value++
}
function prev() {
  flipped.value = false; finished.value = false
  if (index.value > 0) index.value--
}
function grade(ok) {
  if (!card.value) return
  const k = key(card.value)
  if (ok) { known.value.add(k); unknown.value.delete(k) }
  else { unknown.value.add(k); known.value.delete(k) }
  known.value = new Set(known.value); unknown.value = new Set(unknown.value)
  next()
}
function reviewDifficult() {
  const hard = props.entries.filter(e => unknown.value.has(key(e)))
  if (hard.length) start(hard)
}
function onKey(e) {
  if (e.code === 'Space') { e.preventDefault(); flipped.value = !flipped.value }
  else if (e.key === 'ArrowRight') next()
  else if (e.key === 'ArrowLeft') prev()
  else if (e.key.toLowerCase() === 'k') grade(true)
  else if (e.key.toLowerCase() === 'u') grade(false)
  else if (e.key.toLowerCase() === 'r') randomCard()
}
onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => window.removeEventListener('keydown', onKey))
start()
</script>

<template>
  <section>
    <div class="dashboard">
      <div class="stat"><strong>{{ entries.length.toLocaleString('ar-EG') }}</strong><span>إجمالي البطاقات</span></div>
      <div class="stat"><strong>{{ learned.toLocaleString('ar-EG') }}</strong><span>كلمات تعلّمتها</span></div>
      <div class="stat"><strong>{{ toReview.toLocaleString('ar-EG') }}</strong><span>كلمات للمراجعة</span></div>
      <div class="stat"><strong>{{ percent }}٪</strong><span>نسبة التعلّم</span></div>
    </div>
    <div class="bar"><div class="fill learn" :style="{ width: percent + '%' }"></div></div>

    <div class="controls">
      <label>التصنيف
        <select v-model="category" @change="start()">
          <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>
        </select>
      </label>
      <label class="check"><input type="checkbox" v-model="shuffleMode" @change="start()"> وضع الخلط</label>
      <button @click="start()">خلط / إعادة</button>
      <button @click="randomCard">بطاقة عشوائية</button>
      <button :disabled="!toReview" @click="reviewDifficult">مراجعة الصعب ({{ toReview }})</button>
    </div>

    <div v-if="finished" class="card summary">
      <h2>انتهت الجولة</h2>
      <p>تعلّمت {{ learned }} · للمراجعة {{ toReview }} · نسبة التعلّم {{ percent }}٪</p>
      <button v-if="toReview" @click="reviewDifficult">مراجعة الصعب</button>
      <button @click="start()">جولة جديدة</button>
    </div>

    <template v-else-if="card">
      <p>بطاقة {{ index + 1 }} من {{ deck.length }} · {{ deckProgress }}٪</p>
      <div class="bar"><div class="fill" :style="{ width: deckProgress + '%' }"></div></div>

      <div class="scene" @click="flipped = !flipped">
        <div class="flip" :class="{ flipped }">
          <div class="face front">
            <div class="word">{{ card.Word }} <span class="pos">{{ card['Part of Speech'] }}</span></div>
            <div class="trans">{{ card['Arabic Transcription'] }}</div>
            <div class="hint">انقر لقلب البطاقة</div>
          </div>
          <div class="face back">
            <div class="meaning">{{ card['Arabic Meaning'] }}</div>
            <div v-if="card['Arabic Equivalent']" class="eq">المقابل المطبوع: {{ card['Arabic Equivalent'] }}</div>
            <div class="en">{{ card['English Meaning'] }}</div>
            <div class="page">صفحة {{ card.Page }}</div>
          </div>
        </div>
      </div>

      <div class="grade">
        <button @click="prev" :disabled="index === 0">السابق ←</button>
        <button class="no" @click="grade(false)">لا أعرف (U)</button>
        <button class="yes" @click="grade(true)">أعرف (K)</button>
        <button @click="next">التالي →</button>
      </div>
      <p class="hint">Space للقلب · الأسهم للتنقّل · K أعرف · U لا أعرف · R عشوائي</p>
    </template>
  </section>
</template>

<style scoped>
.dashboard { display: grid; grid-template-columns: repeat(4, 1fr); gap: .6rem; margin: .8rem 0; }
.stat { background: #fff; border: 1px solid #e3dccb; border-radius: 12px; padding: .8rem; text-align: center; }
.stat strong { display: block; font-size: 1.5rem; color: #7a4b00; }
.stat span { color: #666; font-size: .85rem; }
.controls, .grade { display: flex; gap: .5rem; flex-wrap: wrap; margin: .8rem 0; align-items: center; }
button, select { padding: .65rem 1rem; border-radius: 10px; border: 1px solid #bbb; background: #fff; cursor: pointer; font-size: 1rem; }
button:disabled { opacity: .45; cursor: default; }
.check { display: flex; gap: .35rem; align-items: center; }
.bar { height: 12px; background: #e7dfcd; border-radius: 6px; overflow: hidden; margin: .4rem 0; }
.fill { height: 100%; background: #b07d2b; transition: width .3s; }
.fill.learn { background: #0a6b3a; }
.scene { perspective: 1200px; margin: .8rem 0; }
.flip { position: relative; min-height: 260px; transform-style: preserve-3d; transition: transform .55s ease; cursor: pointer; }
.flip.flipped { transform: rotateY(180deg); }
.face { position: absolute; inset: 0; backface-visibility: hidden; -webkit-backface-visibility: hidden;
  background: #fff; border: 1px solid #e3dccb; border-radius: 16px; padding: 1.2rem;
  display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; }
.face.back { transform: rotateY(180deg); }
.card { background: #fff; border: 1px solid #e3dccb; border-radius: 12px; padding: 1rem; margin: .7rem 0; }
.word { font-size: 2.1rem; font-weight: 700; direction: ltr; }
.trans { font-size: 2.1rem; color: #7a4b00; }
.pos { color: #666; font-size: 1rem; font-weight: 400; }
.meaning { font-size: 1.7rem; }
.en { color: #777; direction: ltr; }
.eq { color: #0a6b3a; font-weight: 600; }
.page, .hint { color: #999; font-size: .9rem; }
.grade button { flex: 1; padding: .9rem .4rem; font-weight: 700; }
.yes { background: #e6f4ea; } .no { background: #fdecea; }
.summary { text-align: center; }
@media (max-width: 560px) { .dashboard { grid-template-columns: repeat(2, 1fr); } }
</style>
