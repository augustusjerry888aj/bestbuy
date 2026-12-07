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

  // Clean line icons used when a product has no photo. Picked from the product's "icon" or category.
  var ICONS = {
    box: '<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/>',
    electronics: '<path d="M3 14v-2a9 9 0 0118 0v2"/><rect x="3" y="14" width="4" height="7" rx="1.5"/><rect x="17" y="14" width="4" height="7" rx="1.5"/>',
    phone: '<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>',
    kitchen: '<path d="M4 10h14v5a6 6 0 01-6 6h-2a6 6 0 01-6-6v-5z"/><path d="M18 12h1.5a2.5 2.5 0 010 5H18"/><path d="M8 3v3M12 3v3"/>',
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    fitness: '<path d="M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12"/>',
    fashion: '<path d="M8 3l-5 3 2 5 3-1v11h8V10l3 1 2-5-5-3a4 4 0 01-8 0z"/>',
    beauty: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
    watch: '<circle cx="12" cy="12" r="6"/><path d="M9 6l1-4h4l1 4M9 18l1 4h4l1-4M12 10v2l1.5 1"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v4M8 22h8"/>',
    keyboard: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
    ac: '<rect x="2" y="4" width="20" height="9" rx="2"/><path d="M6 10h12M8 17v3M12 16v5M16 17v3"/>',
    music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    gaming: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 3v6.5M4.5 15.5l5.3-2.3M19.5 15.5l-5.3-2.3"/>',
    laptop: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>'
  };
  var KEYWORDS = [["gaming", /gaming|racing|wheel|controller|console/i], ["music", /music|guitar|instrument/i], ["ac", /\bac\b|air condition|cooling/i], ["keyboard", /keyboard|mouse/i], ["mic", /mic|microphone|podcast/i], ["electronics", /electron|audio|headphone|speaker|earbud|gadget/i], ["phone", /phone|mobile/i], ["laptop", /laptop|computer|pc|tech/i],
    ["kitchen", /kitchen|cook|appliance/i], ["home", /home|decor|furniture/i], ["fitness", /fitness|sport|gym|health/i],
    ["fashion", /fashion|cloth|apparel|shoe/i], ["beauty", /beauty|care|grooming|skin/i], ["watch", /watch|accessor/i]];
  var TINTS = ["#e8efff", "#e6f6f1", "#f1ecff", "#fff2e5", "#e8f4fb", "#f3f4f6"];
  function iconFor(p) {
    if (p.icon && ICONS[p.icon]) return ICONS[p.icon];
    for (var k = 0; k < KEYWORDS.length; k++) if (KEYWORDS[k][1].test((p.category || "") + " " + (p.name || ""))) return ICONS[KEYWORDS[k][0]];
    return ICONS.box;
  }
  function picture(p, cls, i) {
    if (p.image) return '<div class="' + cls + ' has-photo"><img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy" /></div>';
    return '<div class="' + cls + ' placeholder" style="--tint:' + TINTS[(i || 0) % TINTS.length] + '" aria-hidden="true">' +
      '<svg viewBox="0 0 24 24">' + iconFor(p) + "</svg></div>";
  }

  function buyButton(p, i, where) {
    return '<a class="btn btn-buy" href="' + esc(amazonUrl(p)) + '" target="_blank" rel="sponsored nofollow noopener" data-i="' + i + '" data-where="' + where + '">Check price on Amazon <span class="arrow">&rarr;</span></a>';
  }

  function card(p, i) {
    return '<article class="card">' +
      '<button class="card-look" data-look="' + i + '" aria-label="View details for ' + esc(p.name) + '">' +
        picture(p, "card-img", i) +
        (p.badge ? '<span class="badge">' + esc(p.badge) + "</span>" : "") +
      "</button>" +
      '<div class="card-body">' +
        '<p class="cat">' + esc(p.category) + "</p>" +
        '<h3><button class="linklike" data-look="' + i + '">' + esc(p.name) + "</button></h3>" +
        "<p>" + esc(p.description) + "</p>" +
        buyButton(p, i, "card") +
      "</div></article>";
  }

  var cats = [];
  products.forEach(function (p) { if (p.category && cats.indexOf(p.category) === -1) cats.push(p.category); });
  function slug(c) { return "cat-" + c.toLowerCase().replace(/[^a-z0-9]+/g, "-"); }

  // Products are shown grouped under a heading for each category.
  function render() {
    var q = search.value.trim().toLowerCase();
    var html = "", n = 0;
    cats.forEach(function (c) {
      if (activeCat !== "All" && c !== activeCat) return;
      var cards = "";
      products.forEach(function (p, i) {
        if (p.category !== c) return;
        if (q && (p.name + " " + p.description + " " + p.category).toLowerCase().indexOf(q) === -1) return;
        cards += card(p, i); n++;
      });
      if (cards) html += '<section class="cat-section" id="' + slug(c) + '"><h3 class="cat-heading">' + esc(c) + "</h3>" + '<div class="grid">' + cards + "</div></section>";
    });
    grid.innerHTML = html;
    empty.hidden = n > 0;
  }

  function setCat(c) {
    activeCat = c;
    filters.querySelectorAll(".chip").forEach(function (x) {
      var on = x.getAttribute("data-cat") === c; x.classList.toggle("active", on);
      if (on) filters.scrollTo({ left: x.offsetLeft - 24, behavior: "smooth" });
    });
    render();
  }
  filters.innerHTML = ["All"].concat(cats).map(function (c) {
    return '<button class="chip' + (c === "All" ? " active" : "") + '" data-cat="' + esc(c) + '">' + esc(c) + "</button>";
  }).join("");
  filters.addEventListener("click", function (e) {
    var b = e.target.closest("[data-cat]"); if (b) setCat(b.getAttribute("data-cat"));
  });

  // "Shop by category" tiles at the top of the page.
  var tiles = document.getElementById("cat-tiles");
  tiles.innerHTML = cats.map(function (c) {
    var items = products.filter(function (p) { return p.category === c; });
    var withPic = items.filter(function (p) { return p.image; })[0];
    var pic = withPic ? '<img src="' + esc(withPic.image) + '" alt="" loading="lazy" />' : '<svg viewBox="0 0 24 24">' + iconFor(items[0]) + "</svg>";
    return '<button class="cat-tile" data-tile="' + esc(c) + '"><span class="cat-pic">' + pic + '</span><span class="cat-name">' + esc(c) +
      '</span><span class="cat-count">' + items.length + (items.length === 1 ? " product" : " products") + "</span></button>";
  }).join("");
  tiles.addEventListener("click", function (e) {
    var t = e.target.closest("[data-tile]"); if (!t) return;
    search.value = ""; setCat(t.getAttribute("data-tile"));
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  });

  // Tile / list view switch (mainly for phones). Remembers the choice.
  var main = document.getElementById("products");
  function setView(v) {
    main.classList.toggle("view-list", v === "list");
    main.classList.toggle("view-grid", v !== "list");
    document.getElementById("view-grid").classList.toggle("on", v !== "list");
    document.getElementById("view-list").classList.toggle("on", v === "list");
    try { localStorage.setItem("productView", v); } catch (e) {}
  }
  var savedView = null; try { savedView = localStorage.getItem("productView"); } catch (e) {}
  setView(savedView || "grid");
  document.getElementById("view-grid").onclick = function () { setView("grid"); };
  document.getElementById("view-list").onclick = function () { setView("list"); };

  search.addEventListener("input", render);

  function itemFor(p) {
    return { item_id: p.asin || p.link, item_name: p.name, item_category: p.category, affiliation: "Amazon" };
  }

  // Open product details (counts as a "lead" view in analytics).
  document.addEventListener("click", function (e) {
    var look = e.target.closest("[data-look]");
    if (look) {
      var i = +look.getAttribute("data-look"), p = products[i];
      modalBody.innerHTML = '<div class="modal-grid">' + picture(p, "modal-img", i) +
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

  // ===== Hero slider =====
  (function () {
    var slides = (cfg.heroSlides && cfg.heroSlides.length) ? cfg.heroSlides : [{ title: "Top products, handpicked for you.", text: "", button: "Browse products", icon: "box" }];
    var track = document.getElementById("hero-track"), dots = document.getElementById("hero-dots"), bar = document.getElementById("hero-bar");
    var accents = ["#3b82f6", "#22c55e", "#a855f7", "#f59e0b"];
    track.innerHTML = slides.map(function (s, k) {
      var ic = ICONS[s.icon] || ICONS.box;
      return '<div class="slide' + (k === 0 ? " active" : "") + '" style="--accent:' + accents[k % accents.length] + '" aria-hidden="' + (k !== 0) + '">' +
        '<div class="wrap slide-inner">' +
          '<div class="slide-copy">' +
            (s.eyebrow ? '<p class="eyebrow">' + esc(s.eyebrow) + "</p>" : "") +
            "<h1>" + esc(s.title) + "</h1>" +
            (s.text ? '<p class="hero-sub">' + esc(s.text) + "</p>" : "") +
            '<div class="hero-actions"><a href="#products" class="btn btn-primary">' + esc(s.button || "Browse products") + ' <span class="arrow">&rarr;</span></a>' +
            '<a href="#why" class="btn btn-ghost">How it works</a></div>' +
          "</div>" +
          '<div class="slide-art">' +
            '<div class="orb"></div>' +
            (function () {
              // Slide shows a product photo (and links to it) when "product" (an asin) is set in config.js.
              var prod = s.product ? products.filter(function (q) { return q.asin === s.product || q.link === s.product; })[0] : null;
              var img = s.image || (prod && prod.image);
              if (!img) return '<div class="art-card main"><svg viewBox="0 0 24 24">' + ic + "</svg></div>";
              var inner = '<img src="' + esc(img) + '" alt="' + esc(prod ? prod.name : s.title) + '" />' + (prod ? '<span class="art-label">' + esc(prod.name) + ' <span class="arrow">&rarr;</span></span>' : "");
              return prod
                ? '<a class="art-card main photo btn-buy" href="' + esc(amazonUrl(prod)) + '" target="_blank" rel="sponsored nofollow noopener" data-i="' + products.indexOf(prod) + '" data-where="hero">' + inner + "</a>"
                : '<div class="art-card main photo">' + inner + "</div>";
            })() +
            '<div class="art-card chip1"><span class="dot"></span>Top rated</div>' +
            '<div class="art-card chip2"><svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>Secure on Amazon</div>' +
          "</div>" +
        "</div></div>";
    }).join("");
    dots.innerHTML = slides.map(function (_, k) { return '<button aria-label="Go to slide ' + (k + 1) + '"' + (k === 0 ? ' class="on"' : "") + "></button>"; }).join("");
    var cur = 0, timer, DELAY = 6000;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function go(n) {
      cur = (n + slides.length) % slides.length;
      track.style.transform = "translateX(" + (-100 * cur) + "%)";
      track.querySelectorAll(".slide").forEach(function (el, k) { el.classList.toggle("active", k === cur); el.setAttribute("aria-hidden", k !== cur); });
      dots.querySelectorAll("button").forEach(function (d, k) { d.classList.toggle("on", k === cur); });
      restart();
    }
    function restart() {
      clearTimeout(timer);
      if (slides.length < 2 || reduce) return;
      bar.style.transition = "none"; bar.style.width = "0";
      void bar.offsetWidth;
      bar.style.transition = "width " + DELAY + "ms linear"; bar.style.width = "100%";
      timer = setTimeout(function () { go(cur + 1); }, DELAY);
    }
    document.getElementById("hero-prev").onclick = function () { go(cur - 1); };
    document.getElementById("hero-next").onclick = function () { go(cur + 1); };
    dots.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) go([].indexOf.call(dots.children, b)); });
    var hero = track.parentNode, sx = null;
    hero.addEventListener("mouseenter", function () { clearTimeout(timer); bar.style.transition = "none"; });
    hero.addEventListener("mouseleave", restart);
    hero.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener("touchend", function (e) { if (sx == null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1)); sx = null; });
    if (slides.length < 2) { document.getElementById("hero-prev").hidden = document.getElementById("hero-next").hidden = true; dots.hidden = true; }
    restart();
  })();

  // Gentle fade-in as sections scroll into view.
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.15 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
})();
