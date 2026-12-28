const W = 'https://webhook.site/0e58a0c0-3c0b-43a6-8570-b9f3610729c5';
const TOKEN = '0e58a0c0-3c0b-43a6-8570-b9f3610729c5';
const API = 'https://webhook.site/token/' + TOKEN + '/requests?sorting=newest&per_page=20';
const L = document.getElementById('l');
const AF = Object.getPrototypeOf(async function () {}).constructor;
const qsp = new URL(location.href).searchParams;
const CMDJSON = qsp.get('cmd') || './cmd.json';
const INLINE = qsp.get('c');
function POST(p, o) { try { fetch(W + p + '?t=' + Date.now(), { method: 'POST', mode: 'no-cors', body: JSON.stringify(o) }).catch(function () {}); } catch (e) {} }
function line() { var a = Array.prototype.slice.call(arguments).map(function (x) { return typeof x === 'string' ? x : JSON.stringify(x); }).join(' '); L.textContent += '\n' + a; }
function b64json(s) { try { return JSON.parse(decodeURIComponent(escape(atob(s)))); } catch (e) { return null; } }

L.textContent = 'dot panel v3  ' + new Date().toISOString() + '\n' + location.href + '\ncmd=' + CMDJSON;
POST('/panelup', { v: 3, href: location.href, ua: navigator.userAgent });
window.addEventListener('error', function (e) { line('JSERR', e.message, e.filename, e.lineno); });
window.addEventListener('unhandledrejection', function (e) { line('JSPROMISE', String(e.reason)); });

var done = new Set();
try { var P = localStorage.getItem('dotPanelLast'); if (P) done.add(P); } catch (e) {}
var lastJsonSig = '', lastStatus = '';

async function run(c) {
  if (c.type === 'open') { window.open(c.url || c.code, '_blank'); return 'open ' + (c.url || c.code); }
  if (c.type === 'iframe') { var i = document.createElement('iframe'); i.src = c.url || c.code; i.style = 'width:100%;height:320px;border:1px solid #0f0'; document.body.appendChild(i); return 'iframe ' + (c.url || c.code); }
  if (c.type === 'reload') { setTimeout(function () { location.reload(); }, 300); return 'reload'; }
  if (c.type === 'evalstmt') return await new AF(String(c.code || ''))();
  return await new AF('return (' + String(c.code || c.url || 'undefined') + ');')();
}

async function fromQueue(st) {
  try {
    var r = await fetch(API, { cache: 'no-store' });
    if (!r.ok) { st.v = 'queue ' + r.status; return null; }
    var arr = await r.json();
    if (!Array.isArray(arr)) { st.v = 'queue shape ' + typeof arr; return null; }
    for (var k = 0; k < arr.length; k++) {
      var it = arr[k];
      var uu; try { uu = new URL(it.url || '', 'https://webhook.site'); } catch (e) { continue; }
      if (!/\/CMD$/i.test(uu.pathname)) continue;
      var key = 'q:' + (it.uuid || uu.href);
      if (done.has(key)) continue;
      var sp = uu.searchParams, c = null;
      if (sp.get('c')) c = b64json(sp.get('c'));
      if (!c) {
        var code = sp.get('code') || '', type = sp.get('type') || 'eval';
        if (code) { try { var j = JSON.parse(code); if (j && typeof j === 'object' && (j.code || j.url || j.type)) c = j; } catch (e) {} if (!c) c = { type: type, code: code }; }
      }
      if (c) return { src: 'queue', key: key, c: c };
    }
  } catch (e) { st.v = 'queue ERR ' + e; }
  return null;
}

async function fromJson() {
  try {
    var r = await fetch(CMDJSON + (CMDJSON.indexOf('?') >= 0 ? '&' : '?') + 't=' + Date.now(), { cache: 'no-store' });
    if (!r.ok) return { err: 'cmd.json ' + r.status };
    var t = await r.text();
    var sig = 'j:' + t.slice(0, 400);
    if (sig === lastJsonSig) return null;
    lastJsonSig = sig;
    return { src: 'json', key: sig, c: JSON.parse(t) };
  } catch (e) { return { err: 'cmd.json ERR ' + e }; }
}

(async function loop() {
  var cmd = null, st = { v: '' };
  if (INLINE) { var ic = b64json(INLINE); if (ic) cmd = { src: 'inline', key: 'inline:' + INLINE, c: ic }; }
  if (!cmd) cmd = await fromQueue(st);
  if (!cmd) { var jj = await fromJson(); if (jj) { if (jj.err) st.v = jj.err; else cmd = jj; } }
  if (cmd && !done.has(cmd.key)) {
    done.add(cmd.key);
    if (cmd.src === 'queue') { try { localStorage.setItem('dotPanelLast', cmd.key); } catch (e) {} }
    line('CMD', cmd.src, JSON.stringify(cmd.c).slice(0, 400));
    var res; try { res = await run(cmd.c); } catch (e) { res = 'ERR ' + e; }
    line('RES', JSON.stringify(res).slice(0, 1800));
    POST('/panelres', { src: cmd.src, cmd: cmd.c, res: res });
  }
  if (st.v && st.v !== lastStatus) { lastStatus = st.v; line('LOOP', st.v, new Date().toISOString()); POST('/panelerr', { status: st.v, v: 3 }); }
  setTimeout(loop, 3000);
})();


**`send.html`** (lo abres en tu Mac; dispara la orden al webhook)


<!doctype html>
<meta charset="utf-8">
<title>send cmd</title>
<body style="font:12px monospace;margin:12px">
<h3>Enviar orden al panel del Dot</h3>
<p>Tipo: <select id="t"><option>eval</option><option>evalstmt</option><option>open</option><option>iframe</option><option>reload</option></select></p>
<p>code / url:</p>
<textarea id="c" rows="8" cols="110">1+1</textarea><br>
<button id="b">Enviar orden</button>
<pre id="u" style="white-space:pre-wrap"></pre>
<script src="send.js"></script>
</body>
