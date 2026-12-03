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
    const box = carousel.querySelector('.slides');
    const dotsBox = document.createElement('div');
    dotsBox.className = 'dots';
    const dots = slides.map((s, i) => {
        const d = document.createElement('button');
        d.type = 'button';
        d.setAttribute('aria-label', 'Pokaż: ' + s.querySelector('span').textContent);
        d.onclick = () => { show(i); restart(); };
        dotsBox.append(d);
        return d;
    });
    box.append(dotsBox);
    let index = 0, timer;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function show(i) {
        index = (i + slides.length) % slides.length;
        slides.forEach((s, j) => {
            const on = j === index;
            s.classList.toggle('active', on);
            s.toggleAttribute('inert', !on);
            s.setAttribute('aria-hidden', String(!on));
        });
        dots.forEach((d, j) => d.setAttribute('aria-current', String(j === index)));
    }
    function restart() {
        clearInterval(timer);
        if (!reduced && !document.hidden && !carousel.matches(':hover, :focus-within')) {
            timer = setInterval(() => show(index + 1), 5000);
        }
    }
    ['mouseenter', 'mouseleave', 'focusin', 'focusout'].forEach(e => carousel.addEventListener(e, () => setTimeout(restart, 0)));
    document.addEventListener('visibilitychange', restart);
    show(0);
    restart();
}

// Powiększanie zdjęć
const lightbox = document.querySelector('.lightbox');
if (lightbox) {
    const openPhoto = img => {
        lightbox.querySelector('img').src = img.currentSrc || img.src;
        lightbox.querySelector('img').alt = img.alt;
        lightbox.querySelector('p').textContent = img.alt;
        lightbox.showModal();
    };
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

// Formularz: przygotowuje wiadomość WhatsApp lub SMS (bez serwera)
const form = document.getElementById('quote');
if (form) {
    form.addEventListener('submit', e => {
        e.preventDefault();
        const f = new FormData(form);
        const phone = form.service.selectedOptions[0].dataset.phone;
        const text = 'Dzień dobry, mam na imię ' + f.get('name') + '. Pytanie dotyczy: ' + f.get('service') + '. ' + (f.get('msg') || '');
        const url = e.submitter && e.submitter.value === 'sms'
            ? 'sms:+48' + phone + '?body=' + encodeURIComponent(text)
            : 'https://wa.me/48' + phone + '?text=' + encodeURIComponent(text);
        window.open(url, e.submitter && e.submitter.value === 'sms' ? '_self' : '_blank', 'noopener');
    });
}
