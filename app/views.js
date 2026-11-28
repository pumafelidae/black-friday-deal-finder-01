// DealHound views — pure render helpers, no data fetching.
// Category icons are small inline SVGs drawn for this site.
(function () {
  var ICONS = {
    audio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2" y="13" width="4" height="7" rx="1.5"/><rect x="18" y="13" width="4" height="7" rx="1.5"/></svg>',
    tv: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
    computing: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/></svg>',
    gaming: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9h4M10 7v4M15 8h.01M18 10h.01"/><path d="M7 5h10a5 5 0 0 1 5 5v3a3 3 0 0 1-5.4 1.8L15 13H9l-1.6 1.8A3 3 0 0 1 2 13v-3a5 5 0 0 1 5-5Z"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>',
    kitchen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h16v2a8 8 0 0 1-16 0v-2Z"/><path d="M8 10V4M12 10V3M16 10V4"/></svg>',
    style: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 7 9 18l-5-5"/><path d="M20 7l-2.5-2.5a2.1 2.1 0 0 0-3 3L20 7Z"/></svg>'
  };

  var CATEGORIES = {
    audio: "Audio", tv: "TVs", computing: "Computing", gaming: "Gaming",
    home: "Home", kitchen: "Kitchen", style: "Style & Travel"
  };

  var VERDICTS = {
    "new-low": "New low",
    "strong": "Strong deal",
    "routine": "Routine sale"
  };

  function money(n) {
    return "$" + n.toFixed(2).replace(/\.00$/, "");
  }
  function pct(d) {
    return Math.round((1 - d.sale / d.usual) * 100);
  }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function card(d) {
    var low = d.verdict === "new-low" ? " is-new-low" : "";
    return '<article class="card' + low + '" data-id="' + esc(d.id) + '" tabindex="0" role="button" aria-label="' + esc(d.product) + ', ' + money(d.sale) + ' at ' + esc(d.store) + '">' +
      '<div class="row"><span class="tile">' + (ICONS[d.category] || ICONS.home) + '</span>' +
      '<h3>' + esc(d.product) + '</h3></div>' +
      '<div class="meta">' + esc(CATEGORIES[d.category]) + ' &middot; ' + esc(d.store) + '</div>' +
      '<div class="prices"><span class="sale">' + money(d.sale) + '</span>' +
      '<span class="usual">' + money(d.usual) + '</span>' +
      '<span class="off">-' + pct(d) + '%</span></div>' +
      '<div class="save">You save ' + money(d.usual - d.sale) + '</div>' +
      '<div class="badges"><span class="verdict ' + esc(d.verdict) + '">' + esc(VERDICTS[d.verdict]) + '</span></div>' +
      '<p class="evidence">' + esc(d.evidence) + '</p>' +
      '<a class="store-link" href="' + esc(d.link) + '" target="_blank" rel="noopener">View at ' + esc(d.store) + ' &rarr;</a>' +
      '</article>';
  }

  function detail(d, checkedAt) {
    var also = "";
    if (d.alsoAt && d.alsoAt.length) {
      var rows = d.alsoAt.map(function (a) {
        return "<tr><td>" + esc(a.store) + "</td><td>" + money(a.price) + "</td></tr>";
      }).join("");
      also = '<div class="also"><b>Same product elsewhere</b><table><tr><th>Store</th><th>Price</th></tr>' + rows + '</table></div>';
    }
    return '<div class="detail">' +
      '<button class="back" type="button">&larr; All deals</button>' +
      '<h2>' + esc(d.product) + '</h2>' +
      '<p class="sub">' + esc(CATEGORIES[d.category]) + ' &middot; ' + esc(d.store) + '</p>' +
      '<div class="bigprices"><span class="sale">' + money(d.sale) + '</span>' +
      '<span class="usual">' + money(d.usual) + '</span>' +
      '<span class="off">-' + pct(d) + '%</span>' +
      '<span class="verdict ' + esc(d.verdict) + '">' + esc(VERDICTS[d.verdict]) + '</span></div>' +
      '<p class="bigsave">You save ' + money(d.usual - d.sale) + ' off the usual price of ' + money(d.usual) + '.</p>' +
      '<dl>' +
      '<dt>Why this verdict</dt><dd>' + esc(d.evidence) + '</dd>' +
      '<dt>Price checked</dt><dd>' + esc(checkedAt) + ' — prices change; the store page is the final word.</dd>' +
      '<dt>Source</dt><dd>' + esc(d.source) + '</dd>' +
      '</dl>' +
      '<a class="cta" href="' + esc(d.link) + '" target="_blank" rel="noopener">Buy at ' + esc(d.store) + ' &rarr;</a>' +
      also +
      '</div>';
  }

  function stats(deals) {
    var total = deals.length;
    var discounts = deals.map(pct);
    var avg = Math.round(discounts.reduce(function (a, b) { return a + b; }, 0) / total);
    var saved = deals.reduce(function (a, d) { return a + (d.usual - d.sale); }, 0);
    var lows = deals.filter(function (d) { return d.verdict === "new-low"; }).length;
    return { total: total, avg: avg, saved: saved, lows: lows };
  }

  window.DEALHOUND_VIEWS = {
    card: card, detail: detail, stats: stats,
    categories: CATEGORIES, verdicts: VERDICTS, money: money, pct: pct
  };
})();
