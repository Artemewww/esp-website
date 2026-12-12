<template>
  <!-- Реквизиты как документ в папке: синяя папка-подложка с язычком,
       из неё выглядывает лист с шапкой бланка, строками реквизитов
       и фирменной печатью ESP с подписью. Кнопки скачивания — ярлыки файлов на папке. -->
  <div class="cr">
    <div class="cr-folder">
      <span class="cr-tab">Документы</span>
      <div class="cr-side">
        <h3 class="cr-h">Реквизиты предприятия</h3>
        <p class="cr-sub">ООО «Экосервиспроект» — для договора, счёта и&nbsp;платёжного поручения.</p>
        <div class="cr-files">
          <a href="/docs/rekvizity-ecoservisproekt.pdf" download class="cr-file">
            <span class="cr-file__ico cr-file__ico--pdf" aria-hidden="true">PDF</span>
            <span><b>Скачать PDF</b><small>72 Кб</small></span>
          </a>
          <a href="/docs/rekvizity-ecoservisproekt.docx" download class="cr-file">
            <span class="cr-file__ico cr-file__ico--doc" aria-hidden="true">DOC</span>
            <span><b>Скачать Word</b><small>37 Кб</small></span>
          </a>
        </div>
      </div>

      <article class="cr-sheet" aria-label="Реквизиты ООО «Экосервиспроект»">
        <header class="cr-sheet__head">
          <svg viewBox="0 0 120 61" class="cr-logo" aria-hidden="true">
            <path v-for="(d, i) in ESP_LOGO_PATHS" :key="i" :d="d" fill="#002366" />
          </svg>
          <span>ООО «Экосервиспроект»<small>Карточка предприятия</small></span>
        </header>
        <dl class="cr-list">
          <div v-for="r in items" :key="r.k">
            <dt>{{ r.k }}</dt>
            <dd>{{ r.v }}</dd>
          </div>
        </dl>
        <svg class="cr-stamp" viewBox="0 0 200 200" aria-hidden="true">
          <defs>
            <path id="cr-ring-o" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
            <path id="cr-ring-i" d="M100,100 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0" />
            <filter id="cr-ink"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" /><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.9 1.35" /><feComposite in="SourceGraphic" operator="in" /></filter>
          </defs>
          <g class="cr-stamp__ink" filter="url(#cr-ink)">
            <circle cx="100" cy="100" r="96" fill="none" stroke-width="3.2" />
            <circle cx="100" cy="100" r="68" fill="none" stroke-width="1.6" />
            <circle cx="100" cy="100" r="48" fill="none" stroke-width="1.2" />
            <text class="cr-stamp__t" dominant-baseline="central"><textPath href="#cr-ring-o" startOffset="13.0" textLength="489.2" lengthAdjust="spacing">ОБЩЕСТВО С ОГРАНИЧЕННОЙ ОТВЕТСТВЕННОСТЬЮ «ЭКОСЕРВИСПРОЕКТ»</textPath></text>
            <text class="cr-stamp__t cr-stamp__t--s" dominant-baseline="central"><textPath href="#cr-ring-i" startOffset="9.0" textLength="62.1" lengthAdjust="spacing">г. МИНСК</textPath></text>
            <text class="cr-stamp__t cr-stamp__t--s" dominant-baseline="central"><textPath href="#cr-ring-i" startOffset="89.1" textLength="100.9" lengthAdjust="spacing">УНП 190937670</textPath></text>
            <text class="cr-stamp__t cr-stamp__t--s" dominant-baseline="central"><textPath href="#cr-ring-i" startOffset="208.0" textLength="147.5" lengthAdjust="spacing">РЕСПУБЛИКА БЕЛАРУСЬ</textPath></text>
            <path d="M0,-3.6 C2.2,-1 2.7,0.6 2.7,1.5 A2.7,2.7 0 0 1 -2.7,1.5 C-2.7,0.6 -2.2,-1 0,-3.6Z" transform="translate(18.00 100.00) rotate(630.0)" />
            <path d="M0,-3.6 C2.2,-1 2.7,0.6 2.7,1.5 A2.7,2.7 0 0 1 -2.7,1.5 C-2.7,0.6 -2.2,-1 0,-3.6Z" transform="translate(89.04 43.04) rotate(349.1)" />
            <path d="M0,-3.6 C2.2,-1 2.7,0.6 2.7,1.5 A2.7,2.7 0 0 1 -2.7,1.5 C-2.7,0.6 -2.2,-1 0,-3.6Z" transform="translate(155.60 116.53) rotate(466.6)" />
            <path d="M0,-3.6 C2.2,-1 2.7,0.6 2.7,1.5 A2.7,2.7 0 0 1 -2.7,1.5 C-2.7,0.6 -2.2,-1 0,-3.6Z" transform="translate(42.00 100.00) rotate(630.0)" />
            <g transform="translate(70 84) scale(0.5)"><path v-for="(d, i) in ESP_LOGO_PATHS" :key="i" :d="d" /></g>
          </g>
          <path class="cr-sign" d="M62 150 c8 -20 18 -32 24 -29 c6 3 -9 26 -4 29 c5 3 14 -23 20 -21 c5 2 -3 18 2 20 c6 2 14 -17 23 -18 c7 -1 3 12 9 12 c8 0 17 -10 26 -16 M84 160 c24 -4 50 -9 80 -20" fill="none" />
        </svg>
      </article>
    </div>
  </div>
</template>

<script setup>
import { ESP_LOGO_PATHS } from '~/components/ui/espLogoPaths.js'

