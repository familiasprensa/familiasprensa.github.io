/* ==========================================================================
   Familias Protegiendo A Su País A.C. — Lógica de Sala de Prensa
   Para agregar nuevas noticias o comunicados: edita data/comunicados.json
   (y también FALLBACK_POSTS si deseas vista previa local sin servidor).
   ========================================================================== */

const FALLBACK_POSTS = [
  {
    id: "apertura-sala-de-prensa",
    folio: "COM-001",
    categoria: "Comunicados",
    destacado: true,
    ejemplo: true,
    titulo: "Familias Protegiendo A Su País A.C. abre su Sala de Prensa Oficial",
    resumen:
      "Este espacio digital concentrará comunicados oficiales, boletines informativos, convocatorias y material gráfico para periodistas, medios de comunicación y la ciudadanía.",
    fecha: "2026-12-29",
    lectura: "2 min de lectura",
    imagen: "assets/hero-familias.jpg",
    imagenAlt: "Familias reunidas en una plaza histórica de México al atardecer",
    contenido: [
      "Con el objetivo de fortalecer la comunicación directa con los medios y ofrecer información verificable a la sociedad, Familias Protegiendo A Su País A.C. pone en marcha su Sala de Prensa Oficial.",
      "A través de este portal, periodistas y ciudadanía podrán consultar de forma ordenada y gratuita:",
      [
        "Comunicados y posicionamientos oficiales debidamente fechados y foliados.",
        "Boletines informativos y resúmenes de actividades comunitarias.",
        "Galería fotográfica y kit de prensa con el escudo institucional en alta resolución."
      ],
      "Nota editorial: este es un comunicado de ejemplo inicial. Cuando nos envíes tu primer boletín real, fotografías o posicionamiento por el chat, lo reemplazaremos de inmediato."
    ]
  },
  {
    id: "lineamientos-para-medios",
    folio: "BOL-001",
    categoria: "Boletines",
    destacado: false,
    ejemplo: true,
    titulo: "Guía de atención a medios y solicitudes de entrevista",
    resumen:
      "Procedimiento sugerido para periodistas, reporteros y productores que requieran información oficial, posturas institucionales o material gráfico.",
    fecha: "2026-12-28",
    lectura: "2 min de lectura",
    imagen: "assets/sala-prensa.jpg",
    imagenAlt: "Podio institucional de sala de prensa con micrófonos y carpetas",
    contenido: [
      "El equipo de comunicación de Familias Protegiendo A Su País A.C. atiende solicitudes de medios impresos, digitales, radio y televisión bajo criterios de claridad, respeto y oportunidad.",
      "Para agilizar la atención de cualquier solicitud periodística, recomendamos incluir:",
      [
        "Nombre del periodista y del medio de comunicación.",
        "Tema de la entrevista, comunicado o dato requerido.",
        "Fecha límite de publicación o transmisión."
      ],
      "Nota editorial: este espacio es una plantilla editable. En cuanto nos compartas tus datos de contacto de prensa (correo, teléfono o ciudad), los integraremos aquí."
    ]
  },
  {
    id: "encuentros-dialogo-comunitario",
    folio: "EVT-001",
    categoria: "Eventos",
    destacado: false,
    ejemplo: true,
    titulo: "Agenda de foros y encuentros con familias",
    resumen:
      "Espacio reservado para anunciar próximas conferencias de prensa, talleres cívicos, jornadas comunitarias y convocatorias abiertas.",
    fecha: "2026-12-27",
    lectura: "1 min de lectura",
    imagen: "assets/dialogo-comunitario.jpg",
    imagenAlt: "Familias participando en un diálogo comunitario en salón iluminado",
    contenido: [
      "En esta sección se publicarán las convocatorias a ruedas de prensa, encuentros informativos y actividades realizadas junto a las familias en distintas comunidades.",
      "Cada evento podrá incluir fecha, hora, sede, programa y enlace de registro o acreditación para medios.",
      "Nota editorial: envíanos por el chat la información de tu próximo evento (título, fecha, lugar y fotos) para publicarlo en esta portada."
    ]
  }
];

const GALLERY_ITEMS = [
  {
    src: "assets/hero-familias.jpg",
    titulo: "Unidad y participación familiar",
    meta: "Imagen editorial de portada · Uso ilustrativo",
    alt: "Familias conversando en plaza pública histórica de México al atardecer"
  },
  {
    src: "assets/sala-prensa.jpg",
    titulo: "Sala de conferencias y comunicados",
    meta: "Atención a medios · Uso ilustrativo",
    alt: "Podio con micrófonos y carpetas de prensa en sala institucional"
  },
  {
    src: "assets/dialogo-comunitario.jpg",
    titulo: "Diálogo y orientación comunitaria",
    meta: "Foros y talleres · Uso ilustrativo",
    alt: "Reunión comunitaria de familias en un salón iluminado"
  }
];

let allPosts = [...FALLBACK_POSTS];
let activeFilter = "Todos";
let searchQuery = "";

const el = (id) => document.getElementById(id);

