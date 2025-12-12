// Minimal interactive behaviours: mobile menu toggle + contact form stub
document.addEventListener('DOMContentLoaded', function () {
  // mobile burger
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.main-nav');
  burger && burger.addEventListener('click', function () {
    const expanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', String(!expanded));
    if (nav.style.display === 'flex') {
      nav.style.display = '';
    } else {
      nav.style.display = 'flex';
      nav.style.flexDirection = 'column';
      nav.style.gap = '12px';
      nav.style.position = 'absolute';
      nav.style.right = '20px';
      nav.style.top = '68px';
      nav.style.background = 'white';
      nav.style.padding = '12px';
      nav.style.borderRadius = '8px';
      nav.style.boxShadow = '0 8px 20px rgba(16,24,40,0.08)';
    }
  });

  // year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // contact form simple handler
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      // basic validation already via required attributes
      alert('Merci — votre message a été envoyé (simulation). Remplacez ce script par un appel API réel.');
      form.reset();
    });
  }
});
