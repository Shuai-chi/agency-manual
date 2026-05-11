/* ============================================================
   AI 多角色協作工具使用手冊 — JavaScript
   ============================================================ */

function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  sidebar.classList.toggle('open');
}

function closeSidebarIfMobile() {
  if (window.innerWidth <= 600) {
    document.getElementById('sidebar').classList.remove('open');
  }
}

// Close sidebar when clicking outside (mobile)
document.addEventListener('click', function (e) {
  const sidebar = document.getElementById('sidebar');
  const toggle = document.querySelector('.sidebar-toggle');
  if (
    window.innerWidth <= 600 &&
    sidebar.classList.contains('open') &&
    !sidebar.contains(e.target) &&
    !toggle.contains(e.target)
  ) {
    sidebar.classList.remove('open');
  }
});

// Active chapter highlighting on scroll
const chapters = document.querySelectorAll('.chapter, .cover-page');
const tocLinks = document.querySelectorAll('.toc-chapter-title');

function updateActiveChapter() {
  let current = '';
  const scrollY = window.scrollY + 100;

  chapters.forEach(chapter => {
    if (scrollY >= chapter.offsetTop) {
      current = chapter.id;
    }
  });

  tocLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveChapter, { passive: true });
updateActiveChapter();