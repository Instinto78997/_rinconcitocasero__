/**
 * Rinconcito Casero — Interactive Application Script
 * Centralizes restaurant configuration, menu catalog, live open/closed status,
 * menu filtering, and local reservation management.
 */

'use strict';

/* ==========================================================================
   1. Restaurant Configuration (Update with exact Instagram details as needed)
   ========================================================================== */
const RESTAURANT_CONFIG = {
  name: 'Rinconcito Casero',
  instagramHandle: '@_rinconcitocasero__',
  instagramUrl: 'https://www.instagram.com/_rinconcitocasero__/',
  currencySymbol: '$',
  schedule: {
    // 0 = Domingo, 1 = Lunes, ..., 6 = Sábado
    0: { open: '12:30', close: '18:00' },
    1: null, // Cerrado los lunes
    2: { open: '12:30', close: '22:00' },
    3: { open: '12:30', close: '22:00' },
    4: { open: '12:30', close: '22:00' },
    5: { open: '12:30', close: '23:00' },
    6: { open: '12:30', close: '23:00' }
  }
};

/* ==========================================================================
   2. Menu Catalog
   ========================================================================== */
const MENU_ITEMS = [
  {
    id: 'ent-1',
    category: 'entradas',
    name: 'Pan de Masa Madre y Mantequilla Tostada',
    price: 6.50,
    description: 'Horneado cada mañana en casa, servido tibio con mantequilla batida, sal de mar y romero.',
    tags: ['vegetariano']
  },
  {
    id: 'ent-2',
    category: 'entradas',
    name: 'Sopa Cremosa de Calabaza Asada',
    price: 8.50,
    description: 'Calabaza caramelizada al horno, toque de jengibre fresco, semillas tostadas y aceite de oliva.',
    tags: ['vegetariano', 'sin-gluten']
  },
  {
    id: 'ent-3',
    category: 'entradas',
    name: 'Empanadas Artesanales de Carne Cortada a Cuchillo',
    price: 9.75,
    description: 'Dos piezas doradas al horno con relleno jugoso de res, cebolla confitada y salsa fresca de la casa.',
    tags: ['especialidad']
  },
  {
    id: 'ent-4',
    category: 'entradas',
    name: 'Ensalada Tibia de Huerta y Queso de Cabra',
    price: 10.50,
    description: 'Hojas verdes de temporada, peras asadas, nuez tostada y vinagreta suave de miel y mostaza.',
    tags: ['vegetariano', 'sin-gluten']
  },
  {
    id: 'fue-1',
    category: 'fuertes',
    name: 'Costilla Braseada en Su Jugo',
    price: 18.50,
    description: 'Cocción lenta de 8 horas con hierbas de huerta, puré rústico de papa y vegetales de raíz.',
    tags: ['especialidad', 'sin-gluten']
  },
  {
    id: 'fue-2',
    category: 'fuertes',
    name: 'Pollo de Granja al Limón y Estragón',
    price: 15.75,
    description: 'Suprema sellada a la sartén con reducción de caldo casero, papas doradas y ejotes salteados.',
    tags: ['sin-gluten']
  },
  {
    id: 'fue-3',
    category: 'fuertes',
    name: 'Salmón a la Plancha con Costra de Hierbas',
    price: 19.25,
    description: 'Servido sobre arroz cremoso de limón, espárragos tiernos y mantequilla de alcaparras.',
    tags: ['sin-gluten']
  },
  {
    id: 'fue-4',
    category: 'fuertes',
    name: 'Risotto de Hongos Silvestres y Parmesano',
    price: 16.00,
    description: 'Arroz arborio cocinado a fuego lento con mezcla de setas, vino blanco y queso añejo.',
    tags: ['vegetariano', 'sin-gluten']
  },
  {
    id: 'cas-1',
    category: 'casa',
    name: 'Guiso Tradicional de Res al Vino Tinto',
    price: 17.50,
    description: 'Nuestra receta familiar estrella: carne tierna, zanahorias glaseadas y pan campesino para acompañar.',
    tags: ['especialidad']
  },
  {
    id: 'cas-2',
    category: 'casa',
    name: 'Lasaña Casera de Ragú Lento',
    price: 15.50,
    description: 'Láminas de pasta fresca, salsa boloñesa cocinada por 5 horas, bechamel ligera y gratinado al horno.',
    tags: ['especialidad']
  },
  {
    id: 'cas-3',
    category: 'casa',
    name: 'Albóndigas de la Abuela en Salsa de Tomate Asado',
    price: 14.50,
    description: 'Acompañadas de puré suave de papa con aceite de oliva y perejil fresco.',
    tags: []
  },
  {
    id: 'pos-1',
    category: 'postres',
    name: 'Flan Casero de Vainilla Natural',
    price: 6.75,
    description: 'Textura sedosa con caramelo ambarino hecho al momento y crema batida sin azúcar.',
    tags: ['vegetariano', 'sin-gluten']
  },
  {
    id: 'pos-2',
    category: 'postres',
    name: 'Tarta Tibia de Manzana y Canela',
    price: 7.50,
    description: 'Masa quebrada artesanal rellena de manzanas caramelizadas, servida con helado de crema.',
    tags: ['especialidad', 'vegetariano']
  },
  {
    id: 'pos-3',
    category: 'postres',
    name: 'Limonada de Hierbabuena y Jengibre',
    price: 4.50,
    description: 'Preparada al instante con limones frescos, infusión natural de jengibre y menta de huerta.',
    tags: ['vegetariano', 'sin-gluten']
  },
  {
    id: 'pos-4',
    category: 'postres',
    name: 'Café de Especialidad y Té en Hebras',
    price: 3.75,
    description: 'Espresso, americano o selección de tés herbales para cerrar la sobremesa.',
    tags: ['vegetariano', 'sin-gluten']
  }
];

