"use strict";

// Shared by the static page generator and live controls.
const locale = (() => {
  const messages = {
    page: { en: "Felipe Barbosa Franceliano | Data Analyst and Web Developer", es: "Felipe Barbosa Franceliano | Analista de datos y desarrollador web" },
    description: {
      en: "Felipe Barbosa Franceliano’s portfolio. Explore my work in data analysis with Python, SQL and Power BI and the websites I build for businesses.",
      es: "Portafolio de Felipe Barbosa Franceliano. Conoce mi trabajo en análisis de datos con Python, SQL y Power BI y los sitios web que desarrollo para negocios."
    },
    details: { en: "View services", es: "Ver servicios" },
    read: { en: "Read case study", es: "Leer el caso" },
    homeLink: { en: "felipebarbosa. Home", es: "felipebarbosa. Inicio" },
    sections: { en: "Sections", es: "Secciones" },
    home: { en: "Home", es: "Inicio" },
    about: { en: "About", es: "Sobre mí" },
    projects: { en: "Projects", es: "Proyectos" },
    certificates: { en: "Certificates", es: "Certificados" },
    contact: { en: "Contact", es: "Contacto" },
    replay: { en: "Replay intro", es: "Volver a ver la intro" },
    play: { en: "Play intro", es: "Ver intro" },
    watch: { en: "Replay intro", es: "Repetir intro" },
    role: { en: "Data analyst and developer of", es: "Analista de datos y desarrollador de" },
    products: { en: "digital products", es: "productos digitales" },
    web: { en: "websites", es: "sitios web" },
    pages: { en: "web pages", es: "páginas web" },
    portfolios: { en: "portfolios", es: "portafolios" },
    linkedin: { en: "View LinkedIn", es: "Ver LinkedIn" },
    talk: { en: "Discuss a project", es: "Hablar de un proyecto" },
    social: { en: "Social links and contact", es: "Redes sociales y contacto" },
    email: { en: "Email", es: "Correo electrónico" },
    laptop: { en: "Backlit laptop with Mochi in the top bezel", es: "Portátil iluminado con Mochi en el marco superior" },
    headphones: { en: "Tap Mochi’s headphones", es: "Tocar los auriculares de Mochi" },
    mochi: { en: "Play with Mochi", es: "Jugar con Mochi" },
    ghost: { en: "ABOUT", es: "SOBRE MÍ" },
    portrait: { en: "Portrait of Felipe Barbosa Franceliano", es: "Retrato de Felipe Barbosa Franceliano" },
    bio: { en: "About me", es: "Sobre mí" },
    intro: { en: "I’m Felipe Barbosa Franceliano. I have a degree in Business Informatics from FATEC Mauá. I analyze data and build websites, landing pages and portfolios for businesses.", es: "Soy Felipe Barbosa Franceliano, graduado en Informática para Negocios por la FATEC Mauá. Analizo datos y desarrollo sitios web, páginas y portafolios para empresas." },
    data: { en: "I use SQL and Python to bring data together from different sources and fix inconsistencies. In Excel and Power BI, I compare time periods and break down key metrics to see what changed and where to focus first.", es: "Uso SQL y Python para combinar datos de distintas fuentes y corregir inconsistencias. En Excel y Power BI, comparo períodos y desgloso los indicadores para entender qué cambió y decidir por dónde empezar." },
    work: { en: "I build web tools that make everyday tasks quicker and easier. Checklist CCXP brings the event map, giveaways and itinerary together in one place. On MaraMária’s website, visitors can read about each treatment and book directly through WhatsApp. Zipy converts files quickly and privately, right in the browser.", es: "Creo herramientas web prácticas y fáciles de usar. Checklist CCXP reúne el mapa, los regalos y el itinerario del evento en un solo lugar. En el sitio de MaraMária, los visitantes pueden consultar los tratamientos y reservar una cita directamente por WhatsApp. Zipy convierte archivos con rapidez y privacidad en el navegador." },
    profile: { en: "My LinkedIn profile", es: "Mi perfil de LinkedIn" },
    previousProject: { en: "Previous project", es: "Proyecto anterior" },
    nextProject: { en: "Next project", es: "Proyecto siguiente" },
    featured: { en: "Featured projects", es: "Proyectos destacados" },
    ccxpAlt: { en: "Checklist CCXP home screen with links to plan the day, find giveaways and view the map", es: "Pantalla de inicio de Checklist CCXP con opciones para planificar el día, encontrar regalos y abrir el mapa" },
    live: { en: "Live", es: "Publicado" },
    ccxp: { en: "Choose a day, plan your itinerary and check the official map for giveaway locations. You can also install the checklist on your phone.", es: "Elige el día, organiza tu recorrido y consulta el mapa oficial y los puntos de entrega de regalos. También puedes instalar la lista en tu móvil." },
    openList: { en: "Open checklist", es: "Abrir la lista" },
    zipyAlt: { en: "Zipy’s format selector and file drop area", es: "Selector de formatos y zona para soltar archivos en Zipy" },
    zipy: { en: "Drag or paste a file to convert Word to PDF or Excel to CSV. You can also merge several PDFs into one document.", es: "Arrastra o pega un archivo para convertir Word a PDF o Excel a CSV. También puedes combinar varios PDF en un solo documento." },
    openZipy: { en: "Open Zipy", es: "Abrir Zipy" },
    maraAlt: { en: "MaraMária treatment page with a booking link", es: "Página de MaraMária con la descripción del tratamiento y el enlace para reservar" },
    mara: { en: "I built MaraMária’s website so visitors can explore the different types of massage and book an appointment directly through WhatsApp.", es: "Creé el sitio de MaraMária para que los visitantes puedan conocer los tipos de masaje y reservar una cita directamente por WhatsApp." },
    visit: { en: "Visit website", es: "Visitar el sitio" },
    progress: { en: "In development", es: "En desarrollo" },
    dashboard: { en: "I’m building a dashboard for small and medium-sized businesses to track key metrics. I use Python and Pandas to prepare the data, Plotly for charts and Streamlit for the interface.", es: "Estoy desarrollando un panel para que las pequeñas y medianas empresas puedan seguir sus indicadores. Uso Python y Pandas para preparar los datos, Plotly para los gráficos y Streamlit para la interfaz." },
    inquiry: { en: "Let’s discuss a project", es: "Hablemos de un proyecto" },
    previousCert: { en: "Previous certificate", es: "Certificado anterior" },
    nextCert: { en: "Next certificate", es: "Certificado siguiente" },
    zoom: { en: "Enlarge", es: "Ampliar" },
    sites: { en: "Websites", es: "Sitios web" },
    pageService: { en: "Web pages", es: "Páginas web" },
    portfolioService: { en: "Portfolios", es: "Portafolios" },
    dashboards: { en: "Dashboards", es: "Paneles" },
    reports: { en: "Reports", es: "Informes" },
    automation: { en: "Automation", es: "Automatización" },
    analysis: { en: "Data analysis", es: "Análisis de datos" },
    jobs: { en: "Data analyst openings", es: "Vacantes en análisis de datos" },
    network: { en: "Message me on LinkedIn", es: "Escríbeme por LinkedIn" },
    services: { en: "Websites, pages and portfolios", es: "Sitios web, páginas y portafolios" },
    quote: { en: "Get a quote on WhatsApp", es: "Pide un presupuesto por WhatsApp" },
    resume: { en: "Résumé (PDF)", es: "Currículum en PDF" },
    download: { en: "Download résumé", es: "Descargar currículum" },
    top: { en: "Back to top", es: "Volver al inicio" },
    close: { en: "Close certificate", es: "Cerrar certificado" },
    viewPrev: { en: "View previous certificate", es: "Ver el certificado anterior" },
    viewNext: { en: "View next certificate", es: "Ver el siguiente certificado" },
    privacy: { en: "Privacy Policy and Terms of Use", es: "Política de privacidad y términos de uso" },
    updated: { en: "Last updated on December 29, 2026", es: "Última actualización el 29/12/2026" },
    policy: { en: "Privacy Policy", es: "Política de privacidad" },
    storage: { en: "When you choose a theme or language, your browser saves that preference on your device using localStorage and applies it on future visits. The theme stays on your device. When you open an English or Spanish page, the URL sent to the hosting provider includes the language.", es: "Cuando eliges un tema o un idioma, el navegador guarda esa preferencia en el almacenamiento local (localStorage) de tu dispositivo para aplicarla en futuras visitas. El tema se guarda en tu dispositivo. Al abrir una página en inglés o español, la dirección enviada al proveedor de alojamiento incluye el idioma." },
    clearPreferences: { en: "You can change your preferences in the menu or remove them by clearing this site’s data in your browser. If storage is blocked, your choices apply only until you reload the page.", es: "Puedes cambiar tus preferencias en el menú o eliminarlas borrando los datos de este sitio en el navegador. Si el almacenamiento está bloqueado, tus elecciones solo se mantienen hasta que recargues la página." },
    tracking: { en: "This portfolio uses no tracking cookies, visitor analytics or contact forms and has no database of its own.", es: "Este portafolio no usa cookies de seguimiento, herramientas de análisis de visitas ni formularios de contacto, y no tiene una base de datos propia." },
    terms: { en: "Terms of Use", es: "Términos de uso" },
    hosting: { en: "GitHub Pages logs visitors’ IP addresses for security. External sites such as LinkedIn and WhatsApp have their own policies. If you message me, I’ll use the information you send to reply.", es: "GitHub Pages registra las direcciones IP de los visitantes por seguridad. Los sitios externos como LinkedIn y WhatsApp tienen sus propias políticas. Si me escribes, usaré la información que envíes para responderte." },
    rights: { en: "Projects and certificates are available for viewing. Trademarks and images belong to their respective owners. For permission to reuse material or for privacy questions, email", es: "Los proyectos y certificados se muestran para consulta. Las marcas e imágenes pertenecen a sus respectivos titulares. Para solicitar permiso de uso o hacer una consulta sobre privacidad, escribe a" },
    copyright: { en: "© 2026 Felipe Barbosa Franceliano. All rights reserved.", es: "© 2026 Felipe Barbosa Franceliano. Todos los derechos reservados." },
    missingTitle: { en: "Page not found | Felipe Barbosa Franceliano", es: "Página no encontrada | Felipe Barbosa Franceliano" },
    missing: { en: "Page not found", es: "Página no encontrada" },
    missingInfo: { en: "The address may be incomplete or the link may have changed.", es: "Puede que la dirección esté incompleta o que el enlace haya cambiado." },
    returnHome: { en: "← Back to home", es: "← Volver al inicio" },
    language: { en: "Language", es: "Idioma" },
    pause: { "pt-BR": "Pausar animações", en: "Pause animations", es: "Pausar animaciones" },
    resumeAnimations: { "pt-BR": "Retomar animações", en: "Resume animations", es: "Reanudar animaciones" },
    pauseTools: { "pt-BR": "Pausar faixa de competências", en: "Pause skills ticker", es: "Pausar la lista de herramientas" },
    resumeTools: { "pt-BR": "Retomar faixa de competências", en: "Resume skills ticker", es: "Reanudar la lista de herramientas" },
    pauseServices: { "pt-BR": "Pausar faixa de serviços", en: "Pause services ticker", es: "Pausar la lista de servicios" },
    resumeServices: { "pt-BR": "Retomar faixa de serviços", en: "Resume services ticker", es: "Reanudar la lista de servicios" },
    light: { "pt-BR": "Ativar tema claro", en: "Switch to light mode", es: "Activar el tema claro" },
    reading: { "pt-BR": "Ativar modo Leitura", en: "Switch to reading mode", es: "Activar el modo lectura" },
    dark: { "pt-BR": "Ativar tema escuro", en: "Switch to dark mode", es: "Activar el tema oscuro" },
    enlarge: { "pt-BR": "Ampliar", en: "Enlarge", es: "Ampliar" },
    center: { "pt-BR": "Centralizar", en: "Center", es: "Centrar" },
  };

  if (typeof document === "undefined") {
    module.exports = messages;
    return;
  }

  const storageKey = "portfolio.language";
  const links = [...document.querySelectorAll(".languages a")];
  const root = new URL(".", document.currentScript.src);
  const initial = document.documentElement.lang;
  let language = "pt-BR";
  const bindings = [];

  // Bind only the label itself. Keep nested SVGs, links and animated spans alive.
  for (const name of ["text", "aria-label", "title", "alt", "content"]) {
    const attr = "data-i18n-" + name;
    for (const el of document.querySelectorAll("[" + attr + "]")) {
      const key = el.getAttribute(attr);
      const pt = el.getAttribute("data-pt-" + name);
      if (name === "text") {
        const node = [...el.childNodes].find(n => n.nodeType === Node.TEXT_NODE && n.data.trim());
        const original = node.data;
        bindings.push(() => {
          node.data = original.replace(original.trim(), () => messages[key][language] ?? pt ?? original.trim());
        });
      } else {
        const original = el.getAttribute(name);
        bindings.push(() => el.setAttribute(name, messages[key][language] ?? pt ?? original));
      }
    }
  }

  function apply(value) {
    if (!["pt-BR", "en", "es"].includes(value)) return;
    language = value;
    document.documentElement.lang = language;
    for (const update of bindings) update();
    if (!links.length) return; // The 404 page has no language routes.
    for (const link of links)
      link.setAttribute("aria-current", String(link.lang === language));
    const target = new URL(language === "pt-BR" ? "./" : language + "/", root);
    const canonical = document.querySelector('link[rel="alternate"][hreflang="' + language + '"]').href;
    document.querySelector('link[rel="canonical"]').href = canonical;
    document.querySelector('[property="og:url"]').content = canonical;
    document.querySelector('[property="og:locale"]').content =
      { "pt-BR": "pt_BR", en: "en_US", es: "es_ES" }[language];
    const schema = document.querySelector('script[type="application/ld+json"]');
    const graph = JSON.parse(schema.textContent);
    const page = graph["@graph"].find(item => item["@type"] === "ProfilePage");
    Object.assign(page, { url: canonical, inLanguage: language, name: document.title });
    const person = graph["@graph"].find(item => item["@type"] === "Person");
    person.jobTitle = messages.role[language]
      ? messages.role[language] + " " + messages.products[language]
      : "Analista de dados e desenvolvedor de produtos digitais";
    schema.textContent = JSON.stringify(graph);
    if (location.pathname !== target.pathname && /^https?:$/.test(location.protocol)) {
      history.replaceState(history.state, "", target.pathname + location.search + location.hash);
    }
    document.dispatchEvent(new Event("portfolio:language"));
  }

  // Keep the film, scroll and focus intact when swapping language in place.
  // Resolve shared files before changing the document's directory.
  if (links.length) {
    for (const link of links) link.href = new URL(link.getAttribute("href"), location.href).href;
    const files = '[src*="assets/"], [href*="assets/"], source[srcset], link[rel="icon"]';
    for (const el of document.querySelectorAll(files)) {
      for (const attr of ["src", "href", "srcset"]) {
        if (el.hasAttribute(attr)) el.setAttribute(attr, new URL(el.getAttribute(attr), location.href).href);
      }
    }
  }
  for (const link of links) {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      apply(link.lang);
      try {
        localStorage.setItem(storageKey, language);
      } catch {
        // The selected URL remains usable without storage.
      }
    });
  }
  let saved;
  try {
    saved = localStorage.getItem(storageKey);
  } catch {
    // Keep the static language.
  }
  language = initial;
  if (initial === "pt-BR" && saved && saved !== initial) apply(saved);
  return { text: key => messages[key][language] };
})();
