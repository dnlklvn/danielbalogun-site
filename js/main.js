// ─── NAV: set active link based on current page ───
(function () {
  const links = document.querySelectorAll('.nav-links a');
  const path = window.location.pathname.replace(/\/$/, '') || '/index.html';
  links.forEach(a => {
    const href = a.getAttribute('href').replace(/\/$/, '');
    if (path.endsWith(href) || (href === 'index.html' && (path === '' || path === '/'))) {
      a.classList.add('active');
    }
  });
})();

// ─── MOBILE MENU ───
const ham = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
if (ham) {
  ham.addEventListener('click', () => {
    const open = navLinks.style.display === 'flex';
    navLinks.style.display = open ? 'none' : 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '68px';
    navLinks.style.left = '0'; navLinks.style.right = '0';
    navLinks.style.background = '#fff';
    navLinks.style.padding = '20px 32px';
    navLinks.style.borderBottom = '1px solid #E2E8F0';
    navLinks.style.gap = '20px';
  });
}

// ─── CONTENT LOADER ─── 
// Loads .md files from /content/ and renders them as cards
// For a real site this would be built by a static site generator.
// On Netlify with Netlify CMS, use a SSG like Hugo or Eleventy.
// For now: articles and videos pages manually showcase content.

// Simple markdown → HTML (titles, paragraphs, bold)
function simpleMd(md) {
  return md
    .replace(/^### (.+)/gm, '<h3>$1</h3>')
    .replace(/^## (.+)/gm, '<h2>$1</h2>')
    .replace(/^# (.+)/gm, '<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/^(?!<[h|p])/gm, '<p>')
    + '</p>';
}
