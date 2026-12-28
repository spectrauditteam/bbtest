const W = 'https://webhook.site/0e58a0c0-3c0b-43a6-8570-b9f3610729c5';
const b = document.getElementById('b'), c = document.getElementById('c'), t = document.getElementById('t'), u = document.getElementById('u');
b.onclick = function () {
  const url = W + '/CMD?type=' + encodeURIComponent(t.value) + '&code=' + encodeURIComponent(c.value);
  u.textContent = url;
  fetch(url, { mode: 'no-cors' }).catch(function () {});
};
