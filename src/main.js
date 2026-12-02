import './styles.css';

const whatsapp = '5492615750708';
const wa = (message) => `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;

const products = [
  { id: 1, name: 'Hidratación diaria', category: 'Cuerpo', detail: 'Cremas y lociones para acompañar tu rutina.', image: '/products/hidratacion.svg', tag: 'Cuidado corporal' },
  { id: 2, name: 'Fragancias', category: 'Perfumería', detail: 'Aromas para distintos estilos y momentos.', image: '/products/fragancias.svg', tag: 'Perfumería' },
  { id: 3, name: 'Cuidado facial', category: 'Rostro', detail: 'Opciones para limpiar e hidratar la piel.', image: '/products/facial.svg', tag: 'Cuidado facial' },
  { id: 4, name: 'Jabones y baño', category: 'Cuerpo', detail: 'Pequeños momentos de bienestar todos los días.', image: '/products/jabones.svg', tag: 'Higiene y bienestar' },
  { id: 5, name: 'Maquillaje', category: 'Maquillaje', detail: 'Color y productos para expresar tu estilo.', image: '/products/maquillaje.svg', tag: 'Maquillaje' },
  { id: 6, name: 'Tratamiento capilar', category: 'Cabello', detail: 'Alternativas para el cuidado de tu cabello.', image: '/products/cabello.svg', tag: 'Cabello' }
];

const categories = ['Todos', 'Cuerpo', 'Perfumería', 'Rostro', 'Maquillaje', 'Cabello'];
let activeCategory = 'Todos';
let searchTerm = '';
const favoritesKey = 'vero-natura-favorites';
const readFavorites = () => { try { return new Set(JSON.parse(localStorage.getItem(favoritesKey) || '[]')); } catch { return new Set(); } };
const savedFavorites = readFavorites();

const productCard = (product) => `
  <article class="product-card">
    <div class="product-image">
      <button class="favorite-button" type="button" aria-label="${savedFavorites.has(product.id) ? 'Quitar' : 'Guardar'} ${product.name} ${savedFavorites.has(product.id) ? 'de' : 'en'} favoritos" aria-pressed="${savedFavorites.has(product.id)}">${savedFavorites.has(product.id) ? '♥' : '♡'}</button>
      <a class="product-image-link" href="${wa(`Hola Vero, quiero consultar por ${product.name}.`)}" target="_blank" rel="noopener noreferrer" aria-label="Consultar por ${product.name}">
        <img src="${product.image}" alt="Mockup ilustrativo de ${product.name} sobre fondo gris" loading="lazy" />
      </a>
    </div>
    <div class="product-info">
      <div class="product-brand">${product.category}</div>
      <h3>${product.name}</h3>
      <p>${product.detail}</p>
      <div class="product-price">Consultar precio</div>
      <div class="product-availability">Precio y disponibilidad por WhatsApp</div>
      <a class="product-buy" href="${wa(`Hola Vero, ¿me compartís el precio y la disponibilidad de ${product.name}?`)}" target="_blank" rel="noopener noreferrer">Consultar por WhatsApp <span aria-hidden="true">↗</span></a>
    </div>
  </article>
