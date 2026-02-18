// Theme Toggle Logic
const themeBtn = document.getElementById('theme-toggle');
const body = document.body;
const icon = themeBtn.querySelector('i');

themeBtn.addEventListener('click', () => {
    body.classList.toggle('light-theme');
    const isLight = body.classList.contains('light-theme');
    icon.className = isLight ? 'fas fa-sun' : 'fas fa-moon';
    localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
});

// Persistence
if (localStorage.getItem('portfolio-theme') === 'light') {
    body.classList.add('light-theme');
    icon.className = 'fas fa-sun';
}

// Scroll Reveal Observer
const observerOptions = { threshold: 0.1 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // If it's a progress bar, animate it
            const prog = entry.target.querySelector('.progress');
            if (prog) {
                prog.style.width = prog.getAttribute('data-width');
            }
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Navbar scroll behavior
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    const scrollBtn = document.getElementById('scrollToTop');
    
    if (window.scrollY > 50) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
    
    scrollBtn.style.display = window.scrollY > 500 ? 'block' : 'none';
});

document.getElementById('scrollToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});