defineProps({
  // [{ k, v }]
  items: { type: Array, required: true }
})
</script>

<style scoped>
.cr { margin-top: clamp(28px, 3vw, 44px); padding-top: 22px; }
/* Папка: синий картон с язычком сверху слева */
.cr-folder { position: relative; display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 7fr); gap: clamp(24px, 3vw, 48px); align-items: start; padding: clamp(28px, 3.4vw, 52px); border-radius: 0 22px 22px 22px; background: #002366; box-shadow: var(--sh-3); color: #fff; }
.cr-tab { position: absolute; left: 0; bottom: calc(100% - 1px); padding: 8px 26px 6px 22px; border-radius: var(--r-sm) var(--r-md) 0 0; background: #002366; font-size: 13px; font-weight: 600; letter-spacing: 0.02em; color: rgba(255, 255, 255, 0.85); }
.cr-tab::after { content: ''; position: absolute; left: calc(100% - 1px); bottom: -1px; width: 23px; height: 23px; background: #002366; -webkit-mask: radial-gradient(circle at 100% 0, transparent 21.5px, #000 22.5px); mask: radial-gradient(circle at 100% 0, transparent 21.5px, #000 22.5px); }
.cr-side { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; padding-top: 6px; }
.cr-h { font-size: clamp(26px, 2.4vw, 34px); line-height: 1.1; font-weight: 600; letter-spacing: -0.01em; color: #fff; }
.cr-sub { margin: 0; font-size: 17px; line-height: 1.45; letter-spacing: -0.022em; color: rgba(255, 255, 255, 0.72); }
.cr-files { display: grid; gap: 10px; width: 100%; margin-top: 14px; }
.cr-file { display: flex; align-items: center; gap: 14px; padding: 12px 14px; border-radius: var(--r-sm); background: rgba(255, 255, 255, 0.1); border: 1px solid rgba(255, 255, 255, 0.16); color: #fff; transition: background-color 0.2s ease, transform 0.2s ease; }
.cr-file:hover { background: rgba(255, 255, 255, 0.18); transform: translateX(3px); }
.cr-file:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
.cr-file b { display: block; font-size: 15px; font-weight: 600; }
.cr-file small { font-size: 12px; color: rgba(255, 255, 255, 0.65); }
.cr-file__ico { flex: none; display: grid; place-items: end center; width: 34px; height: 42px; padding-bottom: 6px; border-radius: 4px 12px 4px 4px; background: #fff; font-size: 9px; font-weight: 700; letter-spacing: 0.04em; clip-path: polygon(0 0, 70% 0, 100% 24%, 100% 100%, 0 100%); }
.cr-file__ico--pdf { color: #c4302b; }
.cr-file__ico--doc { color: #1f5bc4; }

/* Лист: белая бумага с подложенным вторым листом и тенью */
.cr-sheet { position: relative; padding: clamp(24px, 2.6vw, 40px); border-radius: var(--r-xs); background: #fff; color: var(--dj-ink); box-shadow: 9px 10px 0 -1px #dfe5ef, 0 1px 0 rgba(0, 0, 0, 0.04), 0 22px 40px -18px rgba(0, 0, 0, 0.45); transform: rotate(-0.8deg); transition: transform 0.4s cubic-bezier(0, 0, 0.5, 1); }
.cr-folder:hover .cr-sheet { transform: rotate(0deg) translateY(-4px); }
.cr-sheet__head { display: flex; align-items: center; gap: 14px; padding-bottom: 16px; border-bottom: 2px solid #002366; font-size: 15px; font-weight: 600; }
.cr-sheet__head small { display: block; font-size: 12px; font-weight: 400; color: #5E5E5E; }
.cr-logo { flex: none; width: 52px; height: auto; }
.cr-list { margin: 0 0 96px; }
.cr-list div { display: grid; grid-template-columns: 7.5rem minmax(0, 1fr); gap: 14px; padding: 13px 0; border-bottom: 1px dashed #D6D6D6; font-size: 16px; line-height: 1.45; letter-spacing: -0.02em; }
.cr-list dt { color: #5E5E5E; }
.cr-list dd { margin: 0; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; user-select: all; }
/* Печать целиком на листе, отступ справа и снизу одинаковый */
.cr-stamp { --st-gap: 22px; position: absolute; right: var(--st-gap); bottom: var(--st-gap); width: 132px; height: 132px; transform: rotate(-12deg); pointer-events: none; opacity: 0.92; mix-blend-mode: multiply; overflow: visible; }
.cr-stamp__ink { color: #2443a8; stroke: currentColor; fill: currentColor; }
.cr-stamp__ink circle { fill: none; }
.cr-stamp__t { font-family: var(--dj-font); font-size: 10.5px; font-weight: 700; letter-spacing: 0.02em; stroke: none; }
.cr-stamp__t--s { font-size: 9px; }
.cr-sign { stroke: #0b1f5c; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; opacity: 0.9; transform: rotate(12deg); transform-origin: 100px 110px; }

@media (max-width: 1023px) {
  .cr-folder { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 560px) {
  .cr-folder { padding: 24px 16px 20px; border-radius: 4px 18px 18px 18px; }
  .cr-sheet { padding: 20px 16px 20px; transform: none; }
  .cr-list { margin-bottom: 72px; }
    .cr-list div { grid-template-columns: minmax(0, 1fr); gap: 2px; }
  .cr-stamp { --st-gap: 16px; width: 96px; height: 96px; }
}
@media (prefers-reduced-motion: reduce) {
  .cr-sheet, .cr-file { transition: none; }
}
</style>
