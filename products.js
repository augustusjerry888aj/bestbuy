// ===== YOUR PRODUCTS =====
// To add a product: copy one { ... } block, paste it, and change the details.
// To remove one: delete its { ... } block (and the comma after it).
//
// asin  = the 10-character Amazon product code. Find it in the Amazon link after /dp/
//         e.g. https://www.amazon.in/dp/B0EXAMPLE1  ->  asin: "B0EXAMPLE1"
//         The site adds your affiliate tag automatically.
// link  = A full Amazon share link (like https://link.amazon/xxxx). Use this OR asin.
//         Share links from your Associates account already include your tag.
// image = OPTIONAL product photo. Two ways:
//         1) Upload a photo into the "images" folder on GitHub, then write "images/your-photo.jpg"
//         2) Paste a picture web address, e.g. "https://.../photo.jpg"
//         Leave it "" and a clean icon is shown (picked from the category).
// icon  = OPTIONAL icon when there is no photo: box, mic, keyboard, ac, music, gaming, electronics, phone, laptop, kitchen,
//         home, fitness, fashion, beauty, watch
//         Amazon rule: don't download Amazon's own product photos and re-upload them.
//         Use your own photos, the maker's official photos, or image links Amazon gives you.
// Don't type prices here: Amazon's rules don't allow showing prices you typed by hand,
// because they go out of date. The button says "Check price on Amazon" instead.

