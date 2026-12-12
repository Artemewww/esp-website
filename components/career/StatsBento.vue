<template>
  <!-- #89 Цифры — три карточки на всю ширину экрана, без слайдера -->
  <section class="sb" aria-label="ESP в цифрах">
    <div class="sb-track">
      <article
        v-for="(s, i) in items"
        :key="s.label"
        class="sb-card dj-reveal"
        :class="[`sb-card--${s.size}`, s.art && `sb-card--${s.art}`, { 'sb-card--img': s.img && !s.art, 'sb-card--blue': s.tone === 'blue' }]"
        :style="{ '--d': i * 80 + 'ms' }"
      >
        <HomeBentoDotMap v-if="s.art === 'map'" class="sb-map" />
        <!-- 100+ — фото команды сверху на белом (HR-кадр); живой логотип из людей CrowdLogo оставлен в запасе -->
        <img v-if="s.img" :srcset="srcset(s.img)" sizes="(max-width: 734px) 100vw, 33vw" :src="s.img" alt="" loading="lazy" decoding="async" />
        <span class="sb-eyebrow">{{ s.eyebrow }}</span>
        <b class="sb-val">{{ s.art === 'crowd' ? crowdVal : s.value }}</b>
        <span class="sb-label">{{ s.label }}</span>
      </article>
    </div>
  </section>
</template>

<script setup>
import { srcset } from '~/composables/useSrcset'
import { ref, computed } from 'vue'

// Цифры — те же, что были на странице; фото — реальные кадры ESP
const items = [
  // 28 лет — стальные цифры под водой (число уже на картинке, текст скрыт для зрения)
  { size: 'm', tone: 'blue', art: 'years', value: '28 лет', label: 'компания работает в сфере очистки воды', eyebrow: 'Опыт', img: '/images/about/years-28.webp' },
  // 100+ — команда сверху на белом, выстроенная в знак esp (HR-кадр)
  { size: 'xl', art: 'crowd', value: '100+', label: 'инженеров и специалистов в штате', eyebrow: 'Команда', img: '/images/career/team-trio.webp' },
  // 2000+ — карта Беларуси из точек, как на главной
  { size: 'l', art: 'map', value: '2000+', label: 'реализованных объектов', eyebrow: 'Объекты' },
]

const crowdP = ref(1)
const crowdVal = computed(() => (crowdP.value === null || crowdP.value >= 1 ? '100+' : String(Math.round(crowdP.value * 100))))

</script>

<style scoped>
.sb { padding: clamp(40px, 6vw, 80px) 0 0; }
.sb-track {
  display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px;
  padding: 4px 16px 8px; width: 100%;
}
@media (max-width: 900px) { .sb-track { grid-template-columns: 1fr; } }
.sb-card {
  position: relative; min-width: 0; height: clamp(360px, 38vw, 480px);
  display: flex; flex-direction: column; justify-content: flex-end; gap: 8px;
  padding: clamp(24px, 2.6vw, 36px); border-radius: var(--r-lg); overflow: hidden; isolation: isolate;
  background: #EDEDED; color: var(--dj-ink);
}
.sb-card img { position: absolute; inset: 0; z-index: -2; width: 100%; height: 100%; object-fit: cover; filter: saturate(1.15); transition: transform 1.2s var(--dj-ease); }
.sb-card:hover img { transform: scale(1.04); }
.sb-card--img { color: #fff; }
.sb-card--img::after { content: ''; position: absolute; inset: 0; z-index: -1; background: var(--scrim-b); }
.sb-card--blue { color: #fff; background: radial-gradient(120% 90% at 20% 0%, #002366 0%, #002366 45%, #002366 100%); justify-content: space-between; }
.sb-eyebrow { position: absolute; top: clamp(24px, 2.6vw, 36px); left: clamp(24px, 2.6vw, 36px); font-size: 14px; font-weight: 600; letter-spacing: -0.01em; opacity: 0.85; }
.sb-val { font-size: clamp(56px, 7vw, 104px); line-height: 0.95; font-weight: 700; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
.sb-label { max-width: 26ch; font-size: 17px; line-height: 1.35; letter-spacing: -0.022em; opacity: 0.9; }
/* 28 лет: картинка во всю плитку, подпись на мягком затемнении снизу */
.sb-card--years { color: #fff; justify-content: flex-end; }
.sb-card--years img { object-position: center 25%; filter: none; }
.sb-card--years::after { content: ''; position: absolute; inset: 0; z-index: -1; background: linear-gradient(180deg, transparent 50%, rgba(0, 20, 60, 0.8) 100%); }
.sb-card--years .sb-val { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.sb-card--years .sb-eyebrow { color: #fff; }
/* 100+: светлая карточка, люди (canvas) строятся в знак справа сверху */
.sb-card--crowd img { inset: 9% 0 auto 0; width: 100%; height: 58%; object-fit: contain; object-position: right top; filter: none; -webkit-mask-image: linear-gradient(180deg, #000 70%, transparent 100%); mask-image: linear-gradient(180deg, #000 70%, transparent 100%); }
.sb-card--crowd::after { content: none; }
@media (max-width: 767px) { .sb-card--crowd img { height: 52%; object-position: center top; } }
.sb-card--crowd { background: linear-gradient(180deg, #fff 0%, #F5F6F8 100%); box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.07); }
/* 2000+: точечная карта на светлом поле */
.sb-card--map { background: radial-gradient(120% 90% at 70% 10%, #0b3a8c 0%, #002366 60%); color: #fff; }
.sb-map { position: absolute; inset: 8% 6% 30% 6%; z-index: -1; }
@media (max-width: 767px) {
  .sb-card { height: 340px; border-radius: var(--r-md); }
}
@media (prefers-reduced-motion: reduce) { .sb-card img { transition: none; } }
</style>
