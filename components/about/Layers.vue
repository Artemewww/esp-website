<template>
  <!-- «Природа очищает воду слой за слоем»: схематичный разрез грунта вместо фото.
       Слои раздвигаются при появлении, капли проходят их сверху вниз. -->
  <section class="al">
    <div class="dj-wrap al-in">
      <div class="al-text">
        <h2 class="al-h dj-reveal">{{ title }}</h2>
        <p class="dj-lede al-lede dj-reveal">{{ lede }}</p>
      </div>
      <div class="al-cut dj-reveal" aria-hidden="true">
        <div class="al-drops"><i v-for="n in 4" :key="n" :style="{ '--d': `${n * 0.7}s`, '--x': `${4 + n * 15}%` }"></i></div>
        <!-- XXI век: станция ESP ложится поверх природных слоёв (появляется после них).
             Труба справа поднимает подземную воду к станции, капли возвращают очищенную воду в землю. -->
        <div class="al-station">
          <svg class="al-station__pic" viewBox="0 0 120 56"><rect x="4" y="18" width="34" height="30" rx="3" /><rect x="44" y="10" width="34" height="38" rx="3" /><rect x="84" y="22" width="32" height="26" rx="3" /><path d="M38 34h6M78 36h6" /></svg>
          <span class="al-station__t"><em>XXI век</em><b>Станция ESP</b><small>Поднимаем воду, очищаем и возвращаем в землю</small></span>
        </div>
        <span class="al-era">Веками — природная фильтрация</span>
        <div class="al-pipe"><span class="al-pipe-clip"><i v-for="n in 3" :key="n" :style="{ '--d': `${n * 0.9}s` }"></i></span></div>
        <div v-for="(l, i) in layers" :key="l.name" class="al-layer" :class="`al-layer--${l.kind}`" :style="{ '--i': i }">
          <svg v-if="l.kind === 'roots'" class="al-roots" viewBox="0 0 400 80" preserveAspectRatio="none"><path d="M60 0c0 22-14 30-10 52M60 18c10 10 26 12 30 30M180 0c4 26-8 38 0 70M180 26c-14 8-30 10-34 26M300 0c-6 20 6 32 2 56M300 22c12 6 30 8 38 22" /></svg>
          <span class="al-name">{{ l.name }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  lede: { type: String, default: '' },
  layers: {
    type: Array,
    default: () => [
      { name: 'Песок', kind: 'sand' },
      { name: 'Глина', kind: 'clay' },
      { name: 'Корни', kind: 'roots' }
    ]
  }
})
</script>

