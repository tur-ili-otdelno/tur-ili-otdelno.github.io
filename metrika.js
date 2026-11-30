'use strict';
(() => {
  if (location.hostname !== 'tur-ili-otdelno.github.io') return;
  const params = new URLSearchParams(location.search);
  const optOut = params.get('analytics') === 'off';
  try {
    if (optOut) localStorage.setItem('travel-omit-analytics','1');
    if (localStorage.getItem('travel-omit-analytics') === '1') return;
  } catch { /* Some private browsers disable storage. */ }
  if (optOut || params.get('utm_medium') === 'test') return;
  const button = document.getElementById('compare-in-bot');
  const hasCampaign = [...params.keys()].some(key => key.startsWith('utm_') ||
    ['gclid','gbraid','wbraid','yclid'].includes(key));
  if (document.referrer && !hasCampaign) {
    const host = new URL(document.referrer).hostname.replace(/^www\./,'');
    const google = /^google\.(com|[a-z]{2}|co\.[a-z]{2}|com\.[a-z]{2})$/.test(host);
    const yandex = /^(ya\.ru|yandex\.(ru|com|by|kz|uz|com\.tr))$/.test(host);
    if (google || yandex) {
      const link = new URL(button.href);
      link.searchParams.set('start', google ? 'src_sharm_google' : 'src_sharm_yandex');
      button.href = link.href;
    }
  }
  const counter = 114714393;
  window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments); };
  window.ym.l = Date.now();
  window.ym(counter, 'init', { webvisor: false, clickmap: false, trackLinks: false, accurateTrackBounce: true, params: { surface: 'sharm_article' } });
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://mc.yandex.ru/metrika/tag.js?id=' + counter;
  document.head.append(script);
  const recordClick = () => window.ym(counter, 'reachGoal', 'sharm_bot_click');
  button.addEventListener('click', recordClick);
  button.addEventListener('auxclick', event => { if (event.button === 1) recordClick(); });
})();