`;

function renderProducts() {
  const filtered = products.filter((product) => {
    const categoryMatch = activeCategory === 'Todos' || product.category === activeCategory;
    const searchMatch = `${product.name} ${product.detail} ${product.tag}`.toLowerCase().includes(searchTerm.toLowerCase());
    return categoryMatch && searchMatch;
  });
  document.querySelector('#product-grid').innerHTML = filtered.length
    ? filtered.map(productCard).join('')
    : `<div class="empty-state"><p>No encontramos productos con esa búsqueda.</p><button class="empty-reset" type="button">Limpiar filtros</button><a class="empty-contact" href="${wa(`Hola Vero, no encontré lo que buscaba en el catálogo. ¿Me podés ayudar?`)}" target="_blank" rel="noopener noreferrer">Consultar por WhatsApp ↗</a></div>`;
  const status = document.querySelector('#catalog-status');
  if (status) status.textContent = filtered.length ? `${filtered.length} ${filtered.length === 1 ? 'opción disponible' : 'opciones disponibles'}` : 'No se encontraron productos. Podés limpiar los filtros o consultar por WhatsApp.';
}

document.querySelector('#app').innerHTML = `
  <header class="site-header">
    <a class="brand" href="#inicio">
      <span class="brand-mark" aria-hidden="true">v.</span>
      <span class="brand-name">vero <strong>natura</strong><small>BELLEZA &amp; BIENESTAR</small></span>
    </a>
    <button class="menu-toggle" type="button" aria-label="Abrir menú" aria-controls="main-navigation" aria-expanded="false"><span></span><span></span></button>
    <nav class="main-nav" id="main-navigation" aria-label="Navegación principal">
      <a href="#catalogo">Catálogo</a><a href="#vero">Sobre Vero</a><a href="#contacto">Contacto</a>
      <a class="nav-cta" href="${wa('Hola Vero, quiero conocer los productos Natura disponibles.')}" target="_blank" rel="noopener noreferrer">WhatsApp <span>↗</span></a>
    </nav>
  </header>

  <main>
    <section class="hero hero-carousel" id="inicio" aria-label="Novedades Vero Natura">
      <div class="hero-track" id="hero-track" aria-live="off">
        <article class="hero-slide hero-slide-institutional" aria-roledescription="diapositiva" aria-label="1 de 3">
          <div class="hero-copy">
            <span class="eyebrow"><i></i> BELLEZA · BIENESTAR · VOS</span>
            <h1>Un momento<br/>para <em>sentirte bien.</em></h1>
            <p>Descubrí productos Natura para disfrutar tus momentos de cuidado personal. Elegí tus favoritos y recibí asesoramiento cercano y personalizado.</p>
            <div class="hero-actions">
              <a class="button button-dark" href="#catalogo">Explorar productos <span>↓</span></a>
              <a class="button button-quiet" href="${wa('Hola Vero, quisiera recibir asesoramiento sobre productos Natura.')}" target="_blank" rel="noopener noreferrer">Hablar con Vero ↗</a>
            </div>
            <div class="hero-note"><span class="note-line"></span> Atención personalizada en Maipú, Mendoza</div>
          </div>
          <div class="hero-art" aria-label="Composición ilustrativa de productos de belleza">
            <div class="hero-orbit orbit-one"></div><div class="hero-orbit orbit-two"></div>
            <img src="/products/hero.svg" alt="Composición de mockups de productos de cuidado personal" />
            <span class="hero-stamp">TU RITUAL<br/>EMPIEZA<br/><b>ACÁ</b></span>
          </div>
        </article>
        <article class="hero-slide hero-slide-giveaway" aria-roledescription="diapositiva" aria-label="2 de 3" aria-hidden="true">
          <div class="hero-copy">
            <span class="eyebrow"><i></i> NOVEDADES VERO NATURA</span>
            <h1>Una sorpresa<br/>puede estar <em>por llegar.</em></h1>
            <p>Se vienen novedades y un sorteo para compartir. Seguinos en Instagram para enterarte cuando publiquemos todos los detalles.</p>
            <div class="hero-actions">
              <a class="button button-dark" href="https://www.instagram.com/veronatura/" target="_blank" rel="noopener noreferrer">Seguir en Instagram <span>↗</span></a>
              <a class="button button-quiet" href="#contacto">Conocer a Vero</a>
            </div>
            <div class="hero-note"><span class="note-line"></span> Premio y condiciones a confirmar</div>
          </div>
          <div class="hero-art hero-art-gift" aria-label="Composición ilustrativa de regalos">
            <div class="hero-orbit orbit-one"></div><div class="hero-orbit orbit-two"></div>
            <img src="/products/regalos.svg" alt="Mockup ilustrativo de productos para regalar" />
            <span class="hero-stamp">MUY<br/>PRONTO<br/><b>✳</b></span>
          </div>
        </article>
        <article class="hero-slide hero-slide-offer" aria-roledescription="diapositiva" aria-label="3 de 3" aria-hidden="true">
          <div class="hero-copy">
            <span class="eyebrow"><i></i> OPORTUNIDADES PARA VOS</span>
            <h1>Encontrá tu<br/><em>próximo favorito.</em></h1>
            <p>¿Buscás promociones o querés conocer las ofertas vigentes? Escribime y te comparto las opciones disponibles.</p>
            <div class="hero-actions">
              <a class="button button-dark" href="${wa('Hola Vero, ¿qué ofertas y promociones Natura tenés disponibles actualmente?')}" target="_blank" rel="noopener noreferrer">Consultar ofertas <span>↗</span></a>
              <a class="button button-quiet" href="#catalogo">Ver catálogo ↓</a>
            </div>
            <div class="hero-note"><span class="note-line"></span> Consultá precios y disponibilidad por WhatsApp</div>
          </div>
          <div class="hero-art hero-art-offer" aria-label="Composición ilustrativa de productos Natura">
            <div class="hero-orbit orbit-one"></div><div class="hero-orbit orbit-two"></div>
            <img src="/products/fragancias.svg" alt="Mockup ilustrativo de productos de perfumería" />
            <span class="hero-stamp">TU<br/>MOMENTO<br/><b>ES HOY</b></span>
          </div>
        </article>
      </div>
      <div class="hero-controls" aria-label="Controles del carrusel">
        <button class="hero-arrow hero-prev" type="button" aria-label="Diapositiva anterior">←</button>
        <div class="hero-dots" role="group" aria-label="Elegir diapositiva">
          <button type="button" class="hero-dot active" aria-label="Mostrar diapositiva institucional" aria-pressed="true"></button>
          <button type="button" class="hero-dot" aria-label="Mostrar diapositiva del sorteo" aria-pressed="false"></button>
          <button type="button" class="hero-dot" aria-label="Mostrar diapositiva de ofertas" aria-pressed="false"></button>
        </div>
        <span class="hero-counter"><span id="hero-current">01</span> / 03</span>
        <button class="hero-arrow hero-next" type="button" aria-label="Diapositiva siguiente">→</button>
        <button class="hero-autoplay" type="button" aria-label="Pausar carrusel" aria-pressed="false">Pausar</button>
      </div>
    </section>

    <section class="intro-strip">
      <span>UNA SELECCIÓN PARA VOS</span><span class="strip-dot">✳</span><span>ASESORAMIENTO PERSONALIZADO</span><span class="strip-dot">✳</span><span>MAIPÚ · MENDOZA</span>
    </section>

    <section class="catalog section-wrap" id="catalogo">
      <div class="section-heading">
        <div><span class="eyebrow">DESCUBRÍ TU FAVORITO</span><h2>Productos para<br/><em>cada momento.</em></h2></div>
        <p>Una selección de productos Natura para cuidarte, disfrutar y regalar. Consultá por disponibilidad y precios directamente conmigo.</p>
      </div>
      <div class="catalog-tools">
        <div class="filters" role="group" aria-label="Filtrar por categoría">
          ${categories.map((category) => `<button class="filter-chip ${category === activeCategory ? 'active' : ''}" data-category="${category}" aria-pressed="${category === activeCategory}">${category}</button>`).join('')}
        </div>
        <label class="search-box"><span aria-hidden="true">⌕</span><input id="product-search" type="search" placeholder="Buscar un producto" aria-label="Buscar productos"/></label>
      </div>
      <p class="sr-only" id="catalog-status" role="status" aria-live="polite"></p>
      <div class="product-grid" id="product-grid" aria-label="Productos del catálogo"></div>
      <p class="catalog-footnote">Las imágenes son mockups ilustrativos. Consultá las presentaciones, precios y disponibilidad vigentes.</p>
    </section>

    <section class="advisor" id="vero">
      <div class="advisor-image"><img src="/products/advisor.svg" alt="Ilustración botánica de cuidado personal" loading="lazy"/></div>
      <div class="advisor-copy"><span class="eyebrow">UN CONSEJO, UNA CHARLA, UNA ELECCIÓN</span><h2>¿No sabés por<br/>dónde <em>empezar?</em></h2><p>Contame qué estás buscando. Te ayudo a encontrar opciones Natura según tus preferencias y lo que querés regalarte o regalar.</p><a class="button button-light" href="${wa('Hola Vero, necesito ayuda para elegir productos Natura.')}" target="_blank" rel="noopener noreferrer">Quiero asesoramiento <span>↗</span></a></div>
    </section>

    <section class="gift-section section-wrap">
      <div><span class="eyebrow">PARA VOS O PARA ALGUIEN ESPECIAL</span><h2>Regalar también<br/>es <em>cuidar.</em></h2><p>Consultá por opciones Natura para cumpleaños, fechas especiales o simplemente para sorprender.</p><a class="text-link" href="${wa('Hola Vero, quisiera conocer opciones Natura para regalar.')}" target="_blank" rel="noopener noreferrer">Consultar ideas para regalar ↗</a></div>
      <div class="gift-art"><img src="/products/regalos.svg" alt="Mockup ilustrativo de productos para regalar sobre fondo gris" loading="lazy"/></div>
    </section>

    <section class="giveaway">
      <div class="giveaway-symbol">✳</div><div><span class="eyebrow">NOVEDADES VERO NATURA</span><h2>Se vienen <em>momentos especiales.</em></h2><p>Seguí a @veronatura en Instagram para enterarte de novedades, propuestas y próximas sorpresas.</p></div>
      <a class="button button-light" href="https://www.instagram.com/veronatura/" target="_blank" rel="noopener noreferrer">Seguir en Instagram ↗</a>
    </section>

    <section class="contact section-wrap" id="contacto">
      <span class="eyebrow">ESTOY PARA AYUDARTE</span><h2>Tu próximo favorito<br/>está a un <em>mensaje.</em></h2>
      <p>Consultas, recomendaciones y pedidos directamente conmigo.</p>
      <a class="button button-dark contact-button" href="${wa('Hola Vero, quiero conocer los productos Natura disponibles.')}" target="_blank" rel="noopener noreferrer">Escribirme por WhatsApp <span>↗</span></a>
      <div class="contact-meta"><span>Maipú · Mendoza</span><a href="https://www.instagram.com/veronatura/" target="_blank" rel="noopener noreferrer">@veronatura ↗</a></div>
    </section>
  </main>

  <footer class="site-footer"><a class="footer-brand" href="#inicio">vero <strong>natura</strong></a><span>Belleza y cuidado personal · Maipú, Mendoza</span><span>© <span id="year"></span> Vero Natura</span></footer>
  <a class="floating-whatsapp" href="${wa('Hola Vero, quisiera hacer una consulta.')}" target="_blank" rel="noopener noreferrer" aria-label="Contactar a Vero por WhatsApp"><span>✆</span></a>
