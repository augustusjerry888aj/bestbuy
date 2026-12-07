// ===== SITE SETTINGS: edit the values in quotes =====
window.SITE_CONFIG = {
  // Your site's name, shown in the top bar, browser tab, footer and disclosure.
  siteName: "BuySure",

  // Sliding banner at the top of the home page. Add, remove or edit slides.
  // Optional: product: "ASIN" (or the product's link) shows that product's photo in the slide and links to it on Amazon.
  // icon can be: box, mic, electronics, phone, laptop, kitchen, home, fitness, fashion, beauty, watch
  heroSlides: [
    {
      eyebrow: "Handpicked · Reviewed · Bought on Amazon",
      title: "Top products, handpicked for you.",
      text: "Compare our favourite products in one place, then buy safely on Amazon at the latest price.",
      button: "Browse products",
      icon: "box",
      product: "B09XS7JWHH",  // Sony WH-1000XM5
      image: "images/sony-wh-1000xm5-hero.jpg"
    },
    {
      eyebrow: "Tech & gadgets",
      title: "Smarter tech for everyday life.",
      text: "Tablets, audio and accessories that are well reviewed and worth the money.",
      button: "See tech picks",
      icon: "electronics",
      product: "https://link.amazon/B00jaCFUM"  // Apple iPad Air M3 (products without an ASIN use their link)
    },
    {
      eyebrow: "Home & kitchen",
      title: "Upgrade your home, the easy way.",
      text: "Useful finds for your kitchen and living space, with Amazon's fast delivery.",
      button: "Explore home picks",
      icon: "home",
      product: "B0G9V5F1RW",  // links to this product (Samsung WindFree AC)
      image: "images/samsung-windfree-ac-wide.jpg"
    }
  ],

  // Your Amazon Associates tracking ID (from affiliate-program.amazon.in). Usually ends in -21.
  amazonTag: "augustus0d0-21",

  // Your Google Analytics 4 Measurement ID (looks like G-XXXXXXXXXX). Leave as is to turn tracking off.
  ga4Id: "G-XXXXXXXXXX",

  // Live chat (free, from tawk.to). Paste the two IDs from your tawk.to embed link:
  // https://embed.tawk.to/PROPERTY_ID/WIDGET_ID   Leave "" to hide the chat.
  tawkPropertyId: "",
  tawkWidgetId: "",

  // Optional WhatsApp chat button, e.g. "919876543210" (country code + number, no + or spaces). Leave "" to hide.
  whatsappNumber: "",

  // Which Amazon store your links go to.
  amazonDomain: "www.amazon.in"
};