const TAG_LABELS = {
  especialidad: 'Especialidad',
  vegetariano: 'Vegetariano',
  'sin-gluten': 'Sin gluten'
};

const STORAGE_KEY = 'rinconcito_casero_last_booking';

/* ==========================================================================
   3. DOM Utilities & State
   ========================================================================== */
const state = {
  category: 'todos',
  diet: 'all',
  query: ''
};

function formatPrice(amount) {
  return `${RESTAURANT_CONFIG.currencySymbol}${amount.toFixed(2)}`;
}

function parseTimeToMinutes(timeStr) {
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + m;
}

/* ==========================================================================
   4. Live Open/Closed Status
   ========================================================================== */
function updateLiveStatus() {
  const statusEl = document.getElementById('live-status');
  if (!statusEl) return;

  const textEl = statusEl.querySelector('.status-text');
  const now = new Date();
  const daySchedule = RESTAURANT_CONFIG.schedule[now.getDay()];

  if (!daySchedule) {
    statusEl.classList.add('is-closed');
    statusEl.classList.remove('is-open');
    textEl.textContent = 'Cerrado hoy (Lunes)';
    return;
  }

  const currentMins = now.getHours() * 60 + now.getMinutes();
  const openMins = parseTimeToMinutes(daySchedule.open);
  const closeMins = parseTimeToMinutes(daySchedule.close);

  if (currentMins >= openMins && currentMins < closeMins) {
    statusEl.classList.add('is-open');
    statusEl.classList.remove('is-closed');
    textEl.textContent = `Abierto · Hasta ${daySchedule.close}`;
  } else {
    statusEl.classList.add('is-closed');
    statusEl.classList.remove('is-open');
    textEl.textContent = `Cerrado · Abre ${daySchedule.open}`;
  }
}

/* ==========================================================================
   5. Menu Rendering & Filtering
   ========================================================================== */
