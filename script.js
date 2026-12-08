(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');

  // Keep the active navigation item correct on every separate HTML page.
  if (nav) {
    const currentFile = window.location.pathname.split('/').pop() || 'index.html';
    nav.querySelectorAll('a[href]').forEach((link) => {
      const targetFile = link.getAttribute('href').split('/').pop();
      const isCurrent = targetFile === currentFile;
      link.classList.toggle('active', isCurrent);
      if (isCurrent) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  const closeMenu = () => {
    if (!menu || !nav) return;
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open menu');
    menu.textContent = '☰';
  };

  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menu.textContent = open ? '×' : '☰';
    });

    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

    document.addEventListener('click', (event) => {
      if (!nav.contains(event.target) && !menu.contains(event.target)) closeMenu();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeMenu();
        menu.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 650) closeMenu();
    });
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();


  // Contact form: prevent accidental empty submissions and give a clear submit state.
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      if (!contactForm.reportValidity()) {
        event.preventDefault();
        return;
      }
      const submitButton = contactForm.querySelector('.contact-submit');
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.querySelector('span').textContent = 'Sending...';
        submitButton.style.opacity = '0.75';
      }
    });
  }

})();