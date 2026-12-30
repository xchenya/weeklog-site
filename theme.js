(() => {
  const root = document.documentElement;
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const storageKey = "weeklog-site-theme";
  let preference = null;
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === "light" || saved === "dark") preference = saved;
  } catch {}
  const selected = () => preference || (system.matches ? "dark" : "light");

  function render() {
    const theme = selected();
    root.dataset.theme = theme;
    document.querySelectorAll("[data-theme-toggle]").forEach(button => {
      const dark = theme === "dark";
      const label = dark ? "切换为浅色主题" : "切换为深色主题";
      button.textContent = dark ? "浅色" : "深色";
      button.setAttribute("aria-label", label);
      button.title = label;
      button.hidden = false;
    });
    document.querySelectorAll("[data-theme-badge] source").forEach(source => {
      source.media = theme === "dark" ? "all" : "not all";
    });
  }

  root.dataset.theme = selected();
  document.addEventListener("DOMContentLoaded", () => {
    render();
    document.querySelectorAll("[data-theme-toggle]").forEach(button => {
      button.addEventListener("click", () => {
        preference = selected() === "dark" ? "light" : "dark";
        try { localStorage.setItem(storageKey, preference); } catch {}
        render();
      });
    });
  });
  system.addEventListener("change", () => {
    if (!preference) render();
  });
  window.addEventListener("storage", event => {
    if (event.key === storageKey) {
      preference = event.newValue === "light" || event.newValue === "dark" ? event.newValue : null;
      render();
    }
  });
})();
