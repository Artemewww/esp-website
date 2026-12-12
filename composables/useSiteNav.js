// Единая карта сайта для шапки, мега-меню, мобильного меню и футера.
// Тексты пунктов — существующие названия разделов сайта.
import equipment from '~~/content/defaults/equipment.json'
import projects from '~~/content/defaults/projects.json'
import newsJson from '~~/content/defaults/news.json'
import registryJson from '~~/content/defaults/registry.json'

// Отрасли для раздела «Решения для бизнеса». Объекты и оборудование
// берутся из уже опубликованных данных, ничего нового не придумываем.
export const solutions = [
  {
    slug: 'vodokanaly',
    banner: '/videos/objects/krichev-v2.jpg',
    title: 'Городские очистные сооружения',
    short: 'Хозяйственно-бытовые стоки городов',
    lede: 'Строительство и реконструкция городских очистных сооружений хозяйственно-бытовых стоков, в том числе в смеси с производственными, — от проекта до выхода на проектные показатели.',
    cover: '/images/solutions/cover/vodokanaly.webp',
    video: '/videos/objects/krichev-v2.mp4',
    hideStats: true,
    stagesFirst: true,
    categories: ['Коммунальное хозяйство'],
    exclude: ['godylevo'],
    equipment: ['bs-bio-station', 'kns-kvatro', 'microfilters-sand-traps', 'aeration-systems', 'filter-press', 'rotary-drum-sieve', 'sand-separator', 'ultrasonic-flowmeter']
  },
  {
    slug: 'ptitsefabriki',
    agro: true,
    banner: '/videos/objects/vitebsk-broiler-v2.jpg',
    title: 'Птицефабрики',
    short: 'Стоки убойных цехов и площадок',
    lede: 'Очистные сооружения птицефабрик: стоки убойных цехов, цехов переработки и площадок выращивания. Решения для убоя КРС и свиней, производства мясокостной муки и колбасных цехов.',
    cover: '/images/solutions/cover/ptitsefabriki.webp',
    video: '/videos/objects/vitebsk-broiler-v2.mp4',
    categories: [],
    only: ['vitebsk-broiler'],
    equipment: ['flotation-units', 'bs-bio-station', 'polymer-dosing-station', 'filter-press', 'rotary-drum-sieve', 'aeration-systems']
  },
  {
    slug: 'myasokombinaty',
    agro: true,
    banner: '/videos/objects/vitkonprodukt-v2.jpg',
    title: 'Мясокомбинаты',
    short: 'Убой КРС и свиней, колбасные цеха',
    lede: 'Очистка высококонцентрированных стоков мясокомбинатов: убой КРС и свиней, мясокостная мука, колбасные цеха. Физико-химическая и последующая биологическая очистка.',
    cover: '/images/solutions/cover/myasokombinaty.webp',
    video: '/videos/objects/vitkonprodukt-v2.mp4',
    categories: [],
    only: ['vitkonprodukt', 'agrokombinat-snov'],
    equipment: ['flotation-units', 'polymer-dosing-station', 'bs-bio-station', 'rotary-drum-sieve', 'filter-press', 'aeration-systems']
  },
  {
    slug: 'molochnye-zavody',
    agro: true,
    banner: '/videos/objects/postavy-dairy-v2.jpg',
    title: 'Молочные заводы',
    short: 'Стоки молочных и сыродельных производств',
    lede: 'Очистные сооружения молочных заводов: усреднение, физико-химическая очистка жиров и белков и биологическая очистка до норм сброса.',
    cover: '/images/solutions/cover/pishchevaya-promyshlennost.webp',
    video: '/videos/objects/postavy-dairy-v2.mp4',
    categories: ['Молочные предприятия'],
    equipment: ['flotation-units', 'lt-grease-traps', 'polymer-dosing-station', 'rotary-drum-sieve', 'filter-press', 'bs-bio-station']
  },
  {
    slug: 'chastnye-i-kommercheskie',
    banner: '/images/hero/godylevo.jpg',
    title: 'Коммерческие объекты',
    short: 'Базы отдыха, санатории, посёлки',
    lede: 'Модульные очистные сооружения производительностью до 500 м³/сут для баз отдыха, санаториев и посёлков — как в санаториях «Боровое» и «Сосны», посёлках Годылёво и Овсянка.',
    cover: '/images/solutions/cover/kommercheskie.webp',
    categories: [],
    only: ['godylevo'],
    equipment: ['bc-local-treatment', 'bs-bio-station', 'kns-kvatro', 'polypropylene-tanks', 'microfilters-sand-traps', 'aeration-systems']
  }
]

// Агропромышленный комплекс целиком (правка 08.12): МЭЗ — не отдельной отраслью, а в контексте АПК
export const agroNote = 'ESP работает со всем агропромышленным комплексом: птицефабрики, мясокомбинаты и убойные цеха, молочные заводы, а также очистные сооружения маслоэкстракционного завода в Сморгони (2016).'

