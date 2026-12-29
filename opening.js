"use strict";
function createStudio(root) {
  const grain = root.querySelector("#grain");
  const ctx = grain.getContext("2d");
  const noise = ctx.createImageData(grain.width, grain.height);
  for (let i = 0; i < noise.data.length; i += 4) {
    const level = Math.random() * 255;
    noise.data[i] = noise.data[i + 1] = noise.data[i + 2] = level;
    noise.data[i + 3] = 255;
  }
  ctx.putImageData(noise, 0, 0);
  root.querySelector(".texture").style.backgroundImage =
    "url(" + grain.toDataURL() + ")";
  const svg = root.querySelector("#traces");

  const lines = Array.from({ length: 9 }, (_, i) => {
    const path = document.createElementNS(svg.namespaceURI, "path");
    path.setAttribute("vector-effect", "non-scaling-stroke");
    path.setAttribute("opacity", i === 3 ? ".65" : ".24");
    svg.append(path);
    return path;
  });
  // Move the rasterized curves together instead of repainting the SVG.
  lines.forEach((path, i) => {
    const offset = i * 8;
    path.setAttribute(
      "d",
      `M -30 ${474 + offset} C 410 ${690 - offset}, 580 ${250 + offset}, 1050 ${70 + offset * 1.65}`,
    );
  });
  function aim(x, y) {
    svg.style.transform = `translate3d(${x * 24}px, ${y * 19}px, 0) skewY(${y * 1.3}deg)`;
  }
  return { aim };
}
const studio = createStudio(document.body);
const hero = document.querySelector(".experience");
const scene = document.getElementById("scene");

const assetRoot = new URL("assets/", document.currentScript.src);
const asset = file => new URL(file, assetRoot).href;
const posters = {
  day: [asset("day0.webp"), asset("day1.webp")],
  frame: [asset("frame0.webp"), asset("frame1.webp")],
};
const themeButton = document.getElementById("theme");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const themes = {
  dark: { next: "light", color: "#050b18", poster: "frame" },
  light: { next: "reading", color: "#e5effa", poster: "day" },
  reading: { next: "dark", color: "#F6F3EC", poster: "day" },
};
function labelTheme() {
  themeButton.title = locale.text(themes[document.documentElement.dataset.theme].next);
  themeButton.setAttribute("aria-label", themeButton.title);
}
const themeKey = "portfolio.theme";
function applyTheme(name) {
  const root = document.documentElement;
  const previous = themes[root.dataset.theme];
  root.dataset.theme = name;
  const { poster, color } = themes[name];
  if (poster !== previous.poster) {
    scene.querySelector("source").srcset = posters[poster][1];
    scene.querySelector("img").src = posters[poster][0];
  }
  document.querySelector('meta[name="theme-color"]').content = color;
  labelTheme();
}
function toggleTheme() {
  const next = themes[document.documentElement.dataset.theme].next;
  applyTheme(next);
  try {
    localStorage.setItem(themeKey, next);
  } catch {
    // Keep the selected theme for this page if storage is blocked.
  }
}
let savedTheme;
try {
  savedTheme = localStorage.getItem(themeKey);
} catch {
  // Use the default theme when browser storage is unavailable.
}
applyTheme(Object.hasOwn(themes, savedTheme) ? savedTheme : "dark");
themeButton.onclick = () => {
  skip();
  if (stopped()) return toggleTheme();
  if (!phone.matches) {
    // Animate the control without capturing two full-page snapshots.
    themeButton.animate(
      { transform: ["scale(.9) rotate(-20deg)", "none"] },
      { duration: 260, easing: "ease-out" },
    );
    requestAnimationFrame(() => setTimeout(toggleTheme, 0));
    return;
  }
  if (!document.startViewTransition) return toggleTheme();
  document.startViewTransition(toggleTheme);
};
const motion = document.getElementById("motion");
const replayButton = document.getElementById("replay");

let paused = false,
  reaction,
  frame = 0,
  pointer;
