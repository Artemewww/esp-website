// Откуда мессенджеры и соцсети берут картинку превью. Сайт переехал на
// собственный домен и отдаёт картинки сам, поэтому origin — ecoservisproekt.by;
// прежний адрес вёл на тестовую площадку Vercel. Переопределяется переменной
// NUXT_PUBLIC_OG_ORIGIN без правки кода.
// ecoservisproekt.com не трогаем: на нём живёт прежний сайт заказчика.
const OG_ORIGIN = 'https://ecoservisproekt.by'

// Индексация включается при запуске одной переменной на сборке:
//   ESP_INDEXABLE=1 bash hosting/build.sh
// Без неё сайт закрыт от поисковиков (robots.txt Disallow: / и meta noindex).
const INDEXABLE = process.env.ESP_INDEXABLE === '1'

export default defineNuxtConfig({
  compatibilityDate: '2026-03-06',

  devtools: { enabled: true },

  // Disabled: the #app-manifest virtual module fails to resolve in this
  // environment (Vite pre-transform error on every dev start), and we don't
  // rely on route-rules manifest matching, so turning it off avoids the crash.
  experimental: {
    appManifest: false
  },

  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    'nuxt-schema-org',
  ],

  site: {
    url: 'https://ecoservisproekt.by',
    indexable: INDEXABLE,
    name: 'ESP — ЭкоСервисПроект',
    description: 'Проектирование, производство и монтаж очистных сооружений «под ключ». 28 лет опыта, 2000+ реализованных проектов в Беларуси и СНГ.',
    defaultLocale: 'ru',
  },

  runtimeConfig: {
    public: {
      // Страницы берут origin og-картинок отсюда, чтобы при смене домена
      // правка была ровно в одном месте — в константе выше.
      ogOrigin: OG_ORIGIN,
      // Номер счётчика Яндекс.Метрики (NUXT_PUBLIC_METRIKA_ID): useLead шлёт цели lead_*.
      metrikaId: ''
    }
  },

  schemaOrg: {
    identity: {
      type: 'Organization',
      name: 'ЭкоСервисПроект (ESP)',
      url: 'https://ecoservisproekt.by',
      logo: 'https://ecoservisproekt.by/logo-esp.svg',
      sameAs: [],
    },
  },

  sitemap: {
    // Скрытые в первой версии сайта страницы — см. V1_HIDDEN в composables/useSiteMenu.js
    exclude: ['/404', '/services/process', '/login', '/search', '/raskadrovka', '/admin', '/admin/**', '/cabinet', '/about/cooperation', '/equipment/compare'],
    sources: ['/api/__sitemap__/urls'],
  },

  robots: {
    // До запуска закрыт весь сайт; после — только служебные адреса.
    disallow: INDEXABLE ? ['/login', '/search', '/admin', '/raskadrovka', '/api'] : ['/'],
  },

  // Режим правок для встреч: страницы-шаблоны пререндерим (данные — после входа),
  // в разработке /api/review уходит на локальный PHP (hosting/dev-review.sh).
  nitro: {
    prerender: { routes: ['/review', '/review/presentation', '/review/letter'] },
    devProxy: { '/api/review': { target: 'http://127.0.0.1:3191/api/review', changeOrigin: true } }
  },

  // Ролики и постеры слайдера неизменяемы (новая версия = новое имя файла),
  // поэтому отдаём их с годовым кэшем: повторный визит не тратит трафик.
  routeRules: {
    // #62: страница вебинаров снята — ведём на новости
    '/webinars': { redirect: { to: '/about/news', statusCode: 301 } },
    '/videos/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
    // Ручки контента и админки кэшировать нельзя ни на границе, ни в браузере:
    // иначе сохранённая заказчиком правка какое-то время читается старой,
    // и админка показывает то, что уже перезаписано.
    '/api/**': { headers: { 'cache-control': 'no-store, no-cache, must-revalidate', 'cdn-cache-control': 'no-store' } },
    // Админка работает только в браузере: на hoster.by сервером для неё
    // служит PHP (hosting/api/index.php), а Node на этом тарифе нет.
    '/admin': { ssr: false, headers: { 'cache-control': 'no-store' } },
    '/admin/**': { ssr: false, headers: { 'cache-control': 'no-store' } }
  },

  // Только .vue: рядом лежат вспомогательные .js (plantCloud.js, logoPaths.js…),
  // которые иначе регистрируются как компоненты и дают коллизию имён (TechPlantCloud).
  components: [
    { path: '~/components/ui', pathPrefix: false, extensions: ['.vue'] },
    { path: '~/components', extensions: ['.vue'] }
  ],

  css: [
    '~/assets/styles/main.css',
    '~/assets/styles/terminal.css',
    '~/assets/styles/watergen.css',
    '~/assets/styles/apple.css',
    '~/assets/styles/dji.css'
  ],

  app: {
    head: {
      title: 'ЭкоСервисПроект — очистные сооружения под ключ: проект, производство, монтаж, сервис',
      htmlAttrs: { lang: 'ru' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        // Закрыто от поисковиков, пока не собрано с ESP_INDEXABLE=1 (см. INDEXABLE).
        ...(INDEXABLE ? [] : [{ name: 'robots', content: 'noindex, nofollow' }]),
        { name: 'description', content: 'Проектирование, собственное производство, монтаж и сервис очистных сооружений «под ключ». 28 лет опыта, 2000+ реализованных проектов в Беларуси и СНГ.' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'ЭкоСервисПроект (ESP)' },
        { property: 'og:locale', content: 'ru_RU' },
        { property: 'og:image', content: `${OG_ORIGIN}/images/og-esp.png` },
        { name: 'twitter:card', content: 'summary_large_image' }
      ],
      link: [
        { rel: 'preload', href: '/fonts/sf-pro-rounded.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
        // SVG — основной; PNG на случай браузеров без поддержки svg-фавикона,
        // apple-touch — для иконки на домашнем экране iOS.
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }
      ]
    }
  },

  vite: {
    build: {
      target: 'esnext',
      // Единственный крупный чанк — three.js (~660 КБ), грузится динамическим import()
      // только на страницах с 3D, в первую загрузку не входит.
      chunkSizeWarningLimit: 700
    }
  }
})
