document.addEventListener('DOMContentLoaded', () => {
  initFaqAccordion();
  initCheckoutTracking();
  initStickyCta();
  initOfferViewTracking();
});

function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const button = item.querySelector('.faq-item__question');
    const answer = item.querySelector('.faq-item__answer');
    if (!button || !answer) return;

    button.addEventListener('click', () => {
      const isOpen = button.getAttribute('aria-expanded') === 'true';

      items.forEach(other => {
        const otherButton = other.querySelector('.faq-item__question');
        const otherAnswer = other.querySelector('.faq-item__answer');
        otherButton.setAttribute('aria-expanded', 'false');
        otherAnswer.style.maxHeight = null;
      });

      if (!isOpen) {
        button.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

// Avisa o Meta Pixel quando alguém clica para ir ao checkout.
function initCheckoutTracking() {
  document.querySelectorAll('a[href*="pay.kiwify.com.br"]').forEach(link => {
    link.addEventListener('click', () => {
      if (typeof window.fbq === 'function') window.fbq('track', 'InitiateCheckout');
    });
  });
}

// Barra fixa de compra no mobile: aparece depois do hero e some quando
// já há um botão de compra na tela (oferta e FAQ).
function initStickyCta() {
  const bar = document.getElementById('stickyCta');
  if (!bar || !('IntersectionObserver' in window)) return;

  const watched = ['.hero', '.offer', '.faq__cta']
    .map(selector => document.querySelector(selector))
    .filter(Boolean);
  const onScreen = new Set();

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) onScreen.add(entry.target);
      else onScreen.delete(entry.target);
    });
    bar.classList.toggle('is-visible', onScreen.size === 0);
  });
  watched.forEach(el => observer.observe(el));
}

// Avisa o Meta Pixel (uma vez) quando a pessoa chega até a oferta:
// mostra quantas pessoas viram o preço completo, além de quem clicou.
function initOfferViewTracking() {
  const offer = document.querySelector('.offer');
  if (!offer || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(e => e.isIntersecting)) return;
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'ViewContent', { content_name: 'Oferta Mamãe Nutre', value: 47, currency: 'BRL' });
    }
    observer.disconnect();
  }, { threshold: 0.4 });
  observer.observe(offer);
}
