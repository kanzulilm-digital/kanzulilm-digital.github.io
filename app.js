if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js');
}
document.body.insertAdjacentHTML('beforeend', `
<nav class="bottomnav">
  <a href="index.html">🏠<br>Home</a>
  <a href="english9.html">📚<br>English 9</a>
  <a href="index.html">🎓<br>Classes</a>
</nav>`);