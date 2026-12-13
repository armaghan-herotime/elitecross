/* EliteCross Pit Lane: service finder tiles (filter chips, search, flip cards). Needs #sgrid, #fchips, #q, #findIc, #empty. */
window.ECFinder = function(quoteHref){
  var E = EC, $ = function(s){ return document.querySelector(s); };
  if (!$("#sgrid")) return null;
  // service finder: filter chips + search with FLIP, gantry-drop reveal, flip on hover
  var grid = $("#sgrid"), filter = "all", query = "";
  $("#findIc").innerHTML = E.icon("search");
  grid.innerHTML = E.services.map(function(s, i){
    var n = String(i + 1).padStart(2, "0");
    return '<article class="svc" tabindex="0" data-cat="' + s.cat + '" data-text="' + E.esc((s.title + " " + s.short + " " + s.long).toLowerCase()) + '" aria-label="' + E.esc(s.title) + '"><div class="flip">' +
      '<div class="face front spot"><span class="num" aria-hidden="true">' + n + '</span>' + (window.ECArt && ECArt[s.id] ? '<div class="art" aria-hidden="true">' + ECArt[s.id] + '</div>' : '<div class="ico">' + E.icon(s.icon) + '</div>') + '<span class="tag">' + E.cats[s.cat] + "</span><h3>" + E.esc(s.title) + "</h3><p>" + E.esc(s.short) + '</p><span class="hint">Details ' + E.icon("arrow") + "</span></div>" +
      '<div class="face back spot"><h3>' + E.esc(s.title) + "</h3><p>" + E.esc(s.long) + "</p><ul>" + s.points.map(function(p){ return "<li>" + E.icon("check") + E.esc(p) + "</li>"; }).join("") + '</ul><div class="ctas"><a class="pill pill-quote sm" href="' + quoteHref + '"><span class="pi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6v4H9z"/><path d="M8 5H5v16h14V5h-3"/><path d="M8 12h8M8 16h5"/></svg></span><b>Quote</b></a><a class="pill pill-call sm" data-tel href="#"><span class="pi">' + E.icon("phone") + '</span><b>Call</b></a></div></div>' +
      "</div></article>";
  }).join("");
  var cards = [].slice.call(grid.querySelectorAll(".svc"));
  var counts = { all: E.services.length };
  E.services.forEach(function(s){ counts[s.cat] = (counts[s.cat] || 0) + 1; });
  $("#fchips").innerHTML = '<button class="fchip" data-f="all" aria-pressed="true">All<em>' + counts.all + "</em></button>" + Object.keys(E.cats).map(function(c){ return '<button class="fchip" data-f="' + c + '" aria-pressed="false">' + E.cats[c] + "<em>" + counts[c] + "</em></button>"; }).join("");
  var EASE = "cubic-bezier(.2,.9,.25,1)";
  function apply(){
    var first = new Map(); cards.forEach(function(c){ if (c.style.display !== "none") first.set(c, c.getBoundingClientRect()); });
    var shown = 0;
    cards.forEach(function(c){ var ok = (filter === "all" || c.dataset.cat === filter) && (!query || c.dataset.text.indexOf(query) > -1); c.style.display = ok ? "" : "none"; if (ok) shown++; });
    $("#empty").classList.toggle("on", !shown);
    if (E.reduced) return;
    cards.forEach(function(c){
      if (c.style.display === "none") return;
      var last = c.getBoundingClientRect(), f = first.get(c);
      if (f) c.animate([{ transform: "translate(" + (f.left - last.left) + "px," + (f.top - last.top) + "px)" }, { transform: "none" }], { duration: 600, easing: EASE });
      else c.animate([{ opacity: 0, transform: "scale(.85)", filter: "blur(6px)" }, { opacity: 1, transform: "none", filter: "none" }], { duration: 500, easing: EASE });
    });
  }
  $("#fchips").addEventListener("click", function(e){ var b = e.target.closest(".fchip"); if (!b) return; filter = b.dataset.f; $("#fchips").querySelectorAll(".fchip").forEach(function(x){ x.setAttribute("aria-pressed", x === b); }); apply(); });
  $("#q").addEventListener("input", function(){ query = this.value.trim().toLowerCase(); apply(); });
  // touch screens have no hover: tap flips the card
  grid.addEventListener("click", function(e){
    if (matchMedia("(hover:hover)").matches || e.target.closest("a")) return;
    var c = e.target.closest(".svc"); if (c) c.classList.toggle("open");
  });
  // spotlight follows the pointer
  grid.addEventListener("pointermove", function(e){
    var t = e.target.closest(".spot"); if (!t) return;
    var r = t.getBoundingClientRect();
    t.style.setProperty("--mx", (e.clientX - r.left) + "px"); t.style.setProperty("--my", (e.clientY - r.top) + "px");
  });
  // reveal: each card drops down from its top edge like a gantry sign
  var cio = new IntersectionObserver(function(es){ es.forEach(function(e){ if (!e.isIntersecting) return; cio.unobserve(e.target);
    if (!E.reduced) e.target.animate([{ opacity: 0, transform: "rotateX(-80deg)", transformOrigin: "50% 0" }, { opacity: 1, offset: .35 }, { opacity: 1, transform: "none", transformOrigin: "50% 0" }], { duration: 1100, delay: (cards.indexOf(e.target) % 4) * 120, easing: "cubic-bezier(.34,1.45,.64,1)", fill: "backwards" });
  }); }, { threshold: .15 });
  cards.forEach(function(c){ cio.observe(c); });
  // scenes only animate while their card is on screen
  var vio = new IntersectionObserver(function(es){ es.forEach(function(e){ e.target.classList.toggle("vis", e.isIntersecting); }); });
  cards.forEach(function(c){ vio.observe(c); });
  // footer links: show the card and flip it open for a moment
  function show(i){
    var c = cards[i]; if (!c) return;
    if (c.style.display === "none") { $("#fchips .fchip").click(); $("#q").value = ""; query = ""; apply(); }
    c.scrollIntoView({ block: "center" });
    c.classList.add("open"); setTimeout(function(){ c.classList.remove("open"); }, 3000);
  }
  return { show: show };
};
