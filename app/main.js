// TrueDeal AU — the deal finder. Hash routes:
//
//   #/              the board: search, filters, sort, deal cards
//   #/deal/<id>     one deal, with the full check behind it
//
// Every deal is in data.js, so the site needs no network to show them.
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from "./data.js";

const app = document.getElementById("app");

const aud = (n) =>
  "$" + n.toLocaleString("en-AU", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
const pct = (d) => Math.round((1 - d.price / d.was) * 100);
const saved = (d) => d.was - d.price;
const when = (iso) =>
  new Date(iso).toLocaleString("en-AU", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Australia/Sydney",
  }) + " AEDT";

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// The "really a deal" signal. The discount against the usual price is the
// evidence; two flags from the research override it.
function signal(d) {
  if (d.flag === "new-low")
    return { label: "New low", cls: "sig-new", why: "Sources call this the lowest price seen in Australia — a genuine record low, not just a sale sticker." };
  if (d.flag === "check-rrp")
    return { label: "Check the RRP", cls: "sig-warn", why: "The discount looks big, but the usual price it is measured against looks high. Compare with other stores before buying." };
  const p = pct(d);
  if (p >= 50)
    return { label: "Real deal", cls: "sig-real", why: `${p}% off the usual price — half price or better, a strong saving on the evidence.` };
  if (p >= 40)
    return { label: "Good deal", cls: "sig-good", why: `${p}% off the usual price — a solid saving.` };
  if (p >= 30)
    return { label: "Decent saving", cls: "sig-ok", why: `${p}% off the usual price — worth it if you wanted it anyway.` };
  if (p >= 20)
    return { label: "Modest saving", cls: "sig-modest", why: `Only ${p}% off the usual price — a small win, not a bargain.` };
  return { label: "Small saving", cls: "sig-small", why: `Only ${p}% off the usual price — check the price history before you buy.` };
}

const categories = [...new Set(deals.map((d) => d.category))].sort();
const stores = [...new Set(deals.map((d) => d.store))].sort();

const state = { q: "", category: "all", store: "all", minOff: 0, sort: "discount" };

function filtered() {
  const q = state.q.trim().toLowerCase();
  let list = deals.filter((d) => {
    if (state.category !== "all" && d.category !== state.category) return false;
    if (state.store !== "all" && d.store !== state.store) return false;
    if (pct(d) < state.minOff) return false;
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    return true;
  });
  const by = {
    discount: (a, b) => pct(b) - pct(a),
    saving: (a, b) => saved(b) - saved(a),
    priceAsc: (a, b) => a.price - b.price,
    priceDesc: (a, b) => b.price - a.price,
  };
  return list.sort(by[state.sort] || by.discount);
}

function card(d) {
  const s = signal(d);
  return `<article class="card">
    <div class="card-top"><span class="cat">${esc(d.category)}</span><span class="signal ${s.cls}">${esc(s.label)}</span></div>
    <h2><a href="#/deal/${encodeURIComponent(d.id)}">${esc(d.title)}</a></h2>
    <p class="store">${esc(d.store)}</p>
    <p class="prices"><span class="now">${aud(d.price)}</span> <s>${aud(d.was)}</s> <span class="off">${pct(d)}% off</span></p>
    <p class="save">Save ${aud(saved(d))}</p>
    <p class="why">${esc(s.why)}</p>
    <p class="card-links"><a class="btn" href="#/deal/${encodeURIComponent(d.id)}">Why it's a deal</a> <a class="btn ghost" href="${esc(d.url)}" rel="noopener" target="_blank">Shop at ${esc(d.store)} ↗</a></p>
    <p class="checked">Checked ${when(d.checked)}</p>
  </article>`;
}

