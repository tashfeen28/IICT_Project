const COFFEE_ITEMS = [
  {
    id: 'classic-cappuccino',
    name: 'Classic Cappuccino',
    category: 'Cappuccino',
    price: 550,
    badge: 'Featured',
    section: 'featured',
    cupColor: '#C68B59',
    foamColor: '#F5EBDD',
    image: 'images/cappuccino_i263070.jpg',
    desc: 'Rich double espresso topped with velvety steamed milk and thick microfoam.'
  },
  {
    id: 'caramel-latte',
    name: 'Salted Caramel Latte',
    category: 'Latte',
    price: 650,
    badge: 'Featured',
    section: 'featured',
    cupColor: '#654321',
    foamColor: '#E8D8C3',
    image: 'images/caramel_latte_i263070.jpg',
    desc: 'Smooth espresso swirled with house-made salted caramel and silky milk.'
  },
  {
    id: 'iced-spanish-latte',
    name: 'Iced Spanish Latte',
    category: 'Cold Coffee',
    price: 680,
    badge: 'Featured',
    section: 'featured',
    cupColor: '#3B2418',
    foamColor: '#F5EBDD',
    image: 'images/iced_latte_i263070.jpg',
    desc: 'Chilled espresso over ice with sweetened condensed milk and a creamy finish.'
  },
  {
    id: 'classic-espresso',
    name: 'Classic Espresso',
    category: 'Espresso',
    price: 420,
    badge: 'Bestseller',
    section: 'bestseller',
    cupColor: '#3B2418',
    foamColor: '#C68B59',
    image: 'images/espresso_i263070.jpg',
    desc: 'Bold, aromatic single-origin shot with a rich golden-brown crema.'
  },
  {
    id: 'hazelnut-mocha',
    name: 'Hazelnut Mocha',
    category: 'Signature Drinks',
    price: 720,
    badge: 'Bestseller',
    section: 'bestseller',
    cupColor: '#654321',
    foamColor: '#C68B59',
    image: 'images/mocha_i263070.jpg',
    desc: 'Dark cocoa, roasted hazelnut, and espresso finished with light cream.'
  },
  {
    id: 'vanilla-cold-brew',
    name: 'Vanilla Cold Brew',
    category: 'Cold Coffee',
    price: 620,
    badge: 'Bestseller',
    section: 'bestseller',
    cupColor: '#2d1c13',
    foamColor: '#E8D8C3',
    image: 'images/cold_brew_i263070.jpg',
    desc: '16-hour slow-steeped cold brew infused with Madagascar vanilla.'
  }
];

const CART_KEY = 'coffee_circle_cart';
const NEWSLETTER_KEY = 'coffee_circle_newsletter';

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function updateCartCount() {
  const countEl = document.getElementById('cart-count');
  if (!countEl) return;
  const total = getCart().reduce((sum, item) => sum + (item.qty || 1), 0);
  countEl.textContent = total;
}

