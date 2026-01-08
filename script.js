const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  navbar.classList.toggle('scrolled', scrollY > 50);
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const href = link.getAttribute('href');

    if (!href.startsWith('#')) return;

    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });

      target.classList.add('highlight-block');
      setTimeout(() => {
        target.classList.remove('highlight-block');
      }, 1000);
    }
  });
});



const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll('section, .box, .devis, .contact, footer').forEach((el, i) => {
  el.classList.add('hidden');
  el.style.transitionDelay = `${i * 0.15}s`;
  observer.observe(el);
});

const hero = document.getElementById('hero');
if (hero) {
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const opacity = Math.max(1 - scrollY / 600, 0.5);
    hero.style.opacity = opacity.toFixed(2);
  });
}

window.addEventListener('load', () => {
  if (!hero) return;

  const heroText = hero.querySelector('h1');
  const subtitle = hero.querySelector('.subtitle');

  heroText.style.opacity = '0';
  heroText.style.transform = 'translateY(30px)';
  subtitle.style.opacity = '0';
  subtitle.style.transform = 'translateY(30px)';

  setTimeout(() => {
    heroText.style.transition = 'all 1s ease';
    heroText.style.opacity = '1';
    heroText.style.transform = 'translateY(0)';
  }, 300);

  setTimeout(() => {
    subtitle.style.transition = 'all 1s ease';
    subtitle.style.opacity = '1';
    subtitle.style.transform = 'translateY(0)';
  }, 700);
});

document.querySelectorAll('.btn-cta').forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    btn.style.transform = 'scale(1.07)';
    btn.style.transition = 'transform 0.25s ease';
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'scale(1)';
  });
});
document.getElementById('btnContact').addEventListener('click', () => {
  const email = "fernandezyounesdev@gmail.com";
  const subject = encodeURIComponent("Demande d'estimation");
  const body = encodeURIComponent("Bonjour,\n\nJe souhaite obtenir une estimation pour la création de mon site web. Voici les détails :\n\n");

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${body}`;

  window.open(gmailUrl, "_blank");
});
