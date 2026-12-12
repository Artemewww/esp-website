<template>
  <div id="top" ref="root" class="sl">
    <!-- Название отрасли — в подполосе сразу под меню (это h1), без повторов;
         дальше картинка во всю ширину и описание под ней -->
    <AppleSubBar :title="sol.title" :links="subLinks" :cta="{ to: '/contacts#contact-form', label: 'Обсудить проект' }" h1 />

    <section class="sl-hero">
      <div class="sl-hero__img"><img :src="sol.banner || sol.cover" :alt="sol.title" fetchpriority="high" /></div>
      <div class="sl-hero__copy">
        <p class="sl-hero__lede">{{ sol.lede }}</p>
        <p v-if="sol.agro" class="sl-hero__agro">{{ agroNote }}</p>
        <a v-if="items.length" href="#objects" class="sl-hero__link" @click.prevent="jump('#objects')">Реализованные объекты ›</a>
      </div>
    </section>

    <!-- Технология USBF: 6 стадий очистки (правка 08.12) -->
    <section id="tech" class="ax-sec sl-anchor" aria-labelledby="sl-tech-h">
      <div class="ax-wrap ax-head dj-reveal">
        <h2 id="sl-tech-h" class="ax-h2">Технология USBF: 6 стадий очистки</h2>
        <div class="ax-actions"><NuxtLink to="/technologies" class="ax-link">О технологии</NuxtLink></div>
      </div>
      <AppleWhy :items="techCards" />
    </section>

    <!-- Оборудование сразу под технологией (правка 08.12): ряд карточек, изделие выходит за верх карточки -->
    <section v-if="eq.length" id="equipment" class="sl-eq sl-anchor" aria-labelledby="sl-eq-h">
      <div class="ax-wrap ax-head dj-reveal">
        <h2 id="sl-eq-h" class="ax-h2">Оборудование</h2>
        <div class="ax-actions"><NuxtLink to="/equipment" class="ax-link">Весь каталог</NuxtLink></div>
      </div>
      <EquipNovRow class="sl-eq__row" :items="eq" bare />
    </section>

    <!-- Реализованные объекты: галерея «Главное» с паузой и стрелками -->
    <div v-if="items.length" id="objects" class="sl-anchor">
      <AppleHighlights title="Реализованные объекты" :items="objectSlides">
        <NuxtLink to="/projects" class="ax-link">Все объекты</NuxtLink>
      </AppleHighlights>
    </div>

    <!-- Цифры отрасли: бенто -->
    <section v-if="facts.length && !sol.hideStats" class="sl-facts" aria-label="Цифры">
      <div class="sl-ft-grid">
        <NuxtLink to="/projects" class="sl-ft sl-ft--map">
          <HomeBentoDotMap class="sl-ft__map" />
          <b class="sl-ft__num">{{ objCount }}</b>
          <span class="sl-ft__label">Реализованные объекты</span>
        </NuxtLink>
        <a v-if="eq.length" href="#equipment" class="sl-ft sl-ft--eq">
          <img class="sl-ft__art" src="/images/equipment/cut/flotation.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" />
          <b class="sl-ft__num">{{ eq.length }}</b>
          <span class="sl-ft__label">Видов оборудования ESP</span>
        </a>
      </div>
    </section>


    <!-- Связаться -->
    <div id="contact" class="sl-anchor">
      <AppleCta
        tone="light"
        title="Обсудим ваш объект"
        lede="Расскажите о задаче — инженеры ESP изучат исходные данные и предложат решение под условия вашего объекта."
      >
        <NuxtLink to="/contacts#contact-form" class="ax-btn">Обсудить проект</NuxtLink>
        <a :href="contacts.phoneHref" class="ax-link">{{ contacts.phone }}</a>
      </AppleCta>
    </div>

    <!-- Другие отрасли: блок сравнения -->
    <section class="ax-sec" aria-labelledby="sl-other-h">
      <div class="ax-wrap ax-head ax-head--center dj-reveal">
        <h2 id="sl-other-h" class="ax-h2">Другие отрасли</h2>
        <div class="ax-actions"><NuxtLink to="/solutions" class="ax-link">Все решения</NuxtLink></div>
      </div>
      <AppleCompare :columns="otherColumns" />
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { solutions, solutionProjects, solutionObjectCount, solutionEquipment, technologies, usbfStages, contacts, agroNote } from '~/composables/useSiteNav'
import { technologiesList } from '~/composables/useTechnologies'
import { useReveal } from '~/composables/useReveal'

