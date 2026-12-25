// Minimal enhancements: all navigation and publication links work without JavaScript.
const buttons = Array.from(document.querySelectorAll('[data-filter]'));
const cards = Array.from(document.querySelectorAll('[data-category]'));
buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    buttons.forEach((b) => { const active = b === button; b.classList.toggle('active', active); b.setAttribute('aria-pressed', String(active)); });
    cards.forEach((card) => { card.hidden = selected !== 'all' && card.dataset.category !== selected; });
  });
});
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
const printCv = document.querySelector('#print-cv');
if (printCv) printCv.addEventListener('click', () => window.print());
