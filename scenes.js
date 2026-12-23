(() => {
  const root = document.documentElement;
  const nav = document.querySelector(".chapters");
  const links = [...nav.querySelectorAll("a")];
  const chapters = links.map((link) => document.querySelector(link.hash));
  const wire = document.querySelector("#wire"),
    pulse = document.querySelector("#pulse");
  const bar = document.querySelector("#reading");
  const stage = document.querySelector("main");
  const clamp = (n) => Math.max(0, Math.min(1, n));
  let limits,
    marks,
    points,
    range,
    active = -1,
    frame = 0,
    dirty = true;
  // The screen light sits at 63% × 52%. Layout offsets ignore the opening hinge.
  function origin() {
    let node = document.querySelector(".screen-core"),
      x = node.offsetWidth * 0.63,
      y = node.offsetHeight * 0.52;
    while (node && node !== stage) {
      x += node.offsetLeft + node.clientLeft;
      y += node.offsetTop + node.clientTop;
      node = node.offsetParent;
    }
    return [x, y];
  }
  function measure() {
    const [x, y] = origin();
    const w = stage.clientWidth,
      edge = Math.min(w * 0.03, 60),
      right = w - edge;
    limits = chapters.map((item) => item.getBoundingClientRect().top + scrollY);
    const about = limits[1] - stage.offsetTop,
      work = limits[2] - stage.offsetTop,
      end = stage.offsetHeight - 15;
    range = Math.max(1, root.scrollHeight - innerHeight);
    marks = links.map(
      (a) =>
        "translateX(" +
        (a.offsetLeft + 4) +
        "px) scaleX(" +
        Math.max(18, a.offsetWidth - 8) +
        ")",
    );
    const gap = Math.min(80, w * 0.09);
    const portrait = document.querySelector(".portrait");
    const rim =
      portrait.offsetParent.getBoundingClientRect().left +
      portrait.offsetLeft +
      portrait.offsetWidth * 0.14;
    const center =
      portrait.offsetTop +
      portrait.offsetParent.offsetTop +
      about +
      portrait.offsetWidth * 0.36 +
      portrait.offsetHeight * 0.04;
    const turn = Math.min(100, (right - x) * 0.55);
    // Pass through the gutter above the project image, clear of its controls.
    const gallery = document.querySelector("#rail");
    const seam = work + gallery.offsetParent.offsetTop + gallery.offsetTop - 9;
    const radius = Math.min(38, edge);
    const d = [
      `M ${x} ${y} C ${x + turn * 0.25} ${y - turn} ${right} ${y - turn} ${right} ${y + turn}`,
      `V ${about - gap} C ${right} ${about + gap} ${edge} ${about - gap} ${edge} ${about + gap}`,
      `C ${edge} ${center - gap} ${rim} ${center - gap} ${rim} ${center}`,
      `C ${rim} ${center + gap} ${edge} ${center + gap} ${edge} ${center + gap * 2}`,
      `V ${work - gap} C ${edge} ${work + gap} ${right} ${work - gap} ${right} ${work + gap}`,
      `V ${seam - radius} Q ${right} ${seam} ${right - radius} ${seam}`,
      `H ${edge + radius} Q ${edge} ${seam} ${edge} ${seam + radius} V ${end}`,
    ].join(" ");
    wire.setAttribute("d", d);
    // Cache arc samples only on layout changes. No path measurements on scroll.
    const length = wire.getTotalLength();
    points = Array.from({ length: 481 }, (_, i) =>
      wire.getPointAtLength((i * length) / 480),
    );
    active = -1;
    dirty = false;
  }
  function paint() {
    frame = 0;
    if (dirty) measure();
    const progress = clamp(scrollY / range);
    const index =
      range > 1 && progress >= 0.995
        ? links.length - 1
        : Math.max(
            0,
            limits.filter((t) => t <= scrollY + innerHeight * 0.43).length - 1,
          );
    if (index !== active) {
      links.forEach((a, i) =>
        i === index
          ? a.setAttribute("aria-current", "location")
          : a.removeAttribute("aria-current"),
      );
      nav.querySelector("span").style.transform = marks[index];
      active = index;
    }
    root.classList.toggle("compact", scrollY > 55);
    bar.style.transform = "scaleX(" + progress + ")";
    if (root.classList.contains("quiet")) return;
    const cursor = progress * (points.length - 1),
      i = Math.min(points.length - 2, Math.floor(cursor)),
      a = points[i],
      b = points[i + 1];
    pulse.style.transform =
      "translate(" +
      (a.x + (b.x - a.x) * (cursor - i)) +
      "px," +
      (a.y + (b.y - a.y) * (cursor - i)) +
      "px)";
  }
  function request() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function layout() {
    dirty = true;
    request();
  }
  function preference() {
    root.classList.toggle("quiet", stopped());
    request();
  }
  motion.addEventListener("click", preference);
  reduced.addEventListener("change", preference);
  preference();
  addEventListener("scroll", request, { passive: true });
  addEventListener("resize", layout);
  const observer = new ResizeObserver(layout);
  [stage, nav, document.querySelector("footer"), ...chapters].forEach((el) =>
    observer.observe(el),
  );
  document.fonts.ready.then(layout);
  // One controller for keyboard, buttons and touch. All articles remain readable without JS.
  const rail = document.querySelector("#rail"),
    items = [...rail.children];
  if (items.length < 2) return;
  const controls = document.querySelector(".pager");
  const [back, next] = controls.querySelectorAll("button");
  let selected = 0,
    drag;
  function show(n) {
    selected = (n + items.length) % items.length;
    rail.style.setProperty("--shift", -100 * selected + "%");
    items.forEach((el, i) => (el.inert = i !== selected));
    const counter = controls.querySelector("output");
    counter.textContent = selected + 1 + " / " + items.length;
    counter.setAttribute(
      "aria-label",
      counter.textContent +
        " " +
        items[selected].querySelector("h3").textContent,
    );
  }
  rail.classList.add("enhanced");
  controls.hidden = false;
  show(0);
  back.onclick = () => show(selected - 1);
  next.onclick = () => show(selected + 1);
  document.querySelector(".work-inner").addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const targets = {
      ArrowLeft: selected - 1,
      ArrowRight: selected + 1,
      Home: 0,
      End: items.length - 1,
    };
    if (!(event.key in targets)) return;
    event.preventDefault();
    if (rail.contains(event.target)) rail.focus({ preventScroll: true });
    show(targets[event.key]);
  });
  rail.onpointerdown = (e) => {
    if (!e.isPrimary || e.button || e.target.closest("a")) return;
    rail.setPointerCapture(e.pointerId);
    drag = [e.clientX, e.clientY];
  };
  rail.ondragstart = (e) => e.preventDefault();
  rail.onpointercancel = rail.onlostpointercapture = () => (drag = null);
  rail.onpointerup = (e) => {
    if (!drag || !e.isPrimary) return;
    const dx = e.clientX - drag[0],
      dy = e.clientY - drag[1];
    drag = null;
    if (Math.abs(dx) > Math.max(36, Math.abs(dy) * 1.45))
      show(selected - Math.sign(dx));
  };
})();
