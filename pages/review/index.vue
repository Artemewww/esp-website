<template>
  <div class="rvp">
    <div class="rvp-wrap">
      <p class="rvp-eyebrow">Только для участников встречи</p>
      <h1>Материалы для согласования</h1>
      <p class="rvp-lead">
        Внизу слева — панель правок. Нажмите «✎ Отметить», затем кликните по любому месту страницы, слайда или видео
        и напишите, что поправить. Можно прикрепить фото, файлы и ссылки. Всё сохраняется сразу.
      </p>
      <p v-if="authed === false" class="rvp-warn">Чтобы открыть материалы, введите пароль в окне входа. <button @click="relogin">Ввести пароль</button></p>
      <div class="rvp-grid">
        <NuxtLink v-for="c in cards" :key="c.to" :to="c.to" class="rvp-card">
          <span class="rvp-tag">{{ c.tag }}</span>
          <b>{{ c.title }}</b>
          <span>{{ c.text }}</span>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
useSeoMeta({ title: 'Материалы для согласования — ESP', robots: 'noindex, nofollow' })
const authed = ref(null)
onMounted(async () => {
  try { authed.value = (await (await fetch('/api/review/session')).json()).authed } catch { authed.value = false }
})
const relogin = () => { location.href = '/review?review' }
const cards = [
  { to: '/', tag: 'Сайт', title: 'Новая главная', text: 'Текущая версия сайта' },
  { to: '/old-2025', tag: 'Сайт', title: 'Прошлая главная', text: 'Для сравнения с новой' },
  { to: '/review/presentation', tag: 'Презентация', title: 'Презентация компании', text: '24 слайда · экран и телефон' },
  { to: '/review/letter', tag: 'Рассылка', title: 'HTML-письмо', text: 'Как письмо выглядит на компьютере и телефоне' }
]
</script>

<style scoped>
.rvp { min-height: 100svh; padding: 120px 22px 120px; background: #f5f5f7; }
.rvp-wrap { max-width: 1024px; margin: 0 auto; }
.rvp-eyebrow { margin: 0 0 8px; font-size: 14px; font-weight: 600; color: #e5383b; }
.rvp h1 { margin: 0 0 14px; font-size: clamp(32px, 5vw, 52px); line-height: 1.05; color: #1d1d1f; }
.rvp-lead { max-width: 680px; margin: 0 0 28px; font-size: 18px; line-height: 1.5; color: #424245; }
.rvp-warn { margin: 0 0 20px; padding: 12px 16px; border-radius: 14px; background: #fff3f3; color: #b3261e; }
.rvp-warn button { margin-left: 8px; font-weight: 700; text-decoration: underline; }
.rvp-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 14px; }
.rvp-card { display: flex; flex-direction: column; gap: 6px; padding: 22px; border-radius: 20px; background: #fff; color: #1d1d1f; text-decoration: none; box-shadow: 0 1px 2px rgba(0,0,0,.04); transition: transform .2s, box-shadow .2s; }
.rvp-card:hover { transform: translateY(-2px); box-shadow: 0 12px 30px rgba(0,0,0,.08); }
.rvp-card b { font-size: 20px; }
.rvp-card span:last-child { color: #6e6e73; font-size: 15px; }
.rvp-tag { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; color: #002366; }
</style>
