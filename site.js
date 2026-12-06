// Fills in the site name and headline from config.js. You don't need to edit this file.
(function () {
  var c = window.SITE_CONFIG || {};
  function fill(sel, val) { if (val) document.querySelectorAll(sel).forEach(function (el) { el.textContent = val; }); }
  fill("[data-site-name]", c.siteName);
  fill("[data-logo-emoji]", c.logoEmoji);
  fill("[data-headline]", c.headline);
  fill("[data-tagline]", c.tagline);
  if (c.siteName) {
    var parts = document.title.split(" | ");
    if (/Privacy/.test(parts[0])) parts[1] = c.siteName; else parts[0] = c.siteName;
    document.title = parts.join(" | ");
  }
})();
