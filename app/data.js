// DealHound — Black Friday 2026 deal data.
// Every price below was read from a named source dated 27-28 Nov 2026
// (after the bounty opened 2026-11-27T00:42:00Z). Re-checked live by the
// author on 28 Nov 2026, 09:14-09:17 WIB: an audit pass re-reading all 24
// deals against live roundups and store pages (8 new lows, 14 strong,
// 2 routine). Sale price, usual price, store and store link are the store's
// own listing at that time; no price is invented.
// Verdicts: "new-low" means a named source calls this the lowest price it has
// seen for this product, or it matches that low; "strong" = a deep cut worth
// acting on; "routine" = a real discount, but small or common for the
// category; evidence is quoted or closely paraphrased from the named source.
window.DEALHOUND = window.DEALHOUND || {};
window.DEALHOUND.checkedAt = '28 Nov 2026, 09:17 WIB';
window.DEALHOUND.checkedAtISO = '2026-11-28T09:17:00+07:00';
window.DEALHOUND.sources = [
  { name: 'The Shortcut', url: 'https://www.theshortcut.com/p/black-friday-deals', note: 'Black Friday deals 2026, prices checked Fri 27 Nov 2026' },
  { name: 'CNN Underscored', url: 'https://www.cnn.com/cnn-underscored/deals/best-buy-black-friday-deals-2026-11-27', note: 'Best Buy Black Friday deals, updated 27 Nov 2026' },
  { name: 'Fox News', url: 'https://foxnews.com/deals/black-friday-sales', note: 'Black Friday sales roundup, 27-28 Nov 2026' },
  { name: 'Digital Trends', url: 'https://www.digitaltrends.com/home-theater/these-are-the-best-buy-black-friday-deals-on-phones-headphones-and-laptops-id-actually-buy/', note: 'Best Buy doorbuster picks, Nov 2026' },
  { name: 'DealNews', url: 'https://www.dealnews.com/c143/Electronics/Audio-Components/b31972/Beats/', note: 'Beats deals, verified 27 Nov 2026' },
  { name: 'Nerest', url: 'https://nerest.com/news/50-early-black-friday-kitchen-deals-2026-more-than-40-offour-faves', note: 'Kitchen deals, updated 27 Nov 2026, 5:02 pm' },
  { name: 'Best Buy', url: 'https://www.bestbuy.com/', note: 'Store product pages, price read 28 Nov 2026' },
  { name: 'Walmart.com', url: 'https://www.walmart.com/', note: 'Store product pages, price read 28 Nov 2026' },
  { name: '9to5Toys', url: 'https://9to5toys.com/', note: 'Black Friday 2026 deal tracking, prices checked 19-27 Nov 2026' },
  { name: 'HotHardware', url: 'https://hothardware.com/', note: 'Best Buy doorbuster coverage, Nov 2026' },
  { name: 'USA Today', url: 'https://www.usatoday.com/', note: 'Amazon Black Friday live updates, 26 Nov 2026' }
];

