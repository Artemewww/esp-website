// Режим правок для встреч с заказчиком (работает и на боевом сайте).
// Включается только после входа по паролю: /review или ?review в адресе.
// Метка-точка в любом месте страницы → комментарий, ссылки, файлы, кадр видео.
// Всё хранится на хостинге (hosting/api/review.php), посетители ничего не видят.
export default defineNuxtPlugin((nuxtApp) => {
  const API = '/api/review'
  const FLAG = 'esp_rv'
  const NAME = 'esp_rv_name'
  const ls = {
    get: (k) => { try { return localStorage.getItem(k) } catch { return null } },
    set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v) } catch {} }
  }
  const wants = () => ls.get(FLAG) === '1' || /(^|[?&])review\b/.test(location.search) || location.pathname.startsWith('/review')
  if (!wants()) return

  let items = []
  let allItems = null
  let mode = false
  let hoverEl = null
  let pop = null
  let listEl = null
  let dock = null
  let layer = null
  let raf = 0

  const css = `
  .rv-ui, .rv-ui * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", Inter, system-ui, sans-serif; letter-spacing: 0; }
  .rv-dock { position: fixed; left: 14px; bottom: calc(14px + env(safe-area-inset-bottom)); z-index: 2147483000; display: flex; gap: 6px; align-items: center; padding: 5px; border-radius: 999px; background: rgba(20,22,28,.86); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); box-shadow: 0 10px 30px rgba(0,0,0,.3); }
  .rv-b { height: 38px; padding: 0 14px; border: 0; border-radius: 999px; font-size: 14px; font-weight: 600; line-height: 38px; color: #fff; background: transparent; cursor: pointer; white-space: nowrap; text-decoration: none; display: inline-flex; align-items: center; gap: 6px; }
  .rv-b:hover { background: rgba(255,255,255,.12); }
  .rv-b--main { background: #fff; color: #002366; }
  .rv-b--main:hover { background: #fff; }
  .rv-b--on { background: #e5383b; color: #fff; }
  .rv-b--on:hover { background: #e5383b; }
  .rv-b--icon { width: 38px; padding: 0; justify-content: center; }
  .rv-dock.is-min .rv-hide { display: none; }
  .rv-count { min-width: 20px; height: 20px; padding: 0 6px; border-radius: 10px; font-size: 12px; line-height: 20px; text-align: center; background: #e5383b; color: #fff; }
  .rv-hl { outline: 2px solid #e5383b !important; outline-offset: 2px !important; }
  body.rv-mode, body.rv-mode * { cursor: crosshair !important; }
  body.rv-mode iframe { pointer-events: none !important; }
  body.rv-mode .rv-ui, body.rv-mode .rv-ui * { cursor: auto !important; }
  .rv-layer { position: fixed; inset: 0; z-index: 2147482000; pointer-events: none; }
  .rv-pin { position: absolute; width: 30px; height: 30px; margin: -15px 0 0 -15px; border: 2.5px solid #fff; border-radius: 50%; display: grid; place-items: center; font-size: 12px; font-weight: 700; color: #fff; background: #e5383b; box-shadow: 0 4px 14px rgba(0,0,0,.4); cursor: pointer !important; pointer-events: auto; transition: transform .15s; }
  .rv-pin:hover, .rv-pin.is-act { transform: scale(1.18); }
  .rv-pin.is-done { background: #2e9d5b; }
  .rv-pin.is-video::after { content: ''; position: absolute; right: -5px; bottom: -5px; width: 14px; height: 14px; border-radius: 50%; background: #002366 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 10'%3E%3Cpath d='M3.5 2.5v5l4-2.5z' fill='white'/%3E%3C/svg%3E") center/10px no-repeat; border: 1.5px solid #fff; }
  .rv-pop { position: fixed; z-index: 2147483001; width: min(380px, calc(100vw - 24px)); max-height: calc(100vh - 24px); overflow: auto; padding: 16px; border-radius: 18px; color: #1d1d1f; background: #fff; box-shadow: 0 20px 60px rgba(0,0,0,.35); font-size: 15px; line-height: 1.4; }
  .rv-pop h4 { margin: 0 0 10px; font-size: 15px; font-weight: 700; display: flex; justify-content: space-between; gap: 8px; }
  .rv-pop h4 small { font-weight: 500; color: #6e6e73; }
  .rv-pop textarea, .rv-pop input[type=text], .rv-pop input[type=password] { width: 100%; padding: 10px 12px; border: 1px solid #d2d2d7; border-radius: 12px; font-size: 16px; line-height: 1.4; color: #1d1d1f; background: #fff; }
  .rv-pop textarea { min-height: 96px; resize: vertical; }
  .rv-pop label { display: block; margin: 10px 0 4px; font-size: 12px; font-weight: 600; color: #6e6e73; text-transform: uppercase; letter-spacing: .02em; }
  .rv-row { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; align-items: center; }
  .rv-s { height: 36px; padding: 0 14px; border: 0; border-radius: 999px; font-size: 14px; font-weight: 600; cursor: pointer; color: #fff; background: #002366; }
  .rv-s--grey { color: #1d1d1f; background: #e8e8ed; }
  .rv-s--red { background: #e5383b; }
  .rv-s--green { background: #2e9d5b; }
  .rv-s:disabled { opacity: .5; }
  .rv-file { display: inline-flex; align-items: center; gap: 8px; height: 36px; padding: 0 14px; border-radius: 999px; font-size: 14px; font-weight: 600; color: #002366; background: #eef2fb; cursor: pointer; }
  .rv-file input { display: none; }
  .rv-chosen { margin-top: 6px; font-size: 13px; color: #6e6e73; }
  .rv-text { white-space: pre-wrap; word-break: break-word; }
  .rv-meta { margin-top: 4px; font-size: 12px; color: #6e6e73; }
  .rv-tc { display: inline-flex; gap: 6px; align-items: center; margin-top: 8px; padding: 4px 10px; border-radius: 999px; font-size: 13px; font-weight: 600; color: #002366; background: #eef2fb; border: 0; cursor: pointer; }
  .rv-links a { display: block; margin-top: 6px; font-size: 14px; color: #0066cc; word-break: break-all; }
  .rv-thumbs { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
  .rv-thumbs a { display: block; }
  .rv-thumbs img, .rv-thumbs video { width: 84px; height: 84px; object-fit: cover; border-radius: 10px; background: #f2f2f5; }
  .rv-thumbs .rv-doc { display: grid; place-items: center; width: 84px; height: 84px; padding: 6px; border-radius: 10px; background: #f2f2f5; font-size: 11px; color: #1d1d1f; text-align: center; word-break: break-all; text-decoration: none; }
  .rv-list { position: fixed; left: 14px; bottom: calc(70px + env(safe-area-inset-bottom)); z-index: 2147483000; width: min(400px, calc(100vw - 28px)); max-height: min(70vh, 640px); overflow: auto; padding: 14px; border-radius: 18px; color: #1d1d1f; background: #fff; box-shadow: 0 20px 60px rgba(0,0,0,.35); }
  .rv-tabs { display: flex; gap: 6px; margin-bottom: 8px; }
  .rv-tab { height: 32px; padding: 0 12px; border: 0; border-radius: 999px; font-size: 13px; font-weight: 600; background: #e8e8ed; color: #1d1d1f; cursor: pointer; }
  .rv-tab.is-on { background: #002366; color: #fff; }
  .rv-pg { margin: 12px 0 2px; font-size: 12px; font-weight: 700; color: #6e6e73; }
  .rv-li { display: flex; gap: 10px; padding: 10px 0; border-top: 1px solid #ececf0; font-size: 14px; cursor: pointer; }
  .rv-li i { flex: 0 0 24px; height: 24px; border-radius: 50%; font-style: normal; font-size: 11px; font-weight: 700; line-height: 24px; text-align: center; color: #fff; background: #e5383b; }
  .rv-li.is-done i { background: #2e9d5b; }
  .rv-li.is-done span { color: #6e6e73; text-decoration: line-through; }
  .rv-empty { padding: 12px 0; font-size: 14px; color: #6e6e73; }
  .rv-toast { position: fixed; left: 50%; top: 18px; transform: translateX(-50%); z-index: 2147483002; padding: 10px 16px; border-radius: 999px; font-size: 14px; font-weight: 600; color: #fff; background: rgba(20,22,28,.92); }
  .rv-hint { position: fixed; left: 50%; top: 14px; transform: translateX(-50%); z-index: 2147483000; padding: 8px 14px; border-radius: 999px; font-size: 13px; font-weight: 600; color: #fff; background: #e5383b; pointer-events: none; }
  `

  // ---------- утилиты ----------
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = 'rv-ui ' + cls; if (html != null) e.innerHTML = html; return e }
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
  const isUi = (t) => t && t.closest && t.closest('.rv-ui')
  const page = () => (location.pathname.replace(/\/+$/, '') || '/')
  const fmtT = (t) => { t = Math.max(0, Math.round(t || 0)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0') }
  const fmtD = (s) => { try { return new Date(s).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) } catch { return '' } }
  const toast = (msg) => { const t = el('div', 'rv-toast', esc(msg)); document.body.appendChild(t); setTimeout(() => t.remove(), 2200) }

  async function api (path, opts = {}) {
    const r = await fetch(API + path, { credentials: 'same-origin', ...opts, headers: opts.body instanceof FormData ? {} : { 'Content-Type': 'application/json', ...(opts.headers || {}) } })
    const data = await r.json().catch(() => ({}))
    if (!r.ok) throw Object.assign(new Error(data.error || 'Ошибка ' + r.status), { status: r.status })
    return data
  }

  function selectorOf (node) {
    const parts = []
    let n = node
    while (n && n.nodeType === 1 && n !== document.body && parts.length < 10) {
      if (n.id && !/^(__nuxt|__layout)$/.test(n.id)) { parts.unshift('#' + CSS.escape(n.id)); break }
      let s = n.tagName.toLowerCase()
      const sib = n.parentElement ? [...n.parentElement.children].filter((c) => c.tagName === n.tagName) : []
      if (sib.length > 1) s += `:nth-of-type(${sib.indexOf(n) + 1})`
      parts.unshift(s)
      n = n.parentElement
    }
    return parts.join(' > ')
  }

  function videoAt (x, y) {
    const v = document.elementsFromPoint(x, y).find((e) => e.tagName === 'VIDEO' && !isUi(e))
    if (!v) return null
    let src = v.currentSrc || v.src || ''
    try { src = new URL(src, location.href).pathname } catch {}
    return { el: v, src, t: v.currentTime || 0 }
  }

  function findVideo (src) {
    return [...document.querySelectorAll('video')].find((v) => { try { return new URL(v.currentSrc || v.src, location.href).pathname === src } catch { return false } })
  }

  // ---------- метки ----------
  function anchorPos (it) {
    let a = null
    try { a = it.sel ? document.querySelector(it.sel) : null } catch {}
    if (a) {
      const r = a.getBoundingClientRect()
      if (r.width > 0 && r.height > 0) {
        const st = getComputedStyle(a)
        if (st.visibility !== 'hidden') return { x: r.left + (it.rx ?? 0.5) * r.width, y: r.top + (it.ry ?? 0.5) * r.height }
      }
      return null
    }
    if (it.px != null && it.py != null) return { x: it.px * document.documentElement.clientWidth - scrollX, y: it.py - scrollY }
    return null
  }

  function renderPins () {
    if (!layer) return
    layer.innerHTML = ''
    items.forEach((it, i) => {
      const p = el('div', 'rv-pin' + (it.status === 'done' ? ' is-done' : '') + (it.video ? ' is-video' : ''), String(i + 1))
      p.dataset.id = it.id
      p.title = (it.text || '').slice(0, 120)
      p.addEventListener('click', (e) => { e.stopPropagation(); e.preventDefault(); openView(it, p) })
      layer.appendChild(p)
    })
    placePins()
  }

  function placePins () {
    if (!layer) return
    const vw = innerWidth, vh = innerHeight
    for (const p of layer.children) {
      const it = items.find((x) => x.id === p.dataset.id)
      const pos = it && anchorPos(it)
      if (!pos || pos.x < -20 || pos.y < -20 || pos.x > vw + 20 || pos.y > vh + 20) { p.style.display = 'none'; continue }
      p.style.display = ''
      p.style.left = pos.x + 'px'
      p.style.top = pos.y + 'px'
    }
  }

  const schedule = () => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; placePins() }) }

  async function load () {
    try { items = await api('/notes?page=' + encodeURIComponent(page())) } catch (e) { items = []; if (e.status === 401) return logoutLocal() }
    items.sort((a, b) => String(a.created).localeCompare(String(b.created)))
    allItems = null
    renderPins()
    updateDock()
    if (listEl) renderList()
  }

  // ---------- всплывающие окна ----------
  function closePop () { if (pop) { pop.remove(); pop = null } layer && [...layer.children].forEach((c) => c.classList.remove('is-act')) }

  function placePop (x, y) {
    const w = pop.offsetWidth, h = pop.offsetHeight
    const left = Math.min(Math.max(12, x + 18), innerWidth - w - 12)
    const top = Math.min(Math.max(12, y - 20), innerHeight - h - 12)
    pop.style.left = left + 'px'
    pop.style.top = top + 'px'
  }

  function filesField () {
    return `<label>Файлы, фото, видео</label><label class="rv-file" style="margin:0;text-transform:none;letter-spacing:0">＋ Прикрепить<input type="file" multiple></label><div class="rv-chosen"></div>`
  }

  function wireFiles (root) {
    const inp = root.querySelector('input[type=file]')
    const out = root.querySelector('.rv-chosen')
    inp.addEventListener('change', () => { out.textContent = [...inp.files].map((f) => f.name).join(', ') })
    return inp
  }

  async function uploadFiles (id, files) {
    if (!files || !files.length) return null
    const fd = new FormData()
    for (const f of files) fd.append('files[]', f)
    return api('/upload/' + id, { method: 'POST', body: fd })
  }

  function openNew (x, y, target) {
    closePop()
    const v = videoAt(x, y)
    if (v) v.el.pause()
    const r = target.getBoundingClientRect()
    const draft = {
      page: page(),
      title: document.title,
      version: page() === '/old-2025' ? 'old' : 'new',
      sel: selectorOf(target),
      rx: r.width ? (x - r.left) / r.width : 0.5,
      ry: r.height ? (y - r.top) / r.height : 0.5,
      px: (x + scrollX) / document.documentElement.clientWidth,
      py: y + scrollY,
      vw: innerWidth,
      snippet: (target.innerText || target.alt || target.getAttribute('aria-label') || '').trim().slice(0, 140),
      video: v ? { src: v.src, t: v.t } : null
    }
    pop = el('div', 'rv-pop', `
      <h4>Новая правка ${v ? `<small>кадр ${fmtT(v.t)}</small>` : ''}</h4>
      <textarea placeholder="Что поправить?"></textarea>
      <label>Ссылки (по одной в строке)</label>
      <input type="text" class="rv-links-in" placeholder="https://…">
      ${filesField()}
      <div class="rv-row"><button class="rv-s rv-save">Сохранить</button><button class="rv-s rv-s--grey rv-cancel">Отмена</button></div>`)
    document.body.appendChild(pop)
    placePop(x, y)
    const ta = pop.querySelector('textarea')
    const inp = wireFiles(pop)
    setTimeout(() => ta.focus(), 30)
    pop.querySelector('.rv-cancel').onclick = closePop
    pop.querySelector('.rv-save').onclick = async (e) => {
      const btn = e.currentTarget
      const text = ta.value.trim()
      const links = pop.querySelector('.rv-links-in').value.split(/[\s,]+/).filter((s) => /^https?:\/\//i.test(s))
      if (!text && !inp.files.length && !links.length) { ta.focus(); return }
      btn.disabled = true; btn.textContent = inp.files.length ? 'Загружаю файлы…' : 'Сохраняю…'
      try {
        let note = await api('/notes', { method: 'POST', body: JSON.stringify({ ...draft, text, links, author: ls.get(NAME) || '' }) })
        const up = await uploadFiles(note.id, inp.files)
        if (up) note = up
        items.push(note)
        closePop(); renderPins(); updateDock(); if (listEl) renderList()
        toast('Правка сохранена')
      } catch (err) { btn.disabled = false; btn.textContent = 'Сохранить'; toast(err.message) }
    }
  }

  function fileThumbs (it, editable) {
    if (!it.files || !it.files.length) return ''
    return '<div class="rv-thumbs">' + it.files.map((f) => {
      const isImg = /\.(jpe?g|png|webp|gif)$/i.test(f.name)
      const isVid = /\.(mp4|webm|mov|m4v)$/i.test(f.name)
      const inner = isImg ? `<img src="${esc(f.url)}" alt="">` : isVid ? `<video src="${esc(f.url)}#t=0.1" muted preload="metadata"></video>` : `<span class="rv-doc">${esc(f.orig || f.name)}</span>`
      return `<a href="${esc(f.url)}" target="_blank" rel="noopener" title="${esc(f.orig || '')}" style="position:relative">${inner}${editable ? `<button class="rv-rm" data-f="${esc(f.name)}" style="position:absolute;top:-6px;right:-6px;width:22px;height:22px;border:0;border-radius:50%;background:#1d1d1f;color:#fff;font-size:13px;line-height:22px;cursor:pointer">×</button>` : ''}</a>`
    }).join('') + '</div>'
  }

  function openView (it, pinEl) {
    closePop()
    const r = pinEl ? pinEl.getBoundingClientRect() : { left: innerWidth / 2 - 190, top: 80 }
    if (pinEl) pinEl.classList.add('is-act')
    const n = items.indexOf(it) + 1
    pop = el('div', 'rv-pop', `
      <h4>Правка ${n || ''} <small>${esc(it.author || '')} · ${fmtD(it.created)}</small></h4>
      <div class="rv-text">${esc(it.text) || '<span style="color:#6e6e73">без текста</span>'}</div>
      ${it.video ? `<button class="rv-tc">▶ Кадр ${fmtT(it.video.t)}</button>` : ''}
      ${it.links && it.links.length ? '<div class="rv-links">' + it.links.map((l) => `<a href="${esc(l)}" target="_blank" rel="noopener">${esc(l)}</a>`).join('') + '</div>' : ''}
      ${fileThumbs(it)}
      <div class="rv-row">
        <button class="rv-s ${it.status === 'done' ? 'rv-s--grey' : 'rv-s--green'} rv-done">${it.status === 'done' ? 'Вернуть в работу' : 'Готово'}</button>
        <button class="rv-s rv-s--grey rv-edit">Изменить</button>
        <button class="rv-s rv-s--grey rv-close">Закрыть</button>
      </div>`)
    document.body.appendChild(pop)
    placePop(r.left, r.top)
    pop.querySelector('.rv-close').onclick = closePop
    const tc = pop.querySelector('.rv-tc')
    if (tc) tc.onclick = async () => {
      let v = findVideo(it.video.src)
      if (!v && /\/videos\/hero\//.test(it.video.src)) {
        // Фильм живёт в модальном окне — открываем его сами
        const b = [...document.querySelectorAll('button')].find((x) => /Смотреть фильм/.test(x.textContent))
        if (b) { b.click(); for (let i = 0; i < 20 && !v; i++) { await new Promise((r) => setTimeout(r, 100)); v = findVideo(it.video.src) } }
      }
      if (!v) return toast('Видео не на экране — откройте его и нажмите ещё раз')
      const seek = () => { v.pause(); v.currentTime = it.video.t }
      v.readyState >= 1 ? seek() : v.addEventListener('loadedmetadata', seek, { once: true })
      setTimeout(seek, 300)
      v.scrollIntoView({ block: 'center', behavior: 'smooth' })
    }
    pop.querySelector('.rv-done').onclick = async () => {
      try { Object.assign(it, await api('/notes/' + it.id, { method: 'PATCH', body: JSON.stringify({ status: it.status === 'done' ? 'open' : 'done' }) })); closePop(); renderPins(); if (listEl) renderList() } catch (e) { toast(e.message) }
    }
    pop.querySelector('.rv-edit').onclick = () => openEdit(it, r)
  }

  function openEdit (it, r) {
    closePop()
    pop = el('div', 'rv-pop', `
      <h4>Изменить правку</h4>
      <textarea>${esc(it.text)}</textarea>
      <label>Ссылки (по одной в строке)</label>
      <textarea class="rv-links-in" style="min-height:60px">${esc((it.links || []).join('\n'))}</textarea>
      ${fileThumbs(it, true)}
      ${filesField()}
      <div class="rv-row"><button class="rv-s rv-save">Сохранить</button><button class="rv-s rv-s--grey rv-cancel">Отмена</button><button class="rv-s rv-s--red rv-del" style="margin-left:auto">Удалить</button></div>`)
    document.body.appendChild(pop)
    placePop(r.left, r.top)
    const inp = wireFiles(pop)
    pop.querySelectorAll('.rv-rm').forEach((b) => { b.onclick = async (e) => {
      e.preventDefault(); e.stopPropagation()
      if (!confirm('Убрать этот файл из правки?')) return
      try { Object.assign(it, await api('/notes/' + it.id, { method: 'PATCH', body: JSON.stringify({ removeFile: b.dataset.f }) })); b.closest('a').remove() } catch (er) { toast(er.message) }
    } })
    pop.querySelector('.rv-cancel').onclick = closePop
    pop.querySelector('.rv-del').onclick = async () => {
      if (!confirm('Удалить правку? Она уйдёт в корзину на сервере.')) return
      try { await api('/notes/' + it.id, { method: 'DELETE' }); items = items.filter((x) => x !== it); closePop(); renderPins(); updateDock(); if (listEl) renderList() } catch (e) { toast(e.message) }
    }
    pop.querySelector('.rv-save').onclick = async (e) => {
      const btn = e.currentTarget
      btn.disabled = true; btn.textContent = inp.files.length ? 'Загружаю файлы…' : 'Сохраняю…'
      const text = pop.querySelector('textarea').value.trim()
      const links = pop.querySelector('.rv-links-in').value.split(/[\s,]+/).filter((s) => /^https?:\/\//i.test(s))
      try {
        Object.assign(it, await api('/notes/' + it.id, { method: 'PATCH', body: JSON.stringify({ text, links }) }))
        const up = await uploadFiles(it.id, inp.files)
        if (up) Object.assign(it, up)
        closePop(); renderPins(); if (listEl) renderList(); toast('Сохранено')
      } catch (er) { btn.disabled = false; btn.textContent = 'Сохранить'; toast(er.message) }
    }
  }

  // ---------- список ----------
  let listTab = 'page'
  async function renderList () {
    if (!listEl) return
    let src = items
    if (listTab === 'all') {
      if (!allItems) { try { allItems = await api('/notes') } catch { allItems = [] } }
      src = allItems
    }
    const open = src.filter((x) => x.status !== 'done').length
    let html = `<div class="rv-tabs"><button class="rv-tab ${listTab === 'page' ? 'is-on' : ''}" data-t="page">Эта страница</button><button class="rv-tab ${listTab === 'all' ? 'is-on' : ''}" data-t="all">Все страницы</button><span style="margin-left:auto;font-size:13px;color:#6e6e73;align-self:center">в работе: ${open}</span></div>`
    if (!src.length) html += '<div class="rv-empty">Правок пока нет. Нажмите «Отметить» и кликните по месту на странице.</div>'
    const groups = {}
    src.forEach((x) => { (groups[x.page] ||= []).push(x) })
    for (const [pg, list] of Object.entries(groups)) {
      if (listTab === 'all') html += `<div class="rv-pg">${esc(pg === '/' ? 'Главная (новая)' : pg === '/old-2025' ? 'Главная (старая)' : pg)}</div>`
      list.sort((a, b) => String(a.created).localeCompare(String(b.created))).forEach((x, i) => {
        html += `<div class="rv-li ${x.status === 'done' ? 'is-done' : ''}" data-id="${x.id}" data-pg="${esc(x.page)}"><i>${i + 1}</i><span>${esc((x.text || '(файлы)').slice(0, 160))}${x.video ? ' · ▶ ' + fmtT(x.video.t) : ''}${x.files && x.files.length ? ' · 📎' + x.files.length : ''}</span></div>`
      })
    }
    listEl.innerHTML = html
    listEl.querySelectorAll('.rv-tab').forEach((b) => { b.onclick = () => { listTab = b.dataset.t; renderList() } })
    listEl.querySelectorAll('.rv-li').forEach((li) => { li.onclick = async () => {
      if (li.dataset.pg !== page()) { await navigateTo(li.dataset.pg); setTimeout(() => focusNote(li.dataset.id), 1200); return }
      focusNote(li.dataset.id)
    } })
  }

  function focusNote (id) {
    const it = items.find((x) => x.id === id)
    if (!it) return
    let a = null
    try { a = it.sel ? document.querySelector(it.sel) : null } catch {}
    if (a) a.scrollIntoView({ block: 'center', behavior: 'smooth' })
    else if (it.py != null) scrollTo({ top: it.py - innerHeight / 2, behavior: 'smooth' })
    setTimeout(() => { placePins(); const p = layer && layer.querySelector(`[data-id="${id}"]`); openView(it, p && p.style.display !== 'none' ? p : null) }, 600)
  }

  function toggleList () {
    if (listEl) { listEl.remove(); listEl = null; return }
    listEl = el('div', 'rv-list')
    document.body.appendChild(listEl)
    renderList()
  }

  // ---------- панель ----------
  let hint = null
  function setMode (on) {
    mode = on
    document.body.classList.toggle('rv-mode', on)
    if (hoverEl) { hoverEl.classList.remove('rv-hl'); hoverEl = null }
    if (on && !hint) { hint = el('div', 'rv-hint', 'Кликните по месту, к которому правка'); document.body.appendChild(hint) }
    if (!on && hint) { hint.remove(); hint = null }
    updateDock()
  }

  function updateDock () {
    if (!dock) return
    const mark = dock.querySelector('.rv-mark')
    mark.classList.toggle('rv-b--on', mode)
    mark.classList.toggle('rv-b--main', !mode)
    mark.innerHTML = mode ? '✕ Готово' : '✎ Отметить'
    const open = items.filter((x) => x.status !== 'done').length
    dock.querySelector('.rv-list-b').innerHTML = `Правки <span class="rv-count">${open}</span>`
    const ver = dock.querySelector('.rv-ver')
    const p = page()
    ver.style.display = p === '/' || p === '/old-2025' ? '' : 'none'
    ver.textContent = p === '/old-2025' ? '→ Новая главная' : '→ Старая главная'
  }

  function buildDock () {
    dock = el('div', 'rv-dock' + (ls.get('esp_rv_min') === '1' ? ' is-min' : ''), `
      <button class="rv-b rv-b--icon rv-min" title="Свернуть">●</button>
      <button class="rv-b rv-b--main rv-mark rv-hide"></button>
      <button class="rv-b rv-list-b rv-hide"></button>
      <button class="rv-b rv-ver rv-hide"></button>
      <a class="rv-b rv-hide" href="/review">Материалы</a>
      <button class="rv-b rv-b--icon rv-out rv-hide" title="Выйти из режима правок">⎋</button>`)
    document.body.appendChild(dock)
    dock.querySelector('.rv-min').onclick = () => { const m = !dock.classList.contains('is-min'); dock.classList.toggle('is-min', m); ls.set('esp_rv_min', m ? '1' : '0'); if (m) { setMode(false); if (listEl) toggleList() } }
    dock.querySelector('.rv-mark').onclick = () => setMode(!mode)
    dock.querySelector('.rv-list-b').onclick = toggleList
    dock.querySelector('.rv-ver').onclick = () => navigateTo(page() === '/old-2025' ? '/' : '/old-2025')
    dock.querySelector('.rv-out').onclick = async () => {
      if (!confirm('Выйти из режима правок на этом устройстве? Правки сохранятся.')) return
      try { await api('/session', { method: 'DELETE' }) } catch {}
      logoutLocal()
    }
    updateDock()
  }

  function logoutLocal () {
    ls.set(FLAG, null)
    setMode(false); closePop()
    dock && dock.remove(); layer && layer.remove(); listEl && listEl.remove()
    dock = layer = listEl = null
    items = []
  }

  // ---------- вход ----------
  function showLogin () {
    closePop()
    pop = el('div', 'rv-pop', `
      <h4>Режим правок ESP</h4>
      <div class="rv-meta" style="margin:0 0 6px">Правки видят только те, кто знает пароль.</div>
      <label>Пароль</label><input type="password" class="rv-pw" autocomplete="current-password">
      <label>Как вас подписать</label><input type="text" class="rv-nm" value="${esc(ls.get(NAME) || '')}" placeholder="Например, Юлия">
      <div class="rv-row"><button class="rv-s rv-go">Войти</button><button class="rv-s rv-s--grey rv-cancel">Отмена</button></div>`)
    document.body.appendChild(pop)
    pop.style.left = Math.max(12, innerWidth / 2 - pop.offsetWidth / 2) + 'px'
    pop.style.top = Math.max(12, innerHeight / 3 - pop.offsetHeight / 2) + 'px'
    const pw = pop.querySelector('.rv-pw')
    setTimeout(() => pw.focus(), 30)
    const go = async () => {
      try {
        await api('/session', { method: 'POST', body: JSON.stringify({ password: pw.value }) })
        ls.set(FLAG, '1')
        const nm = pop.querySelector('.rv-nm').value.trim()
        if (nm) ls.set(NAME, nm)
        closePop(); start()
        if (location.pathname.startsWith('/review')) location.reload()
      } catch (e) { toast(e.message); pw.select() }
    }
    pop.querySelector('.rv-go').onclick = go
    pw.addEventListener('keydown', (e) => { if (e.key === 'Enter') go() })
    pop.querySelector('.rv-cancel').onclick = () => { closePop(); ls.set(FLAG, null) }
  }

  // ---------- события ----------
  function onMove (e) {
    if (!mode || isUi(e.target)) return
    if (hoverEl === e.target) return
    if (hoverEl) hoverEl.classList.remove('rv-hl')
    hoverEl = e.target
    hoverEl.classList.add('rv-hl')
  }

  function onClick (e) {
    if (!mode) { if (pop && !isUi(e.target)) closePop(); return }
    if (isUi(e.target)) return
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation()
    if (hoverEl) hoverEl.classList.remove('rv-hl')
    openNew(e.clientX, e.clientY, e.target)
  }

  // В режиме отметок клики не должны срабатывать на сайте (ссылки, кнопки, видео).
  const block = (e) => { if (mode && !isUi(e.target)) { e.preventDefault(); e.stopPropagation() } }

  let started = false
  function start () {
    if (started) return
    started = true
    layer = el('div', 'rv-layer')
    document.body.appendChild(layer)
    buildDock()
    load()
  }

  nuxtApp.hook('app:mounted', async () => {
    const style = document.createElement('style'); style.textContent = css; document.head.appendChild(style)
    document.addEventListener('mousemove', onMove, true)
    document.addEventListener('click', onClick, true)
    for (const ev of ['mousedown', 'pointerdown', 'submit']) document.addEventListener(ev, block, { capture: true, passive: false })
    addEventListener('scroll', schedule, { passive: true, capture: true })
    addEventListener('resize', schedule)
    setInterval(placePins, 400)
    addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (pop) closePop(); else if (mode) setMode(false) } })
    let authed = false
    try { authed = (await api('/session')).authed } catch {}
    if (authed) { ls.set(FLAG, '1'); start() }
    else { ls.set(FLAG, null); if (/(^|[?&])review\b/.test(location.search) || location.pathname.startsWith('/review')) showLogin() }
  })

  nuxtApp.hook('page:finish', () => { if (started) { closePop(); setTimeout(load, 300) } })
})
