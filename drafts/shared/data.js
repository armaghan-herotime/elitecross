/* EliteCross shared content + small helpers used by every draft. Edit contact details here once. */
window.EC = (function () {
  var contact = {
    phone: "0330 520 4581",
    tel: "03305204581",
    whatsapp: "443305204581",
    email: "elitecrossltd@gmail.com",
    web: "elitecrossmobiletyre.co.uk",
  };
  contact.wa = "https://wa.me/" + contact.whatsapp + "?text=" + encodeURIComponent("Hi EliteCross, I need a mobile tyre fitter.");

  // cat: emergency | fitting | specialist | vehicles
  var services = [
    { id: "emergency", cat: "emergency", icon: "bolt", title: "24/7 Emergency Tyre Change", short: "Flat at 3am? We're still answering.", long: "Blowout or flat, day or night. Ring us and a technician is dispatched straight away.", points: ["Round-the-clock cover", "Priority dispatch"] },
    { id: "flat", cat: "emergency", icon: "tyre", title: "Flat Tyre Rescue", short: "Stranded with a flat? We'll get you rolling.", long: "One call and we send a technician to repair or replace your tyre wherever you are.", points: ["Rapid response", "Repair or replace"] },
    { id: "roadside", cat: "emergency", icon: "road", title: "Roadside Tyre Help", short: "Roadside help at any hour.", long: "Tyre problem on the road? We come to you and get you safely moving again.", points: ["Any time of day", "Safe roadside fitting"] },
    { id: "puncture", cat: "emergency", icon: "patch", title: "On-Site Puncture Repair", short: "Quick, safe fixes wherever you are.", long: "We inspect the damage first. Repairable? We fix it. If not, we replace the tyre on the spot.", points: ["Full safety inspection", "Pressures set"] },
    { id: "doorstep", cat: "fitting", icon: "home", title: "Doorstep Tyre Fitting", short: "New tyres fitted wherever you're parked.", long: "Brand-new tyres supplied and fitted on your driveway, at work or at the roadside.", points: ["Fitted where you park", "Balanced on site"] },
    { id: "sameday", cat: "fitting", icon: "clock", title: "Same-Day Tyre Fitting", short: "Book this morning, drive tonight.", long: "Need tyres today? Call and we'll aim to fit them the same day, at a time that suits you.", points: ["Same-day bookings", "Fitted at your location"] },
    { id: "work", cat: "fitting", icon: "building", title: "Fitted at Home or Work", short: "On your drive or in the office car park.", long: "Get on with your day while we fit your tyres on your drive or at your workplace.", points: ["No garage trip", "No waiting around"] },
    { id: "nationwide", cat: "fitting", icon: "pin", title: "UK-Wide Tyre Replacement", short: "New tyres, anywhere in the UK.", long: "Wherever you are in the UK, a mobile technician brings your new tyre and fits it on the spot.", points: ["Nationwide technicians", "Home, work or roadside"] },
    { id: "tech", cat: "fitting", icon: "wrench", title: "Your Tyre Technician", short: "A trained technician and kitted-out van.", long: "Your technician arrives with the right tyre and all the kit to finish the job there and then.", points: ["Fully-stocked van", "Any location"] },
    { id: "locknut", cat: "specialist", icon: "lock", title: "Locking Nut Removal", short: "Lost your key? We'll get it off safely.", long: "Missing or damaged locking wheel nut key? Our specialist tools remove it so your tyre can be changed.", points: ["Specialist tools", "Done on location"] },
    { id: "balance", cat: "specialist", icon: "balance", title: "On-Site Wheel Balancing", short: "Smooth at motorway speeds.", long: "Steering shake or vibration? We balance your wheels on site for a smoother, safer drive.", points: ["Balanced on location", "Smoother ride"] },
    { id: "valve", cat: "specialist", icon: "valve", title: "Valve Replacement", short: "Slow leak? New valves, fast.", long: "Air escaping from the valve? We swap damaged valves and set the correct pressure.", points: ["Leak test", "Correct pressures"] },
    { id: "runflat", cat: "specialist", icon: "shield", title: "Run-Flat Tyre Fitting", short: "Run-flats replaced on location.", long: "Run-flat tyres fitted by trained technicians with the correct equipment, wherever you are.", points: ["Trained technicians", "Correct equipment"] },
    { id: "van", cat: "vehicles", icon: "van", title: "Van & Fleet Tyres", short: "Keep your business on the move.", long: "Van and light commercial tyres fitted at your depot, site or roadside to keep your fleet working.", points: ["Vans & light commercials", "On-site fleet fitting"] },
    { id: "ev", cat: "vehicles", icon: "plug", title: "EV & Tesla Tyre Fitting", short: "EV tyres fitted with extra care.", long: "EV-rated tyres fitted with the right lifting gear and care for heavier electric vehicles.", points: ["EV-rated tyres", "Safe lifting points"] },
    { id: "suv", cat: "vehicles", icon: "suv", title: "SUV & 4x4 Tyres", short: "Big wheels? No problem.", long: "Large SUV and 4x4 tyres supplied and fitted at your home, work or roadside.", points: ["Road & all-terrain", "Large rim sizes"] },
  ];

  var cats = { emergency: "Emergency", fitting: "Tyre fitting", specialist: "Specialist", vehicles: "Vehicles" };

  var steps = [
    { title: "Get in touch", text: "Call or WhatsApp us with your location and tyre size. A photo of the tyre wall works too." },
    { title: "Technician dispatched", text: "A fully-equipped van heads straight to your home, workplace or roadside." },
    { title: "Fitted on site", text: "Your new tyre is fitted and balanced wherever you're parked." },
    { title: "Drive away", text: "Final safety check and pressures set, then you're on your way." },
  ];

  var features = [
    { icon: "bolt", title: "Rapid dispatch", text: "A technician en route the moment you call." },
    { icon: "clock", title: "Always open", text: "Nights, weekends and bank holidays too." },
    { icon: "tag", title: "Fair, honest prices", text: "Quality tyres at sensible prices." },
    { icon: "home", title: "Doorstep service", text: "Driveway, car park or roadside." },
    { icon: "wrench", title: "Skilled technicians", text: "Trained, experienced and fully kitted." },
    { icon: "van", title: "Stocked vans", text: "Popular tyre sizes carried on board." },
    { icon: "road", title: "Same-day help", text: "Emergency fitting, subject to stock." },
    { icon: "shield", title: "No surprises", text: "Clear quotes, no hidden extras." },
  ];

  var brands = ["Michelin", "Pirelli", "Continental", "Goodyear", "Dunlop", "Bridgestone", "Hankook", "Yokohama", "Falken", "Toyo", "Kumho", "Nexen", "Firestone", "Uniroyal", "Avon", "Maxxis", "GT Radial", "Landsail", "Davanti", "Roadstone", "Triangle", "Linglong"];

  var cities = ["London", "Birmingham", "Manchester", "Leeds", "Liverpool", "Sheffield", "Bristol", "Nottingham", "Leicester", "Reading", "Essex", "Glasgow", "Edinburgh", "Cardiff", "Newcastle", "Southampton", "Coventry", "Bradford", "Milton Keynes", "Oxford", "Cambridge", "Brighton", "Kent", "Surrey"];

  // 24x24 stroke icons, currentColor
  var P = {
    tyre: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    road: '<path d="M4 21 9 3M20 21 15 3M12 5v2M12 11v2M12 17v2"/>',
    patch: '<rect x="4" y="4" width="16" height="16" rx="4" transform="rotate(45 12 12)"/><path d="M9.5 12h5M12 9.5v5"/>',
    home: '<path d="m3 11 9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    building: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    wrench: '<path d="M14.7 6.3a4 4 0 0 0 5 5L21 13l-8 8-3-3 8-8-1.3-1.3a4 4 0 0 0-5-5L14 6z" transform="translate(-2 0)"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="16" r="1.3"/>',
    balance: '<path d="M12 3v18M5 21h14M6 7h12"/><path d="m6 7-3 6a3 3 0 0 0 6 0zM18 7l-3 6a3 3 0 0 0 6 0z"/>',
    valve: '<path d="M10 3h4v4h-4zM9 7h6l-1 6h-4zM12 13v8"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    van: '<path d="M2 7h12v9H2zM14 10h4l3 3v3h-7z"/><circle cx="6" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
    plug: '<path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5"/>',
    suv: '<path d="M3 16V11l3-5h10l4 5h1v5"/><path d="M3 11h18"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
    tag: '<path d="M3 12V3h9l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    check: '<path d="M5 12.5 10 17 19 7"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    snow: '<path d="M12 2v20M4.9 7l14.2 10M4.9 17 19.1 7"/><path d="m9 4 3 2 3-2M9 20l3-2 3 2"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    gauge: '<path d="M4 18a9 9 0 1 1 16 0"/><path d="m12 13 4-5"/><circle cx="12" cy="13" r="1.5"/>',
  };
  var WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 0 1 12 2.2a9.8 9.8 0 0 1 9.8 9.8c0 5.4-4.4 9.8-9.8 9.8zM20.5 3.5A11.8 11.8 0 0 0 1.9 17.7L.2 24l6.4-1.7A11.8 11.8 0 0 0 23.8 12c0-3.2-1.2-6.1-3.3-8.5z"/></svg>';

  function icon(name, cls) {
    return '<svg class="' + (cls || "ic") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || P.tyre) + "</svg>";
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }

  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Adds .in to [data-reveal] elements as they enter the viewport. Sets --i for stagger.
  function reveal(root) {
    var els = [].slice.call((root || document).querySelectorAll("[data-reveal]"));
    if (reduced || !("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  // Fills every [data-tel], [data-wa], [data-phone], [data-email] in the page.
  function wireContacts() {
    document.querySelectorAll("[data-tel]").forEach(function (a) { a.href = "tel:" + contact.tel; });
    document.querySelectorAll("[data-wa]").forEach(function (a) { a.href = contact.wa; a.target = "_blank"; a.rel = "noopener"; });
    document.querySelectorAll("[data-phone]").forEach(function (e) { e.textContent = contact.phone; });
    document.querySelectorAll("[data-email]").forEach(function (e) { e.textContent = contact.email; if (e.tagName === "A") e.href = "mailto:" + contact.email; });
    document.querySelectorAll("[data-year]").forEach(function (e) { e.textContent = new Date().getFullYear(); });
  }

  var UK_PHONE = /^(?:\+?44\s?|0)(?:\d\s?){9,10}$/;
  var UK_POSTCODE = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Validates fields with data-rule="required|phone|email|postcode". Marks invalid fields, returns true when all pass.
  function validate(form) {
    var ok = true, first = null;
    form.querySelectorAll("[data-rule]").forEach(function (f) {
      var v = f.value.trim(), rules = f.getAttribute("data-rule").split("|"), bad = false;
      rules.forEach(function (r) {
        if (r === "required" && !v) bad = true;
        if (v && r === "phone" && !UK_PHONE.test(v)) bad = true;
        if (v && r === "email" && !EMAIL.test(v)) bad = true;
        if (v && r === "postcode" && !UK_POSTCODE.test(v)) bad = true;
      });
      var wrap = f.closest("[data-field]") || f.parentNode;
      wrap.classList.toggle("bad", bad);
      f.setAttribute("aria-invalid", bad ? "true" : "false");
      if (bad) { ok = false; first = first || f; }
    });
    if (first) first.focus();
    return ok;
  }

  // Demo submit: no backend yet. Opens WhatsApp with the enquiry prefilled so a lead is never lost.
  function submitLead(data) {
    var lines = ["New EliteCross enquiry"];
    Object.keys(data).forEach(function (k) { if (data[k]) lines.push(k + ": " + data[k]); });
    return "https://wa.me/" + contact.whatsapp + "?text=" + encodeURIComponent(lines.join("\n"));
  }

  function cookieBanner(el) {
    if (!el) return;
    var KEY = "ec-cookies";
    try { if (localStorage.getItem(KEY)) return; } catch (e) {}
    el.hidden = false;
    requestAnimationFrame(function () { el.classList.add("show"); });
    el.addEventListener("click", function (e) {
      var b = e.target.closest("[data-consent]");
      if (!b) return;
      try { localStorage.setItem(KEY, b.getAttribute("data-consent")); } catch (err) {}
      el.classList.remove("show");
      setTimeout(function () { el.hidden = true; }, 500);
    });
  }

  // brand logo cards for the marquee rows; logos live in shared/brands/<name>.webp
  function brandCards(arr, base){
    return arr.map(function(b){ return '<span class="bt"><img src="' + base + 'brands/' + b.toLowerCase().replace(/ /g, "-") + '.webp" alt="' + b + ' tyres" width="180" height="60" loading="lazy" decoding="async"></span>'; }).join("");
  }
  return { brandCards: brandCards, contact: contact, services: services, cats: cats, steps: steps, features: features, brands: brands, cities: cities, icon: icon, WA: WA, esc: esc, reduced: reduced, reveal: reveal, wireContacts: wireContacts, validate: validate, submitLead: submitLead, cookieBanner: cookieBanner, UK_POSTCODE: UK_POSTCODE };
})();