<style scoped>
.al { padding: clamp(48px, 9vw, 120px) 0; background: linear-gradient(180deg, #fff 0%, #eef4fb 100%); overflow: hidden; }
.al-in { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(40px, 6vw, 96px); align-items: center; }
.al-h { max-width: 14ch; font-size: clamp(36px, 5.6vw, 80px); line-height: 1.05; font-weight: 600; letter-spacing: -0.015em; color: var(--dj-ink); }
.al-lede { margin-top: 20px; max-width: 40ch; font-size: clamp(17px, 1.5vw, 21px); }

.al-cut { position: relative; display: grid; gap: 10px; padding-top: 72px; }
.al-drops { position: absolute; inset: 0; pointer-events: none; z-index: 2; }
.al-drops i { position: absolute; top: 0; left: var(--x); width: 8px; height: 12px; border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%; background: #002366; opacity: 0; animation: al-fall 4.2s cubic-bezier(0.45, 0, 0.55, 1) var(--d) infinite; }
@keyframes al-fall {
  0% { transform: translateY(0); opacity: 0; }
  10% { opacity: 0.9; }
  80% { opacity: 0.8; background: #002366; }
  100% { transform: translateY(calc(var(--h, 360px))); opacity: 0; background: #8fd3ff; }
}
.al-cut { --h: 380px; --pipe: 64px; padding-right: var(--pipe); }
.al-drops { right: var(--pipe); }

/* Станция XXI века: тёмно-синий блок поверх слоёв, прямоугольные ёмкости */
.al-station { position: relative; z-index: 1; display: flex; align-items: center; gap: 20px; min-height: 96px; padding: 14px 28px; border-radius: var(--r-md); background: linear-gradient(120deg, #002366, #0a3c8c); color: #fff; opacity: 0; transform: translateY(-40px); transition: opacity 0.8s var(--dj-ease), transform 1s var(--dj-ease); transition-delay: 0.9s; }
.al-cut.is-in .al-station { opacity: 1; transform: none; }
.al-station__pic { flex: none; width: 96px; height: 46px; }
.al-station__pic rect { fill: rgba(143, 211, 255, 0.22); stroke: #8fd3ff; stroke-width: 1.6; }
.al-station__pic path { fill: none; stroke: #8fd3ff; stroke-width: 2; }
.al-station__t { display: grid; gap: 4px; }
.al-station__t em { font-style: normal; font-size: 13px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: #8fd3ff; }
.al-station__t b { font-size: clamp(19px, 1.6vw, 24px); font-weight: 600; letter-spacing: -0.01em; }
.al-station__t small { font-size: 15px; line-height: 1.35; color: rgba(255, 255, 255, 0.8); }
.al-era { margin: 6px 0 -2px; font-size: 13px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: #6b5a40; opacity: 0; transition: opacity 0.8s var(--dj-ease) 0.4s; }
.al-cut.is-in .al-era { opacity: 1; }

/* Труба: подъём подземной воды от корней к станции */
.al-pipe { position: absolute; right: 22px; top: 128px; bottom: 40px; width: 14px; border-radius: 7px; background: linear-gradient(180deg, #0a3c8c, #5e4d3d); overflow: hidden; opacity: 0; transition: opacity 0.8s var(--dj-ease) 1.1s; }
.al-pipe { overflow: visible; }
.al-pipe::before { content: ''; position: absolute; left: -30px; top: 0; width: 40px; height: 14px; border-radius: 7px 0 0 7px; background: #0a3c8c; }
.al-pipe-clip { position: absolute; inset: 0; overflow: hidden; border-radius: inherit; }
.al-cut.is-in .al-pipe { opacity: 1; }
.al-pipe i { position: absolute; left: 3px; bottom: -10px; width: 8px; height: 8px; border-radius: 50%; background: #8fd3ff; animation: al-rise 2.7s linear infinite; animation-delay: var(--d); }
@keyframes al-rise { to { transform: translateY(calc(-1 * var(--h, 360px))); } }

.al-layer { position: relative; display: flex; align-items: center; height: 96px; padding: 0 28px; border-radius: var(--r-md); overflow: hidden; opacity: 0; transform: translateY(calc(-24px * var(--i) - 12px)); transition: opacity 0.8s var(--dj-ease), transform 1s var(--dj-ease); transition-delay: calc(var(--i) * 0.12s); }
.al-cut.is-in .al-layer { opacity: 1; transform: none; }
.al-name { position: relative; z-index: 1; font-size: clamp(19px, 1.6vw, 24px); font-weight: 600; letter-spacing: -0.01em; }
/* Песок: светлый фон с мелкой зернистостью */
.al-layer--sand { color: #5b4a2c; background-color: #efe6d2; background-image: radial-gradient(rgba(140, 112, 64, 0.35) 1.2px, transparent 1.4px), radial-gradient(rgba(140, 112, 64, 0.22) 1px, transparent 1.2px); background-size: 14px 14px, 9px 9px; background-position: 0 0, 5px 6px; }
/* Глина: плотные волнистые пласты */
.al-layer--clay { color: #fff; background-color: #b9906c; background-image: repeating-linear-gradient(172deg, rgba(255, 255, 255, 0.12) 0 2px, transparent 2px 16px); }
/* Корни: тёмная почва и линии корней */
.al-layer--roots { color: #fff; background: #5e4d3d; }
.al-roots { position: absolute; inset: 0; width: 100%; height: 100%; }
.al-roots path { fill: none; stroke: rgba(236, 221, 196, 0.5); stroke-width: 2; stroke-linecap: round; }

@media (max-width: 767px) {
  .al-in { grid-template-columns: 1fr; }
  .al-h { overflow-wrap: break-word; }
  .al-layer { height: 76px; padding: 0 20px; border-radius: var(--r-md); }
  .al-cut { padding-top: 48px; --h: 300px; --pipe: 44px; }
  .al-station { gap: 14px; padding: 14px 18px; }
  .al-station__pic { width: 64px; height: 32px; }
  .al-station__t small { font-size: 14px; }
  .al-pipe { right: 14px; top: 92px; width: 12px; }
  .al-pipe::before { left: -20px; width: 28px; height: 12px; }
}
@media (prefers-reduced-motion: reduce) {
  .al-drops { display: none; }
  .al-layer, .al-station, .al-era, .al-pipe { opacity: 1; transform: none; transition: none; }
  .al-pipe i { animation: none; display: none; }
}
</style>