function board() {
  const list = filtered();
  const realDeals = deals.filter((d) => pct(d) >= 50).length;
  const opts = (items, current) =>
    items.map((v) => `<option value="${esc(v)}"${v === current ? " selected" : ""}>${esc(v)}</option>`).join("");
  return `
  <section class="hero">
    <h1>Real Black Friday deals, checked.</h1>
    <p>${deals.length} deals found and price-checked by hand on 28 Nov 2026 across ${stores.length} Australian stores — every one with its sale price, its usual price, the store link and the time it was checked. No made-up prices, no inflated RRPs passed off as bargains.</p>
    <p class="stats"><strong>${realDeals} at half price or better</strong> · Biggest saving ${aud(Math.max(...deals.map(saved)))} · Sale runs to Cyber Monday, 30 Nov</p>
  </section>
  <section class="filters" aria-label="Find a deal">
    <label>Search <input id="q" type="search" placeholder="Try “Dyson”, “LEGO”, “headphones”…"></label>
    <label>Category <select id="category"><option value="all">All categories</option>${opts(categories, state.category)}</select></label>
    <label>Store <select id="store"><option value="all">All stores</option>${opts(stores, state.store)}</select></label>
    <label>At least <select id="minOff">
      <option value="0">Any discount</option>
      <option value="30">30% off</option>
      <option value="40">40% off</option>
      <option value="50">50% off</option>
    </select></label>
    <label>Sort <select id="sort">
      <option value="discount">Biggest % off</option>
      <option value="saving">Biggest $ saving</option>
      <option value="priceAsc">Price: low to high</option>
      <option value="priceDesc">Price: high to low</option>
    </select></label>
  </section>
  <p class="count" id="count"></p>
  <div class="grid" id="grid"></div>
  <p class="empty" id="empty" hidden>No deal matches. Try clearing a filter.</p>`;
}

function detail(d) {
  const s = signal(d);
  return `<p><a href="#/">&larr; All ${deals.length} deals</a></p>
  <article class="detail">
    <div class="card-top"><span class="cat">${esc(d.category)}</span><span class="signal ${s.cls}">${esc(s.label)}</span></div>
    <h1>${esc(d.title)}</h1>
    <p class="prices big"><span class="now">${aud(d.price)}</span> <s>${aud(d.was)}</s> <span class="off">${pct(d)}% off</span></p>
    <p class="save big">You save ${aud(saved(d))}</p>
    <h2>Is it really a deal?</h2>
    <p>${esc(s.why)}</p>
    ${d.note ? `<p class="note">${esc(d.note)}</p>` : ""}
    <dl>
      <dt>Store</dt><dd>${esc(d.store)}</dd>
      <dt>Category</dt><dd>${esc(d.category)}</dd>
      <dt>Sale price</dt><dd>${aud(d.price)}</dd>
      <dt>Usual price</dt><dd>${aud(d.was)}</dd>
      <dt>Discount</dt><dd>${pct(d)}% off — save ${aud(saved(d))}</dd>
      <dt>Price checked</dt><dd>${when(d.checked)}</dd>
      <dt>Read in</dt><dd>${esc(d.source)}</dd>
    </dl>
    <p><a class="btn" href="${esc(d.url)}" rel="noopener" target="_blank">Shop it at ${esc(d.store)} ↗</a></p>
    <p class="fine">Prices move fast in a Black Friday sale — the store page is the final word. All prices in Australian dollars, GST included where the store shows it.</p>
  </article>`;
}

function renderGrid() {
  const list = filtered();
  const grid = document.getElementById("grid");
  const count = document.getElementById("count");
  const empty = document.getElementById("empty");
  if (!grid) return;
  grid.innerHTML = list.map(card).join("");
  count.textContent = `${list.length} of ${deals.length} deals`;
  empty.hidden = list.length !== 0;
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | TrueDeal AU`;
    app.innerHTML = found ? detail(found) : `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
  } else {
    document.title = "TrueDeal AU — Real Black Friday deals, checked";
    app.innerHTML = board();
    const q = document.getElementById("q");
    const category = document.getElementById("category");
    const store = document.getElementById("store");
    const minOff = document.getElementById("minOff");
    const sort = document.getElementById("sort");
    minOff.value = String(state.minOff);
    sort.value = state.sort;
    q.addEventListener("input", () => { state.q = q.value; renderGrid(); });
    category.addEventListener("change", () => { state.category = category.value; renderGrid(); });
    store.addEventListener("change", () => { state.store = store.value; renderGrid(); });
    minOff.addEventListener("change", () => { state.minOff = Number(minOff.value); renderGrid(); });
    sort.addEventListener("change", () => { state.sort = sort.value; renderGrid(); });
    renderGrid();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
