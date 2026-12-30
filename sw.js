const CACHE = 'kanzulilm-v2';
const FILES = [
  'index.html',
  'english9.html',
  'lesson.html',
  'exercise.html',
  'mcqs.html',
  'data/english9.js',
  'manifest.json',
  'logo.png',
  'icon-192.png',
  'icon-512.png'
];
self.addEventListener('fetch', e => {
  e.respondWith(
    fetch(e.request)
      .then(r => {
        const copy = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return r;
      })
      .catch(() => caches.match(e.request))
  );
});