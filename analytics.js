// Loads Google Analytics 4 if an ID is set in config.js. You don't need to edit this file.
(function () {
  var id = (window.SITE_CONFIG || {}).ga4Id;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  if (!id || id === "G-XXXXXXXXXX") return; // tracking off until you add your ID
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
  document.head.appendChild(s);
  gtag("js", new Date());
  gtag("config", id);
})();
