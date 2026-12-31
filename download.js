// Published, checksum-verified release metadata. Links retain static fallbacks.
(async () => {
  try {
    const response = await fetch("downloads/latest.json", { cache: "no-cache" });
    if (!response.ok) return;
    const release = await response.json();
    const version = release.version;
    if (typeof version !== "string" || !/^\d+\.\d+\.\d+$/.test(version)) return;
    if (release.filename !== `WeekLog-${version}-x64-Setup.exe` || !/^[a-f0-9]{64}$/.test(release.sha256)) return;
    const base = `https://github.com/xchenya/weeklog-site/releases/download/v${version}/`;
    const official = base + release.filename;
    const allowedProxy = new Set(["https://gh-proxy.org/", "https://gh-proxy.com/"]);
    const accelerated = allowedProxy.has(release.proxy) ? release.proxy + official : official;
    const links = { installer: accelerated, official, checksum: base + "SHA256SUMS.txt" };
    document.querySelectorAll("[data-weeklog-download]").forEach(link => {
      const role = link.dataset.weeklogDownload;
      if (Object.hasOwn(links, role)) link.href = links[role];
    });
    document.querySelectorAll("[data-weeklog-download-version]").forEach(label => {
      label.textContent = "v" + version;
    });
  } catch {
    // The verified fallback links still work if metadata is unavailable.
  }
})();
