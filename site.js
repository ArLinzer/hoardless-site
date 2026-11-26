// Applies config.js to the page. The page also works without JavaScript (prelaunch, form disabled).
(function () {
  var c = window.HOARDLESS || {};
  var root = document.documentElement;
  var all = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };

  root.setAttribute("data-mode", c.mode === "launched" ? "launched" : "prelaunch");

  all("[data-price]").forEach(function (el) { if (c.price) el.textContent = c.price; });
  all("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  all("[data-version]").forEach(function (el) { if (c.version) el.textContent = " · Version " + c.version; });

  all("[data-download]").forEach(function (el) {
    if (c.downloadURL) el.href = c.downloadURL; else el.setAttribute("aria-disabled", "true");
  });
  all("[data-buy]").forEach(function (el) {
    if (c.buyURL) el.href = c.buyURL; else el.setAttribute("aria-disabled", "true");
  });

  if (c.supportEmail) {
    all("[data-support-link]").forEach(function (el) {
      el.href = "mailto:" + c.supportEmail;
      el.textContent = c.supportEmail;
      el.hidden = false;
    });
    all("[data-support]").forEach(function (el) { el.hidden = false; });
  }

  all("[data-waitlist]").forEach(function (form) {
    if (c.waitlistAction) {
      form.action = c.waitlistAction;
    } else {
      // No list connected yet: keep the form visible but inert.
      form.addEventListener("submit", function (e) { e.preventDefault(); });
      all("[data-waitlist] button, [data-waitlist] input").forEach(function (el) { el.disabled = true; });
      all("[data-waitlist-note]").forEach(function (el) { el.textContent = "The waitlist opens soon."; });
    }
  });
})();
