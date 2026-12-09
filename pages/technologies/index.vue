<template>
  <div id="top" ref="root" class="dj tx">
    <!-- 1. Первый экран страницы продукта: огромный заголовок и кадр очистных -->
    <AppleHero
      eyebrow="Центр инжиниринга"
      title="Технологии очистки сточных вод USBF"
      lede="6 стадий очистки воды — от механической очистки до обеззараживания. LiDAR, 3D/BIM и IoT в каждом проекте ESP."
      video="/videos/objects/rechitsa.mp4"
      image="/videos/objects/rechitsa.jpg"
      sky
      alt="Очистные сооружения г. Речица после запуска: аэротенки заполнены водой"
    >
      <a href="#stages" class="ax-btn" @click.prevent="jump('#stages')">Стадии очистки</a>
      <a href="#demo" class="ax-link" @click.prevent="jump('#demo')">Интерактивная демонстрация</a>
    </AppleHero>

    <AppleSubBar
      title="Технологии"
      :links="[
        { label: 'USBF', href: '#usbf' },
        { label: '6 стадий', href: '#stages' },
        { label: 'Цифровые инструменты', href: '#digital' },
        { label: 'Демо', href: '#demo' },
        { label: 'Замкнутый цикл', href: '#eco' },
        { label: 'Автоматизация', href: '#automation' }
      ]"
      :cta="{ label: 'Обсудить проект', to: '/contacts#contact-form' }"
    />

    <!-- 2. USBF простым языком: разрез сооружения с водой и точки-пояснения -->
    <UsbfExplainer />

    <!-- 3. Шесть стадий очистки USBF: липкий кадр, справа сменяются главы -->
    <section id="stages" class="tx-anchor ax-sec ax-white" aria-labelledby="stages-h">
      <div class="ax-wrap ax-head dj-reveal">
        <span class="ax-eyebrow">Процесс очистки</span>
        <h2 id="stages-h" class="ax-h2">Шесть стадий очистки воды</h2>
        <p class="ax-lede">Каждый этап спроектирован с учётом специфики объекта и закреплён «Эталоном ESP».</p>
      </div>
      <TechStagePanels :items="stageChapters" />
    </section>

    <!-- 6. Цифровые инструменты: блок сравнения трёх платформ -->
    <section id="digital" class="tx-anchor ax-sec tx-digital" aria-labelledby="digital-h">
      <div class="ax-wrap ax-head ax-head--center dj-reveal">
        <span class="ax-eyebrow">Цифровые инструменты</span>
        <h2 id="digital-h" class="ax-h2">Центр инжиниринга</h2>
        <p class="ax-lede">Три технологические платформы, которые делают ESP точнее, быстрее и предсказуемее</p>
      </div>
      <span v-for="tool in digitalTools" :id="tool.id" :key="tool.id" class="tx-anchor tx-ghost" />
      <TechTwinCards :items="digitalColumns" tone="light" />
    </section>

    <!-- 7. Интерактивное облако точек -->
    <section id="demo" class="tx-anchor ax-sec ax-white tx-demo dj-bp" aria-labelledby="demo-h">
      <div class="ax-wrap ax-head ax-head--center dj-reveal">
        <span class="ax-eyebrow">Лазерное сканирование · интерактивная модель</span>
        <h2 id="demo-h" class="ax-h2 dj-ink">Очистная станция в облаке точек</h2>
        <p class="ax-lede">
          Так выглядит наш крупнейший объект — очистные сооружения г.&nbsp;Речица
          на 18&nbsp;000&nbsp;м³/сут — после лидарного сканирования: дрон с лазером
          снимает площадку, и миллионы точек складываются в точную 3D-модель —
          с рельефом, сооружениями и деревьями. По ней инженеры ESP
          проектируют станцию под реальные условия участка.
        </p>
        <p class="ax-lede ax-lede--hint">Вращайте модель мышью или пальцем, приближайте — рассмотрите детали.</p>
      </div>
      <TechPlantCloud class="dj-reveal" />
      <div class="ax-wrap">
        <!-- Зачем заказчику облако точек — коротко, на языке результата -->
        <ul class="tx-why">
          <li class="dj-reveal"><b>Точный рельеф и отметки</b><span>Проект ложится на реальный участок — без переделок и «сюрпризов» на стройке.</span></li>
          <li class="dj-reveal"><b>Привязка к тому, что уже стоит</b><span>Существующие здания, ёмкости и сети в модели — новое встраивается без пересечений.</span></li>
          <li class="dj-reveal"><b>Объёмы — по модели</b><span>Земляные работы и материалы считаются по точкам, смета точнее, сроки предсказуемее.</span></li>
        </ul>
        <ul class="tx-howto">
          <li class="dj-reveal"><ApIcon name="loop" /><span>Нажмите на модель и потяните, чтобы вращать</span></li>
          <li class="dj-reveal"><ApIcon name="zoom" /><span>Колесо мыши или щипок — приблизить здания и резервуары</span></li>
          <li class="dj-reveal"><ApIcon name="expand" /><span>Кнопка справа — на весь экран</span></li>
        </ul>
        <div class="ax-actions ax-actions--center">
          <NuxtLink to="/contacts" class="ax-link">Заказать сканирование объекта</NuxtLink>
        </div>
      </div>
    </section>

    <!-- 8. Замкнутый водный цикл: бенто цифр и шагов -->
    <section id="eco" class="tx-anchor ax-sec ax-light" aria-labelledby="eco-h">
      <div class="ax-wrap ax-head dj-reveal">
        <span class="ax-eyebrow">Замкнутый водный цикл</span>
        <h2 id="eco-h" class="ax-h2">Экологические инновации в действии</h2>
        <p class="ax-lede">
          Мы разрабатываем и поставляем очистные системы, которые минимизируют потребление пресной воды из скважин, перенаправляя очищенные сточные воды обратно в производственные технологические циклы.
        </p>
      </div>
      <TechEcoLoop :stat="ecoStat" :steps="cycleSteps" />
    </section>

    <!-- Автоматизация, мониторинг и цифровые двойники; видео сдачи с комиссией в проекте пока нет — кадр пусконаладки -->
    <section id="automation" class="tx-anchor ax-sec ax-white tx-auto" aria-labelledby="auto-h">
      <div class="ax-wrap tx-auto__grid">
        <div class="dj-reveal">
          <span class="ax-eyebrow">Автоматизация</span>
          <h2 id="auto-h" class="ax-h2">Автоматизация, мониторинг и цифровые двойники</h2>
          <p class="ax-lede">
            Датчики качества воды, расхода и давления передают данные в SCADA в реальном времени. Диспетчер видит станцию 24/7 на дашборде, а цифровой двойник помогает прогнозировать работу оборудования и обучать персонал без риска для него.
          </p>
          <div class="ax-actions">
            <NuxtLink to="/services/start" class="ax-link">Пусконаладка и сдача в эксплуатацию</NuxtLink>
          </div>
        </div>
        <img class="tx-auto__img dj-reveal" src="/images/home/covers/commissioning-hmi.webp" alt="Пусконаладка очистных сооружений: мнемосхема SCADA и сдача объекта в эксплуатацию" loading="lazy" decoding="async" />
      </div>
    </section>

    <!-- 9. Финальный призыв (единый для всех страниц) -->
    <AppleCta title="Готовы обсудить технологическую задачу?" lede="Главный инженер ESP проанализирует вашу систему и предложит решение." />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useReveal } from '~/composables/useReveal'
