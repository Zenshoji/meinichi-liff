(() => {
  const fromHP = new URLSearchParams(location.search).get('from') === 'hp';
  const back = document.querySelector('a.back-link');
  if (back && back.getAttribute('href') === '../') {
    if (fromHP) {
      back.href = '/zenshoji-site/learning.html';
      back.textContent = '← 体験・学びへ戻る';
    } else {
      back.textContent = '← 学びトップへ';
    }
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
