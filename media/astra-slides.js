const deck = document.querySelector('[data-astra-deck]');
const slides = [...deck.querySelectorAll('[data-astra-slide]')];
const controls = deck.querySelector('[data-astra-controls]');
const selectors = [...controls.querySelectorAll('[data-astra-select]')];
const steps = controls.querySelectorAll('[data-astra-step]');
let current = 0;

function showSlide(index) {
    current = (index + slides.length) % slides.length;

    slides.forEach((slide, position) => {
        const isCurrent = position === current;
        slide.hidden = !isCurrent;
        if (isCurrent) {
            selectors[position].setAttribute('aria-current', 'true');
            slide.querySelector('img').loading = 'eager';
        } else {
            selectors[position].removeAttribute('aria-current');
        }
    });
}

selectors.forEach((button) => {
    button.addEventListener('click', () => showSlide(Number(button.dataset.astraSelect)));
});

steps.forEach((button) => {
    button.addEventListener('click', () => showSlide(current + Number(button.dataset.astraStep)));
});

controls.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        showSlide(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
});

showSlide(0);
controls.hidden = false;
