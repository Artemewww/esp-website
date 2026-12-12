# Откат сайта ecoservisproekt.by

Сайт = ветка `release-by` (cPanel → Git Version Control → Update from Remote → Deploy HEAD Commit).
Любую версию можно вернуть: поставить нужный тег в `release-by` и сделать Update + Deploy в cPanel.

| Тег | Что на сайте |
|---|---|
| `site-live-before-1118` | Сайт до 18.11.2026: новая главная, без старой версии |
| `site-1118-new-home-plus-old` | Новая главная на `/`, старая на `/old-2025`, переключатель версий |
| `site-1118-old-home-plus-new` | Старая главная на `/`, новая на `/home-2026` |

Откат одной командой (потом Update + Deploy в cPanel):

    git push -f origin site-live-before-1118:refs/heads/release-by

Исходники: ветка `dji-2026`. Старая главная — `pages/old-2025.vue` + `layouts/legacy.vue`
+ `components/legacy/*`; переключатель — `components/ui/VersionSwitch.vue`.
Поменять местами главные: переименовать `pages/index.vue` ↔ `pages/old-2025.vue`
и поправить ссылки в `VersionSwitch.vue` (и `route.path` в `components/layout/Header.vue`).

## 2026-12-03 — режим правок /review
- До выкладки на сайте был release-by `d276825f` (тег `site-live-before-1203`).
- Новый релиз `5851911d` (тег `site-1203-review`).
- Откат: в cPanel развернуть release-by на `site-live-before-1203` (как выше). Правки клиента лежат вне сайта в ~/esp-content/review и при откате не теряются.

## 2026-12-03 — доступ к хостингу заказчика закрыт
- 27.11.2026 пароли сервера/cPanel ecoservisproekt.by поменяли со стороны заказчика, владелец проекта об этом не знал; доступа нет.
- На ecoservisproekt.by осталась версия release-by `d276825f` (18.11). Релиз `5851911d` туда НЕ выкладывался.
- Версия для встреч с правками развёрнута на собственном сервере (Contabo, artos): /var/www/esp/site, правки в /var/www/esp/esp-content/review.
