(() => {
  const themes = ["dark", "light", "reading"];
  const button = document.querySelector("nav button");
  const labels = button.dataset.labels.split("|");
  const save = (key, value) => {
    try { localStorage.setItem("portfolio." + key, value); }
    catch { /* Navigation and themes work without persistent storage. */ }
  };
  function setTheme(index) {
    document.documentElement.dataset.theme = themes[index];
    button.textContent = ["☼", "▤", "☾"][index];
    button.title = labels[index];
    button.setAttribute("aria-label", labels[index]);
  }
  let index = 0;
  try { index = Math.max(0, themes.indexOf(localStorage.getItem("portfolio.theme"))); }
  catch { /* Keep dark mode. */ }
  setTheme(index);
  button.hidden = false;
  button.onclick = () => {
    index = (index + 1) % themes.length;
    setTheme(index);
    save("theme", themes[index]);
  };
  for (const link of document.querySelectorAll("nav a, .brand, footer a")) {
    link.addEventListener("click", () => save("language", link.lang || document.documentElement.lang));
  }
})();