// Сколько объектов ESP в каждой нише — по реестру реализованных объектов (registry.json).
// Ниша определяется по заказчику и сооружению: пищевые → агро → ЖКХ, остальное — коммерческие.
const REG = Array.isArray(registryJson) ? registryJson : Object.values(registryJson).find(Array.isArray) || []
const NICHE_RE = {
  dairy: /молоч|сыр|молок/,
  poultry: /бройлер|птицефабр|птиц/,
  meat: /[Мм]ясо|мясн|убо[йяю]|колбас|[Аа]грокомб|свино|КРС|откорм/,
  vod: /ЖКХ|жилкомхоз|[Вв]одоканал|коммунальн|жилищн|[Гг]орвод|КУП|УКП/
}
const nicheOf = (r) => {
  if (r.category === 'Коммунальное хозяйство') return 'vod'
  const t = `${r.name} ${r.facility}`
  return ['dairy', 'poultry', 'meat', 'vod'].find((k) => NICHE_RE[k].test(t)) || 'com'
}
const NICHE_BY_SLUG = { vodokanaly: 'vod', ptitsefabriki: 'poultry', myasokombinaty: 'meat', 'molochnye-zavody': 'dairy', 'chastnye-i-kommercheskie': 'com' }
const nicheTotals = REG.reduce((m, r) => { const k = nicheOf(r); m[k] = (m[k] || 0) + 1; return m }, {})
export const solutionObjectCount = (s) => Math.max(nicheTotals[NICHE_BY_SLUG[s.slug]] || 0, solutionProjects(s).length)

export const solutionProjects = (s) =>
  projects.filter((p) => (s.only ? s.only.includes(p.slug) : s.categories.includes(p.category) && !(s.exclude || []).includes(p.slug)))

export const solutionEquipment = (s) =>
  s.equipment.map((slug) => equipment.find((e) => e.slug === slug)).filter(Boolean)

export const technologies = [
  { title: 'Механическая очистка', to: '/technologies/mechanical-filtration' },
  { title: 'Физико-химическая очистка', to: '/technologies/physiochemical-methods' },
  { title: 'Биологическая очистка', to: '/technologies/biological-treatment' },
  { title: 'Доочистка и микрофильтрация', to: '/equipment/microfilters-sand-traps' },
  { title: 'Обезвоживание осадка', to: '/equipment/filter-press' },
  { title: 'Обеззараживание', to: '/technologies/uv-disinfection' }
]
// Шесть стадий единой технологии USBF (правка 08.12)
export const usbfStages = [
  { n: 1, title: 'Механическая очистка', text: 'Решётки, барабанные сита и песколовки задерживают мусор, волокна и песок.', to: '/technologies/mechanical-filtration', cover: '/images/technologies/cards/mechanical-filtration.webp' },
  { n: 2, title: 'Физико-химическая очистка', text: 'Реагенты и флотация удаляют жиры, белки и взвеси из концентрированных стоков.', to: '/technologies/physiochemical-methods', cover: '/images/technologies/cards/physiochemical-methods.webp' },
  { n: 3, title: 'Биологическая очистка USBF', text: 'Активный ил в «иловом облаке» удаляет органику, азот и фосфор в одном реакторе.', to: '/technologies/biological-treatment', cover: '/images/technologies/cards/biological-treatment.webp' },
  { n: 4, title: 'Доочистка — микрофильтрация', text: 'Микрофильтры задерживают остаточную взвесь до норм сброса в водоём.', to: '/equipment/microfilters-sand-traps', cover: '/images/equipment/cut/microfilter.webp' },
  { n: 5, title: 'Обезвоживание осадка', text: 'Фильтр-прессы и шнеки уменьшают объём осадка для вывоза и утилизации.', to: '/equipment/filter-press', cover: '/images/equipment/cut/belt-filter-press.webp' },
  { n: 6, title: 'Обеззараживание', text: 'Финальная стадия перед сбросом очищенной воды.', to: '/technologies/uv-disinfection', cover: '/images/technologies/cards/uv-disinfection.webp' }
]
export const digitalTech = [
  { title: 'LiDAR-сканирование', to: '/technologies#lidar', img: '/images/digital-twin/layer-lidar-b.webp' },
  { title: '3D/BIM-проектирование', to: '/technologies#3d', img: '/images/digital-twin/layer-bim-b.webp' },
  { title: 'Цифровые двойники', to: '/technologies#digital-twin', img: '/images/digital-twin/layer-operation-b.webp' }
]

// В меню — оборудование с предметными рендерами на белом фоне
const RENDERED = ['flotation-units', 'microfilters-sand-traps', 'polymer-dosing-station', 'filter-press', 'rotary-drum-sieve', 'sand-separator', 'screw-conveyor']
export const renderedEquipment = RENDERED.map((slug) => equipment.find((e) => e.slug === slug)).filter(Boolean)

