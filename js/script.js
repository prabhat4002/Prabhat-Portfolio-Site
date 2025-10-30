// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
    document.querySelector('.nav-links').classList.remove('active');
  });
});

// Navbar Scroll
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile Menu
document.querySelector('.hamburger').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('active');
});

// Typewriter Effect
const phrases = [
  "Full-Stack Developer",
  "AI Enthusiast",
  "Problem Solver"
];
let index = 0;
let char = 0;
let isDeleting = false;
const element = document.querySelector('.typewriter');

function type() {
  const current = phrases[index];

  if (isDeleting) {
    element.textContent = current.substring(0, char - 1);
    char--;
  } else {
    element.textContent = current.substring(0, char + 1);
    char++;
  }

  if (!isDeleting && char === current.length) {
    isDeleting = true;
    setTimeout(type, 2000);
    return;
  }

  if (isDeleting && char === 0) {
    isDeleting = false;
    index = (index + 1) % phrases.length;
  }

  const speed = isDeleting ? 60 : 100;
  setTimeout(type, speed);
}

// Start
window.addEventListener('load', () => {
  setTimeout(type, 1000);
});