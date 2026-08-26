document.addEventListener("DOMContentLoaded", function () {
    // 1. Efeito de revelação ao rolar (Scroll Reveal)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    }, {
        threshold: 0.15
    });

    const hiddenElements = document.querySelectorAll('.reveal');
    hiddenElements.forEach((el) => observer.observe(el));

    // 2. Interatividade do Accordion de FAQ (Usa .faq-open para não conflitar com .active)
    const questionCards = document.querySelectorAll('.faq-question-card');

    questionCards.forEach(card => {
        card.addEventListener('click', () => {
            const currentWrapper = card.parentElement;

            // Fecha os outros accordions mantendo apenas o atual
            const allWrappers = document.querySelectorAll('.faq-wrapper');
            allWrappers.forEach(wrapper => {
                if (wrapper !== currentWrapper) {
                    wrapper.classList.remove('faq-open');
                }
            });

            // Alterna a abertura do card clicado
            currentWrapper.classList.toggle('faq-open');
        });
    });
});