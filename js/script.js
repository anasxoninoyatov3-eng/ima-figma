const nav = document.querySelector('header nav');
const hamburger = document.querySelector('.hamburger');
const links = document.querySelector('header nav .links');
const linkAnchors = document.querySelectorAll('header nav .links a[href^="#"]');

const tourBtn = document.getElementById('tourBtn');
const videoModal = document.getElementById('videoModal');
const videoFrame = document.getElementById('videoFrame');

const demoTrigger = document.getElementById('Demo');
const demoModal = document.getElementById('demoModal');
const demoForm = document.getElementById('demoForm');
const formMessage = document.getElementById('formMessage');

const signInTrigger = document.getElementById('sign-in');
const signUpTrigger = document.getElementById('sign-up');
const heroSignUp = document.getElementById('heroSignUp');
const heroGoogle = document.getElementById('sign-goggle');
const signInModal = document.getElementById('signInModal');
const signUpModal = document.getElementById('signUpModal');
const signInForm = document.getElementById('signInForm');
const signUpForm = document.getElementById('signUpForm');
const signInMessage = document.getElementById('signInMessage');
const signUpMessage = document.getElementById('signUpMessage');
const googleSignIn = document.getElementById('googleSignIn');
const googleSignUp = document.getElementById('googleSignUp');

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.querySelector('.lightbox-close');

function openModal(modal) {
  if (!modal) return;
  document.querySelectorAll('.modal.show').forEach(m => closeModal(m));
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal(modal) {
  if (!modal) return;
  if (modal === videoModal && videoFrame) {
    videoFrame.src = '';
  }
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
}

function toggleMenu() {
  if (!links || !hamburger) return;
  const isOpen = links.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', String(isOpen));
}

function closeMenu() {
  if (!links || !hamburger) return;
  links.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
}

if (hamburger) {
  hamburger.addEventListener('click', toggleMenu);
}

if (nav) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });
}

linkAnchors.forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (!href || href === '#' || !href.startsWith('#')) return;
    const el = document.querySelector(href);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    closeMenu();
  });
});

document.querySelectorAll('.modal-close').forEach(btn => {
  btn.addEventListener('click', () => closeModal(btn.closest('.modal')));
});

document.querySelectorAll('.modal').forEach(modal => {
  modal.addEventListener('click', e => {
    if (e.target === modal) closeModal(modal);
  });
});

document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const open = document.querySelector('.modal.show');
  if (open) closeModal(open);
  if (lightbox && lightbox.classList.contains('show')) {
    lightbox.classList.remove('show');
    lightbox.setAttribute('aria-hidden', 'true');
    if (lightboxImg) lightboxImg.src = '';
  }
});

if (tourBtn) {
  tourBtn.addEventListener('click', () => {
    openModal(videoModal);
    if (videoFrame) {
      videoFrame.src = 'https://www.youtube.com/embed/ysz5S6PUM-U?autoplay=1';
    }
  });
}

if (demoTrigger) {
  demoTrigger.addEventListener('click', () => openModal(demoModal));
}

if (demoForm) {
  demoForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('name')?.value.trim() || '';
    const email = document.getElementById('email')?.value.trim() || '';
    const company = document.getElementById('company')?.value.trim() || '';
    const valid = name.length > 1 && company.length > 1 && /\S+@\S+\.\S+/.test(email);
    if (!valid) {
      if (formMessage) {
        formMessage.textContent = 'Please fill all fields correctly';
        formMessage.style.color = 'red';
      }
      return;
    }
    if (formMessage) {
      formMessage.textContent = 'Request received. We will contact you soon.';
      formMessage.style.color = 'green';
    }
    setTimeout(() => {
      closeModal(demoModal);
      demoForm.reset();
      if (formMessage) formMessage.textContent = '';
    }, 1200);
  });
}

if (signInTrigger) {
  signInTrigger.addEventListener('click', () => openModal(signInModal));
}
if (signUpTrigger) {
  signUpTrigger.addEventListener('click', () => openModal(signUpModal));
}
if (heroSignUp) {
  heroSignUp.addEventListener('click', () => openModal(signUpModal));
}
if (heroGoogle) {
  heroGoogle.addEventListener('click', () => openModal(signUpModal));
}

function showAuthMessage(el, msg, ok) {
  if (!el) return;
  el.textContent = msg;
  el.style.color = ok ? 'green' : 'red';
}

if (googleSignIn) {
  googleSignIn.addEventListener('click', () => {
    showAuthMessage(signInMessage, 'Google sign-in is a demo (no real auth)', true);
  });
}
if (googleSignUp) {
  googleSignUp.addEventListener('click', () => {
    showAuthMessage(signUpMessage, 'Google sign-up is a demo (no real auth)', true);
  });
}

if (signInForm) {
  signInForm.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('signinEmail')?.value.trim() || '';
    const password = document.getElementById('signinPassword')?.value || '';
    const valid = /\S+@\S+\.\S+/.test(email) && password.length >= 6;
    if (!valid) {
      showAuthMessage(signInMessage, 'Enter a valid email and 6+ password', false);
      return;
    }
    showAuthMessage(signInMessage, 'Signed in (demo)', true);
    setTimeout(() => {
      closeModal(signInModal);
      signInForm.reset();
      showAuthMessage(signInMessage, '', true);
    }, 900);
  });
}

if (signUpForm) {
  signUpForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('signupName')?.value.trim() || '';
    const email = document.getElementById('signupEmail')?.value.trim() || '';
    const password = document.getElementById('signupPassword')?.value || '';
    const valid = name.length > 1 && /\S+@\S+\.\S+/.test(email) && password.length >= 6;
    if (!valid) {
      showAuthMessage(signUpMessage, 'Fill name, valid email, and 6+ password', false);
      return;
    }
    showAuthMessage(signUpMessage, 'Account created (demo)', true);
    setTimeout(() => {
      closeModal(signUpModal);
      signUpForm.reset();
      showAuthMessage(signUpMessage, '', true);
    }, 900);
  });
}

function bindLightbox(selector) {
  if (!lightbox || !lightboxImg) return;
  const imgs = document.querySelectorAll(selector);
  imgs.forEach(img => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightbox.classList.add('show');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });
}

bindLightbox('.welcome, .first-img img, .second-img img');

if (lightbox) {
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) {
      lightbox.classList.remove('show');
      lightbox.setAttribute('aria-hidden', 'true');
      if (lightboxImg) lightboxImg.src = '';
    }
  });
}

if (lightboxClose) {
  lightboxClose.addEventListener('click', () => {
    if (!lightbox) return;
    lightbox.classList.remove('show');
    lightbox.setAttribute('aria-hidden', 'true');
    if (lightboxImg) lightboxImg.src = '';
  });
}