function formatDateES(isoDate) {
  if (!isoDate) return "";
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  return dt.toLocaleDateString("es-MX", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showToast(message) {
  const toast = el("toast");
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 2800);
}

function renderDateAndYear() {
  const now = new Date();
  const dateStr = now.toLocaleDateString("es-MX", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
  const dateEl = el("current-date");
  if (dateEl) {
    dateEl.textContent = dateStr.charAt(0).toUpperCase() + dateStr.slice(1);
    dateEl.setAttribute("datetime", now.toISOString().slice(0, 10));
  }
  const yearEl = el("footer-year");
  if (yearEl) yearEl.textContent = now.getFullYear();
}

function getFeaturedLabel(categoria) {
  const map = {
    Comunicados: "Comunicado destacado",
    Noticias: "Noticia destacada",
    Eventos: "Evento destacado",
    Boletines: "Boletín destacado"
  };
  return map[categoria] || `${categoria} destacado`;
}

function renderHero() {
  const hero = el("hero-article");
  if (!hero || !allPosts.length) return;
  const featured = allPosts.find((p) => p.destacado) || allPosts[0];
  hero.innerHTML = `
    <div class="hero-card__media">
      <img src="${escapeHTML(featured.imagen)}" alt="${escapeHTML(featured.imagenAlt || featured.titulo)}" />
    </div>
    <div class="hero-card__body">
      <div class="eyebrow-row">
        <span class="category-label">${escapeHTML(getFeaturedLabel(featured.categoria))}</span>
        ${featured.ejemplo ? '<span class="sample-tag">Ejemplo editable</span>' : ""}
      </div>
      <h1 class="hero-card__title">${escapeHTML(featured.titulo)}</h1>
      <p class="hero-card__excerpt">${escapeHTML(featured.resumen)}</p>
      <div class="meta-line">
        <time datetime="${escapeHTML(featured.fecha)}">${formatDateES(featured.fecha)}</time>
        <span class="meta-dot" aria-hidden="true"></span>
        <span>Folio ${escapeHTML(featured.folio || "OFICIAL")}</span>
        <span class="meta-dot" aria-hidden="true"></span>
        <span>${escapeHTML(featured.lectura || "2 min")}</span>
      </div>
      <button type="button" class="btn btn--primary" data-open-post="${escapeHTML(featured.id)}">
        Leer comunicado completo →
      </button>
    </div>
  `;
}

function renderPosts() {
  const grid = el("posts-grid");
  const empty = el("empty-state");
  if (!grid) return;

  const q = searchQuery.trim().toLowerCase();
  const filtered = allPosts.filter((post) => {
    const matchesCat = activeFilter === "Todos" || post.categoria === activeFilter;
    if (!matchesCat) return false;
    if (!q) return true;
    return (
      post.titulo.toLowerCase().includes(q) ||
      post.resumen.toLowerCase().includes(q) ||
      post.categoria.toLowerCase().includes(q) ||
      (post.folio || "").toLowerCase().includes(q)
    );
  });

  if (!filtered.length) {
    grid.innerHTML = "";
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  grid.innerHTML = filtered
    .map(
      (post) => `
      <article class="post-card">
        <div class="post-card__media">
          <img src="${escapeHTML(post.imagen)}" alt="${escapeHTML(post.imagenAlt || post.titulo)}" loading="lazy" />
        </div>
        <div class="post-card__body">
          <div class="eyebrow-row">
            <span class="category-label">${escapeHTML(post.categoria)}</span>
            ${post.ejemplo ? '<span class="sample-tag">Ejemplo editable</span>' : ""}
          </div>
          <div class="meta-line">
            <time datetime="${escapeHTML(post.fecha)}">${formatDateES(post.fecha)}</time>
          </div>
          <h3 class="post-card__title">${escapeHTML(post.titulo)}</h3>
          <p class="post-card__excerpt">${escapeHTML(post.resumen)}</p>
          <div class="post-card__footer">
            <button type="button" class="post-card__link" data-open-post="${escapeHTML(post.id)}">
              Leer más →
            </button>
            <span class="post-card__folio">${escapeHTML(post.folio || "")}</span>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function renderGallery() {
  const grid = el("gallery-grid");
  if (!grid) return;
  grid.innerHTML = GALLERY_ITEMS.map(
    (item, idx) => `
      <figure class="gallery-item" tabindex="0" role="button" data-open-gallery="${idx}" aria-label="Ampliar: ${escapeHTML(item.titulo)}">
        <div class="gallery-item__img-wrap">
          <img src="${escapeHTML(item.src)}" alt="${escapeHTML(item.alt)}" loading="lazy" />
        </div>
        <figcaption>
          <span class="gallery-item__title">${escapeHTML(item.titulo)}</span>
          <span class="gallery-item__meta">${escapeHTML(item.meta)}</span>
        </figcaption>
      </figure>
    `
  ).join("");
}

function openPostModal(postId) {
  const post = allPosts.find((p) => p.id === postId);
  if (!post) return;

  const contentHTML = (post.contenido || [])
    .map((block) => {
      if (Array.isArray(block)) {
        return `<ul>${block.map((li) => `<li>${escapeHTML(li)}</li>`).join("")}</ul>`;
      }
      return `<p>${escapeHTML(block)}</p>`;
    })
    .join("");

  el("modal-content").innerHTML = `
    <img src="${escapeHTML(post.imagen)}" alt="${escapeHTML(post.imagenAlt || post.titulo)}" class="modal__hero" />
    <div class="modal__body">
      <div class="eyebrow-row">
        <span class="category-label">${escapeHTML(post.categoria)}</span>
        ${post.ejemplo ? '<span class="sample-tag">Ejemplo editable</span>' : ""}
      </div>
      <h2 class="modal__title" id="modal-title">${escapeHTML(post.titulo)}</h2>
      <div class="meta-line">
        <time datetime="${escapeHTML(post.fecha)}">${formatDateES(post.fecha)}</time>
        <span class="meta-dot" aria-hidden="true"></span>
        <span>Folio ${escapeHTML(post.folio || "OFICIAL")}</span>
        <span class="meta-dot" aria-hidden="true"></span>
        <span>Familias Protegiendo A Su País A.C.</span>
      </div>
      <div class="modal__prose">
        ${contentHTML}
      </div>
      <div class="modal__actions">
        <button type="button" class="btn btn--primary btn--sm" id="copy-post-link" data-post-id="${escapeHTML(post.id)}">
          Copiar enlace
        </button>
        <button type="button" class="btn btn--secondary btn--sm" id="print-post">
          Imprimir / Guardar PDF
        </button>
      </div>
    </div>
  `;

  el("article-modal").hidden = false;
  document.body.style.overflow = "hidden";
  history.replaceState(null, "", `#nota=${encodeURIComponent(post.id)}`);

  el("copy-post-link").addEventListener("click", () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#nota=${encodeURIComponent(post.id)}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl).then(() => showToast("Enlace del comunicado copiado"));
    } else {
      showToast("Enlace listo para compartir");
    }
  });

  el("print-post").addEventListener("click", () => window.print());
}

function closePostModal() {
  el("article-modal").hidden = true;
  document.body.style.overflow = "";
  if (window.location.hash.startsWith("#nota=")) {
    history.replaceState(null, "", window.location.pathname);
  }
}

function openLightbox(index) {
  const item = GALLERY_ITEMS[index];
  if (!item) return;
  el("lightbox-img").src = item.src;
  el("lightbox-img").alt = item.alt;
  el("lightbox-caption").textContent = `${item.titulo} — ${item.meta}`;
  el("lightbox").hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  el("lightbox").hidden = true;
  document.body.style.overflow = "";
}

function setFilter(category) {
  activeFilter = category;
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    const isActive = btn.dataset.filter === category;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });
  renderPosts();
}

