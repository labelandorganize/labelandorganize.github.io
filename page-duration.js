(() => {
  'use strict';
  if (new URLSearchParams(location.search).get('qa') === '1' || document.visibilityState !== 'visible') return;
  const path = location.pathname === '/index.html' ? '/' : location.pathname;
  if (path !== '/' && !/^\/[a-z0-9-]{1,65}\.html$/.test(path)) return;
  const start = performance.now();
  const bounds = [5, 10, 20, 40, 60, 90, 120, 180, 300, 600];
  let finished = false;
  function finish() {
    if (finished) return;
    finished = true;
    const seconds = (performance.now() - start) / 1000;
    if (seconds < 1 || seconds >= 600) return;
    const bucket = bounds.findIndex(upper => seconds < upper);
    fetch('https://free-label-counts.label-and-organize.workers.dev/time/' + bucket + path,
      {method: 'POST', credentials: 'omit', keepalive: true, referrerPolicy: 'no-referrer'}).catch(() => {});
  }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') finish();
  });
  window.addEventListener('pagehide', finish, {once: true});
})();
