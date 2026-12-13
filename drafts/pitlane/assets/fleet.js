/* EliteCross Pit Lane: UK map with vans hopping between cities. Needs #fleetMap, #fleetReset, #feed, #feedN and EC (shared/data.js). */
window.ECFleet = function(base){
  var E = EC, $ = function(s){ return document.querySelector(s); };
  if (!$("#fleetMap")) return;
  // fleet map: Leaflet loads only when the section gets close
  var fleet = $("#fleetMap");
  function load(){
    var css = document.createElement("link"); css.rel = "stylesheet"; css.href = base + "leaflet.css"; document.head.appendChild(css);
    var js = document.createElement("script"); js.src = base + "leaflet.js"; js.onload = initFleet; js.onerror = function(){ fleet.classList.add("fail"); };
    document.head.appendChild(js);
  }
  if (innerWidth <= 720) {
    // phones: no heavy map download until the visitor asks for it
    var tap = document.createElement("button");
    tap.type = "button"; tap.className = "map-tap";
    tap.innerHTML = E.icon("pin") + "<b>Tap to load the live map</b><small>Shows our vans moving around the UK</small>";
    tap.addEventListener("click", function(){ tap.remove(); load(); });
    fleet.appendChild(tap);
  } else {
    var fio = new IntersectionObserver(function(es){ if (!es[0].isIntersecting) return; fio.disconnect(); load(); }, { rootMargin: "600px" });
    fio.observe(fleet);
  }

  function initFleet(){
    // [lat, lng, show label at full-UK zoom]
    var PTS = {
      "Inverness":[57.477,-4.224,1], "Aberdeen":[57.149,-2.094,1], "Glasgow":[55.864,-4.252,1], "Edinburgh":[55.953,-3.188,1],
      "Newcastle":[54.978,-1.618,1], "York":[53.960,-1.082,0], "Leeds":[53.801,-1.549,1], "Bradford":[53.796,-1.759,0],
      "Hull":[53.744,-0.333,0], "Manchester":[53.481,-2.243,1], "Liverpool":[53.408,-2.991,1], "Sheffield":[53.381,-1.470,0],
      "Nottingham":[52.954,-1.158,0], "Leicester":[52.637,-1.135,0], "Birmingham":[52.486,-1.890,1], "Coventry":[52.408,-1.511,0],
      "Norwich":[52.630,1.297,1], "Cambridge":[52.205,0.119,0], "Milton Keynes":[52.041,-0.759,0], "Oxford":[51.752,-1.258,0],
      "Swansea":[51.621,-3.944,0], "Cardiff":[51.481,-3.179,1], "Bristol":[51.455,-2.588,1], "Reading":[51.454,-0.978,0],
      "London":[51.507,-0.128,1], "Chelmsford":[51.736,0.469,0], "Maidstone":[51.272,0.522,0], "Guildford":[51.236,-0.570,0],
      "Brighton":[50.823,-0.137,0], "Southampton":[50.909,-1.404,1], "Exeter":[50.718,-3.534,0], "Plymouth":[50.376,-4.143,1]
    };
    // simplified motorway lines
    var ROADS = [
      [[51.58,-0.23],[52.05,-0.75],[52.40,-1.17],[52.95,-1.27],[53.38,-1.38],[53.78,-1.45]],
      [[52.40,-1.22],[52.55,-1.85],[53.05,-2.25],[53.45,-2.55],[53.80,-2.68],[54.30,-2.75],[54.90,-2.95],[55.30,-3.40],[55.83,-4.10]],
      [[51.49,-0.30],[51.46,-0.98],[51.53,-1.78],[51.52,-2.55],[51.55,-3.00],[51.52,-3.25],[51.65,-3.92]],
      [[52.47,-2.00],[51.87,-2.20],[51.50,-2.60],[51.00,-3.10],[50.72,-3.50]],
      [[53.42,-2.95],[53.50,-2.30],[53.70,-1.80],[53.74,-1.40],[53.74,-0.45]],
      [[51.70,-0.10],[51.60,0.25],[51.36,0.15],[51.27,-0.20],[51.35,-0.52],[51.60,-0.50],[51.70,-0.10]],
      [[53.78,-1.45],[54.50,-1.55],[54.97,-1.62],[55.40,-1.80],[55.93,-3.10]],
      [[55.86,-4.25],[55.94,-3.20]], [[56.00,-3.40],[56.40,-3.43],[57.10,-3.90],[57.47,-4.22]], [[56.40,-3.43],[56.46,-2.97],[57.15,-2.10]],
      [[51.40,-0.50],[51.10,-1.20],[50.92,-1.40]], [[51.60,0.03],[52.20,0.12],[52.63,1.29]]
    ];
    var names = Object.keys(PTS), lls = names.map(function(n){ return L.latLng(PTS[n][0], PTS[n][1]); });
    var bounds = L.latLngBounds(lls), userMoved = false, resetBtn = $("#fleetReset");
    var map = L.map(fleet, { scrollWheelZoom: false, dragging: innerWidth > 720, zoomControl: false, zoomSnap: .25, minZoom: 4, maxZoom: 13 });
    L.control.zoom({ position: "bottomright" }).addTo(map);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors' }).addTo(map);
    function fit(anim){ var o = { padding: innerWidth < 600 ? [24, 24] : [40, 40] }; anim ? map.flyToBounds(bounds, Object.assign(o, { duration: 1.1 })) : map.fitBounds(bounds, o); }
    fit();
    // wheel zoom only after the user clicks the map, so the page still scrolls
    map.on("click", function(){ map.scrollWheelZoom.enable(); });
    fleet.addEventListener("mouseleave", function(){ map.scrollWheelZoom.disable(); });
    map.on("zoomend", function(){ fleet.classList.toggle("zin", map.getZoom() >= 7); });
    map.on("dragstart zoomstart", function(e){ if (e.type === "dragstart" || map._userZoom) { userMoved = true; resetBtn.classList.add("show"); } });
    fleet.addEventListener("wheel", function(){ map._userZoom = true; }, { passive: true });
    fleet.addEventListener("pointerdown", function(){ map._userZoom = true; });
    resetBtn.addEventListener("click", function(){ map.closePopup(); userMoved = false; map._userZoom = false; fit(true); resetBtn.classList.remove("show"); });
    if ("ResizeObserver" in window) new ResizeObserver(function(){ map.invalidateSize(false); if (!userMoved) fit(); }).observe(fleet);

    ROADS.forEach(function(r){
      L.polyline(r, { color: "#d4a537", weight: 6, opacity: .1, interactive: false }).addTo(map);
      L.polyline(r, { color: "#d4a537", weight: 1.6, opacity: .55, dashArray: "4 7", interactive: false }).addTo(map);
    });
    var pins = names.map(function(n, i){
      var m = L.marker(lls[i], { icon: L.divIcon({ className: "", html: '<span class="pin' + (PTS[n][2] ? "" : " sm") + '"><i></i><b>' + n + "</b><em>&#10003; On site</em></span>", iconSize: [0, 0] }), title: n, riseOnHover: true }).addTo(map);
      m.bindPopup("<b>" + n + "</b><span>24/7 mobile tyre fitting and roadside help</span><a href=\"tel:" + E.contact.tel + "\">Call " + E.contact.phone + "</a>", { className: "pl-pop", offset: [0, -4] });
      m.on("click", function(){ userMoved = true; resetBtn.classList.add("show"); map.flyTo(lls[i], 10, { duration: 1.1 }); });
      return m;
    });
    function hit(i){
      var el = pins[i].getElement(), p = el && el.querySelector(".pin"); if (!p) return;
      p.classList.remove("hit"); void p.offsetWidth; p.classList.add("hit");
      clearTimeout(p._t); p._t = setTimeout(function(){ p.classList.remove("hit"); }, 1800);
    }

    // vans hop between nearby cities
    var VAN = '<svg viewBox="0 0 34 18"><rect x="1" y="2" width="31" height="14" rx="3" fill="#d4a537"/><rect x="3" y="4" width="18" height="10" rx="1" fill="#f3d483"/><rect x="23" y="3.5" width="6" height="11" rx="1.5" fill="#141414"/><rect x="30" y="3" width="2" height="3" fill="#fff"/><rect x="30" y="12" width="2" height="3" fill="#fff"/></svg>';
    var feed = $("#feed"), feedN = $("#feedN"), stops = 163, jobs = ["Puncture repaired", "Two new tyres fitted", "Spare swapped", "Locking nut removed", "Wheel balanced", "Blowout sorted", "Tyre replaced"];
    function nextCity(cur, not){
      var near = lls.map(function(ll, j){ return { j: j, d: lls[cur].distanceTo(ll) }; }).filter(function(o){ return o.j !== cur && o.j !== not; }).sort(function(a, b){ return a.d - b.d; }).slice(0, 3);
      return near[Math.floor(Math.random() * near.length)].j;
    }
    function leg(v){ v.to = nextCity(v.from, v.prev); v.dur = Math.max(2600, Math.min(6500, lls[v.from].distanceTo(lls[v.to]) / 38)); v.t0 = null; v.arrived = false; v.ang = null; }
    var order = names.map(function(n, i){ return i; }).sort(function(){ return Math.random() - .5; });
    var vans = order.slice(0, innerWidth < 600 ? 5 : 9).map(function(from, k){
      var v = { id: k + 1, from: from, prev: -1, wait: k * 450,
        trail: L.polyline([], { color: "#f3d483", weight: 3, opacity: .85, className: "fleet-trail", interactive: false }).addTo(map),
        m: L.marker(lls[from], { icon: L.divIcon({ className: "", html: '<div class="van"><div class="vrot">' + VAN + "</div></div>", iconSize: [0, 0] }), interactive: false, keyboard: false, zIndexOffset: 1000 }).addTo(map) };
      leg(v); return v;
    });
    function log(v){
      stops++; feedN.textContent = stops;
      var li = document.createElement("li");
      li.innerHTML = E.icon("check") + "<div><b>" + names[v.to] + "</b><small>Van " + String(v.id).padStart(2, "0") + " · " + jobs[Math.floor(Math.random() * jobs.length)] + "</small></div>";
      feed.prepend(li);
      while (feed.children.length > 4) feed.lastChild.remove();
    }
    function place(v, f){
      var A = lls[v.from], B = lls[v.to], ll = L.latLng(A.lat + (B.lat - A.lat) * f, A.lng + (B.lng - A.lng) * f);
      v.m.setLatLng(ll); v.trail.setLatLngs([A, ll]);
      var a = map.latLngToLayerPoint(A), b = map.latLngToLayerPoint(B), el = v.m.getElement();
      if (el) el.querySelector(".vrot").style.transform = "rotate(" + (Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI).toFixed(1) + "deg)";
    }
    var visible = false, zooming = false;
    map.on("zoomstart", function(){ zooming = true; }); map.on("zoomend", function(){ zooming = false; vans.forEach(function(v){ if (v.f !== undefined) place(v, v.f); }); });
    new IntersectionObserver(function(es){ visible = es[0].isIntersecting; }, { threshold: .15 }).observe(fleet);
    function frame(ts){
      requestAnimationFrame(frame);
      if (!visible || zooming) return;
      vans.forEach(function(v){
        if (v.t0 === null) v.t0 = ts + v.wait;
        var e = ts - v.t0; if (e < 0) return;
        if (e < v.dur) { var f = e / v.dur; v.f = f < .5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2; place(v, v.f); }
        else if (!v.arrived) { v.arrived = true; v.f = 1; place(v, 1); hit(v.to); log(v); }
        else if (e > v.dur + 1400) { v.prev = v.from; v.from = v.to; leg(v); v.trail.setLatLngs([]); }
      });
    }
    if (E.reduced) vans.forEach(function(v){ place(v, .5); }); else requestAnimationFrame(frame);
  }
};