function wake() {
  if (!frame)
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (pointer && !stopped()) look(pointer);
    });
}
const stopped = () => reduced.matches || paused;

function track(event) {
  if (stopped() || !inView) return;
  pointer = [event.clientX, event.clientY];
  wake();
}
const mochi = document.getElementById("activate");
const bands = document.querySelectorAll(".tools-band button");
function labelBand(band) {
  const action = band.getAttribute("aria-pressed") === "true" ? "resume" : "pause";
  band.title = locale.text(action + (band.id === "tools-toggle" ? "Tools" : "Services"));
}
for (const band of bands) {
  labelBand(band);
  band.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") band.dataset.hover = "";
  });
  band.addEventListener("pointerleave", () => delete band.dataset.hover);
  band.onclick = () => {
    const hold = band.getAttribute("aria-pressed") !== "true";
    band.setAttribute("aria-pressed", String(hold));
    labelBand(band);
  };
}
// A pointer target and an idle gesture never drive the face simultaneously.
const head = mochi.querySelector(".head");
const eyes = mochi.querySelector(".eyes");
const yawn = mochi.querySelector(".yawn");
const twinkle = mochi.querySelector(".twinkle");
let inView = false,
  idleTimer,
  resetLook,
  idleIndex = 0;
const gestures = new Set();
function gesture(node, frames, duration) {
  const animation = node.animate(frames, { duration, easing: "ease-in-out" });
  gestures.add(animation);
  animation.onfinish = animation.oncancel = () => gestures.delete(animation);
}
function gaze(dx, dy) {
  mochi.style.setProperty("--gaze-x", dx * 19 + "px");
  mochi.style.setProperty("--gaze-y", dy * 12 + "px");
  mochi.style.setProperty("--head-x", dx * 9 + "px");
  mochi.style.setProperty("--head-y", dy * 4 + "px");
  mochi.style.setProperty("--tilt", dx * 4 + "deg");
}
function relax() {
  clearTimeout(resetLook);
  gaze(0, 0);
  studio.aim(0, 0);
}
function idle() {
  if (
    !inView ||
    stopped() ||
    document.hidden ||
    hero.classList.contains("running")
  )
    return;
  relax();
  const action = idleIndex++ % 3;
  if (action === 0) {
    gesture(
      head,
      [0, -12, -12, 12, 12, 0].map((x) => ({
        translate: x + "px 0",
        rotate: x * 0.32 + "deg",
      })),
      2250,
    );
    gesture(
      mochi.querySelector(".features"),
      [0, -21, -21, 18, 18, 0].map((x) => ({
        transform: "translateX(" + x + "px)",
      })),
      2250,
    );
  } else {
    const yawning = action === 1;
    gesture(
      eyes,
      [1, 0.08, 0.08, 1].map((y) => ({ transform: "scaleY(" + y + ")" })),
      yawning ? 1660 : 810,
    );
    if (yawning) {
      gesture(
        yawn,
        [0, 0.25, 1, 0.85, 0].map((k) => ({
          transform: "scale(" + k + ")",
          opacity: k ? 1 : 0,
        })),
        1620,
      );
      gesture(
        head,
        [
          { rotate: "0deg" },
          { rotate: "-5deg", translate: "0 -4px" },
          { rotate: "0deg" },
        ],
        1700,
      );
    }
  }
  idleTimer = setTimeout(idle, 5300);
}
function interrupt() {
  clearTimeout(idleTimer);
  clearTimeout(resetLook);
  for (const animation of gestures) animation.cancel();
  gestures.clear();
  if (
    inView &&
    !stopped() &&
    !document.hidden &&
    !hero.classList.contains("running")
  )
    idleTimer = setTimeout(idle, 4200);
}
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting;
  interrupt();
  if (!inView) relax();
}).observe(mochi);
function look([x, y]) {
  interrupt();
  const box = mochi.getBoundingClientRect();
  const dx = Math.tanh((x - box.left - box.width * 0.5) / (box.width * 1.1));
  const dy = Math.tanh((y - box.top - box.height * 0.45) / (box.height * 1.25));
  studio.aim(dx, dy);
  gaze(dx, dy);
}
window.addEventListener("pointermove", track, { passive: true });
window.addEventListener("pointerdown", track, { passive: true });
document.documentElement.addEventListener("pointerleave", (e) => {
  if (e.pointerType === "mouse") relax();
});
let previousY = scrollY;
addEventListener(
  "scroll",
  () => {
    const delta = scrollY - previousY;
    previousY = scrollY;
    if (stopped() || !inView || !delta) return;
    interrupt();
    pointer = null;
    gaze(0, Math.sign(delta));
    resetLook = setTimeout(relax, 560);
  },
  { passive: true },
);
mochi.onclick = (event) => {
  if (stopped()) return;
  pointer = null;
  interrupt();
  relax();
  gesture(
    twinkle,
    [
      { opacity: 0, transform: "scale(.15)" },
      { opacity: 1, transform: "translateY(-3px) scale(1)" },
      { opacity: 0, transform: "translateY(-10px) scale(.3)" },
    ],
    670,
  );
  reaction?.cancel();
  reaction = event.currentTarget.querySelector(".hop").animate(
    [
      { transform: "scale(1)" },
      { transform: "scale(1.09,.83)", offset: 0.14 },
      {
        transform: "translateY(-9px) scale(.96,1.04) rotate(-6deg)",
        offset: 0.41,
      },
      { transform: "translateY(-6px) rotate(4deg)", offset: 0.54 },
      { transform: "scale(1.08,.88)", offset: 0.77 },
      { transform: "scale(1)" },
    ],
    { duration: 710, easing: "ease-in-out" },
  );
};
function snowfield() {
  const layer = document.getElementById("snow");
  for (let i = 0; i < 20; i++) {
    const flake = document.createElement("span");
    flake.textContent = ["❄", "❅", "❆"][i % 3];
    flake.style.cssText =
      "left:" +
      rand(i) * 100 +
      "%;font-size:" +
      (8 + rand(i + 4) * 10) +
      "px;animation-duration:" +
      (16 + rand(i + 6) * 23) +
      "s;animation-delay:-" +
      rand(i + 8) * 39 +
      "s;opacity:" +
      0.64 * (0.28 + rand(i + 2) * 0.64);
    layer.append(flake);
  }
}
snowfield();
function rand(i) {
  const n = Math.sin(i * 127.1 + 31.7) * 43758.5453;
  return n - Math.floor(n);
}
function labelMotion() {
  motion.title = locale.text(paused ? "resumeAnimations" : "pause");
  motion.setAttribute("aria-label", motion.title);
}
document.addEventListener("portfolio:language", () => {
  labelMotion();
  labelTheme();
  bands.forEach(labelBand);
});
function syncMotion() {
  cancelAnimationFrame(frame);
  frame = 0;
  pointer = null;
  studio.aim(0, 0);
  reaction?.cancel();
  relax();
  finish();
  hero.classList.toggle("still", stopped());
  motion.hidden = reduced.matches;
  replayButton.disabled = mochi.disabled = stopped();
  for (const band of bands) band.disabled = stopped();
  labelMotion();
  motion
    .querySelector("path")
    .setAttribute(
      "d",
      paused ? "M6 4L20 12L6 20Z" : "M6 5h4v14H6zm8 0h4v14h-4z",
    );
}
motion.onclick = () => {
  paused = !paused;
  syncMotion();
};

