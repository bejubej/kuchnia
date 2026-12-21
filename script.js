const licznik = document.getElementById('licznik');
if (licznik) {
  const cel = new Date('2027-01-27T12:00:00+01:00');
  const odswiez = () => {
    const s = Math.floor((cel - Date.now()) / 1000);
    licznik.textContent = s > 0
      ? `${Math.floor(s / 86400)} dni ${Math.floor(s / 3600) % 24} godz. ${Math.floor(s / 60) % 60} min`
      : 'adres został wysłany e-mailem';
  };
  odswiez();
  setInterval(odswiez, 30000);
}

// płynne pojawianie się treści
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const obserwator = new IntersectionObserver((wpisy) => {
    wpisy.forEach((w) => {
      if (w.isIntersecting) {
        w.target.classList.add('widac');
        obserwator.unobserve(w.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.start section > *, .hero > div > *, body:not(.start) main > *').forEach((el, i) => {
    if (el.matches('.hero > div')) return;
    el.classList.add('anim');
    el.style.transitionDelay = `${(i % 4) * 0.15}s`;
    obserwator.observe(el);
  });
}

// newsletter (tylko imitacja, nic nie jest wysyłane ani zapisywane)
const formularz = document.getElementById('newsletter');
if (formularz) {
  const pole = document.getElementById('email');
  const komunikat = document.getElementById('komunikat');
  formularz.addEventListener('submit', (e) => {
    e.preventDefault();
    const poprawny = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/.test(pole.value.trim());
    pole.setAttribute('aria-invalid', String(!poprawny));
    komunikat.textContent = poprawny
      ? 'Dziękujemy! Do zobaczenia przy kolejnej edycji.'
      : 'Wpisz poprawny adres e-mail, np. imie@przyklad.pl';
    if (poprawny) formularz.reset();
  });
}
