// DealHound app logic — search, filter by category/store/discount, sort,
// and a detail view via hash routes (#/deal/<id>). No network calls.
(function () {
  var DATA = window.DEALHOUND;
  var VIEWS = window.DEALHOUND_VIEWS;
  var deals = DATA.deals.slice();

  var state = {
    q: "", category: "all", store: "all",
    verdict: "all", minOff: 0, sort: "discount"
  };

  function $(sel) { return document.querySelector(sel); }

  function currentList() {
    var q = state.q.trim().toLowerCase();
    var list = deals.filter(function (d) {
      if (state.category !== "all" && d.category !== state.category) return false;
      if (state.store !== "all" && d.store !== state.store) return false;
      if (state.verdict !== "all" && d.verdict !== state.verdict) return false;
      if (VIEWS.pct(d) < state.minOff) return false;
      if (q && (d.product + " " + d.store + " " + d.category).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
    var sorts = {
      discount: function (a, b) { return VIEWS.pct(b) - VIEWS.pct(a); },
      saving: function (a, b) { return (b.usual - b.sale) - (a.usual - a.sale); },
      priceAsc: function (a, b) { return a.sale - b.sale; },
      priceDesc: function (a, b) { return b.sale - a.sale; },
      name: function (a, b) { return a.product.localeCompare(b.product); }
    };
    list.sort(sorts[state.sort] || sorts.discount);
    return list;
  }

  function renderStats() {
    var s = VIEWS.stats(deals);
    $("#stat-deals").textContent = s.total;
    $("#stat-avg").textContent = s.avg + "%";
    $("#stat-saved").textContent = VIEWS.money(s.saved);
    $("#stat-lows").textContent = s.lows;
  }

  function renderGrid() {
    var list = currentList();
    var grid = $("#grid");
    $("#count").textContent = list.length + " of " + deals.length + " deals";
    if (!list.length) {
      grid.innerHTML = '<div class="empty">No deals match those filters. ' +
        '<button type="button" id="clear-filters">Clear filters</button></div>';
      var clear = $("#clear-filters");
      if (clear) clear.addEventListener("click", resetFilters);
      return;
    }
    grid.innerHTML = list.map(VIEWS.card).join("");
  }

  function renderDetail(id) {
    var d = null;
    for (var i = 0; i < deals.length; i++) {
      if (deals[i].id === id) { d = deals[i]; break; }
    }
    var host = $("#detail-host");
    var grid = $("#grid");
    var filters = $("#filters");
    if (!d) {
      host.innerHTML = "";
      grid.style.display = "";
      filters.style.display = "";
      return;
    }
    host.innerHTML = VIEWS.detail(d, DATA.checkedAt);
    grid.style.display = "none";
    filters.style.display = "none";
    host.querySelector(".back").addEventListener("click", function () {
      location.hash = "";
    });
    window.scrollTo(0, 0);
  }

  function route() {
    var m = location.hash.match(/^#\/deal\/([a-z0-9-]+)$/);
    if (m) { renderDetail(m[1]); return; }
    $("#detail-host").innerHTML = "";
    $("#grid").style.display = "";
    $("#filters").style.display = "";
    renderGrid();
  }

  function resetFilters() {
    state.q = ""; state.category = "all"; state.store = "all";
    state.verdict = "all"; state.minOff = 0; state.sort = "discount";
    $("#search").value = "";
    document.querySelectorAll(".chip").forEach(function (c) {
      c.setAttribute("aria-pressed", c.dataset.cat === "all" ? "true" : "false");
    });
    $("#store").value = "all";
    $("#verdict").value = "all";
    $("#minoff").value = "0";
    $("#sort").value = "discount";
    renderGrid();
  }

  function bind() {
    $("#search").addEventListener("input", function (e) {
      state.q = e.target.value;
      renderGrid();
    });
    document.querySelectorAll(".chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        state.category = chip.dataset.cat;
        document.querySelectorAll(".chip").forEach(function (c) {
          c.setAttribute("aria-pressed", c === chip ? "true" : "false");
        });
        renderGrid();
      });
    });
    $("#store").addEventListener("change", function (e) {
      state.store = e.target.value;
      renderGrid();
    });
    $("#verdict").addEventListener("change", function (e) {
      state.verdict = e.target.value;
      renderGrid();
    });
    $("#minoff").addEventListener("change", function (e) {
      state.minOff = parseInt(e.target.value, 10) || 0;
      renderGrid();
    });
    $("#sort").addEventListener("change", function (e) {
      state.sort = e.target.value;
      renderGrid();
    });
    $("#grid").addEventListener("click", function (e) {
      var card = e.target.closest(".card");
      if (!card) return;
      if (e.target.closest("a")) return; // let the store link work
      location.hash = "#/deal/" + card.dataset.id;
    });
    $("#grid").addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var card = e.target.closest(".card");
      if (!card) return;
      e.preventDefault();
      location.hash = "#/deal/" + card.dataset.id;
    });
    window.addEventListener("hashchange", route);
  }

  function init() {
    // Build store options from the data, so the list can never drift.
    var stores = [];
    deals.forEach(function (d) {
      if (stores.indexOf(d.store) === -1) stores.push(d.store);
    });
    stores.sort();
    var sel = $("#store");
    stores.forEach(function (s) {
      var opt = document.createElement("option");
      opt.value = s;
      opt.textContent = s;
      sel.appendChild(opt);
    });
    $("#checked-at").textContent = DATA.checkedAt;
    renderStats();
    bind();
    route();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
