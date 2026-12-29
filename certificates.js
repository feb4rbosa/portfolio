(() => {
  const fan = document.querySelector("#fan"),
    cards = [...fan.children];
  const viewer = document.querySelector("#viewer"),
    enlarged = viewer.querySelector("img");
  const legend = document.querySelector(".legend"),
    controls = document.querySelector(".cert-controls");
  if (!cards.length || !viewer.showModal) return;
  let index = 0,
    origin = null;
  const count = cards.length;
  const zoom = document.querySelector("#zoom");
  // Translate captions only. The original documents stay intact.
  const courses = {
    "Introdução à Ciência de Dados": { en: "Introduction to Data Science", es: "Introducción a la ciencia de datos" },
    "Python Essentials 1": { es: "Fundamentos de Python 1" },
    "JavaScript Essentials 1": { es: "Fundamentos de JavaScript 1" },
    "JavaScript Essentials 2": { es: "Fundamentos de JavaScript 2" },
    "Endpoint Security": { es: "Seguridad de endpoints" },
    "GitHub Foundations": { es: "Fundamentos de GitHub" },
    "Intermediate Git": { es: "Git intermedio" },
    "Imersão Agentes IA": { en: "AI Agents Workshop", es: "Taller de agentes de IA" },
    "Intensivão de Claude": { en: "Claude Intensive Course", es: "Curso intensivo de Claude" },
    "Qualidade no Atendimento ao Cliente": { en: "Customer Service Quality", es: "Calidad en la atención al cliente" },
  };
  const originals = cards.map(card => ({ ...card.dataset }));
  function translateCourses() {
    const lang = document.documentElement.lang;
    cards.forEach((card, i) => {
      const { course, provider } = originals[i];
      card.dataset.course = courses[course]?.[lang] ?? course;
      card.dataset.provider = lang === "en" ? provider.replace("3 horas", "3 hours") : provider;
      card.querySelector("img").alt = card.dataset.course + ", " + card.dataset.provider;
    });
    select(index);
  }
  document.addEventListener("portfolio:language", translateCourses);
  function select(n) {
    index = (n + count) % count;
    cards.forEach((a, i) => {
      const half = Math.floor(count / 2);
      const d = ((i - index + count + half) % count) - half;
      a.style.setProperty("--sign", Math.sign(d));
      a.style.setProperty("--depth-index", Math.abs(d));
      a.dataset.position =
        d === 0
          ? "front"
          : Math.abs(d) === 1
            ? "side"
            : Math.abs(d) === 2
              ? "outer"
              : "back";
      a.tabIndex = d === 0 ? 0 : -1;
      a.inert = Math.abs(d) > 2;
      a.setAttribute(
        "aria-label",
        locale.text(d === 0 ? "enlarge" : "center") + " " + a.dataset.course,
      );
    });
    const item = cards[index],
      { course, provider } = item.dataset;
    legend.querySelector("strong").textContent = course;
    legend.querySelector("div span").textContent = provider;
    for (const area of [viewer, controls])
      area.querySelector("output").textContent = index + 1 + " / " + count;
    if (viewer.open) {
      viewer.querySelector("h2").textContent = course + " · " + provider;
      enlarged.src = item.href;
      enlarged.alt = item.querySelector("img").alt;
    }
  }
  function open(i, trigger) {
    origin = trigger;
    viewer.showModal();
    select(i);
  }
  zoom.onclick = () => open(index, zoom);
  viewer.onclose = () =>
    (origin === zoom ? zoom : cards[index]).focus({ preventScroll: true });
  for (const area of [controls, viewer.querySelector(".pager")]) {
    const [prev, next] = area.querySelectorAll("button");
    prev.onclick = () => select(index - 1);
    next.onclick = () => select(index + 1);
  }
  for (const area of [document.querySelector(".training"), viewer]) {
    area.addEventListener("keydown", (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const keys = {
        ArrowLeft: index - 1,
        ArrowRight: index + 1,
        Home: 0,
        End: count - 1,
      };
      if (!(e.key in keys)) return;
      e.preventDefault();
      select(keys[e.key]);
      if (fan.contains(e.target)) cards[index].focus({ preventScroll: true });
    });
  }
  for (const area of [fan, enlarged]) {
    let down = null,
      swiped = false;
    area.ondragstart = (e) => e.preventDefault();
    area.onpointerdown = (e) => {
      if (e.button || !e.isPrimary) return;
      down = [e.clientX, e.clientY];
      swiped = false;
      e.target.setPointerCapture(e.pointerId);
    };
    function release() {
      down = null;
      fan.classList.remove("dragging");
      fan.style.removeProperty("--pull");
    }
    area.onpointercancel = area.onlostpointercapture = release;
    area.onpointermove = (e) => {
      if (!down || !e.isPrimary || area !== fan || stopped()) return;
      const dx = e.clientX - down[0];
      if (Math.abs(dx) < 6) return;
      fan.classList.add("dragging");
      fan.style.setProperty("--pull", Math.tanh(dx / 135) * 64 + "px");
    };
    area.onpointerup = (e) => {
      if (!down || !e.isPrimary) return;
      const x = e.clientX - down[0],
        y = e.clientY - down[1];
      release();
      swiped = Math.hypot(x, y) > 10;
      if (Math.abs(x) > Math.max(32, Math.abs(y) * 1.5)) {
        select(index - Math.sign(x));
      }
    };
    area.onclick = (e) => {
      const link = e.target.closest("a");
      if (!link) return;
      e.preventDefault();
      if (swiped && e.detail) return;
      const target = cards.indexOf(link);
      if (target === index) open(index, link);
      else select(target);
    };
  }
  translateCourses();
  fan.classList.add("cylinder");
  controls.hidden = count === 1;
  legend.hidden = false;
})();
