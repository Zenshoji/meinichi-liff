(() => {
  const fromHP = new URLSearchParams(location.search).get('from') === 'hp';
  const back = document.querySelector('a.back-link');
  const bottom = document.querySelector('nav.temple-home');
  if (back && bottom) {
    const list = back.getAttribute('href') === '../';
    const learning = document.createElement('a');
    learning.href = '/zenshoji-site/learning.html';
    learning.textContent = '体験・学び一覧へ';
    bottom.prepend(learning);
    const top = bottom.cloneNode(true);
    top.setAttribute('aria-label', '禅昌寺のご案内（上部）');
    back.before(top);
    if (list && fromHP) back.remove();
    else if (list) back.textContent = '← 学びトップへ';
    else back.textContent = location.pathname.includes('/words/') ?
      '← ことば一覧へ' : '← お話一覧へ';
  }
  if (!fromHP) return;
  for (const link of document.querySelectorAll('main a[href]')) {
    const url = new URL(link.href);
    if (url.origin !== location.origin ||
        !/^\/meinichi-liff\/learning\/(articles|words)\//.test(url.pathname)) continue;
    url.searchParams.set('from', 'hp');
    link.href = url.href;
  }
})();
