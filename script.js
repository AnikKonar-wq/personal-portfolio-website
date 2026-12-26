// ===== Select elements =====
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('#navbar');
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.navbar a');
const header = document.querySelector('.header');

// ===== Toggle mobile menu =====
menuIcon.addEventListener('click', () => {
  navbar.classList.toggle('open');
  menuIcon.classList.toggle('bx-x');
});

// ===== Active link on scroll + skill bar animation =====
window.addEventListener('scroll', () => {
  const scrollPosition = window.scrollY;

  sections.forEach(section => {
    const top = section.offsetTop - 150;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollPosition >= top && scrollPosition < top + height) {
      navLinks.forEach(link => link.classList.remove('active'));
      const current = document.querySelector('.navbar a[href="#' + id + '"]');
      if (current) current.classList.add('active');

      if (id === 'skills') section.classList.add('show-animation');
    }
  });

  // close mobile menu when scrolling
  navbar.classList.remove('open');
  menuIcon.classList.remove('bx-x');
});

// ===== Close menu after clicking a link =====
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navbar.classList.remove('open');
    menuIcon.classList.remove('bx-x');
  });
});

// ===== Typing animation =====
const typingText = document.querySelector('.typing-text');
const words = ['Web Developer', 'Front-End Learner', 'Problem Solver'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];
  typingText.textContent = currentWord.substring(0, charIndex);

  if (!isDeleting && charIndex === currentWord.length) {
    isDeleting = true;
    setTimeout(typeEffect, 1500);
    return;
  }

  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
  }

  charIndex += isDeleting ? -1 : 1;
  setTimeout(typeEffect, isDeleting ? 50 : 100);
}
typeEffect();

// ===== Contact form validation =====
const form = document.querySelector('#contact-form');
const statusText = document.querySelector('#form-status');

form.addEventListener('submit', event => {
  event.preventDefault();

  const name = document.querySelector('#name').value.trim();
  const email = document.querySelector('#email').value.trim();
  const message = document.querySelector('#message').value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name === '' || message === '') {
    statusText.textContent = 'Please enter your name and message.';
    statusText.style.color = 'red';
  } else if (!emailPattern.test(email)) {
    statusText.textContent = 'Please enter a valid email address.';
    statusText.style.color = 'red';
  } else {
    statusText.textContent = 'Thank you, ' + name + '! Your message was sent.';
    statusText.style.color = 'green';
    form.reset();
  }
});
