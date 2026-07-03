// ===== Mobile Nav Toggle =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ===== Menu Tab Filtering =====
const tabs = document.querySelectorAll('.menu-tab');
const cards = document.querySelectorAll('.menu-card');

function filterMenu(category) {
  cards.forEach(card => {
    card.classList.toggle('show', card.dataset.cat === category);
  });
}

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    filterMenu(tab.dataset.cat);
  });
});

// Initialize with first category shown
filterMenu('coffee');

// ===== Reservation Form =====
const form = document.getElementById('reserveForm');
const status = document.getElementById('formStatus');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  if (!form.checkValidity()) {
    status.textContent = 'Please fill in all required fields.';
    status.style.color = '#B4472C';
    form.reportValidity();
    return;
  }

  const data = Object.fromEntries(new FormData(form).entries());

  // Simulated submission — replace with real endpoint (e.g. Formspree, EmailJS, or your backend)
  console.log('Reservation request:', data);

  status.style.color = '#5A7A4C';
  status.textContent = `Thanks, ${data.name.split(' ')[0]}! We've noted your request for ${data.party} on ${data.date} at ${data.time}. We'll confirm by email shortly.`;
  form.reset();
});

// ===== Scroll-based nav shadow (subtle polish) =====
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    nav.style.boxShadow = '0 4px 16px rgba(46,31,20,0.08)';
  } else {
    nav.style.boxShadow = 'none';
  }
});
