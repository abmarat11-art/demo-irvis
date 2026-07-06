// Mobile menu toggle
document.querySelector('.nav__burger')?.addEventListener('click', () => {
  const links = document.querySelector('.nav__links');
  if (!links) return;
  const open = links.style.display === 'flex';
  links.style.display = open ? 'none' : 'flex';
  links.style.position = 'absolute';
  links.style.flexDirection = 'column';
  links.style.top = '68px';
  links.style.left = '0';
  links.style.right = '0';
  links.style.background = '#fff';
  links.style.padding = '12px 24px';
  links.style.boxShadow = '0 12px 24px rgba(20,30,45,.12)';
});

// Simple КП request stub
document.querySelectorAll('a[href="#contacts"]').forEach(a => {
  // let anchor scroll naturally; no-op placeholder for future form
});
