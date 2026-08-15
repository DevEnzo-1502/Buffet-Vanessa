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

    // 2. Interatividade do Card de FAQ Separado
    const questionCards = document.querySelectorAll('.faq-question-card');

    questionCards.forEach(card => {
        card.addEventListener('click', () => {
            const currentWrapper = card.parentElement;

            // Fecha as outras respostas se quiser que apenas uma fique aberta por vez
            const allWrappers = document.querySelectorAll('.faq-wrapper');
            allWrappers.forEach(wrapper => {
                if (wrapper !== currentWrapper) {
                    wrapper.classList.remove('active');
                }
            });

            // Abre ou fecha o card de resposta correspondente embaixo
            currentWrapper.classList.toggle('active');
        });
    });
});