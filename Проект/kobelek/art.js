/* Көбелек — SVG кейіпкерлер мен фондар кітапханасы (детерминді). */
(function () {
  let seed = 7;
  const rnd = (s) => { if (s !== undefined) seed = s; seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const A = {};
  A.rnd = rnd;

  /* ---------- ортақ градиенттер ---------- */
  A.defs = () => `
  <defs>
    <radialGradient id="gLeaf" cx="40%" cy="35%" r="80%">
      <stop offset="0" stop-color="#9be15d"/><stop offset=".55" stop-color="#4caf3a"/><stop offset="1" stop-color="#23702a"/>
    </radialGradient>
    <linearGradient id="gLeafDark" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#3f9a34"/><stop offset="1" stop-color="#16521f"/>
    </linearGradient>
    <radialGradient id="gEgg" cx="38%" cy="30%" r="75%">
      <stop offset="0" stop-color="#fffdf2"/><stop offset=".6" stop-color="#f3e6b8"/><stop offset="1" stop-color="#cdb777"/>
    </radialGradient>
    <radialGradient id="gChrys" cx="35%" cy="30%" r="85%">
      <stop offset="0" stop-color="#c8f7c5"/><stop offset=".45" stop-color="#5fcf7a"/><stop offset="1" stop-color="#1f7a46"/>
    </radialGradient>
    <radialGradient id="gChrysIn" cx="50%" cy="50%" r="60%">
      <stop offset="0" stop-color="#ffe7a3"/><stop offset=".5" stop-color="#ff9a3c" stop-opacity=".85"/><stop offset="1" stop-color="#ff6a00" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="gWing" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffb347"/><stop offset=".55" stop-color="#ff7a1a"/><stop offset="1" stop-color="#e04e0b"/>
    </linearGradient>
    <linearGradient id="gWing2" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffc061"/><stop offset="1" stop-color="#f0651a"/>
    </linearGradient>
    <linearGradient id="gBranch" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8a5a35"/><stop offset="1" stop-color="#4a2c17"/>
    </linearGradient>
    <radialGradient id="gSun" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#fff8d6" stop-opacity="1"/><stop offset=".35" stop-color="#ffe38a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd25a" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="gSkin" cx="45%" cy="40%" r="70%">
      <stop offset="0" stop-color="#ffd9bd"/><stop offset="1" stop-color="#e9a983"/>
    </radialGradient>
    <linearGradient id="gHair" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3a2218"/><stop offset="1" stop-color="#1c0f0a"/>
    </linearGradient>
    <linearGradient id="gBlouse" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3fa7a0"/><stop offset="1" stop-color="#1f6f6b"/>
    </linearGradient>
    <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2"/></filter>
    <filter id="b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
    <filter id="b14" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
    <filter id="b30" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="30"/></filter>
    <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#0b2a12" flood-opacity=".45"/></filter>
    <filter id="glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>`;

  /* ---------- боке (фокустан тыс жарық дақтары) ---------- */
  A.bokeh = (n, s, palette, minR = 20, maxR = 90, op = 0.35) => {
    rnd(s); let o = "";
    for (let i = 0; i < n; i++) {
      const x = rnd() * 1080, y = rnd() * 1920, r = minR + rnd() * (maxR - minR), c = palette[Math.floor(rnd() * palette.length)];
      o += `<circle class="bk" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(0)}" fill="${c}" opacity="${(op * (0.4 + rnd() * 0.6)).toFixed(2)}"/>`;
    }
    return o;
  };

  /* ---------- жапырақ ---------- */
  A.leaf = (id, w = 900, h = 520, fill = "url(#gLeaf)", veins = true) => {
    const hw = w / 2, hh = h / 2;
    let v = "";
    if (veins) for (let i = 1; i <= 7; i++) {
      const x = -hw + (w * i) / 8.5, up = hh * (0.85 - Math.abs(i - 4) * 0.1);
      v += `<path d="M${x},0 Q${x + 40},${-up * 0.5} ${x + 95},${-up}" stroke="#d8f5b0" stroke-opacity=".45" stroke-width="5" fill="none"/>`;
      v += `<path d="M${x},0 Q${x + 40},${up * 0.5} ${x + 95},${up}" stroke="#d8f5b0" stroke-opacity=".35" stroke-width="5" fill="none"/>`;
    }
    return `<g id="${id}">
      <path d="M${-hw},0 C${-hw * 0.6},${-hh * 1.25} ${hw * 0.55},${-hh * 1.1} ${hw},0 C${hw * 0.55},${hh * 1.1} ${-hw * 0.6},${hh * 1.25} ${-hw},0 Z" fill="${fill}"/>
      <path d="M${-hw},0 C${-hw * 0.6},${-hh * 1.25} ${hw * 0.55},${-hh * 1.1} ${hw},0" fill="none" stroke="#ffffff" stroke-opacity=".18" stroke-width="6"/>
      ${v}
      <path d="M${-hw - 40},8 Q0,-6 ${hw},0" stroke="#e8ffc8" stroke-opacity=".7" stroke-width="9" fill="none"/>
    </g>`;
  };

  /* ---------- жұмыртқа ---------- */
  A.egg = (id) => {
    let ribs = "";
    for (let i = -3; i <= 3; i++) ribs += `<path d="M${i * 9},-58 Q${i * 13},0 ${i * 10},50" stroke="#c9b06a" stroke-opacity=".5" stroke-width="2.5" fill="none"/>`;
    return `<g id="${id}">
      <ellipse cx="4" cy="58" rx="46" ry="12" fill="#0d3b12" opacity=".35"/>
      <g class="egg-bot"><path d="M-40,0 C-44,40 -22,60 0,60 C22,60 44,40 40,0 L28,-8 L16,6 L4,-10 L-8,5 L-20,-9 L-32,4 Z" fill="url(#gEgg)"/></g>
      <g class="egg-top"><path d="M-40,0 C-38,-45 -18,-68 0,-68 C18,-68 38,-45 40,0 L28,-8 L16,6 L4,-10 L-8,5 L-20,-9 L-32,4 Z" fill="url(#gEgg)"/></g>
      <g class="egg-ribs">${ribs}</g>
      <path class="egg-crack" d="M-40,0 L-32,4 L-20,-9 L-8,5 L4,-10 L16,6 L28,-8 L40,0" stroke="#7a6230" stroke-width="3" fill="none" stroke-linejoin="round"/>
      <ellipse cx="-14" cy="-34" rx="10" ry="16" fill="#fff" opacity=".7"/>
    </g>`;
  };

  /* ---------- жұлдызқұрт ---------- */
  // сегменттер жеке <g class="seg"> — толқын/жорғалау анимациясы үшін
  A.caterpillar = (id, n = 9, r = 34) => {
    let segs = "";
    for (let i = n - 1; i >= 1; i--) {
      const x = -i * r * 1.25;
      segs += `<g class="seg" data-i="${i}" transform="translate(${x},0)">
        <ellipse cx="0" cy="${r * 0.95}" rx="${r * 0.5}" ry="${r * 0.22}" fill="#1b1b1b"/>
        <circle r="${r}" fill="#fff8e8"/>
        <path d="M${-r * 0.42},${-r * 0.92} Q${-r * 0.55},0 ${-r * 0.42},${r * 0.92}" stroke="#151515" stroke-width="${r * 0.32}" fill="none"/>
        <path d="M${r * 0.12},${-r * 0.98} Q${r * 0.2},0 ${r * 0.12},${r * 0.98}" stroke="#ffcf1f" stroke-width="${r * 0.3}" fill="none"/>
        <path d="M${r * 0.55},${-r * 0.8} Q${r * 0.66},0 ${r * 0.55},${r * 0.8}" stroke="#151515" stroke-width="${r * 0.18}" fill="none"/>
        <ellipse cx="${-r * 0.1}" cy="${-r * 0.5}" rx="${r * 0.35}" ry="${r * 0.18}" fill="#fff" opacity=".55"/>
      </g>`;
    }
    const R = r * 1.15;
    return `<g id="${id}">
      ${segs}
      <g class="head">
        <path class="ant" d="M${R * 0.1},${-R * 0.8} Q${R * 0.1},${-R * 1.7} ${R * 0.75},${-R * 1.9}" stroke="#151515" stroke-width="7" stroke-linecap="round" fill="none"/>
        <path class="ant" d="M${-R * 0.3},${-R * 0.8} Q${-R * 0.5},${-R * 1.7} ${-R * 0.1},${-R * 2.05}" stroke="#151515" stroke-width="7" stroke-linecap="round" fill="none"/>
        <circle r="${R}" fill="#fff4d6"/>
        <path d="M${-R * 0.95},${-R * 0.25} Q0,${-R * 1.25} ${R * 0.95},${-R * 0.25}" fill="#151515"/>
        <g class="eyes">
          <ellipse class="eye" cx="${-R * 0.05}" cy="${-R * 0.05}" rx="${R * 0.26}" ry="${R * 0.32}" fill="#fff"/>
          <ellipse class="eye" cx="${R * 0.52}" cy="${-R * 0.05}" rx="${R * 0.24}" ry="${R * 0.3}" fill="#fff"/>
          <circle class="pupil" cx="${R * 0.05}" cy="${0}" r="${R * 0.15}" fill="#151515"/>
          <circle class="pupil" cx="${R * 0.6}" cy="${0}" r="${R * 0.14}" fill="#151515"/>
          <circle cx="${R * 0.1}" cy="${-R * 0.07}" r="${R * 0.05}" fill="#fff"/>
          <circle cx="${R * 0.65}" cy="${-R * 0.07}" r="${R * 0.05}" fill="#fff"/>
          <rect class="lid" x="${-R * 0.35}" y="${-R * 0.4}" width="${R * 1.15}" height="0" fill="#fff4d6"/>
        </g>
        <ellipse cx="${-R * 0.35}" cy="${R * 0.42}" rx="${R * 0.18}" ry="${R * 0.1}" fill="#ff8f8f" opacity=".7"/>
        <ellipse cx="${R * 0.82}" cy="${R * 0.36}" rx="${R * 0.14}" ry="${R * 0.09}" fill="#ff8f8f" opacity=".7"/>
        <g class="mouth"><path d="M${R * 0.1},${R * 0.45} Q${R * 0.35},${R * 0.7} ${R * 0.6},${R * 0.45}" stroke="#151515" stroke-width="5" stroke-linecap="round" fill="#7a1f1f"/></g>
      </g>
    </g>`;
  };

  /* ---------- қуыршақ ---------- */
  A.chrysalis = (id) => {
    let dots = "";
    for (let i = -3; i <= 3; i++) dots += `<circle cx="${i * 14}" cy="${-40 + Math.abs(i) * 4}" r="${i === 0 ? 5 : 4}" fill="#ffd34d" filter="url(#glow)"/>`;
    return `<g id="${id}">
      <path d="M-6,-150 L6,-150 L4,-118 L-4,-118 Z" fill="#2a2a2a"/>
      <g class="ch-body">
        <path d="M0,-120 C40,-115 70,-60 66,10 C62,80 30,130 0,140 C-30,130 -62,80 -66,10 C-70,-60 -40,-115 0,-120 Z" fill="url(#gChrys)"/>
        <g class="ch-inner" opacity="0">
          <ellipse cx="0" cy="20" rx="50" ry="90" fill="url(#gChrysIn)"/>
          <path class="ch-wingL" d="M-4,0 C-40,-40 -58,10 -50,60 C-40,90 -10,70 -4,40 Z" fill="#ff8a1f" opacity=".75"/>
          <path class="ch-wingR" d="M4,0 C40,-40 58,10 50,60 C40,90 10,70 4,40 Z" fill="#ff8a1f" opacity=".75"/>
          <ellipse cx="0" cy="40" rx="7" ry="55" fill="#2b1a10" opacity=".7"/>
        </g>
        ${dots}
        <path d="M-30,-90 C-50,-40 -52,40 -30,100" stroke="#ffffff" stroke-opacity=".45" stroke-width="10" fill="none" stroke-linecap="round"/>
        <path d="M0,-118 C10,-40 12,60 0,138" stroke="#1d6b3d" stroke-opacity=".35" stroke-width="4" fill="none"/>
      </g>
    </g>`;
  };

  /* ---------- көбелек (монарх) ---------- */
  const fore = `M0,-6 C30,-80 140,-170 250,-150 C270,-110 250,-40 190,0 C130,22 50,14 0,0 Z`;
  const hind = `M0,6 C70,6 170,30 180,100 C176,170 100,195 50,165 C18,135 4,70 0,6 Z`;
  const wingSide = (cls) => {
    let dots = "";
    const pts = [[248, -140], [232, -110], [222, -80], [205, -45], [180, -15], [176, 108], [168, 140], [140, 168], [105, 180], [72, 172]];
    pts.forEach(([x, y], i) => (dots += `<circle cx="${x - (i < 5 ? 14 : 12)}" cy="${y + (i < 5 ? 4 : -6)}" r="${i % 2 ? 5 : 6.5}" fill="#fff"/>`));
    return `<g class="${cls}">
      <path d="${hind}" fill="url(#gWing2)" stroke="#111" stroke-width="12" stroke-linejoin="round"/>
      <path d="M8,20 C60,40 120,70 160,110 M6,30 C50,70 90,120 100,170 M4,40 C30,90 50,130 55,160" stroke="#111" stroke-width="6" fill="none"/>
      <path d="${fore}" fill="url(#gWing)" stroke="#111" stroke-width="12" stroke-linejoin="round"/>
      <path d="M6,-10 C60,-70 150,-130 240,-140 M8,-6 C70,-50 150,-80 220,-80 M10,-2 C80,-20 150,-30 200,-30 M40,-40 C90,-30 140,-10 190,0" stroke="#111" stroke-width="6" fill="none"/>
      <path d="M150,-148 C200,-160 240,-158 255,-140 C240,-130 200,-120 160,-118 Z" fill="#111"/>
      ${dots}
      <circle cx="212" cy="-128" r="7" fill="#ffd28a"/><circle cx="195" cy="-138" r="5" fill="#ffd28a"/>
    </g>`;
  };
  A.butterfly = (id, s = 1) => `<g id="${id}"><g class="bf-scale" transform="scale(${s})">
      <g class="wl" transform="scale(-1,1)"><g class="wflap">${wingSide("wingL")}</g></g>
      <g class="wr"><g class="wflap">${wingSide("wingR")}</g></g>
      <g class="bf-body">
        <path d="M-4,-70 Q-28,-130 -40,-150" stroke="#111" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="-40" cy="-152" r="7" fill="#111"/>
        <path d="M4,-70 Q28,-130 40,-150" stroke="#111" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="40" cy="-152" r="7" fill="#111"/>
        <ellipse cx="0" cy="-58" rx="15" ry="15" fill="#1a1a1a"/>
        <ellipse cx="0" cy="0" rx="15" ry="50" fill="#1a1a1a"/>
        <ellipse cx="0" cy="85" rx="11" ry="50" fill="#1a1a1a"/>
        <circle cx="-5" cy="-62" r="4" fill="#fff"/><circle cx="5" cy="-62" r="4" fill="#fff"/>
        <path d="M-5,-30 L-5,30 M5,-30 L5,30" stroke="#fff" stroke-width="2" stroke-dasharray="4 6" opacity=".7"/>
      </g>
    </g></g>`;

  /* ---------- гүл ---------- */
  A.flower = (id, c1 = "#ff6fae", c2 = "#ffd1e6", n = 6, r = 60) => {
    let p = "";
    for (let i = 0; i < n; i++) p += `<ellipse cx="0" cy="${-r * 0.75}" rx="${r * 0.42}" ry="${r * 0.75}" fill="${c1}" transform="rotate(${(360 / n) * i})"/>`;
    for (let i = 0; i < n; i++) p += `<ellipse cx="0" cy="${-r * 0.5}" rx="${r * 0.18}" ry="${r * 0.42}" fill="${c2}" opacity=".7" transform="rotate(${(360 / n) * i + 4})"/>`;
    return `<g id="${id}" class="flower">${p}<circle r="${r * 0.32}" fill="#ffcc33"/><circle r="${r * 0.18}" cx="-4" cy="-4" fill="#ffe680"/></g>`;
  };

  /* ---------- бұтақ ---------- */
  A.branch = (id, x1, y1, x2, y2, w = 34) => `<g id="${id}">
      <path d="M${x1},${y1} Q${(x1 + x2) / 2},${(y1 + y2) / 2 - 60} ${x2},${y2}" stroke="url(#gBranch)" stroke-width="${w}" stroke-linecap="round" fill="none"/>
      <path d="M${x1},${y1 - w * 0.25} Q${(x1 + x2) / 2},${(y1 + y2) / 2 - 60 - w * 0.25} ${x2},${y2 - w * 0.25}" stroke="#b07c4e" stroke-opacity=".6" stroke-width="${w * 0.2}" stroke-linecap="round" fill="none"/>
    </g>`;

  /* ---------- мұғалім ---------- */
  A.teacher = (id) => `<g id="${id}">
      <ellipse cx="0" cy="760" rx="260" ry="40" fill="#000" opacity=".22"/>
      <!-- шаш (артқы) -->
      <path d="M-150,-40 C-170,-200 -60,-270 10,-262 C110,-255 170,-180 155,-40 C150,40 120,90 100,120 L-110,120 C-140,80 -152,20 -150,-40 Z" fill="url(#gHair)"/>
      <!-- дене -->
      <path d="M-230,760 C-240,520 -220,300 -150,240 C-100,200 -40,190 0,190 C40,190 100,200 150,240 C220,300 240,520 230,760 Z" fill="url(#gBlouse)"/>
      <path d="M-60,200 L0,290 L60,200" fill="#f6f1e7"/>
      <path d="M-60,200 L0,290 L60,200" fill="none" stroke="#195a57" stroke-width="5"/>
      <circle cx="0" cy="330" r="9" fill="#f6d36b"/><circle cx="0" cy="400" r="9" fill="#f6d36b"/><circle cx="0" cy="470" r="9" fill="#f6d36b"/>
      <!-- мойын -->
      <path d="M-42,150 L-40,215 Q0,240 40,215 L42,150 Z" fill="#e3a07b"/>
      <!-- сол қол (төмен) -->
      <path d="M-190,280 C-235,380 -230,500 -200,600" stroke="url(#gBlouse)" stroke-width="78" stroke-linecap="round" fill="none"/>
      <circle cx="-198" cy="625" r="36" fill="url(#gSkin)"/>
      <!-- оң қол (көрсеткіш) -->
      <g class="t-arm" transform="translate(170,280)">
        <path d="M0,0 C-60,40 -150,40 -230,-10" stroke="url(#gBlouse)" stroke-width="78" stroke-linecap="round" fill="none"/>
        <g class="t-hand" transform="translate(-245,-18)">
          <line class="t-stick" x1="0" y1="0" x2="-330" y2="-250" stroke="#7b4a24" stroke-width="12" stroke-linecap="round"/>
          <circle cx="-330" cy="-250" r="10" fill="#ff5a3c"/>
          <circle r="38" fill="url(#gSkin)"/>
        </g>
      </g>
      <!-- бас -->
      <g class="t-head">
        <ellipse cx="0" cy="0" rx="120" ry="142" fill="url(#gSkin)"/>
        <ellipse cx="-122" cy="10" rx="20" ry="30" fill="#e7a682"/><ellipse cx="122" cy="10" rx="20" ry="30" fill="#e7a682"/>
        <circle cx="-122" cy="40" r="8" fill="#f6d36b"/><circle cx="122" cy="40" r="8" fill="#f6d36b"/>
        <!-- шаш (алдыңғы) -->
        <path d="M-125,-20 C-130,-130 -50,-160 10,-150 C80,-145 130,-100 125,-20 C100,-80 40,-110 -20,-100 C-70,-95 -110,-60 -125,-20 Z" fill="url(#gHair)"/>
        <circle cx="60" cy="-170" r="62" fill="url(#gHair)"/>
        <!-- қастар -->
        <path class="brow" d="M-78,-42 Q-50,-58 -22,-44" stroke="#2a160e" stroke-width="9" stroke-linecap="round" fill="none"/>
        <path class="brow" d="M22,-44 Q50,-58 78,-42" stroke="#2a160e" stroke-width="9" stroke-linecap="round" fill="none"/>
        <!-- көздер -->
        <g class="t-eyes">
          <ellipse cx="-50" cy="-6" rx="22" ry="26" fill="#fff"/><ellipse cx="50" cy="-6" rx="22" ry="26" fill="#fff"/>
          <circle cx="-46" cy="-2" r="15" fill="#4a2a17"/><circle cx="54" cy="-2" r="15" fill="#4a2a17"/>
          <circle cx="-46" cy="-2" r="7" fill="#120804"/><circle cx="54" cy="-2" r="7" fill="#120804"/>
          <circle cx="-41" cy="-8" r="5" fill="#fff"/><circle cx="59" cy="-8" r="5" fill="#fff"/>
          <rect class="t-lid" x="-76" y="-34" width="152" height="0" fill="url(#gSkin)"/>
        </g>
        <path d="M-74,-28 Q-50,-40 -26,-28" stroke="#2a160e" stroke-width="5" fill="none"/>
        <path d="M26,-28 Q50,-40 74,-28" stroke="#2a160e" stroke-width="5" fill="none"/>
        <path d="M0,10 Q-10,40 2,50" stroke="#c97f5c" stroke-width="5" stroke-linecap="round" fill="none"/>
        <ellipse cx="-72" cy="45" rx="22" ry="12" fill="#ff8f86" opacity=".55"/><ellipse cx="72" cy="45" rx="22" ry="12" fill="#ff8f86" opacity=".55"/>
        <g class="t-mouth">
          <path class="m-open" d="M-34,76 Q0,112 34,76 Q0,88 -34,76 Z" fill="#9c2f3a"/>
          <path d="M-36,74 Q0,96 36,74" stroke="#a8453f" stroke-width="6" stroke-linecap="round" fill="none"/>
        </g>
      </g>
    </g>`;

  window.ART = A;
})();
