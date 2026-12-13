/* EliteCross Pit Lane: typeable tyre size with up to 4 suggestions. Enhances every input[data-tyre]. */
(function(){
  // common UK car, SUV and van sizes, most popular first
  var SIZES = ["205/55 R16","225/45 R17","195/65 R15","205/60 R16","215/55 R17","225/40 R18","235/55 R18","215/60 R16","195/55 R16","225/55 R17",
    "205/55 R17","215/65 R16","185/65 R15","235/45 R18","245/45 R18","225/50 R17","215/45 R17","205/45 R17","185/60 R15","175/65 R14",
    "235/60 R18","235/65 R17","255/55 R18","225/45 R18","245/40 R18","235/40 R18","225/55 R18","225/60 R17","235/50 R19","235/55 R19",
    "245/40 R19","245/45 R19","255/40 R19","255/45 R19","235/35 R19","225/40 R19","245/35 R19","255/35 R19","245/35 R20","265/45 R20",
    "275/40 R20","205/40 R17","205/50 R17","215/50 R17","195/60 R15","195/50 R15","195/55 R15","195/45 R16","185/55 R15","185/55 R16",
    "175/65 R15","165/65 R14","165/70 R14","155/65 R14","185/65 R14","215/55 R16","215/55 R18","235/60 R17","255/50 R19","275/45 R21",
    "195/70 R15C","205/65 R16C","215/65 R16C","215/70 R15C","225/65 R16C","235/65 R16C","215/60 R17C","225/75 R16C"];
  function norm(s){ return String(s).toUpperCase().replace(/[^0-9A-Z]/g, "").replace(/R(?=\d)/, ""); }
  var KEYS = SIZES.map(norm);
  // 2055516 -> 205/55 R16 when typed without a suggestion
  function format(v){
    var d = String(v).replace(/\D/g, "");
    if (d.length < 7) return v.trim();
    return d.slice(0, 3) + "/" + d.slice(3, 5) + " R" + d.slice(5, 7) + (/C\s*$/i.test(v) ? "C" : "");
  }

  [].forEach.call(document.querySelectorAll("input[data-tyre]"), function(inp){
    var list = inp.parentNode.querySelector(".ts-list"), items = [], active = -1;
    function close(){ list.hidden = true; active = -1; inp.setAttribute("aria-expanded", "false"); }
    function pick(i){ inp.value = items[i]; close(); inp.dispatchEvent(new Event("change", { bubbles: true })); }
    function mark(){ [].forEach.call(list.children, function(li, i){ li.classList.toggle("on", i === active); li.setAttribute("aria-selected", i === active); }); }
    function show(){
      var q = norm(inp.value);
      if (!q) { close(); return; }
      items = [];
      for (var i = 0; i < SIZES.length && items.length < 4; i++) if (KEYS[i].indexOf(q) === 0) items.push(SIZES[i]);
      if (!items.length) { close(); return; }
      list.innerHTML = items.map(function(s, i){ return '<li role="option" data-i="' + i + '">' + s + "</li>"; }).join("");
      list.hidden = false; active = -1; inp.setAttribute("aria-expanded", "true");
    }
    inp.setAttribute("role", "combobox"); inp.setAttribute("aria-autocomplete", "list"); inp.setAttribute("aria-expanded", "false");
    inp.addEventListener("input", show);
    inp.addEventListener("focus", show);
    inp.addEventListener("keydown", function(e){
      if (list.hidden) return;
      if (e.key === "ArrowDown") { e.preventDefault(); active = (active + 1) % items.length; mark(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); active = (active - 1 + items.length) % items.length; mark(); }
      else if (e.key === "Enter" && active > -1) { e.preventDefault(); pick(active); }
      else if (e.key === "Escape") close();
    });
    // mousedown keeps focus in the field so the tap registers on the suggestion
    list.addEventListener("mousedown", function(e){ e.preventDefault(); });
    list.addEventListener("click", function(e){ var li = e.target.closest("li"); if (li) pick(+li.dataset.i); });
    inp.addEventListener("blur", function(){ setTimeout(close, 120); if (inp.value) inp.value = format(inp.value); });
    // tidy the value before the form's own submit handler reads it
    if (inp.form) inp.form.addEventListener("submit", function(){ if (inp.value) inp.value = format(inp.value); }, true);
  });
})();