function renderMenu() {
  const grid = document.getElementById('menu-grid');
  const emptyEl = document.getElementById('menu-empty');
  if (!grid || !emptyEl) return;

  const normalizedQuery = state.query.trim().toLowerCase();

  const filtered = MENU_ITEMS.filter((item) => {
    const matchesCategory = state.category === 'todos' || item.category === state.category;
    const matchesDiet = state.diet === 'all' || item.tags.includes(state.diet);
    const matchesQuery =
      normalizedQuery === '' ||
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesDiet && matchesQuery;
  });

  grid.innerHTML = '';

  if (filtered.length === 0) {
    emptyEl.hidden = false;
    return;
  }

  emptyEl.hidden = true;
  const fragment = document.createDocumentFragment();

  filtered.forEach((item) => {
    const article = document.createElement('article');
    article.className = 'menu-item';

    const topRow = document.createElement('div');
    topRow.className = 'menu-item-top';

    const title = document.createElement('h3');
    title.className = 'menu-item-name';
    title.textContent = item.name;

    const line = document.createElement('span');
    line.className = 'menu-item-line';
    line.setAttribute('aria-hidden', 'true');

    const price = document.createElement('span');
    price.className = 'menu-item-price';
    price.textContent = formatPrice(item.price);

    topRow.append(title, line, price);

    const desc = document.createElement('p');
    desc.className = 'menu-item-desc';
    desc.textContent = item.description;

    article.append(topRow, desc);

    if (item.tags.length > 0) {
      const tagsWrap = document.createElement('div');
      tagsWrap.className = 'menu-item-tags';
      item.tags.forEach((tag) => {
        const span = document.createElement('span');
        span.className = 'menu-tag';
        span.textContent = TAG_LABELS[tag] || tag;
        tagsWrap.appendChild(span);
      });
      article.appendChild(tagsWrap);
    }

    fragment.appendChild(article);
  });

  grid.appendChild(fragment);
}

function initMenuControls() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const dietButtons = document.querySelectorAll('.pill-filter');
  const searchInput = document.getElementById('menu-search');

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabButtons.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      state.category = btn.dataset.category;
      renderMenu();
    });
  });

  dietButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      dietButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.diet = btn.dataset.diet;
      renderMenu();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.query = e.target.value;
      renderMenu();
    });
  }
}

/* ==========================================================================
   6. Navigation & Scroll Reveal
   ========================================================================== */
function initNavigation() {
  const header = document.getElementById('site-header');
  const toggleBtn = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const drawerLinks = document.querySelectorAll('.mobile-nav-link, .mobile-drawer-footer a');

  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY > 16) {
        header?.classList.add('is-scrolled');
      } else {
        header?.classList.remove('is-scrolled');
      }
    },
    { passive: true }
  );

  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', () => {
      const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      toggleBtn.setAttribute('aria-expanded', String(!isExpanded));
      drawer.hidden = isExpanded;
    });

    drawerLinks.forEach((link) => {
      link.addEventListener('click', () => {
        toggleBtn.setAttribute('aria-expanded', 'false');
        drawer.hidden = true;
      });
    });
  }
}

