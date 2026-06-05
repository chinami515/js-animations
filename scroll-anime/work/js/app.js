const targets = document.querySelectorAll('.scroll-in');

window.addEventListener('scroll', () => {
  targets.forEach(target => {
    const targetPosition = target.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (targetPosition < windowHeight) {
      target.classList.add('displayed');
    }
  });
});