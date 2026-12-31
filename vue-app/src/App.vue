<script setup>
import { ref, computed } from 'vue'
import csvText from './dictionary_arabic.csv?raw'
import Flashcards from './Flashcards.vue'

function parseCsv(text) {
  const rows = []
  let row = [], field = '', inQuotes = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++ } else inQuotes = false
      } else field += c
    } else if (c === '"') inQuotes = true
    else if (c === ',') { row.push(field); field = '' }
    else if (c === '\n') { row.push(field); rows.push(row); row = []; field = '' }
    else if (c !== '\r') field += c
  }
  if (field || row.length) { row.push(field); rows.push(row) }
  const [header, ...data] = rows
  return data.filter(r => r.length > 1).map(r =>
    Object.fromEntries(header.map((h, i) => [h, r[i] ?? ''])))
}

const entries = parseCsv(csvText)
const view = ref(location.hash === '#/flashcards' ? 'flashcards' : 'dictionary')
window.addEventListener('hashchange', () => {
  view.value = location.hash === '#/flashcards' ? 'flashcards' : 'dictionary'
})
const query = ref('')
const shown = ref(60)

const norm = s => s.toLowerCase().normalize('NFD')
  .replace(/[\u0300-\u036f\u064b-\u0652]/g, '')
  .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه')

const filtered = computed(() => {
  const q = norm(query.value.trim())
  if (!q) return entries
  return entries.filter(e => norm(Object.values(e).join(' ')).includes(q))
})
const visible = computed(() => filtered.value.slice(0, shown.value))
</script>

<template>
  <main>
    <template v-if="view !== 'flashcards'">
    <h1>قاموس البيلين — النسخة العربية</h1>
    <p>{{ entries.length.toLocaleString('ar-EG') }} مدخلًا من قاموس راينيش للغة البيلين، بمعانٍ عربية ونطق مكتوب بالحروف العربية.
      <a href="../index.html">English</a> · <a href="../arabic.html">النسخة الثابتة</a></p>
    <nav>
      <a href="#/" :class="{ active: view === 'dictionary' }">القاموس</a> ·
      <a href="#/flashcards" :class="{ active: view === 'flashcards' }">بطاقات تعليمية</a>
    </nav>
    </template>
    <Flashcards v-if="view === 'flashcards'" :entries="entries" />
    <template v-else>
    <input v-model="query" type="search" placeholder="ابحث بالكلمة أو النطق أو المعنى العربي…"
           @input="shown = 60">
    <p>{{ filtered.length.toLocaleString('ar-EG') }} نتيجة</p>
    <article v-for="(e, i) in visible" :key="i" class="card">
      <div class="word">{{ e.Word }} <span class="pos">{{ e['Part of Speech'] }}</span></div>
      <div class="trans">{{ e['Arabic Transcription'] }}</div>
      <div class="meaning">{{ e['Arabic Meaning'] }}</div>
      <div v-if="e['Arabic Equivalent']" class="eq">المقابل المطبوع: {{ e['Arabic Equivalent'] }}</div>
      <div class="en">{{ e['English Meaning'] }}</div>
      <div class="page">صفحة {{ e.Page }}</div>
    </article>
    <button v-if="filtered.length > shown" @click="shown += 60">عرض المزيد</button>
    </template>
  </main>
</template>

<style>
body { font-family: system-ui, "Segoe UI", Tahoma, sans-serif; background: #faf8f2; color: #2b2b2b; margin: 0; }
main { max-width: 860px; margin: 0 auto; padding: 1.5rem 1.25rem 3rem; }
h1 { font-size: 1.6rem; color: #1f3a2c; }
@media (max-width: 560px) { main { padding: 1rem .8rem 2.5rem; } h1 { font-size: 1.3rem; } }
input { width: 100%; padding: .8rem; font-size: 1.05rem; border: 1px solid #bbb; border-radius: 10px; box-sizing: border-box; }
.card { background: #fff; border: 1px solid #e5e0d3; border-radius: 12px; padding: 1.25rem; margin: .9rem 0; box-shadow: 0 2px 8px rgba(31,58,44,.06); }
.word { font-size: 1.25rem; font-weight: 700; direction: ltr; text-align: right; }
.trans { font-size: 1.3rem; color: #b08d3e; }
.pos { color: #666; font-size: .9rem; font-weight: 400; }
.meaning { font-size: 1.1rem; margin-top: .3rem; }
.en { color: #777; font-size: .9rem; direction: ltr; text-align: right; }
.eq { color: #1f3a2c; font-weight: 600; }
.page { color: #999; font-size: .85rem; }
button { padding: .7rem 1.2rem; border-radius: 10px; border: 1px solid #bbb; background: #fff; cursor: pointer; }
a { color: #1f3a2c; }
nav { margin: .8rem 0; font-size: 1.05rem; }
nav a.active { font-weight: 700; text-decoration: none; }
</style>