const film = scene.querySelector("video");
const phone = matchMedia("(max-width:850px)");
const labels = Array.from(hero.querySelectorAll(".launch"));
const emblem = document.querySelector("#emblem");
let hold, projectionFrame;
function stamp(box) {
  const frames = lidFrames[Number(phone.matches)];
  const width = box.width;
  const porcelain = emblem.querySelector("#porcelain");
  let lastFrame = -1;
  emblem.hidden = false;
  function place(time) {
    const frameIndex = Math.round(time * 60);
    if (frameIndex === lastFrame) return;
    lastFrame = frameIndex;
    const pose = frames[frameIndex];
    if (!pose) {
      emblem.hidden = true;
      return;
    }
    const [a, b, c, d, e, f, g, h, i, angle] = pose;
    emblem.style.transform =
      "matrix3d(" +
      [
        a * width,
        b * width,
        0,
        c,
        d * width,
        e * width,
        0,
        f,
        0,
        0,
        1,
        0,
        g * width,
        h * width,
        0,
        i,
      ].join(",") +
      ")";
    porcelain.setAttribute("x2", 0.6 + angle * 3);
  }
  place(0);
  function follow() {
    place(film.currentTime);
    if (!emblem.hidden) projectionFrame = requestAnimationFrame(follow);
  }
  projectionFrame = requestAnimationFrame(follow);
}
function followEyes(e) {
  if (emblem.hidden || stopped()) return;
  const b = emblem.getBoundingClientRect();
  emblem.style.setProperty(
    "--x",
    Math.tanh((e.clientX - b.left - b.width / 2) / b.width) * 13 + "px",
  );
  emblem.style.setProperty(
    "--y",
    Math.tanh((e.clientY - b.top - b.height / 2) / b.height) * 8 + "px",
  );
}
for (const event of ["pointermove", "pointerdown"])
  window.addEventListener(event, followEyes, { passive: true });
