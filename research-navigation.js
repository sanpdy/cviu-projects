const menuButton = document.querySelector('.navbar-burger');
const researchMenu = document.getElementById('research-menu');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.classList.toggle('is-active', isOpen);
  researchMenu.classList.toggle('is-active', isOpen);
});
