if ("serviceWorker" in navigator && window.isSecureContext) {
  window.addEventListener("load", () => {
    const register = () => {
      navigator.serviceWorker.register("./sw.js").catch((error) => {
        console.warn("Não foi possível ativar o acesso offline.", error);
      });
    };
    const intro = document.querySelector(".experience");
    if (!intro.classList.contains("running")) return register();

    // Wait for playback, skip or fallback before warming the cache.
    const observer = new MutationObserver(() => {
      if (intro.classList.contains("running")) return;
      observer.disconnect();
      register();
    });
    observer.observe(intro, { attributes: true, attributeFilter: ["class"] });
  }, { once: true });
}
