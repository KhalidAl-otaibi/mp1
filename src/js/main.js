/* Your JS here. */

const nav = document.getElementById('nav');
const links = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.classList.add('small');
    } else {
        nav.classList.remove('small');
    }
    
    updateActive();
});

function updateActive() {
    let current = '';
    
    sections.forEach(section => {
        const top = section.offsetTop;
        if (window.scrollY >= top - 100) {
            current = section.getAttribute('id');
        }
    });
    
    links.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
}

links.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        window.scrollTo({
            top: target.offsetTop - nav.offsetHeight,
            behavior: 'smooth'
        });
    });
});

let current = 0;
const slides = document.querySelectorAll('.s');

function slide(n) {
    slides[current].classList.remove('active');
    current = (current + n + slides.length) % slides.length;
    slides[current].classList.add('active');
}

const modal = document.getElementById('modal');

function openModal() {
    modal.classList.add('show');
}

function closeModal() {
    modal.classList.remove('show');
}

window.onclick = (e) => {
    if (e.target === modal) closeModal();
};

window.openModal = openModal;
window.closeModal = closeModal;
window.slide = slide;
