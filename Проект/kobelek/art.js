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

  /* ---------- мұғалім (пайдаланушының суреті бойынша) ---------- */
  A.teacher = (id) => `<g id="${id}">
      <defs>
        <linearGradient id="gHairB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5634"/><stop offset="1" stop-color="#5a331d"/></linearGradient>
        <linearGradient id="gShirt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe6f0"/></linearGradient>
        <linearGradient id="gHat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2d33"/><stop offset="1" stop-color="#121317"/></linearGradient>
      </defs>
      <ellipse cx="0" cy="760" rx="260" ry="40" fill="#000" opacity=".2"/>
      <!-- шаш (артқы, ұзын толқынды) -->
      <g class="t-hairback">
        <path d="M-130,-70 C-200,-10 -175,60 -205,120 C-235,180 -190,230 -220,290 C-250,350 -200,400 -225,450 C-180,490 -130,460 -110,410 C-95,350 -120,300 -100,240 C-85,170 -110,100 -90,40 Z" fill="url(#gHairB)"/>
        <path d="M130,-70 C200,-10 175,60 205,120 C235,180 190,230 220,290 C250,350 200,400 225,450 C180,490 130,460 110,410 C95,350 120,300 100,240 C85,170 110,100 90,40 Z" fill="url(#gHairB)"/>
      </g>
      <!-- дене: ақ көйлек -->
      <path d="M-235,760 C-245,520 -225,310 -160,250 C-110,205 -45,195 0,195 C45,195 110,205 160,250 C225,310 245,520 235,760 Z" fill="url(#gShirt)" stroke="#c8d0dc" stroke-width="3"/>
      <!-- аспа бау -->
      <path d="M-120,235 C-125,400 -120,600 -115,760" stroke="#8a4f26" stroke-width="22" fill="none"/>
      <path d="M120,235 C125,400 120,600 115,760" stroke="#8a4f26" stroke-width="22" fill="none"/>
      <!-- мойын + жаға + галстук -->
      <path d="M-40,140 L-40,210 Q0,232 40,210 L40,140 Z" fill="#eab08e"/>
      <path d="M-62,205 L-8,232 L-40,288 Z" fill="#fff" stroke="#c8d0dc" stroke-width="3"/>
      <path d="M62,205 L8,232 L40,288 Z" fill="#fff" stroke="#c8d0dc" stroke-width="3"/>
      <path d="M-14,228 L14,228 L18,262 L-18,262 Z" fill="#1f2a4d"/>
      <path d="M-18,262 L18,262 L34,560 L0,600 L-34,560 Z" fill="#22305a"/>
      <path d="M-4,270 L2,560" stroke="#3a4c80" stroke-width="5" opacity=".6"/>
      <!-- шаш (алдыңғы бұрымдар иыққа түседі) -->
      <path d="M-116,-60 C-165,20 -125,90 -160,160 C-190,225 -140,280 -170,350 C-185,400 -150,440 -160,470 C-120,450 -105,400 -115,350 C-125,290 -95,240 -110,180 C-122,120 -92,70 -96,20 Z" fill="url(#gHairB)"/>
      <path d="M116,-60 C165,20 125,90 160,160 C190,225 140,280 170,350 C185,400 150,440 160,470 C120,450 105,400 115,350 C125,290 95,240 110,180 C122,120 92,70 96,20 Z" fill="url(#gHairB)"/>
      <path d="M-140,60 C-150,120 -128,170 -140,230" stroke="#a8714a" stroke-width="6" fill="none" opacity=".6"/>
      <path d="M140,60 C150,120 128,170 140,230" stroke="#a8714a" stroke-width="6" fill="none" opacity=".6"/>
      <!-- кеудедегі қол -->
      <g class="t-chest">
        <path d="M200,300 C235,400 210,470 120,430" stroke="url(#gShirt)" stroke-width="80" stroke-linecap="round" fill="none"/>
        <path d="M200,300 C235,400 210,470 120,430" stroke="#c8d0dc" stroke-width="3" fill="none" opacity=".0"/>
        <path d="M110,395 C80,385 40,380 20,395 C10,405 20,415 40,412 C30,425 35,438 55,432 C50,447 62,455 78,447 C95,452 120,445 130,430 Z" fill="url(#gSkin)" stroke="#d99a77" stroke-width="2"/>
      </g>
      <!-- көрсеткіш ұстаған қол -->
      <g class="t-arm" transform="translate(-170,285)">
        <path d="M0,0 C-30,90 -60,150 -110,170" stroke="url(#gShirt)" stroke-width="80" stroke-linecap="round" fill="none"/>
        <g class="t-hand" transform="translate(-125,170)">
          <line class="t-stick" x1="0" y1="0" x2="-260" y2="-330" stroke="#7b4a24" stroke-width="12" stroke-linecap="round"/>
          <circle cx="-260" cy="-330" r="10" fill="#ff5a3c"/>
          <circle r="36" fill="url(#gSkin)"/>
        </g>
      </g>
      <!-- бас -->
      <g class="t-head">
        <ellipse cx="0" cy="10" rx="106" ry="128" fill="url(#gSkin)"/>
        <!-- маңдай шашы -->
        <path d="M-112,-40 C-100,-95 -40,-105 0,-95 C50,-105 105,-90 112,-40 C90,-70 50,-75 20,-62 C-10,-80 -70,-78 -112,-40 Z" fill="url(#gHairB)"/>
        <!-- панама -->
        <g class="t-hat">
          <path d="M-96,-88 C-100,-165 -60,-196 0,-196 C60,-196 100,-165 96,-88 Z" fill="url(#gHat)"/>
          <path d="M-97,-112 Q0,-126 97,-112" stroke="#3c3f47" stroke-width="5" fill="none"/>
          <path d="M-96,-100 C-135,-94 -170,-62 -186,-22 C-140,-44 -80,-60 0,-60 C80,-60 140,-44 186,-22 C170,-62 135,-94 96,-100 C40,-108 -40,-108 -96,-100 Z" fill="url(#gHat)"/>
          <path d="M-180,-28 C-140,-48 -80,-63 0,-63 C80,-63 140,-48 180,-28" stroke="#3c3f47" stroke-width="4" fill="none" stroke-dasharray="10 8"/>
          <path d="M-60,-190 C-30,-200 20,-200 50,-188" stroke="#fff" stroke-opacity=".15" stroke-width="10" fill="none" stroke-linecap="round"/>
          <g transform="translate(38,-150) scale(.09)"><path d="M0,0 C-60,-90 -180,-90 -170,-10 C-160,60 -60,40 0,0 C60,40 160,60 170,-10 C180,-90 60,-90 0,0 Z" fill="#d9283a"/></g>
        </g>
        <!-- қастар -->
        <path class="brow" d="M-74,-28 Q-50,-42 -24,-32" stroke="#5a331d" stroke-width="8" stroke-linecap="round" fill="none"/>
        <path class="brow" d="M24,-32 Q50,-42 74,-28" stroke="#5a331d" stroke-width="8" stroke-linecap="round" fill="none"/>
        <!-- көздер -->
        <g class="t-eyes">
          <ellipse cx="-48" cy="10" rx="22" ry="24" fill="#fff"/><ellipse cx="48" cy="10" rx="22" ry="24" fill="#fff"/>
          <circle cx="-46" cy="13" r="17" fill="#6b3f22"/><circle cx="50" cy="13" r="17" fill="#6b3f22"/>
          <circle cx="-46" cy="13" r="8" fill="#1c0e06"/><circle cx="50" cy="13" r="8" fill="#1c0e06"/>
          <circle cx="-40" cy="6" r="6" fill="#fff"/><circle cx="56" cy="6" r="6" fill="#fff"/>
          <rect class="t-lid" x="-76" y="-16" width="152" height="0" fill="url(#gSkin)"/>
        </g>
        <path d="M-74,0 Q-50,-18 -24,-4 L-20,-10" stroke="#2a160e" stroke-width="6" stroke-linecap="round" fill="none"/>
        <path d="M24,-4 Q50,-18 74,0 L80,-6" stroke="#2a160e" stroke-width="6" stroke-linecap="round" fill="none"/>
        <path d="M2,30 Q-6,52 6,58" stroke="#d08c68" stroke-width="5" stroke-linecap="round" fill="none"/>
        <ellipse cx="-68" cy="58" rx="22" ry="12" fill="#ff8f86" opacity=".5"/><ellipse cx="68" cy="58" rx="22" ry="12" fill="#ff8f86" opacity=".5"/>
        <g class="t-mouth">
          <path class="m-open" d="M-30,84 Q0,116 30,84 Q0,94 -30,84 Z" fill="#a9363f"/>
          <path d="M-32,82 Q0,102 32,82" stroke="#b5544b" stroke-width="6" stroke-linecap="round" fill="none"/>
        </g>
      </g>
    </g>`;

  window.ART = A;
})();
