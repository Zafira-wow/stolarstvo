document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  const page = document.body.dataset.page;
  if (page) document.querySelectorAll('[data-nav]').forEach(link => {
    if (link.dataset.nav === page) link.classList.add('active');
  });

  const form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', async event => {
      event.preventDefault();
      const message = form.querySelector('.form-message');
      message.className = 'form-message';
      message.textContent = 'Odosielam správu…';
      try {
        const response = await fetch(form.action, {method:'POST', body:new FormData(form)});
        const result = await response.json();
        message.className = `form-message ${result.success ? 'success' : 'error'}`;
        message.textContent = result.message;
        if (result.success) form.reset();
      } catch {
        message.className = 'form-message error';
        message.textContent = 'Správu sa nepodarilo odoslať. Skúste to prosím znova.';
      }
    });
  }
});
