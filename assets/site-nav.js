/* 全站统一顶部导航：brand + 最新进展直达 + 历史进展下拉。
   页面清单来自 assets/pages.json（由 scripts/sync_qwen_data.py 按更新时间倒序生成）。 */
(async function () {
  const host = document.getElementById('site-nav');
  if (!host) return;
  let manifest;
  try {
    manifest = await (await fetch(new URL('assets/pages.json', location.href).href)).json();
  } catch (err) {
    return;
  }
  const pages = manifest.pages; // 已按更新时间由新到旧倒序
  if (!pages || !pages.length) return;
  const latest = pages[0];

  const file = location.pathname.split('/').pop();
  const here = file + location.search;
  const norm = u => u.replace(/^\.\//, '');
  const onLatest = here === norm(latest.url) || (file === '' && norm(latest.url).split('?')[0] === 'index.html');

  const style = document.createElement('style');
  style.textContent = `
  .site-nav { display: flex; align-items: center; gap: 16px; flex-wrap: wrap;
    background: var(--card); border: 1px solid var(--line); border-radius: 4px;
    padding: 10px 18px; margin-bottom: 22px; }
  .site-nav .sn-brand { display: flex; flex-direction: column; min-width: 200px; }
  .site-nav .sn-brand b { font-size: 15px; font-weight: 600; }
  .site-nav .sn-brand small { font-size: 11.5px; color: var(--ink-3); }
  .site-nav .sn-latest {
    font-family: inherit; font-size: 13px; cursor: pointer; text-decoration: none;
    padding: 7px 18px; border-radius: 3px; border: 1px solid var(--line);
    background: var(--card); color: var(--ink-2); white-space: nowrap;
  }
  .site-nav .sn-latest:hover { border-color: var(--accent-2); color: var(--accent); }
  .site-nav .sn-latest.active { background: var(--accent); color: #fff; border-color: var(--accent); font-weight: 600; }
  .site-nav .sn-latest.active b { color: #fff; }
  .site-nav .sn-right { margin-left: auto; display: flex; align-items: center; gap: 8px; }
  .site-nav .sn-label { font-size: 11px; letter-spacing: .1em; color: var(--ink-3); }
  .site-nav select {
    font-family: inherit; font-size: 12.5px; color: var(--ink-2);
    border: 1px solid var(--line); border-radius: 3px; background: var(--card);
    padding: 6px 10px; max-width: 340px; cursor: pointer;
  }
  .site-nav select:focus { outline: none; border-color: var(--accent-2); }
  .date-badge {
    display: inline-block; font-family: "SF Mono", Menlo, monospace; font-size: 12px;
    color: var(--accent-2); background: var(--accent-soft); border-radius: 3px;
    padding: 2px 10px; margin-right: 12px; vertical-align: 4px; font-weight: 600;
  }
  .back-latest { font-size: 12px; font-weight: 400; margin-left: 12px; vertical-align: 3px;
    color: var(--accent-2); text-decoration: none; white-space: nowrap; }
  .back-latest:hover { text-decoration: underline; }
  @media (max-width: 1040px) { .site-nav .sn-right { margin-left: 0; } }`;
  document.head.appendChild(style);

  const bar = document.createElement('nav');
  bar.className = 'site-nav';
  const options = pages.slice(1).map(p =>
    `<option value="${p.url}"${norm(p.url) === here ? ' selected' : ''}>${p.date} ${p.title}</option>`).join('');
  bar.innerHTML = `
    <div class="sn-brand"><b>代码驱动科普视频研究</b><small>最新更新 ${latest.date}</small></div>
    <a class="sn-latest${onLatest ? ' active' : ''}" href="${latest.url}"><b>${latest.date}</b> · ${latest.title}</a>
    <div class="sn-right"><span class="sn-label">历史进展</span>
      <select aria-label="历史进展页面选择"><option value="" disabled${onLatest ? ' selected' : ''}>按更新时间倒序选择往期页面</option>${options}</select>
    </div>`;
  host.replaceChildren(bar);
  bar.querySelector('select').addEventListener('change', function () {
    if (this.value) location.href = this.value;
  });
})();
