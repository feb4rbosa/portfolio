(() => {
  const root = document.documentElement;
  const nav = document.querySelector(".chapters");
  const links = [...nav.querySelectorAll("a")];
  const chapters = links.map((link) => document.querySelector(link.hash));
  const wire = document.querySelector("#wire"),
    pulse = document.querySelector("#pulse");
  const toTop = document.querySelector("#to-top");
  toTop.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (phone.matches || stopped()) return;
    root.classList.add("returning");
    const reset = () => root.classList.remove("returning");
    if ("onscrollend" in document) {
      document.addEventListener("scrollend", reset, { once: true });
    } else {
      setTimeout(reset, 1600);
    }
  });
  const bar = document.querySelector("#reading");
  const stage = document.querySelector("main");
  const clamp = (n) => Math.max(0, Math.min(1, n));
  let limits,
    marks,
    points,
    step,
    range,
    active = -1,
    frame = 0,
    dirty = true;
  // Anchor the wire at the rendered light, independent of scroll transforms.
  function origin() {
    let node = document.querySelector(".screen-core"),
      x = 0,
      y = -node.offsetParent.offsetHeight / 2;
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
      end = document.querySelector(".signoff").getBoundingClientRect(),
      rootBox = stage.getBoundingClientRect(),
      endY = end.bottom - rootBox.top + 17;
    range = Math.max(1, root.scrollHeight - innerHeight);
    marks = links.map(
      (a) =>
        "translateX(" +
        (a.offsetLeft + 4) +
        "px) scaleX(" +
        Math.max(18, a.offsetWidth - 8) +
        ")",
    );

    // Cross in the whitespace between chapters. Alternate two lobes in each gutter.
    const radius = Math.min(w * 0.08, 76);
    const stops = [
      about + radius * 0.54,
      work,
      limits[3] - stage.offsetTop,
      limits[4] - stage.offsetTop + radius + 4,
    ];
    let side = right,
      start = y + radius;
    let d = `M ${x} ${y} C ${x + radius} ${y - radius} ${side} ${y - radius} ${side} ${start}`;
    const photo = document.querySelector(".portrait");
    const portraitX =
      photo.getBoundingClientRect().left + photo.offsetWidth * 0.48;
    const portraitY =
      photo.getBoundingClientRect().top -
      rootBox.top +
      photo.offsetHeight * 0.49;
    for (const seam of [...stops, endY + radius]) {
      const bottom = seam - radius,
        mid = (start + bottom) / 2;
      const outward = side === right ? edge : -edge;
      const dy = (bottom - start) / 6;
      const bend = outward * 1.14;
      if (seam === work) {
        // Pass beneath the portrait, then return to the gutter before its caption.
        const reach = photo.offsetHeight * 0.34;
        d += ` C ${side} ${start + reach} ${portraitX} ${portraitY - reach} ${portraitX} ${portraitY}`;
        d += ` C ${portraitX} ${portraitY + reach} ${side} ${portraitY + reach * 0.55} ${side} ${portraitY + reach * 1.35}`;
        const rest = bottom - portraitY - reach * 1.35;
        d += ` C ${side} ${bottom - rest * 0.65} ${side + edge * 1.2} ${bottom - rest * 0.36} ${side} ${bottom}`;
      } else {
        d += ` C ${side} ${start + dy} ${side + bend} ${mid - dy} ${side} ${mid}`;
        d += ` C ${side - bend} ${mid + dy} ${side} ${bottom - dy} ${side} ${bottom}`;
      }
      if (bottom >= endY - 0.5) break;
      const next = w - side;
      start = seam + radius;
      d += ` C ${side} ${seam + radius * 0.22} ${next} ${seam - radius * 0.22} ${next} ${start}`;
      side = next;
    }
    if (wire.getAttribute("d") !== d) {
      wire.setAttribute("d", d);
      points = new Array(481);
      step = wire.getTotalLength() / (points.length - 1);
    }
    active = -1;
    dirty = false;
  }
  // At startup only the first two samples are needed. Cache the rest on demand.
  function point(index) {
    return (points[index] ??= wire.getPointAtLength(index * step));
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
    toTop.hidden = scrollY < innerHeight * 0.62;
    root.classList.toggle("compact", scrollY > 55);
    bar.style.transform = "scaleX(" + progress + ")";
    if (root.classList.contains("quiet")) return;
    const cursor = progress * (points.length - 1),
      i = Math.min(points.length - 2, Math.floor(cursor)),
      a = point(i),
      b = point(i + 1);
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
  document.addEventListener("portfolio:language", () => {
    show(selected);
    layout();
  });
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
