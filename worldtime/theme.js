(function () {
  const root = document.documentElement;
  const stored = localStorage.getItem("worldtime-theme");

  if (stored === "light" || stored === "dark") {
    root.dataset.theme = stored;
  } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    root.dataset.theme = "dark";
  }

  const toggle = document.querySelector(".theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      localStorage.setItem("worldtime-theme", next);
    });
  }

  document.querySelectorAll(".js-mail-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();

      const local = link.dataset.local;
      const domain = link.dataset.domain;
      const tld = link.dataset.tld;
      if (!local || !domain || !tld) return;

      const address = `${local}@${domain}.${tld}`;
      const subject = encodeURIComponent("WorldTime Support");
      window.location.href = `mailto:${address}?subject=${subject}`;
    });
  });
})();
