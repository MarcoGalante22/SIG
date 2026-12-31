// Placeholder contact data: replace with the real one.
const contactInformation = {
  email: "contacto@siggalante.com.ar",
  phoneLabel: "+54 11 0000-0000",
  phoneLink: "+541100000000"
};

// Line drawings shown while there are no real photos.
const drawingPaths = {
  plant: "M20 260H380M50 260V150l70 40v-40l70 40v-40l70 40V60h40v200M300 90h20M90 225h30M160 225h30M230 225h30",
  maintenance: "M200 90a60 60 0 1 0 .1 0M200 125a25 25 0 1 0 .1 0M200 60v30M200 210v30M110 150h30M260 150h30M136 86l22 22M242 192l22 22M264 86l-22 22M158 192l-22 22",
  structures: "M30 220H370M30 120H370M30 220l42-100 43 100 42-100 43 100 43-100 42 100 43-100 42 100",
  electrical: "M110 50h180v200H110zM140 90h120M150 130v60M200 130v60M250 130v60M140 160h20M190 145h20M240 175h20M200 250v30"
};

const services = [
  { title: "Mantenimiento industrial", drawing: "maintenance", photo: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=85", description: "Mantenimiento preventivo y correctivo de equipos y líneas de producción. El objetivo es reducir las paradas no programadas." },
  { title: "Montajes y estructuras metálicas", drawing: "structures", photo: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=85", description: "Fabricación y montaje de estructuras, soportes y plataformas. Cada trabajo se adapta a las necesidades de la planta." },
  { title: "Instalaciones eléctricas", drawing: "electrical", photo: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1200&q=85", description: "Tableros, cableado y adecuación de instalaciones industriales. Trabajo ordenado y con foco en la seguridad." }
];

const navigationLinks = [
  { sectionId: "empresa", label: "Empresa" },
  { sectionId: "servicios", label: "Servicios" },
  { sectionId: "proceso", label: "Cómo trabajamos" },
  { sectionId: "contacto", label: "Contacto" }
];

const workSteps = [
  { title: "Consulta", description: "Nos cuenta qué necesita." },
  { title: "Visita técnica", description: "Relevamos el lugar y las condiciones." },
  { title: "Presupuesto", description: "Detallamos tareas, plazos y costos." },
  { title: "Ejecución", description: "Realizamos el trabajo y lo revisamos juntos." }
];

// Renders an <img> when photoSource is provided; otherwise a line drawing.
function renderPhoto(drawingName, photoDescription, photoSource) {
  const content = photoSource
    ? `<img src="${photoSource}" alt="${photoDescription}">`
    : `<svg viewBox="0 0 400 300" role="img" aria-label="${photoDescription}"><path d="${drawingPaths[drawingName]}"/></svg>`;

  return `<figure class="photo">${content}</figure>`;
}

function renderHeader() {
  const links = navigationLinks.map(link => `<a href="#${link.sectionId}">${link.label}</a>`).join("");

  return `<header class="site-header"><div class="wrap header-content">
    <a class="brand" href="#inicio">SIG<small>Soluciones Industriales Galante</small></a>
    <div class="header-tools">
      <nav aria-label="Secciones">${links}</nav>
      <button class="menu-toggle" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="mobile-menu"><span></span></button>
    </div>
  </div></header>
  <div class="mobile-menu" id="mobile-menu" aria-hidden="true"><nav aria-label="Secciones">${links}</nav></div>`;
}

function renderHero() {
  return `<section class="hero" id="inicio">
    <div class="hero-backdrop" role="img" aria-label="Interior de una planta industrial"></div>
    <div class="hero-content wrap">
      <span class="eyebrow">SIG · Soluciones Industriales</span>
      <h1>Soluciones Industriales Galante</h1>
      <p>Respuestas concretas para las necesidades de su industria.</p>
      <div class="hero-actions"><a class="button" href="#contacto">Solicitar presupuesto</a><a class="button secondary" href="#empresa">Conocer la empresa</a></div>
    </div>
    <a class="scroll-cue" href="#empresa" aria-label="Bajar a la sección La empresa"><span></span>Descubrí SIG</a>
  </section>`;
}

function renderAboutSection() {
  return `<section class="wrap split about" id="empresa" data-reveal>
    ${renderPhoto("structures", "estructura metálica industrial", "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=85")}
    <div>
      <h2>La empresa</h2>
      <p>SIG nace para acompañar a industrias y empresas en sus trabajos técnicos. Nuestro objetivo es cumplir con los plazos, trabajar con seguridad y dar un trato directo.</p>
      <ul class="commitments"><li>Cumplimiento de plazos</li><li>Seguridad en cada trabajo</li><li>Trato directo</li></ul>
    </div>
  </section>`;
}

function renderServiceRow(service) {
  return `<article class="split service" data-reveal>
    ${renderPhoto(service.drawing, service.title.toLowerCase(), service.photo)}
    <div class="service-text"><h3>${service.title}</h3><p>${service.description}</p></div>
  </article>`;
}

function renderProcessSection() {
  const steps = workSteps.map(step => `<li><h3>${step.title}</h3><p>${step.description}</p></li>`).join("");

  return `<section class="process" id="proceso"><div class="wrap">
    <h2>Cómo trabajamos</h2>
    <ol class="steps" data-reveal>${steps}</ol>
  </div></section>`;
}

// The whole row calls or writes; the side button copies the value.
function renderContactRow({ iconPath, label, value, linkTarget }) {
  return `<li class="contact-row">
    <a class="contact-link" href="${linkTarget}">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${iconPath}"/></svg>
      <span><span class="contact-label">${label}</span><span class="contact-value">${value}</span></span>
    </a>
    <button class="copy-button" data-copy="${value}" aria-live="polite">Copiar</button>
  </li>`;
}

function renderContactSection() {
  const phoneRow = renderContactRow({
    iconPath: "M5 3h4l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z",
    label: "Llámenos", value: contactInformation.phoneLabel,
    linkTarget: `tel:${contactInformation.phoneLink}`
  });
  const emailRow = renderContactRow({
    iconPath: "M3 5h18v14H3zM3 6l9 7 9-7",
    label: "Escríbanos", value: contactInformation.email,
    linkTarget: `mailto:${contactInformation.email}`
  });

  return `<section class="contact" id="contacto"><div class="wrap split" data-reveal>
    <div>
      <h2>Contacto</h2>
      <p>Cuéntenos qué necesita y coordinamos cómo ayudarlo.</p>
    </div>
    <ul class="contact-list">${phoneRow}${emailRow}</ul>
  </div></section>`;
}

function renderFooter() {
  return `<footer class="site-footer"><div class="wrap footer-content">
    <span>© ${new Date().getFullYear()} SIG, Soluciones Industriales Galante</span>
    <a href="#inicio">Volver arriba</a>
  </div></footer>`;
}

function renderPage() {
  return `<div class="site">
    ${renderHeader()}
    <main>
      ${renderHero()}
      ${renderAboutSection()}
      <section class="services" id="servicios"><div class="wrap">
        <h2>Servicios</h2>
        ${services.map(renderServiceRow).join("")}
      </div></section>
      ${renderProcessSection()}
      ${renderContactSection()}
    </main>
    ${renderFooter()}
  </div>`;
}

const stage = document.getElementById("stage");

const revealObserver = new IntersectionObserver(entries => {
  entries.filter(entry => entry.isIntersecting).forEach(entry => {
    entry.target.classList.add("is-visible");
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.2 });

// At the bottom of the page the last section is marked, even if it never reaches the reading line.
function updateActiveNavigationLink() {
  const readingLinePosition = window.innerHeight * 0.4;
  const pageSections = [...stage.querySelectorAll("main > section")];
  const isAtPageBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  const activeSection = isAtPageBottom
    ? pageSections[pageSections.length - 1]
    : pageSections.filter(section => section.getBoundingClientRect().top <= readingLinePosition).pop();

  stage.querySelectorAll(".site-header nav a").forEach(link => {
    if (link.hash === `#${activeSection?.id}`) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}

// Also jumps to the section named in the URL, because it does not exist until rendered.
function mountPage() {
  stage.innerHTML = renderPage();
  const menuToggle = stage.querySelector(".menu-toggle");
  const mobileMenu = stage.querySelector(".mobile-menu");
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
    mobileMenu.classList.remove("is-open");
    mobileMenu.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
    mobileMenu.classList.toggle("is-open", !isOpen);
    mobileMenu.setAttribute("aria-hidden", String(isOpen));
    document.body.style.overflow = isOpen ? "" : "hidden";
  });
  mobileMenu.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  mobileMenu.addEventListener("click", event => {
    // Close only when the backdrop itself is clicked, not when a menu option is clicked.
    if (event.target === mobileMenu) closeMenu();
  });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });
  stage.querySelectorAll("[data-reveal]").forEach(element => revealObserver.observe(element));
  document.getElementById(location.hash.slice(1))?.scrollIntoView();
  updateActiveNavigationLink();
}

// Shows the result on the button itself and restores its label afterwards.
async function copyContactValue(copyButton) {
  try {
    await navigator.clipboard.writeText(copyButton.dataset.copy);
    copyButton.textContent = "Copiado";
  } catch (error) {
    copyButton.textContent = "No se pudo copiar";
  }
  setTimeout(() => { copyButton.textContent = "Copiar"; }, 1800);
}

stage.addEventListener("click", event => {
  const copyButton = event.target.closest("[data-copy]");
  if (copyButton) copyContactValue(copyButton);
});
window.addEventListener("scroll", updateActiveNavigationLink, { passive: true });
mountPage();
