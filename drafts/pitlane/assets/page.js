/* EliteCross Pit Lane: behaviour shared by every inner page. Needs EC (shared/data.js). */
(function(){
  var E = EC, $ = function(s, r){ return (r || document).querySelector(s); }, $$ = function(s, r){ return [].slice.call((r || document).querySelectorAll(s)); };
  var base = document.body.getAttribute("data-shared") || "../../shared/";

  // icons and WhatsApp marks
  $$("[data-ic]").forEach(function(el){ el.outerHTML = E.icon(el.getAttribute("data-ic")); });
  $$("[data-wa-ic]").forEach(function(el){ el.outerHTML = E.WA; });
  if ($("#fabPh")) $("#fabPh").innerHTML = E.icon("phone");

  // animated service scenes on link tiles; they only move while on screen
  if (window.ECArt) {
    var aio = new IntersectionObserver(function(es){ es.forEach(function(e){ e.target.classList.toggle("vis", e.isIntersecting); }); });
    $$("[data-art]").forEach(function(a){ a.innerHTML = ECArt[a.getAttribute("data-art")] || ""; aio.observe(a.closest(".tile") || a); });
  }

  // night road in the page hero: lanes move, faster while scrolling
  var road = $("#road");
  if (road) {
    var off = 0, speed = 8, lastY = scrollY;
    (function drive(){
      var y = scrollY, dy = Math.abs(y - lastY); lastY = y;
      speed += (8 + Math.min(dy, 120) * .9 - speed) * .06;
      off = (off + speed) % 230;
      if (y < innerHeight * 1.2) road.style.setProperty("--off", off.toFixed(1) + "px");
      if (!E.reduced && innerWidth > 720) requestAnimationFrame(drive);
    })();
  }

  // header + mobile menu
  var hdr = $("#hdr"), burger = $("#burger");
  function hdrState(){ hdr.classList.toggle("small", scrollY > 40); }
  addEventListener("scroll", hdrState, { passive: true }); hdrState();
  function menu(open){ if (open) document.getElementById("mnav").style.top = Math.max(0, document.getElementById("hdr").getBoundingClientRect().bottom) + "px"; document.body.classList.toggle("menu-open", open); burger.setAttribute("aria-expanded", open); document.body.style.overflow = open ? "hidden" : ""; }
  burger.addEventListener("click", function(){ menu(!document.body.classList.contains("menu-open")); });
  $$("#mnav a").forEach(function(a){ a.addEventListener("click", function(){ menu(false); }); });

  // lead forms: issue list, tyre size pickers, validation, WhatsApp hand-off
  var issues = ["Flat or puncture", "Blowout", "Worn or damaged tyres", "New tyres fitted", "Locking nut problem", "Vibration / balancing", "EV or Tesla tyres", "Something else"];
  function opts(el, from, to, step, def){ var h = ""; for (var v = from; v <= to; v += step) h += "<option" + (v === def ? " selected" : "") + ">" + v + "</option>"; el.innerHTML = h; }
  $$("form[data-lead]").forEach(function(f){
    var sel = f.querySelector("select[name=Problem]");
    if (sel) {
      var def = f.getAttribute("data-issue");
      sel.innerHTML = '<option value="">Choose…</option>' + issues.map(function(x){ return "<option" + (x === def ? " selected" : "") + ">" + x + "</option>"; }).join("");
    }
    var w = f.querySelector("[name=Width]"), unsure = f.querySelector("[data-unsure]");
    if (w) { opts(w, 135, 335, 10, 205); opts(f.querySelector("[name=Profile]"), 25, 80, 5, 55); opts(f.querySelector("[name=Rim]"), 13, 23, 1, 16); }
    if (unsure) unsure.addEventListener("change", function(){ $$(".size select", f).forEach(function(s){ s.disabled = unsure.checked; }); });
    f.addEventListener("submit", function(e){
      e.preventDefault();
      if (!E.validate(f)) return;
      var d = new FormData(f), data = { Page: f.getAttribute("data-lead") };
      d.forEach(function(v, k){ if (["Width", "Profile", "Rim"].indexOf(k) < 0 && String(v).trim()) data[k] = String(v).trim(); });
      if (w) data["Tyre size"] = unsure && unsure.checked ? "Not sure" : d.get("Width") + "/" + d.get("Profile") + " R" + d.get("Rim");
      if (data.Postcode) data.Postcode = data.Postcode.toUpperCase();
      var done = f.parentNode.querySelector(".done");
      done.querySelector("[data-send]").href = E.submitLead(data);
      f.hidden = true; done.hidden = false;
    });
  });

  // numbered steps light up one after another when they come into view
  var sio = new IntersectionObserver(function(es){ es.forEach(function(e){
    if (!e.isIntersecting) return; sio.unobserve(e.target);
    $$(".cp", e.target).forEach(function(c, i){ setTimeout(function(){ c.classList.add("hit"); }, 200 + i * 260); });
  }); }, { threshold: .35 });
  $$(".checkpoints").forEach(function(c){ sio.observe(c); });

  // link tiles: pointer spotlight + drop-in like a gantry sign
  document.addEventListener("pointermove", function(e){
    var t = e.target.closest && e.target.closest(".spot"); if (!t) return;
    var r = t.getBoundingClientRect();
    t.style.setProperty("--mx", (e.clientX - r.left) + "px"); t.style.setProperty("--my", (e.clientY - r.top) + "px");
  });
  var tio = new IntersectionObserver(function(es){ es.forEach(function(e){
    if (!e.isIntersecting) return; tio.unobserve(e.target);
    var sibs = [].slice.call(e.target.parentNode.children), i = sibs.indexOf(e.target);
    e.target.animate([{ opacity: 0, transform: "rotateX(-80deg)", transformOrigin: "50% 0" }, { opacity: 1, offset: .35 }, { opacity: 1, transform: "none", transformOrigin: "50% 0" }], { duration: 1100, delay: (i % 4) * 110, easing: "cubic-bezier(.34,1.45,.64,1)", fill: "backwards" });
  }); }, { threshold: .12 });
  if (!E.reduced) $$(".tiles > *").forEach(function(t){ tio.observe(t); });

  // FAQ: smooth open and close
  $$(".faq details").forEach(function(d){
    var s = d.querySelector("summary"), a = d.querySelector(".a");
    s.addEventListener("click", function(e){
      if (E.reduced) return;
      e.preventDefault();
      if (d.open) {
        a.animate([{ height: a.offsetHeight + "px", opacity: 1 }, { height: "0px", opacity: 0 }], { duration: 380, easing: "cubic-bezier(.16,1,.3,1)" }).onfinish = function(){ d.open = false; };
      } else {
        d.open = true;
        a.animate([{ height: "0px", opacity: 0 }, { height: a.offsetHeight + "px", opacity: 1 }], { duration: 520, easing: "cubic-bezier(.16,1,.3,1)" });
      }
    });
  });

  // why-us cards and brand rows from shared data
  $$("[data-why]").forEach(function(g){ g.innerHTML = E.features.map(function(f, i){ return '<article class="wcard" data-reveal style="--i:' + i + '"><span class="n">0' + (i + 1) + "</span>" + E.icon(f.icon) + "<h3>" + f.title + "</h3><p>" + f.text + "</p></article>"; }).join(""); });
  if ($("#rowA")) {
    var half = Math.ceil(E.brands.length / 2);
    var row = function(arr){ var x = arr.map(function(b){ return "<span>" + b + "</span>"; }).join(""); return x + x; };
    $("#rowA").innerHTML = row(E.brands.slice(0, half)); $("#rowB").innerHTML = row(E.brands.slice(half));
  }

  // tyre size reader: hover/tap a part of the sidewall code to explain it, cycles on its own
  var wall = $(".wall");
  if (wall) {
    var segs = $$(".seg", wall), exp = $(".exp"), cur = 0, auto = true;
    var show = function(i){
      cur = i; segs.forEach(function(s, j){ s.classList.toggle("on", j === i); });
      var s = segs[i];
      exp.innerHTML = '<span class="k">' + s.dataset.k + "</span><h3>" + s.textContent + "</h3><p>" + s.dataset.t + "</p>";
      exp.classList.remove("swap"); void exp.offsetWidth; exp.classList.add("swap");
    };
    segs.forEach(function(s, i){
      s.tabIndex = 0;
      ["mouseenter", "focus", "click"].forEach(function(ev){ s.addEventListener(ev, function(){ auto = false; show(i); }); });
    });
    show(0);
    if (!E.reduced) setInterval(function(){ if (auto) show((cur + 1) % segs.length); }, 2600);
  }

  // LED gantry + postcode check (areas page)
  var led = $("#led");
  if (led) {
    var ci = 0, ledT = null;
    var city = function(){
      led.classList.remove("flick"); void led.offsetWidth; led.classList.add("flick");
      led.innerHTML = E.esc(E.cities[ci].toUpperCase()) + ' <span class="ok">● COVERED</span>';
      ci = (ci + 1) % E.cities.length;
    };
    city(); if (!E.reduced) ledT = setInterval(city, 2200);
    $("#pcf").addEventListener("submit", function(e){
      e.preventDefault();
      var v = $("#pcIn").value.trim().toUpperCase(), out = $("#pcOut");
      if (!E.UK_POSTCODE.test(v)) { this.classList.remove("bad"); void this.offsetWidth; this.classList.add("bad"); out.className = "pc-out no"; out.textContent = "Please enter a full UK postcode."; return; }
      this.classList.remove("bad");
      var area = v.replace(/\s+/g, "").slice(0, -3);
      clearInterval(ledT); led.innerHTML = E.esc(area) + ' <span class="ok">● COVERED</span>';
      out.className = "pc-out ok"; out.textContent = "Yes, we cover " + area + ". Call " + E.contact.phone + " and we'll give you an arrival time.";
    });
  }

  // legal pages: contents list follows the section you're reading
  var toc = $$(".toc a");
  if (toc.length) {
    var tsp = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) toc.forEach(function(a){ a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id); }); }); }, { rootMargin: "-30% 0px -60% 0px" });
    $$(".prose h2[id]").forEach(function(h){ tsp.observe(h); });
  }

  if (window.ECFleet) ECFleet(base);
  if (window.ECFinder) ECFinder("../contact-us/#quote");

  $$("[data-mail]").forEach(function(a){ a.href = "mailto:" + E.contact.email; });
  E.wireContacts(); E.reveal(); E.cookieBanner($("#cookie"));
})();
