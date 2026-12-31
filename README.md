# Bilin Dictionary

A searchable digital edition of entries from Leo Reinisch's *Die Bilin-Sprache* (vol. II), a German-glossed dictionary of Bilin.

- **5,225 entries** extracted from **287 pages** (pages 6–92 and 188–365 complete, plus scattered pages in between; 73 pages between 93 and 187 still to be added)
- English meanings translated from Reinisch's German definitions
- **Arabic version**: meanings translated into Arabic, with an Arabic-script phonetic transcription of each headword
- Arabic equivalents included where printed in the original entry
- Plurals, compounds, and derived forms as separate entries
- Uncertain transliteration readings marked `(?)`

## Contents

- `index.html` — standalone searchable dictionary (open in a browser, or serve via GitHub Pages)
- `data/dictionary.csv` — full dataset: Page, Word, Part of Speech, English Meaning, Arabic Equivalent
- `arabic.html` — standalone searchable Arabic (RTL) dictionary: [live site](https://shokriw.github.io/bilin-dictionary/arabic.html)
- `vue/` — built Vue 3 version of the Arabic dictionary, including a flashcards mode at `#/flashcards`: [live site](https://shokriw.github.io/bilin-dictionary/vue/)
- `vue-app/` — Vue 3 + Vite source for `vue/` (`npm install && npm run build`)
- `data/dictionary_arabic.csv` — Arabic dataset: Page, Word, Arabic Transcription, Part of Speech, Arabic Meaning, English Meaning, Arabic Equivalent

## Stack

Deliberately simple — no backend, database, framework, or build step:

- **Front end:** standalone HTML files (`index.html`, `arabic.html`) with inline CSS and vanilla JavaScript, plus a Vue 3 + Vite version (`vue-app/` source, built output in `vue/`)
- **Data:** all entries embedded in each page as a JavaScript array, generated from the CSV datasets in `data/`; search and sorting run client-side in the browser
- **Hosting:** GitHub Pages serving this repository
- **Pipeline:** dictionary page photos -> extraction into the master CSV/Excel -> regenerate the HTML pages with the new data -> push to GitHub

## Notes

Transliteration follows Reinisch's notation (á, ā, š, χ, ǔ, ṭ, …). Search in `index.html` is accent-insensitive, so `sanbar` finds *sánbar*.

## Listen

Hear native Bilin speakers: [Radio Blina broadcasts](https://www.youtube.com/playlist?list=PLG0r8LlC-UIJ7M0-W0tKM4bm24bjMkK66) (100 broadcasts, 2014–2017).
