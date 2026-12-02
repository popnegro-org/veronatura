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

const productCard = (product) => `
  <article class="product-card">
    <div class="product-image">
      <span class="product-badge">Natura</span>
      <button class="favorite-button" type="button" aria-label="Guardar ${product.name} en favoritos" aria-pressed="false">♡</button>
      <a class="product-image-link" href="${wa(`Hola Vero, quiero consultar por ${product.name}.`)}" target="_blank" rel="noopener noreferrer" aria-label="Consultar por ${product.name}">
        <img src="${product.image}" alt="Mockup ilustrativo de ${product.name} sobre fondo gris" loading="lazy" />
      </a>
    </div>
    <div class="product-info">
      <div class="product-brand">Natura <span>·</span> Vero Natura</div>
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
    : '<p class="empty-state">No encontramos productos con esa búsqueda. Probá con otra palabra o consultanos por WhatsApp.</p>';
}

document.querySelector('#app').innerHTML = `
  <header class="site-header">
    <a class="brand" href="#inicio" aria-label="Vero Natura, inicio">
      <span class="brand-mark">v.</span>
      <span class="brand-name">vero <strong>natura</strong><small>BELEZA &amp; BEM-ESTAR</small></span>
    </a>
    <button class="menu-toggle" aria-label="Abrir menú" aria-expanded="false"><span></span><span></span></button>
    <nav class="main-nav" aria-label="Navegación principal">
      <a href="#catalogo">Catálogo</a><a href="#vero">Sobre Vero</a><a href="#contacto">Contacto</a>
      <a class="nav-cta" href="${wa('Hola Vero, quiero conocer los productos Natura disponibles.')}" target="_blank" rel="noopener noreferrer">WhatsApp <span>↗</span></a>
    </nav>
  </header>

  <main>
    <section class="hero" id="inicio">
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
        <img src="/products/hero.svg" alt="Composición de mockups de productos de cuidado personal sobre fondo gris cálido" />
        <span class="hero-stamp">TU RITUAL<br/>EMPIEZA<br/><b>ACÁ</b></span>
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
      <div class="product-grid" id="product-grid"></div>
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
document.querySelector('#product-grid').addEventListener('click', (event) => {
  const favorite = event.target.closest('.favorite-button');
  if (!favorite) return;
  const selected = favorite.getAttribute('aria-pressed') !== 'true';
  favorite.setAttribute('aria-pressed', String(selected));
  favorite.textContent = selected ? '♥' : '♡';
  favorite.setAttribute('aria-label', selected ? 'Quitar de favoritos' : 'Guardar en favoritos');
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
const menuToggle = document.querySelector('.menu-toggle');
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  document.querySelector('.main-nav').classList.toggle('open', open);
});
document.querySelectorAll('.main-nav a').forEach((link) => link.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', 'false');
  document.querySelector('.main-nav').classList.remove('open');
}));
renderProducts();
