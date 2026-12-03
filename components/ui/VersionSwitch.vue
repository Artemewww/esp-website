<template>
  <!-- Переключатель для показа клиенту: старая «/old-2025» ↔ новая главная «/».
       Спрятан в узкий язычок у левого края: раскрывается по нажатию и сам
       сворачивается, чтобы не мешать смотреть страницу. -->
  <nav class="vs" :class="{ 'is-open': open }" aria-label="Версия главной страницы" @mouseleave="armClose" @mouseenter="cancelClose">
    <button class="vs-tab" type="button" :aria-expanded="open" aria-label="Версии главной" @click="open = !open">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h11l-3-3M17 17H6l3 3" /></svg>
    </button>
    <div class="vs-pill">
      <NuxtLink to="/old-2025" class="vs-btn" :class="{ 'is-on': !isNew }" @click="open = false">Старая версия</NuxtLink>
      <NuxtLink to="/" class="vs-btn" :class="{ 'is-on': isNew }" @click="open = false">Новая версия</NuxtLink>
    </div>
  </nav>
</template>

<script setup>
const route = useRoute()
const isNew = computed(() => route.path.replace(/\/$/, '') !== '/old-2025')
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