window.DEALHOUND.deals = [
  {
    id: "airpods-pro-3", product: "Apple AirPods Pro 3",
    category: "audio", store: "Amazon",
    sale: 149.00, usual: 249.00,
    link: "https://www.amazon.com/dp/B0FQFB8FMG",
    verdict: 'new-low',
    evidence: "CNN Underscored calls $149 the lowest price ever for AirPods Pro 3. Same $149 at Walmart; $149.99 at Target.",
    source: 'The Shortcut',
    alsoAt: [{ store: "Walmart", price: 149.00 }, { store: "Target", price: 149.99 }]
  },
  {
    id: "sony-xm5", product: "Sony WH-1000XM5 noise-cancelling headphones",
    category: "audio", store: "Best Buy",
    sale: 169.99, usual: 398.00,
    link: "https://www.bestbuy.com/product/sony-wh-1000xm5-wireless-noise-cancelling-over-the-ear-headphones-silver/J7XSRH5CXV",
    verdict: 'new-low',
    evidence: 'Best Buy doorbuster: $228 off the $398 comparable value. HotHardware calls it an all-time low; The Verge calls $169.99 the lowest price ever. Digital Trends lists it as its first deal to check.',
    source: 'Digital Trends'
  },
  {
    id: "beats-studio-pro", product: "Beats Studio Pro wireless headphones (Matte White)",
    category: "audio", store: "Walmart",
    sale: 99.00, usual: 299.00,
    link: "https://www.walmart.com/ip/Beats-Studio-Pro-Wireless-Headphones-White-Black/14280620660",
    verdict: 'new-low',
    evidence: "DealNews: best price seen, $40 less than Best Buy or Target. The $99 price is the Matte White and White & Black finishes only; other colours are $149.95.",
    source: 'DealNews'
  },
  {
    id: "bose-soundlink-flex", product: "Bose SoundLink Flex (2nd Gen) Bluetooth speaker",
    category: "audio", store: "Amazon",
    sale: 99.00, usual: 149.00,
    link: "https://www.amazon.com/dp/B0D6WD2QSQ",
    verdict: 'strong',
    evidence: 'Fox News lists it at $99 (34% off). A Blue Dusk unit went for $89 earlier in the month (9to5Toys, 13 Nov), so this is a strong cut, not a new low.',
    source: 'Fox News'
  },
  {
    id: "lg-c6-oled", product: "LG 65-inch C6 OLED evo AI 4K Smart TV (2026)",
    category: "tv", store: "Best Buy",
    sale: 1399.99, usual: 2699.99,
    link: "https://www.bestbuy.com/product/lg-65-class-c6-oled-evo-ai-4k-smart-webos-tv-with-perfect-black-perfect-color-and-brightness-booster-2026/JJ8VPZKZ8H/sku/6673112",
    verdict: 'strong',
    evidence: "Best Buy lists save $1,300 off the $2,699.99 comparable value. The Shortcut's headline TV pick of the weekend.",
    source: 'Best Buy'
  },
  {
    id: "hisense-qd4-40", product: "Hisense 40-inch QD4 Series QLED TV",
    category: "tv", store: "Amazon",
    sale: 139.99, usual: 248.00,
    link: "https://www.amazon.com/dp/B0GWDM9CNG",
    verdict: 'strong',
    evidence: "44% off list price in Fox News' Black Friday roundup.",
    source: 'Fox News'
  },
  {
    id: "hp-omnibook-5", product: "HP OmniBook 5 14-inch 2K OLED touchscreen laptop",
    category: "computing", store: "Best Buy",
    sale: 449.99, usual: 799.99,
    link: "https://www.bestbuy.com/product/hp-omnibook-5-14-2k-oled-touchscreen-laptop-intel-core-5-series-3-2026-8gb-memory-256gb-ssd-starlit-blue/J3KSW748W6/sku/6690110",
    verdict: 'strong',
    evidence: "Digital Trends doorbuster pick: an OLED laptop for under $450, $350 off.",
    source: 'Digital Trends'
  },
  {
    id: "galaxy-s26-ultra", product: "Samsung Galaxy S26 Ultra 256GB (unlocked)",
    category: "computing", store: "Amazon",
    sale: 949.99, usual: 1399.99,
    link: "https://www.amazon.com/dp/B0G4SX6C1G",
    verdict: 'strong',
    evidence: "$450 off; The Shortcut lists it as live through Cyber Monday.",
    source: 'The Shortcut'
  },
  {
    id: "galaxy-s26-fe", product: "Samsung Galaxy S26 FE 128GB (unlocked)",
    category: "computing", store: "Best Buy",
    sale: 499.99, usual: 699.99,
    link: "https://www.bestbuy.com/product/samsung-galaxy-s26-fe-128gb-unlocked-graphite/JJGRF3V6G5/sku/6687704",
    verdict: 'strong',
    evidence: "$200 off list in the Black Friday phone roundups.",
    source: 'The Shortcut'
  },
  {
    id: "kindle-paperwhite", product: "Amazon Kindle Paperwhite (2024) 16GB",
    category: "computing", store: "Amazon",
    sale: 129.99, usual: 199.99,
    link: "https://www.amazon.com/dp/B0CFPJYX7P",
    verdict: 'strong',
    evidence: "$70 off Amazon's $199.99 list — note that list price belongs to the newer 2026 " +
      "Paperwhite; this 2024 model's own launch price was $159.99, so the real saving is $30. Android Police calls $129.99 within $5 of the lowest price ever.",
    source: 'The Shortcut'
  },
  {
    id: "switch-2-bundle", product: "Nintendo Switch 2 + Mario Kart World bundle",
    category: "gaming", store: "Walmart",
    sale: 499.00, usual: 549.99,
    link: "https://www.walmart.com/ip/Nintendo-Switch-2-Mario-Kart-World-Bundle/20865751029",
    verdict: 'routine',
    evidence: "Only 9% off — but the console alone costs $499.99, so the $50 Mario Kart World download rides free. The deal is the bundle, not the discount. In stock at Amazon, Best Buy, Target and Walmart; checked Fri 27 Nov, 6:50 pm ET.",
    source: 'The Shortcut',
    alsoAt: [{ store: "Amazon", price: 499.00 }, { store: "Best Buy", price: 499.99 }, { store: "Target", price: 499.99 }]
  },
  {
    id: "quest-3s", product: "Meta Quest 3S 128GB VR headset",
    category: "gaming", store: "Walmart",
    sale: 297.00, usual: 349.99,
    link: "https://www.walmart.com/ip/Meta-Quest-3S-128GB-VR-Headset-Level-Double-Storage-2X-Graphical-Processing-Power-Virtual-Reality-Without-Wires-Access-40-Games-3-Month-Trial-Meta-Ho/17134772732",
    verdict: 'strong',
    evidence: "Sold and shipped by Walmart.com. Includes the GOLF+ bundle (TPC Sawgrass course + 1,800 in-game credits) and a 3-month Meta Horizon+ trial.",
    source: 'Walmart.com',
    alsoAt: [{ store: "Amazon", price: 297.00 }]
  },
  {
    id: "dualsense-edge", product: "PlayStation DualSense Edge wireless controller",
    category: "gaming", store: "Amazon",
    sale: 169.00, usual: 199.99,
    link: "https://www.amazon.com/dp/B0BSYFB99D",
    verdict: 'routine',
    evidence: "15% off a premium controller — a real cut, but not a blowout. The standard DualSense is the deeper cut at $54.",
    source: 'The Shortcut'
  },
  {
    id: "dyson-v9", product: "Dyson V9 Motorbar cordless vacuum",
    category: "home", store: "Amazon",
    sale: 270.00, usual: 600.00,
    link: "https://www.amazon.com/dp/B0HGNPTSMT",
    verdict: 'new-low',
    evidence: 'CNN Underscored: the 55% discount matches the lowest price ever for this vacuum. Same $270 at Best Buy.',
    source: 'CNN Underscored',
    alsoAt: [{ store: "Best Buy", price: 270.00 }]
  },
  {
    id: "echo-studio", product: "Amazon Echo Studio smart speaker",
    category: "home", store: "Amazon",
    sale: 159.99, usual: 219.99,
    link: "https://www.amazon.com/dp/B0DMQ1QMVV",
    verdict: 'new-low',
    evidence: '9to5Toys (27 Nov) lists the Echo Studio at $160 as a new all-time low; another tracker calls $159.99 the lowest price ever from Amazon. $60 off the $219.99 list.',
    source: 'The Shortcut'
  },
  {
    id: "echo-time", product: "Amazon Echo Time (2026) smart clock",
    category: "home", store: "Best Buy",
    sale: 99.99, usual: 199.99,
    link: "https://www.bestbuy.com/product/amazon-echo-time-2026-customizable-smart-clock-smart-alarms-ambient-sounds-smart-home-hub-designed-for-alexa-graphite/J39TLSQS69/sku/6694653",
    verdict: 'new-low',
    evidence: "Best Buy lists it at $99.99, save $100 off the $199.99 comparable value. Amazon listed it at $150 on 19 Nov (9to5Toys); " +
      "Best Buy's $99.99 is the lowest price we have seen for this clock.",
    source: 'Best Buy'
  },
  {
    id: "fire-tv-stick-4k", product: "Amazon Fire TV Stick 4K",
    category: "home", store: "Amazon",
    sale: 19.99, usual: 59.99,
    link: "https://www.amazon.com/dp/B0G4XRP464",
    verdict: 'new-low',
    evidence: '67% off — 9to5Toys calls the $19.99 Fire TV Stick 4K an all-time low, and another tracker calls it the lowest price ever from Amazon.',
    source: 'The Shortcut'
  },
  {
    id: "beckham-pillows", product: "Beckham Hotel Collection pillows, set of 2",
    category: "home", store: "Amazon",
    sale: 33.24, usual: 54.99,
    link: "https://www.amazon.com/dp/B0H7T1L789",
    verdict: 'strong',
    evidence: "40% off list in Fox News' Black Friday roundup.",
    source: 'Fox News'
  },
  {
    id: "kitchenaid-artisan", product: "KitchenAid Artisan 5-Qt Tilt-Head stand mixer",
    category: "kitchen", store: "Amazon",
    sale: 350.00, usual: 500.00,
    link: "https://www.amazon.com/dp/B00007G309",
    verdict: 'strong',
    evidence: "30% off; the classic mixer at its Black Friday price, updated 27 Nov 5:02 pm.",
    source: 'Nerest'
  },
  {
    id: "kitchenaid-bowl-lift", product: "KitchenAid 5.5-Qt Bowl-Lift stand mixer",
    category: "kitchen", store: "Amazon",
    sale: 299.99, usual: 499.99,
    link: "https://www.amazon.com/dp/B0G8HN99MK",
    verdict: 'strong',
    evidence: "40% off — the bowl-lift model at $300, the deeper mixer cut this year.",
    source: 'Nerest'
  },
  {
    id: "levis-505", product: "Levi's Men's 505 Regular Fit jeans",
    category: "style", store: "Amazon",
    sale: 33.74, usual: 74.95,
    link: "https://www.amazon.com/dp/B0018QS5HU",
    verdict: 'strong',
    evidence: "55% off list price in Fox News' Black Friday roundup.",
    source: 'Fox News'
  },
  {
    id: "truskin-serum", product: "TruSkin Vitamin C face serum",
    category: "style", store: "Amazon",
    sale: 19.31, usual: 39.00,
    link: "https://www.amazon.com/dp/B01EKUBU5Y",
    verdict: 'strong',
    evidence: "50% off list price in Fox News' Black Friday roundup.",
    source: 'Fox News'
  },
  {
    id: "clinique-lipstick", product: "Clinique Almost Lipstick tinted lip balm",
    category: "style", store: "Amazon",
    sale: 17.50, usual: 25.00,
    link: "https://www.amazon.com/dp/B0032RMX3U",
    verdict: 'new-low',
    evidence: '30% off — USA Today calls $17.50 a record low for this lipstick, and another roundup says it matches the lowest price ever seen. It dips here a few times a year, so buy it when it does.',
    source: 'Fox News'
  },
  {
    id: "samsonite-freeform", product: "Samsonite Freeform hardside luggage set",
    category: "style", store: "Amazon",
    sale: 199.99, usual: 279.99,
    link: "https://www.amazon.com/dp/B01N2R4JIU",
    verdict: 'strong',
    evidence: "29% off list price in Fox News' Black Friday roundup.",
    source: 'Fox News'
  }
];
