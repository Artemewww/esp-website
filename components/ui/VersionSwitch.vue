<template>
  <!-- Переключатель для показа клиенту: старая «/old-2025», новая (v1) и новая 2 (v2).
       Спрятан в узкий язычок у левого края: раскрывается по нажатию и сам
       сворачивается, чтобы не мешать смотреть страницу. -->
  <nav class="vs" :class="{ 'is-open': open }" aria-label="Версия главной страницы" @mouseleave="armClose" @mouseenter="cancelClose">
    <button class="vs-tab" type="button" :aria-expanded="open" aria-label="Версии главной" @click="open = !open">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h11l-3-3M17 17H6l3 3" /></svg>
    </button>
    <div class="vs-pill">
      <a :href="hrefOld" class="vs-btn" :class="{ 'is-on': cur === 'old' }">Старая версия</a>
      <a :href="hrefV1" class="vs-btn" :class="{ 'is-on': cur === 'v1' }">Новая версия</a>
      <a :href="hrefV2" class="vs-btn" :class="{ 'is-on': cur === 'v2' }">Новая версия 2</a>
    </div>
  </nav>
</template>

<script setup>
// Три версии для показа клиенту (08.12): старая, новая (v1, заморожена) и новая 2 (правки клиента).
// v1 и v2 живут на разных адресах; на локальной сборке ссылки остаются относительными.
const V1 = 'https://esp.167-86-81-209.sslip.io'
const V2 = 'https://esp2.167-86-81-209.sslip.io'
const route = useRoute()
const host = ref('')
onMounted(() => { host.value = location.host })
const isV2Host = computed(() => host.value.startsWith('esp2.'))
const isRemote = computed(() => host.value.endsWith('sslip.io'))
const hrefOld = computed(() => (isRemote.value ? V1 : '') + '/old-2025')
const hrefV1 = computed(() => (isRemote.value ? V1 + '/' : '/'))
const hrefV2 = computed(() => (isRemote.value ? V2 + '/' : '/'))
const cur = computed(() => (route.path.replace(/\/$/, '') === '/old-2025' ? 'old' : isV2Host.value || (!isRemote.value && SITE_VARIANT === 'v2') ? 'v2' : 'v1'))
const SITE_VARIANT = 'v2'
const open = ref(false)
let t = 0
const armClose = () => { clearTimeout(t); t = setTimeout(() => { open.value = false }, 1800) }
const cancelClose = () => clearTimeout(t)
onBeforeUnmount(() => clearTimeout(t))
</script>

<style scoped>
.vs {
  position: fixed;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  z-index: 45; /* ниже шапок (50/60): открытое меню перекрывает переключатель */
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: 'SF Pro Rounded', system-ui, sans-serif;
  pointer-events: none;
}
.vs-tab {
  pointer-events: auto;
  width: 26px;
  height: 52px;
  display: grid;
  place-items: center;
  padding: 0 0 0 2px;
  border: 0;
  border-radius: 0 14px 14px 0;
  color: rgba(255, 255, 255, 0.9);
  background: rgba(14, 18, 26, 0.55);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.1);
  cursor: pointer;
  opacity: 0.55;
  transition: opacity 0.2s, background-color 0.2s;
}
.vs-tab svg { width: 16px; height: 16px; }
.vs:hover .vs-tab, .vs.is-open .vs-tab { opacity: 1; background: rgba(14, 18, 26, 0.82); }
.vs-pill {
  display: flex;
  gap: 2px;
  padding: 4px;
  border-radius: 999px;
  background: rgba(14, 18, 26, 0.82);
  -webkit-backdrop-filter: blur(14px) saturate(1.4);
  backdrop-filter: blur(14px) saturate(1.4);
  box-shadow: 0 8px 28px rgba(0, 10, 30, 0.28), inset 0 0 0 1px rgba(255, 255, 255, 0.12);
  opacity: 0;
  transform: translateX(-12px);
  visibility: hidden;
  transition: opacity 0.2s, transform 0.2s, visibility 0.2s;
}
.vs.is-open .vs-pill { pointer-events: auto; opacity: 1; transform: none; visibility: visible; }
.vs-btn {
  padding: 9px 16px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  color: rgba(255, 255, 255, 0.78);
  text-decoration: none;
  transition: background-color 0.2s, color 0.2s;
}
.vs-btn:hover { color: #fff; }
.vs-btn.is-on { background: #fff; color: #002366; }
@media (max-width: 380px) {
  .vs-btn { padding: 8px 12px; font-size: 13px; }
}
</style>
