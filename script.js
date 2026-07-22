const sections = [...document.querySelectorAll('.section')];
const navItems = [...document.querySelectorAll('.nav-item')];
const currentName = document.getElementById('currentSectionName');
const sidebar = document.getElementById('sidebar');
const backdrop = document.getElementById('backdrop');

function showSection(id, updateHash = true) {
  const target = document.getElementById(id) || document.getElementById('overview');
  sections.forEach(s => s.classList.toggle('active', s === target));
  navItems.forEach(n => n.classList.toggle('active', n.dataset.section === target.id));
  currentName.textContent = target.dataset.title || 'Огляд';
  document.title = `${target.dataset.title || 'Огляд'} — Chair Brand Platform`;
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (updateHash) history.replaceState(null, '', `#${target.id}`);
  sidebar.classList.remove('open');
  backdrop.classList.remove('show');
}

navItems.forEach(item => item.addEventListener('click', () => showSection(item.dataset.section)));
document.querySelectorAll('[data-go]').forEach(btn => btn.addEventListener('click', () => showSection(btn.dataset.go)));

const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', e => {
  const q = e.target.value.trim().toLowerCase();
  navItems.forEach(item => {
    item.hidden = q && !item.textContent.toLowerCase().includes(q);
  });
});

document.getElementById('menuButton').addEventListener('click', () => {
  sidebar.classList.add('open');
  backdrop.classList.add('show');
});
backdrop.addEventListener('click', () => {
  sidebar.classList.remove('open');
  backdrop.classList.remove('show');
});

window.addEventListener('hashchange', () => showSection(location.hash.slice(1), false));
showSection(location.hash.slice(1) || 'overview', false);
