/* Sam Mac Cruises - header search (minimal build). */
(function () {
  var INDEX = [
    {t: "Deal", ti: "Carnival Jubilee - Western Caribbean", d: "6 nights - Galveston - Cozumel - from $849", u: "deals.html#deal-carnival-jubilee", k: "jubilee cozumel galveston carnival"},
    {t: "Deal", ti: "MSC Seascape - Western Caribbean", d: "7 nights - Galveston - Cozumel - from $665", u: "deals.html#deal-msc-seascape", k: "seascape cozumel galveston msc"},
    {t: "Destination", ti: "Western Caribbean", d: "Cozumel - Roatan - Costa Maya", u: "destinations.html#destination-western-caribbean", k: "western caribbean cozumel"}
  ];
  function esc(s) { return (s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  var toggle = document.querySelector(".smc-search-toggle");
  var panel = document.querySelector(".smc-search-panel");
  if (!toggle || !panel) return;
  var input = panel.querySelector(".smc-search-input");
  var list = panel.querySelector(".smc-search-results");
  var count = panel.querySelector(".smc-search-count");
  function run() {
    var q = (input.value || "").trim().toLowerCase();
    if (!q) { count.textContent = ""; list.innerHTML = ""; return; }
    var hits = INDEX.filter(function (e) { return (e.ti + " " + e.d + " " + e.k).toLowerCase().indexOf(q) >= 0; });
    if (!hits.length) {
      count.textContent = "No matches on sammacruises.com for \"" + input.value.trim() + "\".";
      list.innerHTML = "<li class=\"smc-search-empty\">Try a destination, port, ship or cruise line - or call (346) 291-1919.</li>";
      return;
    }
    count.textContent = hits.length + (hits.length === 1 ? " result" : " results") + " for \"" + input.value.trim() + "\".";
    list.innerHTML = hits.map(function (e) {
      return "<li role=\"option\"><a href=\"" + esc(e.u) + "\"><span class=\"smc-badge\">" + esc(e.t) + "</span><span class=\"smc-search-result-title\">" + esc(e.ti) + "</span><span class=\"smc-search-result-detail\">" + esc(e.d) + "</span></a></li>";
    }).join("");
  }
  function open() { panel.hidden = false; toggle.setAttribute("aria-expanded", "true"); input.focus(); }
  function close() { panel.hidden = true; toggle.setAttribute("aria-expanded", "false"); input.value = ""; count.textContent = ""; list.innerHTML = ""; toggle.focus(); }
  toggle.addEventListener("click", function () { panel.hidden ? open() : close(); });
  panel.querySelector(".smc-search-close").addEventListener("click", close);
  panel.querySelector(".smc-search-form").addEventListener("submit", function (ev) { ev.preventDefault(); run(); var first = list.querySelector("a"); if (first) window.location.href = first.getAttribute("href"); });
  input.addEventListener("input", run);
  panel.querySelectorAll("[data-q]").forEach(function (b) { b.addEventListener("click", function () { input.value = b.getAttribute("data-q"); run(); input.focus(); }); });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") close(); });
  document.addEventListener("click", function (ev) { if (!panel.hidden && !panel.contains(ev.target) && ev.target !== toggle && !toggle.contains(ev.target)) close(); });
  if (location.hash) {
    var el = document.getElementById(location.hash.slice(1));
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.classList.add("smc-search-highlight");
      setTimeout(function () { el.classList.remove("smc-search-highlight"); }, 3500);
    }
  }
})();