const route = useRoute()
const sol = solutions.find((s) => s.slug === route.params.slug)
if (!sol) {
  throw createError({ statusCode: 404, statusMessage: 'Страница не найдена', fatal: true })
}

const root = ref(null)
useReveal(root)

const items = solutionProjects(sol)
const objCount = solutionObjectCount(sol)
const eq = solutionEquipment(sol)
const others = solutions.filter((s) => s.slug !== sol.slug)
const tech = technologies.map((t) => ({
  ...t,
  desc: technologiesList.find((x) => t.to.endsWith('/' + x.slug))?.desc || ''
}))

const subLinks = computed(() => [
  { href: '#tech', label: 'Технологии' },
  eq.length && { href: '#equipment', label: 'Оборудование' },
  items.length && { href: '#objects', label: 'Объекты' },
].filter(Boolean))

// ===== Раскладка по блокам страницы продукта apple.com =====
const objectSlides = items.map((p) => ({
  title: `${p.name}.`,
  // регион не повторяем, если он уже есть в адресе («Минская область» ≈ «Минская обл.»)
  text: [p.location !== p.name ? p.location : '', p.region && !String(p.location || '').includes(String(p.region).split(/\s/)[0]) ? p.region : ''].filter(Boolean).join(', '),
  chip: [p.capacity, p.year].filter(Boolean).join(' · '),
  image: p.poster || p.gallery?.[0],
  video: p.video || '',
  to: `/projects/${p.slug}`
}))
const facts = [
  { size: 'md', value: String(objCount), label: 'Реализованные объекты', tone: 'ink' },
  eq.length && { size: 'md', value: String(eq.length), label: 'Оборудование' }
].filter(Boolean)
// Картинки карточек — сцены с нашим оборудованием: барабанное сито, прямоугольные аэротенки, флотатор, УФ
const techCards = usbfStages.map((t) => ({ title: `${t.n}. ${t.title}`, text: t.text, to: t.to, cover: t.cover }))
const otherColumns = others.map((o) => ({ title: o.title, text: o.short, image: o.cover, to: `/solutions/${o.slug}`, cta: 'Подробнее' }))

const jump = (href) => {
  const el = document.querySelector(href)
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 56 - 52, behavior: 'smooth' })
}

const ogOrigin = useRuntimeConfig().public.ogOrigin
useHead({
  title: `${sol.title} | Отраслевые решения ESP`,
  meta: [
    { name: 'description', content: sol.lede },
    { property: 'og:title', content: `${sol.title} | ESP` },
    { property: 'og:description', content: sol.lede },
    { property: 'og:image', content: `${ogOrigin}/images/og-esp.png` }
  ],
  link: [{ rel: 'canonical', href: `https://ecoservisproekt.by/solutions/${sol.slug}` }]
})

useSchemaOrg([
  defineBreadcrumb([
    { name: 'Отраслевые решения', item: '/solutions' },
    { name: sol.title }
  ])
])
</script>

