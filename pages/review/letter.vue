<template>
  <div class="rvl">
    <div class="rvl-bar">
      <NuxtLink to="/review" class="rvl-back">← Материалы</NuxtLink>
      <h1>HTML-письмо</h1>
      <div class="rvl-seg">
        <button :class="{ on: w === 720 }" @click="w = 720">Компьютер</button>
        <button :class="{ on: w === 390 }" @click="w = 390">Телефон</button>
      </div>
    </div>
    <p v-if="authed === false" class="rvl-warn">Письмо видно только после входа. <a href="/review?review">Ввести пароль</a></p>
    <div v-else class="rvl-frame" :style="{ width: w + 'px' }">
      <iframe ref="frame" src="/api/review/asset/letter/index.html" title="HTML-письмо" :style="{ height: h + 'px' }" @load="fit" />
    </div>
  </div>
</template>

<script setup>
useSeoMeta({ title: 'HTML-письмо — согласование ESP', robots: 'noindex, nofollow' })
const w = ref(720)
const h = ref(1600)
const frame = ref(null)
const authed = ref(null)
const fit = () => { try { const d = frame.value.contentDocument; h.value = Math.max(600, d.documentElement.scrollHeight) } catch {} }
watch(w, () => nextTick(() => setTimeout(fit, 150)))
onMounted(async () => {
  if (innerWidth < 760) w.value = 390
  try { authed.value = (await (await fetch('/api/review/session')).json()).authed } catch { authed.value = false }
})
</script>

<style scoped>
.rvl { min-height: 100svh; padding: 96px 16px 120px; background: #e8e8ed; }
.rvl-bar { display: flex; flex-wrap: wrap; gap: 12px 20px; align-items: center; max-width: 900px; margin: 0 auto 20px; }
.rvl-bar h1 { margin: 0; font-size: 20px; color: #1d1d1f; }
.rvl-back { color: #6e6e73; text-decoration: none; font-size: 14px; }
.rvl-seg { margin-left: auto; display: flex; gap: 2px; padding: 3px; border-radius: 999px; background: #fff; }
.rvl-seg button { padding: 7px 14px; border-radius: 999px; font-size: 14px; font-weight: 600; color: #424245; }
.rvl-seg button.on { background: #002366; color: #fff; }
.rvl-warn { max-width: 900px; margin: 0 auto; color: #b3261e; }
.rvl-frame { max-width: 100%; margin: 0 auto; border-radius: 16px; overflow: hidden; background: #fff; box-shadow: 0 20px 60px rgba(0,0,0,.12); transition: width .3s; }
.rvl-frame iframe { display: block; width: 100%; border: 0; }
</style>
