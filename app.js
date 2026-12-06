// Builds the product grid from products.js. You don't need to edit this file.
(function () {
  var cfg = window.SITE_CONFIG || {};
  var products = window.PRODUCTS || [];
  var grid = document.getElementById("grid");
  var filters = document.getElementById("filters");
  var search = document.getElementById("search");
  var empty = document.getElementById("empty");
  var modal = document.getElementById("modal");
  var modalBody = document.getElementById("modal-body");
  var activeCat = "All";
  document.getElementById("year").textContent = new Date().getFullYear();

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Build the Amazon link with the affiliate tag added.
  function amazonUrl(p) {
    var tag = cfg.amazonTag;
    var url;
    try {
      url = p.link ? new URL(p.link) : new URL("https://" + (cfg.amazonDomain || "www.amazon.in") + "/dp/" + encodeURIComponent(p.asin));
    } catch (e) { return "#"; }
    // amzn.to short links already carry your tag, so leave them alone.
    if (tag && /amazon\./.test(url.hostname)) url.searchParams.set("tag", tag);
    return url.toString();
  }

  function picture(p, cls) {
    if (p.image) return '<img class="' + cls + '" src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy" />';
    return '<div class="' + cls + ' placeholder" aria-hidden="true">' + esc(p.emoji || "🎁") + "</div>";
  }

  function buyButton(p, i, where) {
    return '<a class="btn btn-buy" href="' + esc(amazonUrl(p)) + '" target="_blank" rel="sponsored nofollow noopener" data-i="' + i + '" data-where="' + where + '">Check price on Amazon</a>';
  }

  function card(p, i) {
    return '<article class="card">' +
      '<button class="card-look" data-look="' + i + '" aria-label="View details for ' + esc(p.name) + '">' +
        picture(p, "card-img") +
        (p.badge ? '<span class="badge">' + esc(p.badge) + "</span>" : "") +
      "</button>" +
      '<div class="card-body">' +
        '<p class="cat">' + esc(p.category) + "</p>" +
        '<h3><button class="linklike" data-look="' + i + '">' + esc(p.name) + "</button></h3>" +
        "<p>" + esc(p.description) + "</p>" +
        buyButton(p, i, "card") +
      "</div></article>";
  }

  function render() {
    var q = search.value.trim().toLowerCase();
    var html = "", n = 0;
    products.forEach(function (p, i) {
      if (activeCat !== "All" && p.category !== activeCat) return;
      if (q && (p.name + " " + p.description + " " + p.category).toLowerCase().indexOf(q) === -1) return;
      html += card(p, i); n++;
    });
    grid.innerHTML = html;
    empty.hidden = n > 0;
  }

  var cats = ["All"];
  products.forEach(function (p) { if (p.category && cats.indexOf(p.category) === -1) cats.push(p.category); });
  filters.innerHTML = cats.map(function (c) {
    return '<button class="chip' + (c === "All" ? " active" : "") + '" data-cat="' + esc(c) + '">' + esc(c) + "</button>";
  }).join("");
  filters.addEventListener("click", function (e) {
    var b = e.target.closest("[data-cat]"); if (!b) return;
    activeCat = b.getAttribute("data-cat");
    filters.querySelectorAll(".chip").forEach(function (x) { x.classList.toggle("active", x === b); });
    render();
  });
  search.addEventListener("input", render);

  function itemFor(p) {
    return { item_id: p.asin || p.link, item_name: p.name, item_category: p.category, affiliation: "Amazon" };
  }

  // Open product details (counts as a "lead" view in analytics).
  document.addEventListener("click", function (e) {
    var look = e.target.closest("[data-look]");
    if (look) {
      var i = +look.getAttribute("data-look"), p = products[i];
      modalBody.innerHTML = '<div class="modal-grid">' + picture(p, "modal-img") +
        '<div><p class="cat">' + esc(p.category) + "</p><h2>" + esc(p.name) + "</h2><p>" + esc(p.description) + "</p>" +
        buyButton(p, i, "details") +
        '<p class="small">You\'ll be taken to Amazon.in to see the latest price and buy. As an Amazon Associate we earn from qualifying purchases.</p></div></div>';
      modal.showModal();
      gtag("event", "view_item", { items: [itemFor(p)] });
      return;
    }
    // Track every click through to Amazon.
    var buy = e.target.closest(".btn-buy");
    if (buy) {
      var bp = products[+buy.getAttribute("data-i")];
      gtag("event", "affiliate_click", {
        product_name: bp.name, product_id: bp.asin || bp.link, product_category: bp.category,
        click_location: buy.getAttribute("data-where"), transport_type: "beacon"
      });
      gtag("event", "select_item", { items: [itemFor(bp)] });
    }
  });
  modal.addEventListener("click", function (e) { if (e.target === modal) modal.close(); });

  render();
})();
