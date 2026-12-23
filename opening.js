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

const posters = {
  day: ["assets/day0.webp", "assets/day1.webp"],
  frame: ["assets/frame0.webp", "assets/frame1.webp"],
};
const themeButton = document.getElementById("theme");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
function toggleTheme() {
  const light = document.documentElement.dataset.theme === "dark";
  document.documentElement.dataset.theme = light ? "light" : "dark";
  const mode = light ? "day" : "frame";
  scene.querySelector("source").srcset = posters[mode][1];
  scene.querySelector("img").src = posters[mode][0];
  themeButton.setAttribute(
    "aria-label",
    light ? "Ativar tema escuro" : "Ativar tema claro",
  );
  document.querySelector('meta[name="theme-color"]').content = light
    ? "#e5effa"
    : "#050b18";
}
themeButton.onclick = () => {
  skip();
  if (!document.startViewTransition || stopped()) return toggleTheme();
  document.startViewTransition(toggleTheme);
};
const words = ["dados", "BI", "sites", "produtos digitais"];
let wi = 0;
const word = document.getElementById("word");
const motion = document.getElementById("motion");
const replayButton = document.getElementById("replay");

let paused = false,
  wordTimer,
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
  if (stopped() || (scrollY > hero.offsetHeight && !atContact)) return;
  pointer = [event.clientX, event.clientY];
  wake();
}
const mochi = document.getElementById("activate");
const goodbye = document.querySelector("#goodbye");
let atContact = false;
new IntersectionObserver(([entry]) => {
  atContact = entry.isIntersecting;
  goodbye.classList.toggle("visible", atContact);
}).observe(goodbye);
const band = document.querySelector("#tools-toggle");
band.addEventListener("pointerenter", event => {
  if (event.pointerType === "mouse") band.dataset.hover = "";
});
band.addEventListener("pointerleave", () => delete band.dataset.hover);
band.onclick = () => {
  const hold = band.getAttribute("aria-pressed") !== "true";
  band.setAttribute("aria-pressed", String(hold));
  band.setAttribute(
    "title",
    (hold ? "Retomar" : "Pausar") + " faixa de competências",
  );
};
function look([x, y]) {
  const face = atContact ? goodbye : mochi;
  const box = face.getBoundingClientRect();
  const dx = Math.tanh((x - box.left - box.width * 0.5) / (box.width * 1.1));
  const dy = Math.tanh((y - box.top - box.height * 0.45) / (box.height * 1.25));
  if (!atContact) studio.aim(dx, dy);
  face.style.setProperty("--gaze-x", dx * 21 + "px");
  face.style.setProperty("--gaze-y", dy * 11 + "px");
}
window.addEventListener("pointermove", track, { passive: true });
window.addEventListener("pointerdown", track, { passive: true });
let resetLook, resetScroll;
function relax() {
  for (const face of [mochi, goodbye]) {
    face.style.removeProperty("--gaze-x");
    face.style.removeProperty("--gaze-y");
  }
  studio.aim(0, 0);
}
document.documentElement.addEventListener("pointerleave", relax);
window.addEventListener("pointerup", (e) => {
  if (e.pointerType === "mouse") return;
  clearTimeout(resetLook);
  resetLook = setTimeout(relax, 1200);
});
let previousY = scrollY;
addEventListener(
  "scroll",
  () => {
    const delta = scrollY - previousY;
    previousY = scrollY;
    if (stopped() || scrollY > innerHeight) return;
    mochi.style.setProperty(
      "--nod",
      Math.max(-12, Math.min(12, delta * 0.8)) + "deg",
    );
    clearTimeout(resetScroll);
    resetScroll = setTimeout(() => mochi.style.removeProperty("--nod"), 180);
  },
  { passive: true },
);
mochi.onclick = goodbye.onclick = (event) => {
  if (stopped()) return;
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
function scheduleWord(delay) {
  clearTimeout(wordTimer);
  wordTimer = setTimeout(() => {
    if (stopped() || document.hidden) return;
    wi = (wi + 1) % words.length;
    word.textContent = words[wi];
    word.animate?.(
      [
        { opacity: 0, translate: "0 25%" },
        { opacity: 1, translate: "0 0" },
      ],
      { duration: 270 },
    );
    scheduleWord(3100);
  }, delay);
}
function syncMotion() {
  cancelAnimationFrame(frame);
  frame = 0;
  pointer = null;
  clearTimeout(wordTimer);
  studio.aim(0, 0);
  reaction?.cancel();
  relax();
  finish();
  hero.classList.toggle("still", stopped());
  motion.hidden = reduced.matches;
  replayButton.disabled =
    mochi.disabled =
    goodbye.disabled =
    band.disabled =
      stopped();
  motion.title = paused ? "Retomar animações" : "Pausar animações";
  motion.setAttribute("aria-label", motion.title);
  motion
    .querySelector("path")
    .setAttribute(
      "d",
      paused ? "M6 4L20 12L6 20Z" : "M6 5h4v14H6zm8 0h4v14h-4z",
    );
  if (!stopped() && !document.hidden) {
    scheduleWord(3100);
  }
}
motion.onclick = () => {
  paused = !paused;
  syncMotion();
};

const film = scene.querySelector("video");
const phone = matchMedia("(max-width:850px)");
const labels = Array.from(hero.querySelectorAll(".launch"));
let watchdog,
  preparation,
  readyTimer,
  flights = [],
  run = 0;
function finish() {
  run++;
  clearTimeout(watchdog);
  clearTimeout(readyTimer);
  film.oncanplay = null;
  cancelAnimationFrame(preparation);
  for (const flight of flights) flight.cancel();
  flights = [];
  film.pause();
  hero.classList.remove("running");
  if (!stopped() && !document.hidden) scheduleWord(3100);
}
// Sample the rendered camera path once. The compositor interpolates
// transform and opacity independently of main-thread work during playback.
function project() {
  const box = film.getBoundingClientRect();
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
  const id = run;
  clearTimeout(wordTimer);
  hero.classList.remove("arrived");
  hero.classList.add("running");
  const src = phone.matches ? "assets/take1.mp4" : "assets/take0.mp4";
  film.preload = "auto";
  if (film.getAttribute("src") !== src) film.src = src;
  else film.currentTime = 0;
  film.muted = true;
  watchdog = setTimeout(finish, 8500);
  // Allow layout and the first buffered frame to paint before starting playback.
  function prepare() {
    if (id !== run) return;
    clearTimeout(readyTimer);
    film.oncanplay = null;
    preparation = requestAnimationFrame(() => {
      flights = project();
      preparation = requestAnimationFrame(() => {
        film.play().catch(() => {
          if (id === run) finish();
        });
      });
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
