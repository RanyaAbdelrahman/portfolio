window.addEventListener('load', () => {
  document.querySelectorAll('.section').forEach(sec => sec.classList.add('show'));

  // ✨ تشغيل تأثير الكتابة على الهيدر الرئيسي
  const typeTarget = document.querySelector('h2');
  if (typeTarget) {
    typeTarget.classList.add('typewriter');
  }
});

const sections = document.querySelectorAll('.section');

// Show sections on page load if already in view
sections.forEach(sec => {
  const top = sec.getBoundingClientRect().top;
  if (top < window.innerHeight) {
    sec.classList.add('show');
    const elements = sec.querySelectorAll('h2, p, li');
    elements.forEach((el, index) => {
      el.style.transitionDelay = `${index * 0.2}s`;
    });
  }
});

// Show sections on scroll
window.addEventListener('scroll', () => {
  const trigger = window.innerHeight * 0.8;

  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if (top < trigger && !sec.classList.contains('show')) {
      sec.classList.add('show');
      const elements = sec.querySelectorAll('h2, p, li');
      elements.forEach((el, index) => {
        el.style.transitionDelay = `${index * 0.2}s`;
      });
    }
  });
});

// Smooth page transition between sections
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', e => {
    if (link.classList.contains('external-link')) return;

    e.preventDefault();
    const targetId = link.getAttribute('href');

    document.body.classList.add('fade-out');

    setTimeout(() => {
      document.querySelector(targetId).scrollIntoView({ behavior: 'smooth' });

      setTimeout(() => {
        document.body.classList.remove('fade-out');
        document.body.classList.add('fade-in');
        setTimeout(() => document.body.classList.remove('fade-in'), 600);
      }, 500);

    }, 300);
  });
});
// زر الهمبرجر
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});
