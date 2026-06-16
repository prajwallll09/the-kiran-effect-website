document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('bookingForm');
  const contactForm = document.getElementById('contactForm');
  const bookingMessage = document.getElementById('bookingMessage');
  const contactStatus = document.getElementById('contactStatus');
  const menuBtn = document.querySelector('.menu-btn');
  const navbar = document.querySelector('.navbar');
  const scrollTop = document.querySelector('.scroll-top');
  const faqItems = document.querySelectorAll('.faq-item');

  // Accessible menu toggle (guarded)
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      if (navbar) navbar.classList.toggle('active');
      const icon = menuBtn.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-xmark');
      }
    });

    document.querySelectorAll('.navbar a').forEach((link) => {
      link.addEventListener('click', () => {
        if (navbar) navbar.classList.remove('active');
        menuBtn.setAttribute('aria-expanded', 'false');
        const icon = menuBtn.querySelector('i');
        if (icon) {
          icon.classList.add('fa-bars');
          icon.classList.remove('fa-xmark');
        }
      });
    });
  }
  // Theme toggle
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  function applyTheme(t){
    if(t === 'light'){
      document.documentElement.classList.add('theme-light');
      if(themeIcon){ themeIcon.classList.remove('fa-moon'); themeIcon.classList.add('fa-sun'); }
    } else {
      document.documentElement.classList.remove('theme-light');
      if(themeIcon){ themeIcon.classList.remove('fa-sun'); themeIcon.classList.add('fa-moon'); }
    }
  }
  let savedTheme = localStorage.getItem('site-theme') || 'dark';
  applyTheme(savedTheme);
  if(themeToggle){
    themeToggle.addEventListener('click', () => {
      const next = document.documentElement.classList.contains('theme-light') ? 'dark' : 'light';
      localStorage.setItem('site-theme', next);
      applyTheme(next);
    });
  }

  // Basic validation helpers
  const isValidPhone = (v) => /^(?:\+91|0)?[6-9]\d{9}$/.test(v.replace(/\s+/g, ''));
  const todayISO = new Date().toISOString().split('T')[0];

  if (form) {
    form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('bookingName').value.trim();
    const phone = document.getElementById('bookingPhone').value.trim();
    const address = document.getElementById('bookingAddress').value.trim();
    const date = document.getElementById('bookingDate').value;
    const time = document.getElementById('bookingTime').value;
    const service = document.getElementById('bookingService').value.trim();

    let errs = [];
    if (name.length < 2) errs.push('Enter a valid name');
    if (!isValidPhone(phone)) errs.push('Enter a valid 10-digit mobile number');
    if (!address) errs.push('Please provide an address');
    if (!date || date < todayISO) errs.push('Choose a valid date');
    if (!time) errs.push('Choose a time');
    if (!service) errs.push('Select a service');

    if (errs.length) {
      bookingMessage.textContent = errs[0];
      bookingMessage.style.color = '#ffb3a7';
      return;
    }

    bookingMessage.textContent = 'Opening WhatsApp…';
    bookingMessage.style.color = '#e1b844';

    const message = `Hello Kiran Madam,\nName: ${name}\nPhone: ${phone}\nAddress: ${address}\nDate: ${date}\nTime: ${time}\nService: ${service}`;
    const whatsappUrl = `https://wa.me/919764610011?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    // simple analytics log
    console.log('booking_sent', { name, phone, date, time, service });
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const message = document.getElementById('contactMessage').value.trim();

    if (!name || !email || !message) {
      alert('Please complete the contact form before sending.');
      return;
    }

    // Fallback to mailto but show friendly message
    if (contactStatus) contactStatus.textContent = 'Preparing email…';
    setTimeout(() => {
      const body = 'Name: ' + name + '\nEmail: ' + email + '\nMessage: ' + message;
      const mailto = 'mailto:thekiraneffect@example.com?subject=' + encodeURIComponent('Website Contact Request') + '&body=' + encodeURIComponent(body);
      window.location.href = mailto;
    }, 400);
    });
  }

  // scroll top visibility
  if (scrollTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        scrollTop.classList.add('visible');
      } else {
        scrollTop.classList.remove('visible');
      }
    });

    scrollTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Slider removed — gallery is static now per user request.

  // simple lightbox for gallery images
  const galleryImgs = document.querySelectorAll('.gallery-grid img');
  let lightbox = null;

  function createLightbox() {
    lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = ` <button class="close" aria-label="Close">&times;</button><img src="" alt=""> `;
    document.body.appendChild(lightbox);
    lightbox.querySelector('.close').addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  }

  function openLightbox(src, alt) {
    if (!lightbox) createLightbox();
    const img = lightbox.querySelector('img');
    img.src = src;
    img.alt = alt || '';
    lightbox.classList.add('open');
  }

  function closeLightbox() { if (lightbox) lightbox.classList.remove('open'); }

  galleryImgs.forEach((img) => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => openLightbox(img.src, img.alt));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // FAQ toggle
  faqItems.forEach((item) => {
    item.addEventListener('click', () => item.classList.toggle('open'));
  });

  // Reveal on scroll using IntersectionObserver
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('in-view');
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('section').forEach((s) => observer.observe(s));

  // Time-based theming for sections with class 'time-aware'
  function applyTimeThemes() {
    const now = new Date();
    const h = now.getHours();
    let slot = 'afternoon';
    if (h >= 5 && h < 12) slot = 'morning';
    else if (h >= 12 && h < 17) slot = 'afternoon';
    else slot = 'evening';

    document.querySelectorAll('section.time-aware').forEach(sec => {
      sec.classList.remove('time-morning', 'time-afternoon', 'time-evening');
      sec.classList.add('time-' + slot);
    });
  }

  // apply on load and when page gains focus (in case user returns at new time)
  applyTimeThemes();
  window.addEventListener('focus', applyTimeThemes);
});