function bindEvents() {
  // Delegación para abrir comunicados y galería
  document.addEventListener("click", (e) => {
    const postBtn = e.target.closest("[data-open-post]");
    if (postBtn) {
      openPostModal(postBtn.dataset.openPost);
      return;
    }

    const galBtn = e.target.closest("[data-open-gallery]");
    if (galBtn) {
      openLightbox(Number(galBtn.dataset.openGallery));
      return;
    }

    if (e.target.hasAttribute("data-close-modal") || e.target.id === "modal-close") {
      closePostModal();
      return;
    }

    if (e.target.hasAttribute("data-close-lightbox") || e.target.id === "lightbox-close") {
      closeLightbox();
      return;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!el("article-modal").hidden) closePostModal();
      if (!el("lightbox").hidden) closeLightbox();
    }
    if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-open-gallery]")) {
      e.preventDefault();
      openLightbox(Number(e.target.dataset.openGallery));
    }
  });

  // Filtros
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => setFilter(btn.dataset.filter));
  });

  // Enlaces del menú que filtran categoría
  document.querySelectorAll("[data-nav-filter]").forEach((link) => {
    link.addEventListener("click", () => {
      setFilter(link.dataset.navFilter);
      const nav = el("main-nav");
      if (nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        el("nav-toggle").setAttribute("aria-expanded", "false");
      }
    });
  });

  // Búsqueda en vivo
  el("search-input").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderPosts();
  });

  el("reset-filters").addEventListener("click", () => {
    searchQuery = "";
    el("search-input").value = "";
    setFilter("Todos");
  });

  // Menú móvil
  el("nav-toggle").addEventListener("click", () => {
    const nav = el("main-nav");
    const open = nav.classList.toggle("is-open");
    el("nav-toggle").setAttribute("aria-expanded", String(open));
  });
}

async function init() {
  renderDateAndYear();
  renderGallery();
  bindEvents();

  try {
    const res = await fetch("data/comunicados.json", { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length) {
        allPosts = data;
      }
    }
  } catch {
    // Fallback automático si se abre localmente con file://
  }

  renderHero();
  renderPosts();

  // Abrir nota directa si llega por enlace compartido (#nota=id)
  if (window.location.hash.startsWith("#nota=")) {
    const id = decodeURIComponent(window.location.hash.replace("#nota=", ""));
    openPostModal(id);
  }
}

init();