import { usbfStages } from '~/composables/useSiteNav'

definePageMeta({ layout: 'default' })

const root = ref(null)
useReveal(root)

// og-картинки лежат в этом проекте: origin берём из runtimeConfig,
// чтобы смена домена правилась в одном месте.
const ogOrigin = useRuntimeConfig().public.ogOrigin

useHead({
  title: 'Технологии очистки сточных вод USBF | 6 стадий очистки — ESP',
  meta: [
    {
      name: 'description',
      content: 'Технологический стек ESP: LiDAR-сканирование, 3D/BIM проектирование, IoT-мониторинг. Технология USBF: 6 стадий очистки воды. Цифровые двойники объектов.'
    },
    { property: 'og:title', content: 'Технологии очистки сточных вод USBF | 6 стадий очистки' },
    { property: 'og:description', content: 'Лазерное сканирование, 3D/BIM проектирование, цифровые двойники и полный технологический цикл очистки воды.' },
    { property: 'og:image', content: `${ogOrigin}/images/og-esp.png` }
  ],
  link: [{ rel: 'canonical', href: 'https://ecoservisproekt.by/technologies' }]
})

// ===== Контент (ТЗ) =====
// Графика цифрового двойника ESP (public/images/digital-twin): только прямоугольные сооружения
const digitalTools = [
  {
    id: 'lidar',
    title: 'LiDAR-сканирование',
    desc: 'Лазерное сканирование действующих сооружений с точностью до 1 мм. Создаём облако точек — 30 000+ точек данных для проектирования реконструкции без остановки производства.',
    tags: ['Faro Focus', 'Leica BLK360', 'Облако точек', 'Исполнительная съёмка'],
    image: '/images/digital-twin/layer-lidar-b.webp',
    badge: 'Облако точек'
  },
  {
    id: '3d',
    title: '3D/BIM-проектирование',
    desc: 'Информационная модель сооружения в Revit: от концепции до рабочей документации. Выявляем коллизии на стадии проекта, а не монтажа: сроки реализации — на 30% короче, энергозатраты — на 40% ниже.',
    tags: ['Autodesk Revit', 'AutoCAD', 'Navisworks', 'IFC'],
    image: '/images/digital-twin/layer-bim-b.webp',
    badge: 'Эталонная модель'
  },
  {
    id: 'digital-twin',
    title: 'IoT-мониторинг',
    desc: 'Датчики качества воды, расхода и давления в реальном времени. SCADA-интеграция и мобильный дашборд для диспетчерского контроля 24/7. Цифровой двойник — прогнозная аналитика и обучение персонала без риска для оборудования.',
    tags: ['SCADA', 'Modbus', 'MQTT', 'Дашборд'],
    hmi: true // живая мнемосхема TechHmiScreen вместо скриншота (SCADA уже в тегах)
  }
]