function initScrollReveal() {
  const elements = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   7. Reservation System & Modal
   ========================================================================== */
function formatReadableDate(isoDate) {
  if (!isoDate) return '';
  const [year, month, day] = isoDate.split('-').map(Number);
  const dateObj = new Date(year, month - 1, day);
  return dateObj.toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

function generateBookingCode() {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `RC-${num}`;
}

function buildBookingSummaryText(booking) {
  const lines = [
    `Reservación — ${RESTAURANT_CONFIG.name}`,
    `Código: ${booking.code}`,
    `Nombre: ${booking.name}`,
    `Teléfono: ${booking.phone}`,
    `Fecha: ${formatReadableDate(booking.date)}`,
    `Horario: ${booking.time}`,
    `Personas: ${booking.guests}`,
    `Zona: ${booking.zone}`
  ];
  if (booking.notes) {
    lines.push(`Notas: ${booking.notes}`);
  }
  return lines.join('\n');
}

function showBookingModal(booking) {
  const modal = document.getElementById('confirmation-modal');
  const codeEl = document.getElementById('ticket-code');
  const detailsEl = document.getElementById('ticket-details');
  const feedbackEl = document.getElementById('copy-feedback');

  if (!modal || !codeEl || !detailsEl) return;

  codeEl.textContent = booking.code;
  feedbackEl.textContent = '';

  const rows = [
    ['Titular', booking.name],
    ['Fecha', formatReadableDate(booking.date)],
    ['Horario', booking.time],
    ['Personas', `${booking.guests}`],
    ['Zona', booking.zone],
    ['Teléfono', booking.phone]
  ];
  if (booking.notes) {
    rows.push(['Notas', booking.notes]);
  }

  detailsEl.innerHTML = '';
  rows.forEach(([label, value]) => {
    const row = document.createElement('div');
    row.className = 'ticket-row';

    const dt = document.createElement('dt');
    dt.textContent = label;

    const dd = document.createElement('dd');
    dd.textContent = value;

    row.append(dt, dd);
    detailsEl.appendChild(row);
  });

  modal.dataset.summary = buildBookingSummaryText(booking);
  modal.hidden = false;
  document.getElementById('modal-close')?.focus();
}

function loadSavedBookingBanner() {
  const banner = document.getElementById('saved-booking-banner');
  const textEl = document.getElementById('saved-booking-text');
  const viewBtn = document.getElementById('view-saved-booking');
  if (!banner || !textEl || !viewBtn) return;

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const booking = JSON.parse(raw);
    textEl.textContent = `${booking.code} · ${formatReadableDate(booking.date)} a las ${booking.time} (${booking.guests} pers.)`;
    banner.hidden = false;
    viewBtn.onclick = () => showBookingModal(booking);
  } catch {
    // Ignore storage parse errors
  }
}

function initReservationForm() {
  const form = document.getElementById('reservation-form');
  const dateInput = document.getElementById('res-date');
  const timeInput = document.getElementById('res-time');
  const slotButtons = document.querySelectorAll('.slot-btn');
  const modal = document.getElementById('confirmation-modal');
  const closeBtn = document.getElementById('modal-close');
  const copyBtn = document.getElementById('copy-booking-btn');
  const feedbackEl = document.getElementById('copy-feedback');

  if (!form || !dateInput || !timeInput) return;

  // Set default and minimum date to today
  const today = new Date();
  const isoToday = today.toISOString().split('T')[0];
  dateInput.min = isoToday;
  dateInput.value = isoToday;

  // Time slot selection
  slotButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      slotButtons.forEach((b) => {
        b.classList.remove('is-selected');
        b.setAttribute('aria-checked', 'false');
      });
      btn.classList.add('is-selected');
      btn.setAttribute('aria-checked', 'true');
      timeInput.value = btn.dataset.time;
    });
  });

  // Form validation and submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('res-name');
    const phoneInput = document.getElementById('res-phone');
    const guestsSelect = document.getElementById('res-guests');
    const zoneSelect = document.getElementById('res-zone');
    const notesInput = document.getElementById('res-notes');

    const errDate = document.getElementById('err-date');
    const errName = document.getElementById('err-name');
    const errPhone = document.getElementById('err-phone');

    errDate.textContent = '';
    errName.textContent = '';
    errPhone.textContent = '';

    let isValid = true;

    if (!dateInput.value) {
      errDate.textContent = 'Selecciona una fecha.';
      isValid = false;
    } else {
      const [y, m, d] = dateInput.value.split('-').map(Number);
      const selectedDay = new Date(y, m - 1, d).getDay();
      if (selectedDay === 1) {
        errDate.textContent = 'Los lunes permanecemos cerrados. Elige otro día.';
        isValid = false;
      }
    }

    if (nameInput.value.trim().length < 2) {
      errName.textContent = 'Ingresa tu nombre completo.';
      isValid = false;
    }

    const phoneClean = phoneInput.value.replace(/[^\d+]/g, '');
    if (phoneClean.length < 7) {
      errPhone.textContent = 'Ingresa un teléfono de contacto válido.';
      isValid = false;
    }

    if (!isValid) return;

    const booking = {
      code: generateBookingCode(),
      date: dateInput.value,
      time: timeInput.value,
      guests: guestsSelect.value,
      zone: zoneSelect.value,
      name: nameInput.value.trim(),
      phone: phoneInput.value.trim(),
      notes: notesInput.value.trim()
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(booking));
    } catch {
      // Ignore storage quota errors
    }

    loadSavedBookingBanner();
    showBookingModal(booking);
    form.reset();
    dateInput.value = isoToday;
  });

  // Modal controls
  const closeModal = () => {
    if (modal) modal.hidden = true;
  };

  closeBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) {
      closeModal();
    }
  });

  copyBtn?.addEventListener('click', async () => {
    if (!modal?.dataset.summary) return;
    try {
      await navigator.clipboard.writeText(modal.dataset.summary);
      feedbackEl.textContent = 'Resumen copiado al portapapeles.';
    } catch {
      feedbackEl.textContent = 'No se pudo copiar automáticamente. Selecciona el texto manualmente.';
    }
  });
}

/* ==========================================================================
   8. Initialization
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  updateLiveStatus();
  setInterval(updateLiveStatus, 60000);

  renderMenu();
  initMenuControls();
  initNavigation();
  initScrollReveal();
  initReservationForm();
  loadSavedBookingBanner();
});
