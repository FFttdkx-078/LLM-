/* 全站统一顶部导航：左侧项目名称 + 右侧日期切换器。
   页面清单来自 assets/pages.json（由 scripts/sync_qwen_data.py 按更新时间倒序生成）。
   规则：选项按日期倒序、仅显示日期；最新页置顶并带「最新」徽章；同日多页追加 #1、#2 序号。 */
(async function () {
  const host = document.getElementById('site-nav');
  if (!host) return;
  let manifest;
  try {
    manifest = await (await fetch(new URL('assets/pages.json', location.href).href, { cache: 'no-cache' })).json();
  } catch (err) {
    return;
  }
  const pages = (manifest.pages || []).filter(p => p && p.url && p.date);
  if (!pages.length) return;

  // 日期倒序（同日保持清单原顺序），并为同日多页编号
  const sorted = pages.slice().sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  const perDate = {};
  sorted.forEach(p => { perDate[p.date] = (perDate[p.date] || 0) + 1; });
  const seq = {};
  const items = sorted.map(p => {
    seq[p.date] = (seq[p.date] || 0) + 1;
    return { date: p.date, url: p.url, order: seq[p.date] };
  });
  const label = it => (perDate[it.date] > 1 ? `${it.date} #${it.order}` : it.date);

  const norm = u => String(u).replace(/^\.\//, '');
  const fileRaw = location.pathname.split('/').pop();
  const file = fileRaw || 'index.html';
  const search = location.search || (file === 'progress.html' ? '?page=progress' : '');
  const here = file + search;
  const current = items.find(it => norm(it.url) === here);
  const latest = items[0];

  const style = document.createElement('style');
  style.textContent = `
  .site-nav { display: flex; align-items: center; justify-content: space-between; gap: 16px;
    flex-wrap: wrap; background: var(--card); border: 1px solid var(--line); border-radius: 4px;
    padding: 10px 18px; margin-bottom: 22px; }
  .site-nav .sn-brand b { font-size: 15px; font-weight: 600; letter-spacing: .01em; }
  .site-nav .sn-dd { position: relative; }
  .site-nav .sn-trigger {
    font-family: inherit; font-size: 13px; cursor: pointer; display: inline-flex; align-items: center; gap: 8px;
    padding: 7px 14px; border: 1px solid var(--line); border-radius: 3px; background: var(--card);
    color: var(--ink); font-variant-numeric: tabular-nums; }
  .site-nav .sn-trigger:hover { border-color: var(--accent-2); }
  .site-nav .sn-trigger:focus-visible { outline: none; border-color: var(--accent-2); }
  .site-nav .sn-caret { color: var(--ink-3); font-size: 10px; line-height: 1; }
  .site-nav .sn-menu {
    position: absolute; right: 0; top: calc(100% + 6px); min-width: 212px; max-height: 320px; overflow: auto;
    background: var(--card); border: 1px solid var(--line); border-radius: 4px;
    box-shadow: 0 8px 22px rgba(27, 36, 48, .10); padding: 6px; z-index: 60; display: none; }
  .site-nav .sn-dd.open .sn-menu { display: block; }
  .site-nav .sn-opt {
    display: flex; align-items: center; justify-content: space-between; gap: 10px;
    text-decoration: none; font-size: 12.5px; color: var(--ink-2);
    padding: 7px 10px; border-radius: 3px; font-variant-numeric: tabular-nums; }
  .site-nav .sn-opt:hover { background: var(--accent-soft); color: var(--accent); }
  .site-nav .sn-opt.is-current { background: var(--accent); color: #fff; font-weight: 600; }
  .site-nav .sn-opt.is-current:hover { background: var(--accent); color: #fff; }
  .site-nav .sn-new {
    font-style: normal; font-size: 10.5px; font-weight: 600; letter-spacing: .04em;
    color: var(--warn); background: var(--warn-soft); border: 1px solid #ecd9bc;
    padding: 1px 7px; border-radius: 2px; white-space: nowrap; }
  .site-nav .sn-opt.is-current .sn-new { color: var(--accent); background: #fff; border-color: #fff; }
  .date-badge {
    display: inline-block; font-family: "SF Mono", Menlo, monospace; font-size: 12px;
    color: var(--accent-2); background: var(--accent-soft); border-radius: 3px;
    padding: 2px 10px; margin-right: 12px; vertical-align: 4px; font-weight: 600;
  }
  .back-latest { font-size: 12px; font-weight: 400; margin-left: 12px; vertical-align: 3px;
    color: var(--accent-2); text-decoration: none; white-space: nowrap; }
  .back-latest:hover { text-decoration: underline; }`;
  document.head.appendChild(style);

  const optionHtml = it => {
    const cls = 'sn-opt' + (it === latest ? ' is-latest' : '') + (it === current ? ' is-current' : '');
    const badge = it === latest ? '<em class="sn-new">最新</em>' : '';
    return `<a class="${cls}" href="${it.url}"${it === current ? ' aria-current="page"' : ''}>
      <span>${label(it)}</span>${badge}</a>`;
  };

  const triggerLabel = current ? label(current) : (latest ? label(latest) : '选择日期');
  const triggerBadge = current && current === latest ? '<em class="sn-new">最新</em>' : '';

  const bar = document.createElement('nav');
  bar.className = 'site-nav';
  bar.innerHTML = `
    <div class="sn-brand"><b>代码驱动科普视频研究</b></div>
    <div class="sn-dd">
      <button type="button" class="sn-trigger" aria-haspopup="true" aria-expanded="false">
        <span>${triggerLabel}</span>${triggerBadge}<span class="sn-caret">▼</span>
      </button>
      <div class="sn-menu" role="menu">${items.map(optionHtml).join('')}</div>
    </div>`;
  host.replaceChildren(bar);

  const dd = bar.querySelector('.sn-dd');
  const trigger = bar.querySelector('.sn-trigger');
  const close = () => { dd.classList.remove('open'); trigger.setAttribute('aria-expanded', 'false'); };
  trigger.addEventListener('click', e => {
    e.stopPropagation();
    const open = dd.classList.toggle('open');
    trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  bar.querySelector('.sn-menu').addEventListener('click', e => e.stopPropagation());
  document.addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();
