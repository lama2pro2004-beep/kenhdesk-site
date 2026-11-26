(function () {
  var root = document.documentElement;
  var THEME_KEY = "kenhdesk_site_theme";
  var LANG_KEY = "kenhdesk_site_lang";

  function applyTheme(theme) {
    var next = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    var btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.textContent = next === "dark" ? "☀️ Light" : "🌙 Dark";
      btn.setAttribute("aria-pressed", String(next === "dark"));
    }
  }

  function applyLang(mode) {
    var next = mode === "en" || mode === "vi" ? mode : "both";
    root.setAttribute("data-lang-mode", next);
    var buttons = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      var b = buttons[i];
      b.setAttribute("aria-pressed", String(b.getAttribute("data-set-lang") === next));
    }
  }

  try {
    var savedTheme = localStorage.getItem(THEME_KEY);
    if (!savedTheme && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      savedTheme = "dark";
    }
    applyTheme(savedTheme || "light");

    var savedLang = localStorage.getItem(LANG_KEY);
    applyLang(savedLang || "both");
  } catch (e) {
    applyTheme("light");
    applyLang("both");
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(root.getAttribute("data-theme") || "light");
    applyLang(root.getAttribute("data-lang-mode") || "both");

    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
        try {
          localStorage.setItem(THEME_KEY, next);
        } catch (e) {}
      });
    }

    var langBtns = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < langBtns.length; i++) {
      langBtns[i].addEventListener("click", function (ev) {
        var mode = ev.currentTarget.getAttribute("data-set-lang") || "both";
        applyLang(mode);
        try {
          localStorage.setItem(LANG_KEY, mode);
        } catch (e) {}
      });
    }
  });
})();