<style scoped src="../../components/apple/apple.css"></style>
<style scoped>
.sl-hero { padding-bottom: clamp(40px, 5vw, 72px); background: #fff; font-family: var(--dj-font); }
.sl-hero__img { position: relative; height: clamp(300px, 40vw, 640px); overflow: hidden; background: #dbe9f8; }
.sl-hero__img img { width: 100%; height: 100%; object-fit: cover; object-position: center 70%; animation: sl-in 1.8s cubic-bezier(0.16, 1, 0.3, 1) both; }
@keyframes sl-in { from { transform: scale(1.06); opacity: 0.4; } to { transform: none; opacity: 1; } }
.sl-hero__copy { display: flex; flex-direction: column; align-items: center; gap: 18px; width: min(860px, calc(100% - 48px)); margin: clamp(36px, 4.5vw, 64px) auto 0; text-align: center; }
.sl-hero__eyebrow { margin: 0; font-size: clamp(17px, 1.4vw, 21px); font-weight: 600; color: #002366; }
.sl-hero__title { margin: 8px 0 0; font-size: clamp(40px, 5.4vw, 80px); line-height: 1.03; font-weight: 700; letter-spacing: -0.025em; color: #1A1A1A; text-wrap: balance; }
.sl-hero__lede { margin: 0; font-size: var(--t-intro); line-height: var(--t-intro-lh); font-weight: 600; letter-spacing: -0.01em; color: #1A1A1A; text-wrap: balance; }
.sl-hero__act { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 28px; margin-top: 22px; }
.sl-hero__btn { display: inline-flex; align-items: center; min-height: 48px; padding: 0 28px; border-radius: var(--r-pill); font-size: 17px; color: #fff; background: #002366; transition: background-color 0.25s ease; }
.sl-hero__btn:hover { background: #002366; }
.sl-hero__agro { margin: -4px 0 0; max-width: 720px; font-size: 17px; line-height: 1.5; color: #6e6e73; text-wrap: pretty; }
.sl-hero__link { font-size: 17px; color: #002366; }
.sl-hero__link:hover { text-decoration: underline; }
@media (max-width: 834px) { .sl-hero__copy { grid-template-columns: 1fr; } .sl-hero__img { height: 62vw; min-height: 260px; } }
@media (prefers-reduced-motion: reduce) { .sl-hero__img img { animation: none; } }
.sl-eq { padding-top: clamp(48px, 8vw, 120px); background: #EDEDED; }
.sl-eq { padding-bottom: clamp(40px, 5vw, 64px); }
/* Объекты идут сразу за серым блоком оборудования — белый фон, чтобы секции не сливались */
#objects :deep(.hl--light) { background: #fff; }
.sl { background: #fff; }
.sl-anchor { scroll-margin-top: 108px; }
.sl :deep(.dsn-title) { min-width: 0; }
/* Цифры отрасли в стиле бенто главной: карта из точек и изделие, выходящее за край */
.sl-facts { padding: clamp(56px, 7vw, 96px) 0; }
.sl-ft-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(12px, 1.4vw, 20px); width: min(980px, 87.5vw); margin: 0 auto; padding-top: 48px; }
.sl-ft { position: relative; display: flex; flex-direction: column; justify-content: flex-end; gap: 6px; min-height: clamp(200px, 22vw, 260px); padding: clamp(18px, 2.2vw, 30px); border-radius: var(--r-lg, 28px); background: #F5F5F7; color: #1A1A1A; text-decoration: none; isolation: isolate; transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1); }
.sl-ft:hover { transform: translateY(-4px); }
.sl-ft > b, .sl-ft > span { position: relative; z-index: 1; }
.sl-ft__num { font-size: clamp(44px, 5vw, 72px); line-height: 1; font-weight: 700; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
.sl-ft__label { font-size: clamp(14px, 1.2vw, 17px); line-height: 1.3; font-weight: 400; color: #3D3D3D; }
.sl-ft--map { overflow: hidden; color: #fff; background: radial-gradient(120% 90% at 85% 10%, #1b56b8 0%, rgba(27, 86, 184, 0) 55%), #002366; }
.sl-ft--map .sl-ft__label { color: rgba(255, 255, 255, 0.8); }
.sl-ft__map { position: absolute; top: 6%; right: 4%; width: 58%; z-index: 0; pointer-events: none; }
.sl-ft--eq .sl-ft__num { color: #002366; }
.sl-ft__art { position: absolute; right: 6%; top: -40px; width: min(52%, 220px); height: auto; z-index: 0; pointer-events: none; transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1); }
.sl-ft--eq:hover .sl-ft__art { transform: translateY(-6px); }
@media (max-width: 734px) {
  .sl-ft-grid { gap: 10px; padding-top: 36px; width: calc(100% - 32px); }
  .sl-ft { min-height: 170px; padding: 16px; border-radius: 20px; }
  .sl-ft__num { font-size: 40px; }
  .sl-ft__label { font-size: 13px; }
  .sl-ft__art { top: -30px; width: 70%; right: 4%; }
}
@media (max-width: 734px) {
  .sl :deep(.sb-title) { min-width: 0; }
  .ax-h2 { overflow-wrap: break-word; hyphens: manual; }
}
</style>
