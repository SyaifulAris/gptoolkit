// Replaces print windows and browser dialogs, which the viewer blocks, with in-page ones.
{
  const nativePrint = window.print.bind(window);
  let timer, last = '', at = 0;
  const toast = m => {
    let t = document.getElementById('gptoast');
    if (!t) { t = document.createElement('div'); t.id = 'gptoast'; t.setAttribute('role', 'status'); document.body.append(t); }
    t.textContent = m; t.hidden = false; clearTimeout(timer); timer = setTimeout(() => t.remove(), 5000);
  };
  const show = html => {
    document.getElementById('gprep')?.remove();
    const doc = new DOMParser().parseFromString(html, 'text/html');
    doc.querySelectorAll('script,button,img').forEach(e => e.remove());
    const box = document.createElement('div'), nav = document.createElement('nav'), host = document.createElement('div');
    box.id = 'gprep';
    const btn = (l, f) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = l; b.onclick = f; nav.append(b); };
    host.attachShadow({ mode: 'open' }).innerHTML = [...doc.querySelectorAll('style')].map(s => s.outerHTML).join('') + doc.body.innerHTML;
    const text = () => { const d = document.createElement('div'); d.innerHTML = doc.body.innerHTML.replace(/<style[\s\S]*?<\/style>/g, ''); d.style.cssText = 'position:absolute;left:-9999px;width:800px'; box.append(d); const t = d.innerText.replace(/\n{3,}/g, '\n\n').trim(); d.remove(); return t; };
    btn('Copy report', async () => { try { await navigator.clipboard.writeText(text()); toast('Report copied. Paste it into your notes.'); } catch { toast('Copy was blocked. Select the text and copy it.'); } });
    btn('Print / PDF', () => nativePrint());
    btn('Close', () => box.remove());
    box.append(nav, host); document.body.append(box);
  };
  window.alert = toast;
  window.confirm = m => { const n = Date.now(); if (m === last && n - at < 6000) { last = ''; return true; } last = m; at = n; toast(m + ' Tap again to confirm.'); return false; };
  window.open = () => { let h = ''; return { document: { write(x) { h += x; }, close() { show(h); } }, focus() {}, print() {} }; };
  window.print = () => { const r = document.querySelector('#resultPanel,#reportPanel,#resultsPanel,#resultSection'); if (r) { const c = r.cloneNode(true); c.style.display = 'block'; show([...document.querySelectorAll('style')].map(s => s.outerHTML).join('') + c.outerHTML.replace(/<head/g, '')); } };
  addEventListener('load', () => document.querySelectorAll('button').forEach(b => { if (/print/i.test(b.textContent)) b.textContent = 'View report'; }));
}