const cycleSteps = [
  { title: 'Вход воды', desc: 'Подача сточных вод на очистку' },
  { title: 'Очистка', desc: 'Многоступенчатая очистка и обеззараживание' },
  { title: 'Возврат', desc: 'Очищенная вода возвращается в оборот' },
  { title: 'Сбережение', desc: 'Снижение углеродного следа' }
]
const ecoStat = { value: 98, label: 'Коэффициент рециркуляции воды', text: 'Автоматизированный замкнутый цикл сводит сброс неочищенных сточных вод в природные водоёмы к нулю.' }

// ===== Раскладка контента по блокам страницы продукта apple.com =====
// Реальная съёмка стадий на объектах ESP (public/videos/work)
const STAGE_VIDEO = {
  '/technologies/mechanical-filtration': '/videos/work/stage-mechanical-filtration.mp4',
  '/technologies/physiochemical-methods': '/videos/work/stage-physiochemical-methods.mp4',
  '/technologies/biological-treatment': '/videos/work/stage-biological-treatment.mp4',
  '/equipment/filter-press': '/videos/work/filter-press.mp4'
}
const stageChapters = usbfStages.map((st) => ({
  title: st.title,
  text: st.text,
  image: st.cover,
  video: STAGE_VIDEO[st.to] || '',
  to: st.to
}))
const digitalColumns = digitalTools.map((t, i) => ({
  kicker: String(i + 1).padStart(2, '0'),
  title: t.title,
  text: t.desc,
  image: t.image,
  badge: t.badge,
  screen: t.screen,
  hmi: t.hmi,
  tags: t.tags
}))

// Плавный переход к якорю с учётом шапки (56) и подполосы (52)
const jump = (href) => {
  const el = document.querySelector(href)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 108, behavior: reduce ? 'auto' : 'smooth' })
}
</script>

<style scoped src="../../components/apple/apple.css"></style>
<style scoped>
.tx { overflow-x: clip; background: #fff; }
.tx-anchor { scroll-margin-top: 116px; }
.tx-ghost { display: block; height: 0; }

/* Цифровые инструменты: светлый фон, белые карточки */
.tx-digital { background: #f0f2f5; color: #1A1A1A; }
.tx-digital .ax-h2 { color: #1A1A1A; }
.tx-digital .ax-eyebrow, .tx-digital .ax-lede { color: #4A4A4A; }
.tx-auto__grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(24px, 4vw, 64px); align-items: center; }
.tx-auto__img { width: 100%; height: auto; border-radius: var(--r-lg); box-shadow: var(--sh-2); }
@media (max-width: 734px) { .tx-auto__grid { grid-template-columns: 1fr; } }

#stages { padding-top: clamp(56px, 7vw, 100px); }

/* Демо: облако на всю ширину экрана */
.tx-demo { padding-bottom: clamp(48px, 8vw, 120px); }
.tx-why { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; margin: 40px 0 0; padding: 0; list-style: none; }
.tx-why li { display: grid; gap: 6px; padding: 24px 24px 26px; border-radius: var(--r-md); background: #fff; box-shadow: var(--sh-1); }
.tx-why b { font-size: 19px; line-height: 1.2; font-weight: 600; letter-spacing: 0.01em; color: #1A1A1A; }
.tx-why span { font-size: 15px; line-height: 1.45; letter-spacing: -0.016em; color: #5E5E5E; }
@media (max-width: 734px) {
  .tx-why { grid-template-columns: 1fr; gap: 10px; margin-top: 20px; }
  .tx-why li { padding: 16px 16px 18px; }
  .tx-why b { font-size: 17px; }
  .tx-why span { font-size: 14px; }
  /* Управление на телефоне объясняет сам просмотрщик — список «как вращать» лишний */
  .tx-howto { display: none !important; }
}
.tx-howto { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; margin: 48px 0 0; padding: 0; list-style: none; text-align: center; }
.tx-howto li { display: flex; flex-direction: column; align-items: center; gap: var(--ico-gap); font-size: 17px; line-height: 1.47; letter-spacing: -0.022em; color: #5E5E5E; }
.tx-howto :deep(svg) { width: var(--ico); height: var(--ico); color: #1A1A1A; }

@media (max-width: 734px) {
  /* три пункта с иконками — в три колонки, мелкий текст */
  .tx-howto { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin-top: 28px; }
  .tx-howto li { gap: 8px; font-size: 13px; line-height: 1.3; letter-spacing: 0; }
  .tx-howto :deep(svg) { width: 26px; height: 26px; }
  .ax-h2 { overflow-wrap: break-word; hyphens: manual; }
}
.ax-lede--hint { margin-top: 10px; font-size: 15px; color: #5E5E5E; }
</style>
