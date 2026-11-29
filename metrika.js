'use strict';
(() => {
  if (location.hostname !== 'tur-ili-otdelno.github.io') return;
  const counter = 114714393;
  window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments); };
  window.ym.l = Date.now();
  window.ym(counter, 'init', { webvisor: false, clickmap: false, trackLinks: false, accurateTrackBounce: true, params: { surface: 'sharm_article' } });
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://mc.yandex.ru/metrika/tag.js?id=' + counter;
  document.head.append(script);
  const button = document.getElementById('compare-in-bot');
  const recordClick = () => window.ym(counter, 'reachGoal', 'sharm_bot_click');
  button.addEventListener('click', recordClick);
  button.addEventListener('auxclick', event => { if (event.button === 1) recordClick(); });
})();