`;

document.querySelector('#year').textContent = new Date().getFullYear();
const heroCarousel = document.querySelector('.hero-carousel');
const heroSlides = [...document.querySelectorAll('.hero-slide')];
const heroDots = [...document.querySelectorAll('.hero-dot')];
const heroCurrent = document.querySelector('#hero-current');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let activeHeroSlide = 0;
let heroTimer;
let manualHeroPause = false;
let heroHover = false;
let heroFocus = false;
const autoplayButton = document.querySelector('.hero-autoplay');
function showHeroSlide(index) {
  activeHeroSlide = (index + heroSlides.length) % heroSlides.length;
  heroSlides.forEach((slide, i) => {
    const active = i === activeHeroSlide;
    slide.setAttribute('aria-hidden', String(!active));
    slide.inert = !active;
  });
  heroDots.forEach((dot, i) => {
    const active = i === activeHeroSlide;
    dot.classList.toggle('active', active);
    dot.setAttribute('aria-pressed', String(active));
  });
  heroCurrent.textContent = String(activeHeroSlide + 1).padStart(2, '0');
}
function stopHeroAutoplay() {
  window.clearInterval(heroTimer);
  heroTimer = undefined;
}
function startHeroAutoplay() {
  stopHeroAutoplay();
  if (!reduceMotion && !manualHeroPause && !heroHover && !heroFocus && !document.hidden) {
    heroTimer = window.setInterval(() => showHeroSlide(activeHeroSlide + 1), 6500);
  }
}
function updateAutoplayButton() {
  const paused = manualHeroPause || reduceMotion;
  autoplayButton.disabled = reduceMotion;
  autoplayButton.textContent = reduceMotion ? 'Movimiento reducido' : paused ? 'Reproducir' : 'Pausar';
  autoplayButton.setAttribute('aria-label', reduceMotion ? 'Avance automático desactivado por preferencia de movimiento reducido' : paused ? 'Reproducir carrusel' : 'Pausar carrusel');
  autoplayButton.setAttribute('aria-pressed', String(manualHeroPause));
}
document.querySelector('.hero-prev').addEventListener('click', () => { showHeroSlide(activeHeroSlide - 1); startHeroAutoplay(); });
document.querySelector('.hero-next').addEventListener('click', () => { showHeroSlide(activeHeroSlide + 1); startHeroAutoplay(); });
heroDots.forEach((dot, i) => dot.addEventListener('click', () => { showHeroSlide(i); startHeroAutoplay(); }));
autoplayButton.addEventListener('click', () => {
  manualHeroPause = !manualHeroPause;
  if (!manualHeroPause) heroFocus = false;
  updateAutoplayButton();
  startHeroAutoplay();
});
heroCarousel.addEventListener('mouseenter', () => { heroHover = true; stopHeroAutoplay(); });
heroCarousel.addEventListener('mouseleave', () => { heroHover = false; startHeroAutoplay(); });
heroCarousel.addEventListener('focusin', () => { heroFocus = true; stopHeroAutoplay(); });
heroCarousel.addEventListener('focusout', (event) => { if (!heroCarousel.contains(event.relatedTarget)) { heroFocus = false; startHeroAutoplay(); } });
document.addEventListener('visibilitychange', startHeroAutoplay);
let swipeStartX = 0;
heroCarousel.addEventListener('pointerdown', (event) => { swipeStartX = event.clientX; }, { passive: true });
heroCarousel.addEventListener('pointerup', (event) => {
  const delta = event.clientX - swipeStartX;
  if (Math.abs(delta) > 48 && event.pointerType !== 'mouse') {
    showHeroSlide(activeHeroSlide + (delta < 0 ? 1 : -1));
    startHeroAutoplay();
  }
  swipeStartX = 0;
}, { passive: true });
showHeroSlide(0);
updateAutoplayButton();
startHeroAutoplay();

document.querySelector('#product-grid').addEventListener('click', (event) => {
  const favorite = event.target.closest('.favorite-button');
  if (!favorite) return;
  const selected = favorite.getAttribute('aria-pressed') !== 'true';
  favorite.setAttribute('aria-pressed', String(selected));
  favorite.textContent = selected ? '♥' : '♡';
  const productName = favorite.closest('.product-card').querySelector('h3').textContent;
  favorite.setAttribute('aria-label', `${selected ? 'Quitar' : 'Guardar'} ${productName} ${selected ? 'de' : 'en'} favoritos`);
  const product = products.find((item) => item.name === productName);
  if (product) {
    if (selected) savedFavorites.add(product.id); else savedFavorites.delete(product.id);
    try { localStorage.setItem(favoritesKey, JSON.stringify([...savedFavorites])); } catch { /* Favoritos siguen funcionando durante esta sesión. */ }
  }
});
document.querySelectorAll('.filter-chip').forEach((button) => button.addEventListener('click', () => {
  activeCategory = button.dataset.category;
  document.querySelectorAll('.filter-chip').forEach((chip) => {
    const selected = chip === button;
    chip.classList.toggle('active', selected);
    chip.setAttribute('aria-pressed', String(selected));
  });
  renderProducts();
}));
document.querySelector('#product-search').addEventListener('input', (event) => {
  searchTerm = event.target.value;
  renderProducts();
});
document.querySelector('#product-grid').addEventListener('click', (event) => {
  if (event.target.closest('.empty-reset')) {
    searchTerm = '';
    activeCategory = 'Todos';
    document.querySelector('#product-search').value = '';
    document.querySelectorAll('.filter-chip').forEach((chip) => {
      const selected = chip.dataset.category === 'Todos';
      chip.classList.toggle('active', selected);
      chip.setAttribute('aria-pressed', String(selected));
    });
    renderProducts();
    document.querySelector('#product-search').focus();
  }
});
const menuToggle = document.querySelector('.menu-toggle');
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  document.querySelector('.main-nav').classList.toggle('open', open);
});
function closeMobileMenu({ returnFocus = false } = {}) {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Abrir menú');
  document.querySelector('.main-nav').classList.remove('open');
  if (returnFocus) menuToggle.focus();
}
document.querySelectorAll('.main-nav a').forEach((link) => link.addEventListener('click', () => closeMobileMenu()));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') closeMobileMenu({ returnFocus: true });
});
renderProducts();
