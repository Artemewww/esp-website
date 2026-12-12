<template>
  <div class="rvs">
    <div class="rvs-bar">
      <NuxtLink to="/review" class="rvs-back">← Материалы</NuxtLink>
      <h1>Презентация компании</h1>
      <div class="rvs-seg">
        <button :class="{ on: v === 'screen' }" @click="v = 'screen'">Экран</button>
        <button :class="{ on: v === 'phone' }" @click="v = 'phone'">Телефон</button>
      </div>
    </div>
    <p v-if="authed === false" class="rvs-warn">Слайды видны только после входа. <a href="/review?review">Ввести пароль</a></p>
    <div v-else class="rvs-list" :class="'is-' + v">
      <figure v-for="n in 24" :key="v + n" class="rvs-slide">
        <img :src="`/api/review/asset/presentation/${v}/${String(n).padStart(2, '0')}.webp`" :alt="`Слайд ${n}`" loading="lazy">
        <figcaption>Слайд {{ n }}</figcaption>
      </figure>
    </div>
  </div>
</template>

<script setup>
useSeoMeta({ title: 'Презентация — согласование ESP', robots: 'noindex, nofollow' })
const route = useRoute()
const v = ref(route.query.v === 'phone' ? 'phone' : 'screen')
watch(v, (x) => { history.replaceState(null, '', x === 'phone' ? '?v=phone' : location.pathname) })
const authed = ref(null)
onMounted(async () => {
  try { authed.value = (await (await fetch('/api/review/session')).json()).authed } catch { authed.value = false }
})
</script>

<style scoped>
.rvs { min-height: 100svh; padding: 96px 16px 120px; background: #1d1d1f; color: #f5f5f7; }
.rvs-bar { position: sticky; top: 64px; z-index: 5; display: flex; flex-wrap: wrap; gap: 12px 20px; align-items: center; max-width: 1240px; margin: 0 auto 20px; padding: 10px 14px; border-radius: 18px; background: rgba(29,29,31,.85); backdrop-filter: blur(12px); }
.rvs-bar h1 { margin: 0; font-size: 20px; color: #fff; }
.rvs-back { color: #a1a1a6; text-decoration: none; font-size: 14px; }
.rvs-seg { margin-left: auto; display: flex; gap: 2px; padding: 3px; border-radius: 999px; background: #2c2c2e; }
.rvs-seg button { padding: 7px 14px; border-radius: 999px; font-size: 14px; font-weight: 600; color: #d1d1d6; }
.rvs-seg button.on { background: #fff; color: #002366; }
.rvs-warn { max-width: 1240px; margin: 0 auto; color: #ff8a80; }
.rvs-warn a { color: #fff; text-decoration: underline; }
.rvs-list { display: grid; gap: 28px; max-width: 1240px; margin: 0 auto; }
.rvs-list.is-phone { grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); max-width: 1240px; }
.rvs-slide { margin: 0; }
.rvs-slide img { display: block; width: 100%; height: auto; border-radius: 12px; background: #2c2c2e; aspect-ratio: 16 / 9; object-fit: contain; }
.is-phone .rvs-slide img { aspect-ratio: 9 / 16; }
.rvs-slide figcaption { margin-top: 8px; font-size: 13px; color: #8e8e93; }
</style>