function respond(node, action) {
  node.onpointerenter = (e) => {
    if (e.pointerType === "mouse" && !stopped()) action();
  };
  node.onpointerdown = () => {
    if (!stopped()) action();
  };
  node.addEventListener("click", (e) => {
    if (!e.detail && !stopped()) action();
  });
}
respond(emblem, () => {
  emblem
    .querySelector(".beat")
    .animate(
      { transform: ["none", "scale(1.08,.89)", "scale(.96,1.05)", "none"] },
      { duration: 560, easing: "ease-out" },
    );
  emblem
    .querySelector(".accent-wave")
    .animate(
      { transform: ["none", "scale(1.54,2)"], opacity: [0, 1, 0.5, 0] },
      720,
    );
});
const brand = document.querySelector(".brand");
respond(brand, () => {
  brand
    .querySelector(".bolt")
    .animate(
      {
        transform: ["none", "scale(1.17)", "none"],
        filter: [
          "drop-shadow(0 0 3px #ffc63780)",
          "drop-shadow(0 0 9px #ffbd24)",
          "drop-shadow(0 0 4px #ffbd2480)",
        ],
      },
      640,
    );
  brand
    .querySelector(".arcs")
    .animate({ opacity: [0, 1, 0], strokeDashoffset: [46, 0] }, 750);
  brand
    .querySelector(".current")
    .animate({ strokeDashoffset: [22, -145] }, 630);
});

let watchdog,
  preparation,
  readyTimer,
  flights = [],
  run = 0;