window.PRODUCTS = [
  {
    asin: "B0F3PQHWTZ",
    name: "Sony WH-1000XM6 Wireless Noise Cancelling Headphones",
    category: "Headphones",
    description: "Sony's flagship wireless headphones with noise cancelling and built-in microphones for clear calls.",
    icon: "electronics",
    image: "images/sony-wh-1000xm6.jpg",
    badge: ""
  },
  {
    asin: "B09XS7JWHH",
    name: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
    category: "Headphones",
    description: "Premium wireless over-ear headphones with active noise cancelling for travel, work and music.",
    icon: "electronics",
    image: "images/sony-wh-1000xm5.jpg",
    badge: ""
  },
  {
    asin: "B0BS1QCFHX",
    name: "Sony Wireless Noise Cancelling Headphones with Multi-Point Connection",
    category: "Headphones",
    description: "Sony wireless headphones with noise cancelling and multi-point pairing, so you can switch between phone and laptop easily.",
    icon: "electronics",
    image: "images/sony-multipoint.jpg",
    badge: ""
  },
  {
    link: "https://link.amazon/B02LO2tPh",
    name: "Wireless Bluetooth Neckband Earphones",
    category: "Headphones",
    description: "Lightweight neckband earphones with in-line volume controls, made for workouts, commutes and all-day listening.",
    image: "images/wireless-neckband-earphones.jpg",
    icon: "electronics",
    badge: ""
  },
  {
    link: "https://link.amazon/B00jaCFUM",
    name: "Apple iPad Air M3 (Blue)",
    category: "Tablets & Accessories",
    description: "Thin and light iPad Air powered by the Apple M3 chip, with a Liquid Retina display, great for work, study, drawing and entertainment.",
    image: "images/apple-ipad-air-blue.jpg",
    icon: "phone",
    badge: ""
  },
  {
    link: "https://link.amazon/B00v8pIRN",
    name: "Tukzer Rechargeable Stylus Pen with Spare Tips",
    category: "Tablets & Accessories",
    description: "Fine-tip stylus pen for writing, drawing and note-taking on your tablet. USB-C rechargeable and comes with two spare tips.",
    image: "images/tukzer-stylus-pen.jpg",
    icon: "phone",
    badge: ""
  },
  {
    asin: "B013DYX7BS",
    name: "Logitech G29 Driving Force Racing Wheel",
    category: "Gaming & PC",
    description: "Force-feedback racing wheel with pedals for a realistic driving feel in racing games.",
    icon: "gaming",
    image: "images/logitech-g29.jpg",
    badge: ""
  },
  {
    asin: "B0F4K8KZS8",
    name: "Kreo Mechanical Keyboard with Backlight & Detachable Cable",
    category: "Gaming & PC",
    description: "Anti-ghosting mechanical keyboard with backlighting and a detachable cable, for gaming and fast typing.",
    image: "images/kreo-keyboard.jpg",
    icon: "keyboard",
    badge: ""
  },
  {
    asin: "B08VWGK688",
    name: "Cosmic Byte CB-GK-18 Firefly Tenkeyless Mechanical Keyboard",
    category: "Gaming & PC",
    description: "Compact tenkeyless mechanical keyboard that saves desk space, a budget-friendly pick for gaming setups.",
    icon: "keyboard",
    image: "images/cosmic-byte-firefly.jpg",
    badge: ""
  },
  {
    asin: "B0D8HY8CT8",
    name: "Cosmic Byte Blitz Game Controller with Adjustable Vibration",
    category: "Gaming & PC",
    description: "Gamepad with adjustable vibration for comfortable play on PC and other supported devices.",
    icon: "gaming",
    image: "images/cosmic-byte-blitz.jpg",
    badge: ""
  },
  {
    link: "https://link.amazon/B0iIot0DV",
    name: "WZATCO Full HD Projector with Auto Focus",
    category: "Home & Living",
    description: "Compact 1080p projector with auto focus and an adjustable stand, for a big-screen movie night at home.",
    image: "images/wzatco-projector.jpg",
    icon: "laptop",
    badge: ""
  },
  {
    link: "https://link.amazon/B0iSIxlKG",
    name: "Philips Smart Wi-Fi LED Bulb (B22, Colour)",
    category: "Home & Living",
    description: "Colour-changing Wi-Fi smart bulb connected by WiZ. Control colours, brightness and schedules from your phone, no hub needed.",
    image: "images/philips-smart-bulb.jpg",
    icon: "home",
    badge: ""
  },
  {
    link: "https://link.amazon/B0bjD4rJw",
    name: "Wipro Garnet Smart LED Bulb (B22, Colour)",
    category: "Home & Living",
    description: "Colour smart bulb with music sync. Works with the Wipro Next app, Amazon Alexa and Google Assistant.",
    image: "images/wipro-garnet-smart-bulb.jpg",
    icon: "home",
    badge: ""
  },
  {
    asin: "B0G9V5F1RW",
    name: "Samsung WindFree 1.5 Ton 3 Star Inverter Split AC",
    category: "Home & Living",
    description: "Samsung WindFree inverter split AC (model AR60H18D1LWNNA), designed to cool without harsh direct drafts.",
    icon: "ac",
    image: "images/samsung-windfree-ac.jpg",
    badge: ""
  },
  {
    link: "https://link.amazon/B04ze66BD",
    name: "Samsung 7 kg 5 Star Ecobubble Fully-Automatic Top Load Washing Machine",
    category: "Home & Living",
    description: "Top-load washer (WA70BG4441YYTL) with Ecobubble, Digital Inverter technology and a Quick Wash cycle, with controls on a rear panel.",
    image: "images/samsung-ecobubble-washer.jpg",
    icon: "home",
    badge: ""
  },
  {
    asin: "B0GQHMWKLY",
    name: "Amazon Basics Curvo Foldable 4-Step Ladder",
    category: "Home & Living",
    description: "Foldable 4-step ladder with non-marring feet that protect your floors. Folds flat for easy storage.",
    icon: "home",
    image: "images/amazon-basics-ladder.jpg",
    badge: ""
  },
  {
    link: "https://link.amazon/B00JCwHjY",
    name: "One Gallon Glass Fermenting Jug with Airlock & Stopper",
    category: "Winemaking Kit",
    description: "Clear one-gallon glass jug with a rubber stopper and airlock, for home brewing, kombucha, wine or fermenting at home.",
    image: "images/glass-fermenting-jug.jpg",
    icon: "kitchen",
    badge: ""
  },
  {
    link: "https://link.amazon/B041AcRGv",
    name: "BREWBasket Amber Glass Fermenting Jug with Airlock, Stopper & Cap",
    category: "Winemaking Kit",
    description: "Amber glass jug that shields contents from light, with an airlock, rubber stopper and screw cap for brewing and fermenting at home.",
    image: "images/brewbasket-amber-jug.jpg",
    icon: "kitchen",
    badge: ""
  },
  {
    link: "https://link.amazon/B08G0q15R",
    name: "GUTBasket Home Wine Making Kit",
    category: "Winemaking Kit",
    description: "Starter kit with a glass fermenting jar, airlock lid, brewer's yeast, no-rinse sanitiser and a step-by-step guide.",
    image: "images/gutbasket-wine-kit.jpg",
    icon: "kitchen",
    badge: ""
  },
  {
    link: "https://www.amazon.in/s?k=750ml+Glass+Bottle+With+Cork+W5+Bordeaux",   // TODO: replace with the product link
    name: "750ml Glass Bottle with Cork (W5 Bordeaux)",
    category: "Winemaking Kit",
    description: "Classic clear 750ml Bordeaux-style glass bottle with cork, for bottling home-made wine, juices or vinegar.",
    image: "images/bordeaux-750ml-bottle.jpg",
    icon: "kitchen",
    badge: ""
  },
  {
    asin: "B0D6NBHSY7",
    name: "Dr Trust Essential Body Composition Smart Weighing Scale",
    category: "Sports & Fitness",
    description: "Digital weighing scale that tracks body composition along with weight, to help you monitor your health at home.",
    icon: "fitness",
    image: "images/dr-trust-scale.jpg",
    badge: ""
  },
  {
    link: "https://link.amazon/B03PKJcxa",
    name: "Sports Headband for Men (Black)",
    category: "Sports & Fitness",
    description: "Stretchy sweat-wicking headband that keeps sweat and hair out of your face during gym, running and sports.",
    image: "images/sports-headband-black.jpg",
    icon: "fitness",
    badge: ""
  },
  {
    asin: "B0G43DF5QZ",
    name: "MAONO A04 Gen2 XLR Condenser Podcast Microphone",
    category: "Music & Creators",
    description: "XLR condenser mic built for podcasting, streaming, voice-overs and home recording.",
    image: "images/maono-a04-mic.jpg",
    icon: "mic",
    badge: ""
  },
  {
    asin: "B0D5VLXV2B",
    name: "Kadence Professional Adjustable Music Notation Stand",
    category: "Music & Creators",
    description: "Height-adjustable sheet music stand (K-NSTD-NK09F) for practice, lessons and live performance.",
    icon: "music",
    image: "images/kadence-music-stand.jpg",
    badge: ""
  },
  {
    link: "https://link.amazon/B0gMCJSb3",
    name: "Musedo MT-40W Metronome & Tuner",
    category: "Music & Creators",
    description: "2-in-1 digital metronome and tuner with a clear backlit display and built-in mic, for practice on almost any instrument.",
    image: "images/musedo-mt40w-tuner.jpg",
    icon: "music",
    badge: ""
  }
];
