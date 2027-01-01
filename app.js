if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js');
}

const page = location.pathname.split('/').pop();

const subjects = {
  'english9.html': ['english9.html', 'English 9'],
  'urdu9.html': ['urdu9.html', 'Urdu 9'],
  'math9.html': ['math9.html', 'Math 9'],
  'physics9.html': ['physics9.html', 'Physics 9'],
  'chemistry9.html': ['chemistry9.html', 'Chemistry 9'],
  'biology9.html': ['biology9.html', 'Biology 9'],
  'computer9.html': ['computer9.html', 'Computer 9'],
  'islamiyat9.html': ['islamiyat9.html', 'Islamiyat 9'],
  'quran9.html': ['quran9.html', 'Quran 9'],
};

let subjectLink = 'class9.html';
let subjectName = 'Class 9';

if (subjects[page]) {
  subjectLink = subjects[page][0];
  subjectName = subjects[page][1];
}

document.body.insertAdjacentHTML('beforeend', `
<nav class="bottomnav">
  <a href="index.html">🏠<br>Home</a>
  <a href="${subjectLink}">📚<br>${subjectName}</a>
  <a href="class9.html">🎓<br>Classes</a>
</nav>`);
// Highlight bottom navigation current page
document.querySelectorAll('.bottomnav a').forEach(function(link) {
  if (link.getAttribute('href') === page) {
    link.classList.add('selected-link');
  }
});

// Remember last clicked button on each page
const savedLink = localStorage.getItem('selected_' + page);

document.querySelectorAll('a').forEach(function(link) {
  const href = link.getAttribute('href');

  if (href && href === savedLink && !link.closest('.bottomnav')) {
    link.classList.add('selected-link');
  }

  link.addEventListener('click', function() {
    localStorage.setItem('selected_' + page, href);
  });
});
// Highlight selected medium button
const currentMedium = localStorage.getItem('medium') || 'en';

document.querySelectorAll('button[onclick*="setMedium"]').forEach(function(btn) {
  if (btn.getAttribute('onclick').includes("'" + currentMedium + "'")) {
    btn.classList.add('active-medium');
  }
});
// Subject pages se exercise/mcqs/lesson par subject bhejna
(function(){
  const page = location.pathname.split('/').pop().replace('.html','');
  if(!/(9|10|11|12)$/.test(page)) return;
  document.querySelectorAll('a[href*="exercise.html"],a[href*="mcqs.html"],a[href*="lesson.html"]').forEach(a=>{
    const u = new URL(a.getAttribute('href'), location.href);
    u.searchParams.set('subject', page);
    a.href = u.pathname.split('/').pop() + '?' + u.searchParams.toString();
  });
})();
// Urdu ke darmiyan English alfaaz ki tartib theek rakhna
(function(){
  const urduChar = /[\u0600-\u06FF]/;
  const latinRun = /[A-Za-z][A-Za-z0-9+#.\-]*(?: [A-Za-z][A-Za-z0-9+#.\-]*)*/g;
  document.querySelectorAll('h1,h2,h3,h4,p,li,a,span,button,td').forEach(el=>{
    if(el.children.length) return;
    if(!urduChar.test(el.textContent)) return;
    el.setAttribute('dir','rtl');
    el.innerHTML = el.textContent.replace(latinRun, m => '<bdi>' + m + '</bdi>');
  });
})();