// Иконки мега-меню: предметы на белом без рамок (как у «Технологий»)
const SOL_ICON = { vodokanaly: '/images/menu/sol-water.webp?v=3', ptitsefabriki: '/images/menu/sol-poultry.webp', myasokombinaty: '/images/menu/sol-meat.webp', 'molochnye-zavody': '/images/menu/sol-dairy.webp', 'chastnye-i-kommercheskie': '/images/menu/sol-resort.webp' }

export const nav = [
  {
    label: 'Технологии', to: '/technologies', key: 'tech',
    match: ['/technologies']
  },
  { label: 'Карьера', to: '/career', key: 'career', match: ['/career'] },
  {
    label: 'Отраслевые решения', to: '/solutions', key: 'sol',
    match: ['/solutions'],
    items: solutions.map((s) => ({ title: s.title, sub: s.short, to: `/solutions/${s.slug}`, img: SOL_ICON[s.slug] || s.cover }))
  },
  {
    label: 'Оборудование', to: '/equipment', key: 'equip',
    match: ['/equipment'],
    items: renderedEquipment.map((e) => ({ title: e.name, to: `/equipment/${e.slug}`, img: e.photo }))
  },
  {
    label: 'Объекты', to: '/projects', key: 'proj', match: ['/projects'],
    // крупнейшие объекты с постерами, от большого к малому
    items: (Array.isArray(projects) ? projects : Object.values(projects).find(Array.isArray) || [])
      .filter((p) => p.sliderPoster || p.poster)
      .sort((a, b) => (Number(String(b.capacity || '').replace(/[^\d]/g, '')) || 0) - (Number(String(a.capacity || '').replace(/[^\d]/g, '')) || 0))
      .slice(0, 4)
      .map((p) => ({ title: p.location || p.name, sub: p.capacity, to: `/projects/${p.slug}`, img: p.sliderPoster || p.poster }))
  },
  {
    label: 'Услуги', to: '/services', key: 'serv', match: ['/services'],
    items: [
      { title: 'Проектирование', sub: 'Очистные сооружения и сети', to: '/services/designing-of-treatment-facilities', img: '/images/home/trust/drawings.webp' },
      { title: 'Производство', sub: 'Собственный цех в Заславле', to: '/services/production', img: '/images/menu/production.webp?v=5' },
      { title: 'Монтаж', sub: 'Шеф-монтаж и строительство', to: '/services/installation', img: '/images/menu/montage.webp?v=3' },
      { title: 'Пусконаладка и сервис', sub: 'Запуск, обучение, поддержка 24/7', to: '/services/start', img: '/images/menu/commissioning.webp?v=3' }
    ]
  },
  {
    label: 'Новости', to: '/about/news', key: 'news', match: ['/about/news', '/articles'],
    items: (Array.isArray(newsJson) ? newsJson : Object.values(newsJson).find(Array.isArray) || [])
      .slice(0, 4)
      .map((n) => ({ title: n.title, sub: n.date ? new Date(n.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }) : '', to: `/about/news?news=${n.date}`, img: n.image }))
  },
  {
    label: 'О компании', to: '/about', key: 'about',
    match: ['/about', '/career', '/partners'],
    items: [
      { title: 'О компании', sub: '28 лет в очистке воды', to: '/about', img: '/images/home/trust/usbf.webp?v=3' },
      { title: 'Карьера', sub: 'Вакансии и условия', to: '/career', img: '/images/menu/career.webp?v=4' },
      { title: 'Отзывы', sub: 'Письма заказчиков', to: '/about/reviews', img: '/images/menu/reviews.webp?v=4' },
      { title: 'Сертификаты', sub: 'Качество и соответствие', to: '/about/certifications', img: '/images/menu/certs.webp?v=4' },
      { title: 'Документация', sub: 'Нормативы и паспорта', to: '/about/documentation', img: '/images/menu/docs.webp?v=4' },
      { title: 'Партнёры', sub: 'С кем мы работаем', to: '/partners', img: '/images/menu/partners-hands.webp' }
    ],
    links: [
      { title: 'О компании', to: '/about' },
      { title: 'Карьера', to: '/career' },
      { title: 'Отзывы', to: '/about/reviews' },
      { title: 'Сертификаты', to: '/about/certifications' },
      { title: 'Документация', to: '/about/documentation' },
      { title: 'Партнёры', to: '/partners' }
    ]
  },
  { label: 'Контакты', to: '/contacts', key: 'contacts', match: ['/contacts'] }
]

export const contacts = {
  phone: '+375 (17) 238-11-41',
  phoneHref: 'tel:+375172381141',
  email: 'ecoservisproekt@mail.ru',
  address: '220076, г. Минск, ул. Петра Мстиславца, 20, пом. 236',
  hours: 'Пн–Пт: 9:00–18:00'
}
