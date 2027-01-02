(() => {
  const panel = document.querySelector(".showcase");
  if (!panel) return;
  const preview = panel.querySelector(".preview-link");
  const image = preview.querySelector("img");
  const copy = panel.querySelector(".caption");
  const links = panel.querySelectorAll(".shots a");
  links.forEach(link => {
    link.addEventListener("click", event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (link.hasAttribute("aria-current")) return;
      links.forEach(item => item.removeAttribute("aria-current"));
      link.setAttribute("aria-current", "true");
      preview.href = link.href;
      preview.dataset.previewTitle = link.textContent;
      preview.setAttribute("aria-label", "放大查看" + link.textContent + "截图");
      image.alt = link.dataset.alt;
      image.src = link.href;
      copy.textContent = link.dataset.caption;
    });
  });
})();

(() => {
  const dialog = document.getElementById("image-viewer");
  if (!dialog || typeof dialog.showModal !== "function") return;
  const image = document.getElementById("image-viewer-image");
  const close = dialog.querySelector(".image-viewer-close");
  let trigger = null;

  document.querySelectorAll(".preview-link").forEach(link => {
    link.addEventListener("click", event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = link;
      const thumbnail = link.querySelector("img");
      dialog.setAttribute("aria-label", (link.dataset.previewTitle || "图片") + "预览");
      image.alt = thumbnail ? thumbnail.alt : "应用截图";
      image.src = link.href;
      dialog.showModal();
      document.body.classList.add("image-viewer-open");
      close.focus();
    });
  });

  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) {
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    }
  });
  dialog.addEventListener("close", () => {
    document.body.classList.remove("image-viewer-open");
    if (trigger) trigger.focus({ preventScroll: true });
    trigger = null;
  });
})();
