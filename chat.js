// Loads the live chat (tawk.to) and/or WhatsApp button if set in config.js. You don't need to edit this file.
(function () {
  var c = window.SITE_CONFIG || {};
  if (c.tawkPropertyId && c.tawkWidgetId) {
    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://embed.tawk.to/" + encodeURIComponent(c.tawkPropertyId) + "/" + encodeURIComponent(c.tawkWidgetId);
    s.charset = "UTF-8";
    s.setAttribute("crossorigin", "*");
    document.head.appendChild(s);
    // Count chats in Google Analytics
    window.Tawk_API.onChatStarted = function () { if (window.gtag) gtag("event", "chat_started"); };
  }
  if (c.whatsappNumber) {
    var num = String(c.whatsappNumber).replace(/\D/g, "");
    var a = document.createElement("a");
    a.className = "wa-btn" + (c.tawkPropertyId ? " with-chat" : "");
    a.href = "https://wa.me/" + num + "?text=" + encodeURIComponent("Hi! I have a question about a product on " + (c.siteName || "your site") + ".");
    a.target = "_blank"; a.rel = "noopener";
    a.setAttribute("aria-label", "Chat with us on WhatsApp");
    a.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#fff" stroke="none" d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.5.7 4.8 2 6.8L3.5 29l6.8-1.8c1.9 1 4 1.6 5.8 1.6 7 0 12.7-5.7 12.7-12.7S23 3 16 3zm0 23.3c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4 1 1.1-3.9-.3-.4a10.4 10.4 0 01-1.6-5.6C5.4 9.9 10.2 5.3 16 5.3s10.6 4.7 10.6 10.5S21.8 26.3 16 26.3zm5.8-7.8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.6-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6.3-.5c.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.7 5 .8.4 1.4.6 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg>';
    document.addEventListener("DOMContentLoaded", function () { document.body.appendChild(a); });
    a.addEventListener("click", function () { if (window.gtag) gtag("event", "whatsapp_click"); });
  }
})();
