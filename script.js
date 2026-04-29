const navLinks = document.querySelectorAll('a[href^="#"]');
const header = document.querySelector('.header');
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');

navLinks.forEach(link => {
  link.addEventListener('click', event => {
    const targetId = link.getAttribute('href');
    if (targetId.startsWith('#') && targetId.length > 1) {
      event.preventDefault();
      const target = document.querySelector(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const destination = form.elements.destination.value.trim();
    const dates = form.elements.dates.value.trim();

    if (!name || !email || !destination || !dates) {
      status.textContent = 'Please complete all required fields before sending.';
      status.style.color = '#c0392b';
      return;
    }

    status.textContent = `Thanks ${name}! Your inquiry has been sent. We will contact you shortly.`;
    status.style.color = '#1b7a3f';
    form.reset();
  });
}
