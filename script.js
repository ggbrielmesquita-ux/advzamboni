// 1. Header com mudança de cor no scroll
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.background = "rgba(15, 23, 42, 0.95)";
        header.style.boxShadow = "0 2px 20px rgba(0,0,0,0.3)";
    } else {
        header.style.background = "rgba(15, 23, 42, 0.8)";
        header.style.boxShadow = "none";
    }
});

// 2. Animação de Entrada (Reveal)
const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
};

const revealObserver = new IntersectionObserver(revealCallback, {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
});

revealElements.forEach(el => revealObserver.observe(el));

// 3. Menu Mobile (Simples Alert para teste, requer CSS de menu mobile completo para produção)
document.querySelector('.mobile-menu-icon').addEventListener('click', () => {
    alert("Para versão completa, adicionar classe .active no menu CSS");
});