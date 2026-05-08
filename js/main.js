const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const menuIcon = document.getElementById('menuIcon');
const mainNav = document.getElementById('mainNav');
let menuOpen = false;

menuToggle.addEventListener('click', () => {
    menuOpen = !menuOpen;
    mobileMenu.classList.toggle('open');
    menuIcon.setAttribute('data-icon', menuOpen ? 'mdi:close' : 'mdi:menu');
});

document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
        menuOpen = false;
        mobileMenu.classList.remove('open');
        menuIcon.setAttribute('data-icon', 'mdi:menu');
    });
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const siblings = Array.from(el.parentElement.querySelectorAll('.scroll-animate'));
            const i = siblings.indexOf(el);
            setTimeout(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, i * 100);
            observer.unobserve(el);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.scroll-animate').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});

const progressBar = document.querySelector('.scroll-progress');
window.addEventListener('scroll', () => {
    const progress = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
    progressBar.style.transform = `scaleX(${progress})`;
});

window.addEventListener('scroll', () => {
    mainNav.classList.toggle('scrolled', window.scrollY > 50);
});

/* WhatsApp floating button */
const waBtn = document.getElementById('waFloatBtn');
if (waBtn) {
    waBtn.addEventListener('click', () => {
        waBtn.classList.remove('clicked');
        void waBtn.offsetWidth;
        waBtn.classList.add('clicked');
        window.open(
            'https://wa.me/51991851770?text=Hola%2C%20quiero%20informaci%C3%B3n%20sobre%20el%20Hotel%20San%20Jos%C3%A9',
            '_blank'
        );
    });
    waBtn.addEventListener('animationend', () => {
        waBtn.classList.remove('clicked');
    });
}
