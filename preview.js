(() => {
  const dialog = document.getElementById("image-viewer");
  if (!dialog || typeof dialog.showModal !== "function") return;
  const image = document.getElementById("image-viewer-image");
  const title = document.getElementById("image-viewer-title");
  const original = document.getElementById("image-viewer-original");
  const close = dialog.querySelector(".image-viewer-close");
  let trigger = null;

  document.querySelectorAll(".preview-link").forEach(link => {
    link.addEventListener("click", event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = link;
      const thumbnail = link.querySelector("img");
      title.textContent = link.dataset.previewTitle || "截图预览";
      image.alt = thumbnail ? thumbnail.alt : title.textContent;
      image.src = link.href;
      original.href = link.href;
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