function showToast(message) {
  let toast = document.getElementById('toast-notification');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-notification';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

function createCupSVG(cupColor, foamColor, kind = 'hot') {
  if (kind === 'cold') {
    return `
      <svg viewBox="0 0 140 140" width="108" height="108" fill="none" aria-hidden="true">
        <circle cx="70" cy="70" r="62" fill="#EAE0D2" opacity="0.6"/>
        <ellipse cx="70" cy="122" rx="34" ry="7" fill="#000" opacity="0.08"/>
        <!-- Straw -->
        <rect x="74" y="12" width="6" height="74" rx="3" fill="#C68B59" transform="rotate(12 77 49)"/>
        <!-- Glass container -->
        <path d="M48 40 L92 40 L86 114 Q85 120 78 120 H62 Q55 120 54 114 Z" fill="#FFFFFF" opacity="0.88"/>
        <path d="M50 56 L90 56 L86 114 Q85 119 78 119 H62 Q55 119 54 114 Z" fill="${cupColor}"/>
        <!-- Cold foam layer -->
        <path d="M48 40 L92 40 L90 56 H50 Z" fill="${foamColor}"/>
        <!-- Ice cubes inside glass -->
        <rect x="58" y="64" width="14" height="14" rx="3" fill="#FFFFFF" opacity="0.45" transform="rotate(-10 65 71)"/>
        <rect x="74" y="76" width="13" height="13" rx="3" fill="#FFFFFF" opacity="0.4" transform="rotate(12 80 82)"/>
        <rect x="62" y="90" width="13" height="13" rx="3" fill="#FFFFFF" opacity="0.35" transform="rotate(6 68 96)"/>
        <!-- Glass shine -->
        <path d="M52 44 L56 112" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" opacity="0.65"/>
      </svg>
    `;
  }
  if (kind === 'espresso') {
    return `
      <svg viewBox="0 0 140 140" width="108" height="108" fill="none" aria-hidden="true">
        <circle cx="70" cy="70" r="62" fill="#F0E5D6" opacity="0.7"/>
        <ellipse cx="70" cy="116" rx="44" ry="8" fill="#E4D5C1"/>
        <ellipse cx="70" cy="118" rx="44" ry="8" fill="#000" opacity="0.06"/>
        <!-- Espresso cup handle -->
        <path d="M92 74h9a8 8 0 0 1 0 16h-9" stroke="${cupColor}" stroke-width="4.5" stroke-linecap="round"/>
        <!-- Demitasse body -->
        <path d="M46 64h48v26a24 24 0 0 1-48 0V64Z" fill="${cupColor}"/>
        <!-- Crema -->
        <ellipse cx="70" cy="64" rx="24" ry="6.5" fill="${foamColor}"/>
        <ellipse cx="70" cy="64" rx="16" ry="4" fill="#C68B59" opacity="0.8"/>
        <!-- Steam swirls -->
        <path d="M64 48c-1-5 2-8 0-14M76 46c-1-5 2-8 0-14" stroke="#C68B59" stroke-width="2.5" stroke-linecap="round"/>
      </svg>
    `;
  }
  // Hot handcrafted drink (Cappuccino, Latte, Mocha)
  return `
    <svg viewBox="0 0 140 140" width="108" height="108" fill="none" aria-hidden="true">
      <circle cx="70" cy="70" r="62" fill="#F5EBDD" opacity="0.8"/>
      <!-- Saucer -->
      <ellipse cx="70" cy="118" rx="54" ry="9" fill="#E8D8C3"/>
      <ellipse cx="70" cy="120" rx="54" ry="9" fill="#000" opacity="0.06"/>
      <!-- Cup handle -->
      <path d="M98 68h11a10 10 0 0 1 0 20h-11" stroke="${cupColor}" stroke-width="5" stroke-linecap="round"/>
      <!-- Ceramic Cup Body -->
      <path d="M38 58h64v32a32 32 0 0 1-64 0V58Z" fill="${cupColor}"/>
      <!-- Liquid & Microfoam -->
      <ellipse cx="70" cy="58" rx="32" ry="8.5" fill="${foamColor}"/>
      <!-- Latte Art Heart Motif -->
      <path d="M70 54c3.5 3 6.5 5.5 6.5 9a6.5 6.5 0 0 1-13 0c0-3.5 3-6 6.5-9Z" fill="#C68B59" opacity="0.85"/>
      <!-- Steam -->
      <path d="M58 42c0-4 2.5-7 2.5-12M70 38c0-4 2.5-7 2.5-12M82 42c0-4 2.5-7 2.5-12" stroke="#C68B59" stroke-width="2.6" stroke-linecap="round" opacity="0.9"/>
    </svg>
  `;
}

function getItemKind(item) {
  if (item.category === 'Cold Coffee' || item.id.includes('iced') || item.id.includes('cold')) return 'cold';
  if (item.category === 'Espresso' || item.id.includes('espresso')) return 'espresso';
  return 'hot';
}

function renderProducts(items, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = items.map((item) => {
    const kind = getItemKind(item);
    const badgeHTML = item.badge ? `<span class="product-badge">${item.badge}</span>` : '';
    const imgHTML = item.image
      ? `<img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='block';"><div style="display:none;width:100%;height:100%;">${createCupSVG(item.cupColor, item.foamColor, kind)}</div>`
      : createCupSVG(item.cupColor, item.foamColor, kind);

    return `
      <article class="product-card">
        <div class="product-thumb">
          ${imgHTML}
          ${badgeHTML}
        </div>
        <div class="product-meta">
          <span class="product-cat">${item.category}</span>
          <span class="product-price">PKR ${item.price}</span>
        </div>
        <h3>${item.name}</h3>
        <p class="product-desc">${item.desc}</p>
        <div class="product-actions">
          <a href="pages/product-details.html?id=${item.id}" class="btn btn-outline btn-sm">View Details</a>
          <button type="button" class="btn btn-primary btn-sm add-to-cart" data-id="${item.id}">Add to Cart</button>
        </div>
      </article>
    `;
  }).join('');
}

function addToCart(id) {
  const product = COFFEE_ITEMS.find((item) => item.id === id);
  if (!product) return;

  const cart = getCart();
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
  }
  saveCart(cart);
  updateCartCount();
  showToast(`${product.name} added to cart`);
}

function initNavigation() {
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  const dropdowns = document.querySelectorAll('.has-dropdown');

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  dropdowns.forEach((dropdown) => {
    const trigger = dropdown.querySelector('.nav-link');
    if (!trigger) return;
    trigger.addEventListener('click', (e) => {
      if (window.innerWidth <= 992) {
        e.preventDefault();
        const isOpen = dropdown.classList.toggle('open');
        trigger.setAttribute('aria-expanded', String(isOpen));
      }
    });
  });
}

function initNewsletter() {
  const form = document.getElementById('newsletter-form');
  const emailInput = document.getElementById('newsletter-email');
  const messageEl = document.getElementById('newsletter-message');
  if (!form || !emailInput || !messageEl) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!isValid) {
      messageEl.textContent = 'Please enter a valid email address.';
      messageEl.className = 'form-message error';
      return;
    }

    let saved = [];
    try {
      saved = JSON.parse(localStorage.getItem(NEWSLETTER_KEY)) || [];
    } catch {
      saved = [];
    }

    if (!saved.includes(email)) {
      saved.push(email);
      localStorage.setItem(NEWSLETTER_KEY, JSON.stringify(saved));
    }

    messageEl.textContent = 'Thanks for subscribing! Watch your inbox for fresh brews.';
    messageEl.className = 'form-message success';
    form.reset();
  });
}

function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  renderProducts(COFFEE_ITEMS.filter((i) => i.section === 'featured'), 'featured-grid');
  renderProducts(COFFEE_ITEMS.filter((i) => i.section === 'bestseller'), 'bestseller-grid');
  updateCartCount();
  initNewsletter();
  initScrollReveal();

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.add-to-cart');
    if (btn) {
      addToCart(btn.dataset.id);
    }
  });
});
