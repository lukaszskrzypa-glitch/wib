// Menu mobilne
const menu = document.querySelector('.menu');
const nav = document.querySelector('.links');
menu.addEventListener('click', () => {
    menu.setAttribute('aria-expanded', String(nav.classList.toggle('open')));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
}));

// Karuzela na stronie głównej
const carousel = document.querySelector('.carousel');
if (carousel) {
    const slides = [...carousel.querySelectorAll('.slide')];
    const dots = [...carousel.querySelectorAll('.dot')];
    const pause = carousel.querySelector('.pause');
    let index = 0;
    let timer;
    let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function show(i) {
        index = (i + slides.length) % slides.length;
        slides.forEach((s, j) => { s.hidden = j !== index; });
        dots.forEach((d, j) => d.setAttribute('aria-current', String(j === index)));
    }
    function restart() {
        clearInterval(timer);
        if (!paused && !carousel.matches(':hover, :focus-within') && !document.hidden) timer = setInterval(() => show(index + 1), 5000);
        pause.textContent = paused ? '▶' : 'Ⅱ';
        pause.setAttribute('aria-label', paused ? 'Uruchom karuzelę' : 'Wstrzymaj karuzelę');
    }
    carousel.querySelector('.prev').onclick = () => { show(index - 1); restart(); };
    carousel.querySelector('.next').onclick = () => { show(index + 1); restart(); };
    dots.forEach((d, i) => d.onclick = () => { show(i); restart(); });
    pause.onclick = () => { paused = !paused; restart(); };
    ['mouseenter','mouseleave','focusin','focusout'].forEach(e => carousel.addEventListener(e, () => setTimeout(restart, 0)));
    document.addEventListener('visibilitychange', restart);
    show(0);
    restart();
}

// Galeria zdjęć – powiększenie bez opuszczania strony
const lightbox = document.querySelector('.lightbox');
if (lightbox) {
    function openPhoto(img) {
        lightbox.querySelector('img').src = img.currentSrc || img.src;
        lightbox.querySelector('img').alt = img.alt;
        lightbox.querySelector('p').textContent = img.alt;
        lightbox.showModal();
    }
    document.querySelectorAll('.zoom-link').forEach(a => a.addEventListener('click', e => {
        e.preventDefault();
        openPhoto(a.querySelector('img'));
    }));
    document.querySelectorAll('.zoomable').forEach(img => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'zoom-trigger';
        button.setAttribute('aria-label', 'Powiększ: ' + img.alt);
        img.replaceWith(button);
        button.append(img);
        button.onclick = () => openPhoto(img);
    });
    lightbox.querySelector('.lightbox-close').onclick = () => lightbox.close();
    lightbox.addEventListener('click', e => { if (e.target === lightbox) lightbox.close(); });
}