function finish() {
  run++;
  clearTimeout(hold);
  cancelAnimationFrame(projectionFrame);
  emblem.hidden = true;
  clearTimeout(watchdog);
  clearTimeout(readyTimer);
  film.oncanplay = null;
  cancelAnimationFrame(preparation);
  for (const flight of flights) flight.cancel();
  flights = [];
  film.pause();
  hero.classList.remove("running");
  interrupt();
}
// Sample the rendered camera path once. The compositor interpolates
// transform and opacity independently of main-thread work during playback.
function project(box) {
  const mobile = phone.matches;
  const targets = labels.map((node) => node.getBoundingClientRect());
  const duration = 1550;
  return labels.map((node, i) => {
    const b = targets[i];
    const delay = 2980 + (mobile ? labels.length - 1 - i : i) * 230;
    const keyframes = Array.from({ length: 42 }, (_, step) => {
      const p = step / 41;
      const time = delay + p * duration;
      const u = Math.min(1, Math.max(0, (time - 3020) / 2430));
      const pan = u * u * (3 - 2 * u);
      const x = box.left + box.width * (mobile ? 0.5 : 0.5 + 0.224 * pan);
      const y =
        box.top +
        (mobile ? box.width * (0.455 + 0.3 * (1 - pan)) : box.height * 0.506);
      // Each plane starts deep in the screen, passes the focal plane and settles.
      const remaining = (1 - p) ** 3;
      const overshoot = Math.sin(Math.PI * p) ** 2 * p;
      const z = -(3400 + i * 260) * remaining + 450 * overshoot;
      const depth = remaining / (1 - z / 920);
      const travel = (1 - p) ** 2.4;
      const drift = Math.sin(p * Math.PI) * travel;
      const dx =
        (x - b.x - b.width / 2) * travel + (mobile ? (i - 2) * 24 * drift : 0);
      const dy =
        (y - b.y - b.height / 2) * travel +
        (mobile ? 0 : (i - 2) * box.height * 0.13 * drift);
      const tilt = 65 * remaining;
      return {
        opacity: Math.min(1, p * 3.8),
        transform: `translate3d(${dx}px,${dy}px,0) perspective(920px) translateZ(${z}px) rotateY(${mobile ? 0 : tilt}deg) rotateX(${mobile ? tilt : 0}deg) scale(${1 - depth})`,
      };
    });
    const flight = node.animate(keyframes, { delay, duration, fill: "both" });
    flight.pause();
    return flight;
  });
}
// Re-align only when playback starts or resumes after buffering.
film.onwaiting = () => flights.forEach((flight) => flight.pause());
film.onplaying = () => {
  const position = film.currentTime * 1000;
  for (const flight of flights) {
    flight.currentTime = position;
    flight.play();
  }
};
function replay() {
  if (stopped()) return;
  finish();
  window.scrollTo({ top: 0, behavior: "instant" });
  const id = run;
  hero.classList.remove("arrived");
  hero.classList.add("running");
  interrupt();
  const src =
    document.documentElement.dataset.theme !== "dark"
      ? phone.matches
        ? asset("daylight1.mp4")
        : asset("daylight0.mp4")
      : phone.matches
        ? asset("take1.mp4")
        : asset("take0.mp4");
  film.preload = "auto";
  if (film.getAttribute("src") !== src) film.src = src;
  else film.currentTime = 0;
  film.muted = true;
  watchdog = setTimeout(finish, 11500);
  // Allow layout and the first buffered frame to paint before starting playback.
  function prepare() {
    if (id !== run) return;
    clearTimeout(readyTimer);
    film.oncanplay = null;
    preparation = requestAnimationFrame(() => {
      const box = film.getBoundingClientRect();
      if (!phone.matches && document.documentElement.dataset.theme === "dark") {
        const bounds = hero.getBoundingClientRect();
        const edge = scene.querySelector(".film-edge .ambient");
        Object.assign(edge.style, {
          left: (bounds.left - box.left) + "px",
          top: (bounds.top - box.top) + "px",
          width: bounds.width + "px",
          height: bounds.height + "px",
        });
      }
      flights = project(box);
      stamp(box);
      hold = setTimeout(() => {
        film.play().catch(() => {
          if (id === run) finish();
        });
      }, 1600);
    });
  }
  if (!film.seeking && film.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA)
    prepare();
  else {
    film.oncanplay = prepare;
    // Data saver may defer buffering until play() is called.
    readyTimer = setTimeout(prepare, 350);
  }
}
film.onerror = finish;
film.onended = () => {
  finish();
  hero.classList.add("arrived");
};
replayButton.onclick = replay;
function skip() {
  if (hero.classList.contains("running")) finish();
}
hero.querySelector(".hero-copy").addEventListener("focusin", skip);
addEventListener("resize", skip);
addEventListener(
  "scroll",
  () => {
    if (scrollY > 80) skip();
  },
  { passive: true },
);
reduced.addEventListener("change", syncMotion);
document.addEventListener("visibilitychange", syncMotion);
syncMotion();
if (
  !document.hidden &&
  !scrollY &&
  (!location.hash || location.hash === "#inicio")
)
  replay();
document.documentElement.classList.remove("loading-scene");
