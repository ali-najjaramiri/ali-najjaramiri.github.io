// Theme toggle, mobile menu, and expandable project sections.
(function () {
  var root = document.documentElement;

  function storeTheme(value) {
    try { localStorage.setItem("theme", value); } catch (e) { /* storage unavailable */ }
  }

  function updateToggleLabels() {
    var isDark = root.getAttribute("data-theme") !== "light";
    document.querySelectorAll(".theme-toggle").forEach(function (btn) {
      btn.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
      var label = btn.querySelector(".label");
      if (label) label.textContent = isDark ? "Light mode" : "Dark mode";
    });
  }

  document.querySelectorAll(".theme-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      storeTheme(next);
      updateToggleLabels();
    });
  });
  updateToggleLabels();

  // Mobile menu
  var sidebar = document.querySelector(".sidebar");
  var menuBtn = document.querySelector(".menu-btn");
  if (menuBtn && sidebar) {
    menuBtn.addEventListener("click", function () {
      var open = sidebar.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.textContent = open ? "Close" : "Menu";
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && sidebar.classList.contains("is-open")) menuBtn.click();
    });
    document.addEventListener("click", function (e) {
      if (sidebar.classList.contains("is-open") && !sidebar.contains(e.target) && e.target !== menuBtn) menuBtn.click();
    });
  }

  // Expandable projects
  function setOpen(project, open, scrollBack) {
    var btn = project.querySelector(".more-toggle");
    var region = project.querySelector(".project-more");
    if (!btn || !region) return;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.querySelector(".label").textContent = open ? "Show less" : "Read more";
    region.classList.toggle("is-open", open);
    region.setAttribute("aria-hidden", open ? "false" : "true");
    region.inert = !open;
    if (open) {
      // images inside a collapsed region may not have loaded yet
      region.querySelectorAll('img[loading="lazy"]').forEach(function (img) { img.loading = "eager"; });
    }
    if (!open && scrollBack) project.scrollIntoView({ block: "start" });
  }

  document.querySelectorAll(".project").forEach(function (project) {
    setOpen(project, false, false);
    var btn = project.querySelector(".more-toggle");
    var less = project.querySelector(".less-toggle");
    if (btn) btn.addEventListener("click", function () {
      setOpen(project, btn.getAttribute("aria-expanded") !== "true", false);
    });
    if (less) less.addEventListener("click", function () { setOpen(project, false, true); });
  });

  // Open a project when linked directly, e.g. index.html#tm-nanoholes
  if (location.hash) {
    var target = document.querySelector(location.hash);
    if (target && target.classList.contains("project")) setOpen(target, true, false);
  }

  // Copy-bio buttons
  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = document.querySelector(btn.getAttribute("data-copy")).innerText;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(function () {
          btn.textContent = "Copied";
          setTimeout(function () { btn.textContent = "Copy short bio"; }, 1800);
        });
      }
    });
  });
})();
