/* EliteCross Pit Lane: a small animated scene for each of the 16 services (keys match EC.services ids).
   Drawn on a 240x130 canvas. Motion comes from the .art classes in site.css. */
window.ECArt = (function(){
  var G = "#d4a537", H = "#f3d483", D = "#0b0b0b", B = "#232323", L = "#e9e5db", R = "#e2513b", A = "#ffb02e";
  function svg(inner){ return '<svg viewBox="0 0 240 130" preserveAspectRatio="xMidYMid slice">' + inner + "</svg>"; }
  function wheel(x, y, r, cls){
    return '<g class="' + (cls || "") + '"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + D + '"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + (r * .78) + '" fill="none" stroke="#2e2e2e" stroke-width="' + (r * .3) + '" stroke-dasharray="3 2.4"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + (r * .44) + '" fill="#9a968d"/>' +
      '<path d="M' + x + " " + (y - r * .44) + "V" + (y + r * .44) + "M" + (x - r * .44) + " " + y + "H" + (x + r * .44) + '" stroke="' + D + '" stroke-width="1.6"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + (r * .15) + '" fill="' + G + '"/></g>';
  }
  function road(move){
    var d = ""; for (var i = 0; i < 7; i++) d += '<rect x="' + (i * 50) + '" y="121" width="26" height="3" rx="1.5"/>';
    return '<rect y="112" width="240" height="18" fill="#141414"/><rect y="112" width="240" height="1.5" fill="' + G + '" opacity=".5"/><g class="' + (move ? "dash" : "") + '" fill="#333">' + d + "</g>";
  }
  function car(x, y, body, extra){
    return '<g transform="translate(' + x + " " + y + ')"><path d="M0 26V16Q1 9 9 8L24 6 36-6Q39-9 44-9H70Q75-9 78-6L92 6 104 8Q110 9 110 16V26Z" fill="' + (body || "#2a2a2a") + '"/>' +
      '<path d="M39-4 30 6H54V-4ZM58-4V6H86L76-4Z" fill="' + D + '"/><rect x="8" y="14" width="96" height="3" rx="1.5" fill="' + G + '" opacity=".8"/>' +
      '<rect x="104" y="10" width="6" height="4" rx="1" fill="#fff3c4"/><rect x="0" y="10" width="5" height="4" rx="1" fill="' + R + '"/>' + (extra || "") + "</g>";
  }
  function van(x, y, beacon){
    return '<g transform="translate(' + x + " " + y + ')"><path d="M0 30V2Q0-4 6-4H64V30Z" fill="' + B + '"/><path d="M64 4H80L92 16V30H64Z" fill="#2c2c2c"/><path d="M68 8H79L87 16H68Z" fill="' + D + '"/>' +
      '<rect y="12" width="64" height="5" fill="' + G + '"/><rect x="88" y="20" width="4" height="4" fill="#fff3c4"/>' +
      (beacon ? '<rect class="blink" x="24" y="-9" width="16" height="5" rx="2" fill="' + A + '"/>' : "") + "</g>";
  }
  function beam(x, y){ return '<path d="M' + x + " " + y + "L" + (x + 70) + " " + (y - 14) + "V" + (y + 18) + 'Z" fill="url(#bm)" opacity=".7"/>'; }
  var DEFS = '<defs><linearGradient id="bm"><stop offset="0" stop-color="#fff3c4" stop-opacity=".55"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></linearGradient></defs>';
  function check(x, y, r, cls){ return '<g class="' + (cls || "") + '"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + G + '"/><path d="M' + (x - r * .45) + " " + y + "l" + (r * .3) + " " + (r * .32) + "l" + (r * .6) + " " + (-r * .65) + '" stroke="' + D + '" stroke-width="' + (r * .22) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>'; }

  return {
    // 24/7: van with a flashing beacon rolls in under the moon
    emergency: svg(DEFS + '<g class="twinkle" fill="' + H + '"><circle cx="30" cy="22" r="1.2"/><circle cx="74" cy="12" r="1"/><circle cx="128" cy="26" r="1.3"/><circle cx="160" cy="10" r="1"/></g>' +
      '<circle cx="206" cy="26" r="13" fill="' + H + '"/><circle cx="212" cy="21" r="12" fill="#141414"/>' +
      '<text x="14" y="52" font-family="Saira Condensed,sans-serif" font-weight="900" font-style="italic" font-size="22" fill="' + G + '" opacity=".9">24/7</text>' + road(true) +
      '<g class="slide">' + beam(162, 98) + van(70, 80, true) + wheel(88, 111, 9, "spin") + wheel(146, 111, 9, "spin") + "</g>"),
    // flat rear tyre inflates back up
    flat: svg(road(false) + car(60, 78) + wheel(146, 105, 11) + '<g class="inflate">' + wheel(84, 105, 11) + "</g>" +
      '<g class="air" stroke="' + G + '" stroke-width="2.4" stroke-linecap="round" fill="none"><path d="M54 96q-8-3-14 0"/><path d="M56 106q-10 0-16 4"/><path d="M58 86q-6-6-13-6"/></g>'),
    // parked with hazards on, warning triangle pulsing behind
    roadside: svg(road(false) + car(84, 78, null, '<rect class="blink" x="0" y="10" width="5" height="4" rx="1" fill="' + A + '"/><rect class="blink" x="104" y="10" width="6" height="4" rx="1" fill="' + A + '"/>') +
      wheel(108, 105, 11) + wheel(170, 105, 11) +
      '<circle class="ping" cx="38" cy="100" r="16" fill="none" stroke="' + R + '" stroke-width="2"/><path d="M38 86 52 110H24Z" fill="rgba(226,81,59,.18)" stroke="' + R + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="206" y="30" width="26" height="18" rx="3" fill="#0b5cad" stroke="#fff" stroke-width="1.5"/><text x="219" y="43" text-anchor="middle" font-family="Barlow,sans-serif" font-weight="700" font-size="10" fill="#fff">M1</text><rect x="217.5" y="48" width="3" height="64" fill="#555"/>'),
    // nail comes out, repair plug pops in
    puncture: svg('<rect x="10" y="66" width="220" height="56" rx="20" fill="' + D + '"/><g fill="#262626">' + [0,1,2,3,4,5,6,7,8].map(function(i){ return '<rect x="' + (22 + i * 23) + '" y="70" width="12" height="46" rx="3"/>'; }).join("") + "</g>" +
      '<g class="pull"><rect x="117" y="30" width="6" height="40" rx="1" fill="#bdb9b0"/><rect x="110" y="27" width="20" height="5" rx="2" fill="' + L + '"/></g>' +
      '<g class="air" stroke="' + G + '" stroke-width="2.4" stroke-linecap="round" fill="none"><path d="M134 58q8-4 14 0"/><path d="M134 48q10-6 18-2"/></g>' + check(120, 92, 13, "pop")),
    // car on the drive, wrench working the wheel nuts
    doorstep: svg('<path d="M8 50 46 22 84 50V112H8Z" fill="#1d1d1d"/><path d="M2 52 46 18 90 52" stroke="' + G + '" stroke-width="3" fill="none"/><rect x="38" y="78" width="16" height="34" fill="' + D + '"/><rect class="glow" x="18" y="60" width="14" height="12" fill="' + H + '"/><rect class="glow" x="60" y="60" width="14" height="12" fill="' + H + '" style="animation-delay:.8s"/>' +
      '<rect y="112" width="240" height="18" fill="#141414"/><rect x="96" y="112" width="140" height="2" fill="' + G + '" opacity=".5"/>' + car(104, 78) + wheel(128, 105, 11) + wheel(190, 105, 11, "spin slow") +
      '<g class="sway" style="transform-box:view-box;transform-origin:190px 105px"><rect x="187" y="58" width="6" height="44" rx="3" fill="' + L + '"/><circle cx="190" cy="56" r="7" fill="none" stroke="' + L + '" stroke-width="4"/></g>'),
    // clock sweeps, today's date gets ticked
    sameday: svg('<circle cx="70" cy="64" r="44" fill="#151515" stroke="' + G + '" stroke-width="4"/>' + [0,1,2,3,4,5,6,7,8,9,10,11].map(function(i){ var a = i * Math.PI / 6; return '<rect x="68.5" y="24" width="3" height="' + (i % 3 ? 5 : 9) + '" fill="' + (i % 3 ? "#555" : H) + '" transform="rotate(' + (i * 30) + ' 70 64)"/>'; }).join("") +
      '<rect class="sweep" style="transform-box:view-box;transform-origin:70px 64px" x="68.5" y="30" width="3" height="36" rx="1.5" fill="' + L + '"/><rect class="sweep fast" style="transform-box:view-box;transform-origin:70px 64px" x="69" y="36" width="2" height="30" rx="1" fill="' + G + '"/><circle cx="70" cy="64" r="4" fill="' + G + '"/>' +
      '<rect x="140" y="26" width="78" height="80" rx="8" fill="#1c1c1c"/><rect x="140" y="26" width="78" height="22" rx="8" fill="' + G + '"/><rect x="140" y="40" width="78" height="8" fill="' + G + '"/><text x="179" y="42" text-anchor="middle" font-family="Saira Condensed,sans-serif" font-weight="900" font-size="14" fill="' + D + '">TODAY</text>' + check(179, 78, 18, "pop")),
    // office windows light up, car in the bay
    work: svg('<rect x="140" y="12" width="88" height="100" fill="#1c1c1c"/><rect x="140" y="12" width="88" height="5" fill="' + G + '"/>' +
      [0,1,2].map(function(c){ return [0,1,2,3].map(function(r){ return '<rect class="glow" style="animation-delay:' + ((c * 4 + r) * .37 % 2.6).toFixed(2) + 's" x="' + (150 + c * 26) + '" y="' + (24 + r * 21) + '" width="16" height="12" fill="' + H + '"/>'; }).join(""); }).join("") +
      '<rect y="112" width="240" height="18" fill="#141414"/><path d="M8 112V128M126 112V128" stroke="' + G + '" stroke-width="2"/>' + '<g class="bob">' + car(12, 78) + "</g>" + wheel(36, 105, 11) + wheel(98, 105, 11)),
    // pins drop across the country, route draws between them
    nationwide: svg('<g fill="#262626">' + (function(){ var s = ""; for (var x = 10; x < 240; x += 14) for (var y = 10; y < 130; y += 14) s += '<circle cx="' + x + '" cy="' + y + '" r="1.2"/>'; return s; })() + "</g>" +
      '<path class="route" d="M86 20 104 48 96 72 128 92 150 112" fill="none" stroke="' + G + '" stroke-width="2.5" stroke-dasharray="6 5"/>' +
      [[86, 20], [104, 48], [96, 72], [128, 92], [150, 112]].map(function(p, i){ return '<g class="drop" style="animation-delay:' + (i * .35) + 's"><circle class="ping" style="animation-delay:' + (i * .35) + 's" cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="none" stroke="' + G + '" stroke-width="1.5"/><path d="M' + p[0] + " " + p[1] + "c-6-7-8-10-8-14a8 8 0 0 1 16 0c0 4-2 7-8 14z" + '" fill="' + G + '"/><circle cx="' + p[0] + '" cy="' + (p[1] - 14) + '" r="3" fill="' + D + '"/></g>'; }).join("") +
      '<text x="146" y="40" font-family="Saira Condensed,sans-serif" font-weight="900" font-style="italic" font-size="20" fill="' + H + '">UK-WIDE</text>'),
    // van with tools, spanner swinging
    tech: svg(road(false) + van(14, 80) + '<rect x="24" y="82" width="34" height="24" fill="' + D + '"/><circle cx="34" cy="96" r="7" fill="none" stroke="#444" stroke-width="3"/><circle cx="49" cy="96" r="7" fill="none" stroke="#444" stroke-width="3"/>' + wheel(32, 111, 9) + wheel(90, 111, 9) +
      '<g class="sway" style="transform-box:view-box;transform-origin:170px 22px"><rect x="166" y="22" width="8" height="64" rx="4" fill="' + L + '"/><circle cx="170" cy="94" r="10" fill="none" stroke="' + L + '" stroke-width="6"/><circle cx="170" cy="20" r="8" fill="none" stroke="' + L + '" stroke-width="5"/></g>' +
      '<g class="twinkle" fill="' + H + '"><path d="M206 40l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></g>'),
    // socket twists the locking nut, padlock opens
    locknut: svg('<circle cx="86" cy="65" r="54" fill="' + D + '"/><circle cx="86" cy="65" r="42" fill="none" stroke="#2a2a2a" stroke-width="10" stroke-dasharray="6 4"/><circle cx="86" cy="65" r="32" fill="#8d8a83"/><circle cx="86" cy="65" r="9" fill="#3a3a3a"/>' +
      [0,1,2,3,4].map(function(i){ var a = -Math.PI / 2 + i * 2 * Math.PI / 5; return '<circle cx="' + (86 + 20 * Math.cos(a)).toFixed(1) + '" cy="' + (65 + 20 * Math.sin(a)).toFixed(1) + '" r="5" fill="' + (i ? "#2a2a2a" : G) + '"/>'; }).join("") +
      '<g class="twist" style="transform-box:view-box;transform-origin:86px 45px"><rect x="80" y="2" width="12" height="38" rx="3" fill="' + L + '"/><circle cx="86" cy="45" r="8" fill="none" stroke="' + L + '" stroke-width="4"/></g>' +
      '<g class="lift"><path d="M176 58V44a16 16 0 0 1 32 0v4" fill="none" stroke="' + L + '" stroke-width="6"/></g><rect x="168" y="56" width="48" height="40" rx="6" fill="' + G + '"/><circle cx="192" cy="72" r="5" fill="' + D + '"/><rect x="190" y="74" width="4" height="10" fill="' + D + '"/>'),
    // wheel wobbles then settles, balancer needle swings to zero
    balance: svg('<g class="wobble">' + wheel(78, 65, 50, "spin fast") + '<rect x="72" y="18" width="12" height="6" rx="2" fill="' + G + '"/></g>' +
      '<path d="M150 92a42 42 0 0 1 84 0" fill="none" stroke="#333" stroke-width="8"/><path d="M150 92a42 42 0 0 1 84 0" fill="none" stroke="' + G + '" stroke-width="3" stroke-dasharray="2 9"/>' +
      '<rect class="gauge" style="transform-box:view-box;transform-origin:192px 92px" x="190" y="56" width="4" height="38" rx="2" fill="' + R + '"/><circle cx="192" cy="92" r="6" fill="' + L + '"/><text x="192" y="118" text-anchor="middle" font-family="Saira Condensed,sans-serif" font-weight="900" font-size="15" fill="' + H + '">0 g</text>'),
    // pressure gauge climbs as air puffs from the valve
    valve: svg('<path d="M0 130V96Q120 70 240 96V130Z" fill="' + D + '"/><path d="M0 100Q120 74 240 100" stroke="#2c2c2c" stroke-width="8" fill="none"/>' +
      '<rect x="84" y="56" width="12" height="30" rx="3" fill="#3a3a3a"/><rect x="86" y="44" width="8" height="14" fill="#bdb9b0"/>' +
      '<circle cx="90" cy="30" r="24" fill="#1c1c1c" stroke="' + G + '" stroke-width="3"/><path d="M74 36a17 17 0 0 1 32 0" fill="none" stroke="#555" stroke-width="3" stroke-dasharray="2 4"/>' +
      '<rect class="gauge" style="transform-box:view-box;transform-origin:90px 34px" x="88.5" y="14" width="3" height="21" rx="1.5" fill="' + R + '"/><circle cx="90" cy="34" r="3.5" fill="' + L + '"/>' +
      '<g class="puff" fill="' + H + '"><circle cx="110" cy="48" r="3"/><circle cx="120" cy="44" r="2.4" style="animation-delay:.3s"/><circle cx="128" cy="40" r="1.8" style="animation-delay:.6s"/></g>' +
      '<text x="150" y="44" font-family="Saira Condensed,sans-serif" font-weight="900" font-size="26" fill="' + H + '">PSI</text><text class="blink" x="150" y="66" font-family="Barlow,sans-serif" font-weight="700" font-size="12" fill="' + G + '">SET</text>'),
    // run-flat keeps rolling, shield pulses
    runflat: svg(road(true) + '<g class="bob">' + car(56, 78) + "</g>" + wheel(80, 105, 11, "spin") + '<g>' + wheel(142, 105, 11, "spin") + '<circle cx="142" cy="105" r="11" fill="none" stroke="' + G + '" stroke-width="2"/></g>' +
      '<g class="pulse"><path d="M204 12 186 19V31C186 42 194 49 204 52 214 49 222 42 222 31V19Z" fill="' + G + '"/><text x="204" y="37" text-anchor="middle" font-family="Saira Condensed,sans-serif" font-weight="900" font-size="13" fill="' + D + '">RF</text></g>'),
    // fleet of vans on the move
    van: svg(road(true) + '<g class="bob">' + van(8, 80) + wheel(26, 111, 9, "spin") + wheel(84, 111, 9, "spin") + "</g>" +
      '<g class="bob" style="animation-delay:.5s">' + van(126, 80) + wheel(144, 111, 9, "spin") + wheel(202, 111, 9, "spin") + "</g>" +
      '<text x="14" y="40" font-family="Saira Condensed,sans-serif" font-weight="900" font-style="italic" font-size="18" fill="' + H + '" opacity=".9">FLEET</text>'),
    // battery fills while the car charges
    ev: svg(road(false) + car(14, 78, "#262b2f") + wheel(38, 105, 11) + wheel(100, 105, 11) +
      '<path d="M124 90C150 90 160 108 188 104" fill="none" stroke="#444" stroke-width="4"/><rect x="186" y="40" width="30" height="72" rx="5" fill="#1c1c1c" stroke="' + G + '" stroke-width="2"/><rect x="192" y="48" width="18" height="12" rx="2" fill="' + D + '"/>' +
      '<rect x="40" y="22" width="64" height="26" rx="5" fill="none" stroke="' + L + '" stroke-width="3"/><rect x="104" y="30" width="5" height="10" rx="1" fill="' + L + '"/><rect class="charge" x="45" y="27" width="54" height="16" rx="2" fill="' + G + '"/>' +
      '<path class="blink" d="M201 50l-5 8h5l-2 7 7-10h-5l2-5z" fill="' + H + '"/>'),
    // 4x4 rocking over rough ground
    suv: svg('<path d="M0 80 40 40 70 64 110 26 160 70 196 44 240 80V130H0Z" fill="#1f1f1f" stroke="#d4a537" stroke-opacity=".35" stroke-width="1.2"/><path d="M110 26 122 37 114 38 104 32Z" fill="#2c2c2c"/>' +
      '<path d="M0 114Q30 108 60 114T120 114T180 114T240 114V130H0Z" fill="#141414"/><path d="M0 114Q30 108 60 114T120 114T180 114T240 114" stroke="' + G + '" stroke-width="1.5" fill="none" opacity=".5"/>' +
      '<g class="rock"><g transform="translate(58 70)"><path d="M0 30V8Q0 2 6 2L20 0 30-14H86Q92-14 94-8L100 2 112 4Q118 5 118 12V30Z" fill="#2a2a2a"/><path d="M34-10 27 0H56V-10ZM60-10V0H92L88-10Z" fill="' + D + '"/><rect x="30" y="-19" width="58" height="3" fill="' + G + '"/><rect x="6" y="12" width="106" height="3" fill="' + G + '" opacity=".8"/></g>' +
      wheel(84, 101, 13, "spin") + wheel(152, 101, 13, "spin") + "</g>"),
  };
})();
