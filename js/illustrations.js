/* =========================================================
   Ilustraciones: figura animada (vista lateral) que muestra
   el patrón de movimiento, y mapa muscular frontal/trasero.
   Todo es SVG generado por código, sin imágenes externas.
   ========================================================= */

const Illus = (() => {
  // Postura base de pie. Claves: h cabeza, n hombro/cuello, p cadera,
  // k1/f1 rodilla/pie cercanos, k2/f2 lejanos, e1/w1 codo/mano cercanos, e2/w2 lejanos.
  const S = {
    h: [100, 36], n: [100, 52], p: [100, 110],
    k1: [102, 148], f1: [100, 186], k2: [98, 148], f2: [100, 186],
    e1: [102, 80], w1: [104, 108], e2: [98, 80], w2: [96, 108]
  };
  const P = (o) => Object.assign({}, S, o);
  const both = (o) => { // copia brazo/pierna cercanos al lejano si no se indica
    const r = Object.assign({}, o);
    if (o.e1 && !o.e2) r.e2 = o.e1; if (o.w1 && !o.w2) r.w2 = o.w1;
    if (o.k1 && !o.k2) r.k2 = o.k1; if (o.f1 && !o.f2) r.f2 = o.f1;
    return r;
  };
  const shift = (pose, dx, dy) => {
    const r = {}; for (const k in pose) r[k] = [pose[k][0] + dx, pose[k][1] + dy]; return r;
  };

  const plankUp = { h: [160, 132], n: [146, 140], p: [86, 156], k1: [58, 170], f1: [30, 184], k2: [58, 170], f2: [30, 184], e1: [148, 162], w1: [148, 186], e2: [148, 162], w2: [148, 186] };

  const PATTERNS = {
    squat: {
      label: 'Sentadilla', props: ['floor', 'barBack'],
      a: P(both({ e1: [86, 62], w1: [96, 50] })),
      b: both({ h: [118, 78], n: [108, 92], p: [70, 138], k1: [118, 140], f1: [104, 186], e1: [94, 102], w1: [104, 90] })
    },
    jump: {
      label: 'Salto', props: ['floor'],
      a: both({ h: [116, 84], n: [106, 98], p: [72, 140], k1: [116, 142], f1: [104, 186], e1: [90, 120], w1: [78, 135] }),
      b: shift(P(both({ e1: [108, 74], w1: [120, 92] })), 0, -24)
    },
    splitjump: {
      label: 'Zancada con salto', props: ['floor'],
      a: { h: [100, 70], n: [100, 86], p: [100, 142], k1: [134, 142], f1: [136, 186], k2: [96, 180], f2: [64, 186], e1: [104, 114], w1: [106, 140], e2: [96, 114], w2: [94, 140] },
      b: { h: [100, 26], n: [100, 42], p: [100, 100], k1: [120, 132], f1: [128, 164], k2: [86, 134], f2: [72, 164], e1: [112, 66], w1: [120, 84], e2: [90, 68], w2: [80, 86] }
    },
    pullup: {
      label: 'Tracción vertical', props: ['pullbar'],
      a: both({ h: [100, 44], n: [100, 58], p: [100, 116], k1: [104, 150], f1: [98, 182], e1: [100, 36], w1: [100, 14] }),
      b: both({ h: [100, 2], n: [100, 24], p: [100, 82], k1: [106, 116], f1: [96, 148], e1: [118, 32], w1: [102, 14] })
    },
    hinge: {
      label: 'Bisagra de cadera', props: ['floor', 'barHands'],
      a: both({ h: [136, 82], n: [122, 92], p: [74, 118], k1: [104, 148], f1: [100, 186], e1: [118, 122], w1: [114, 152] }),
      b: P(both({ e1: [101, 82], w1: [102, 110] }))
    },
    swing: {
      label: 'Balanceo de cadera', props: ['floor', 'kb'],
      a: both({ h: [136, 84], n: [122, 94], p: [72, 118], k1: [108, 148], f1: [102, 186], e1: [112, 124], w1: [96, 146] }),
      b: P(both({ e1: [126, 54], w1: [152, 54] }))
    },
    pallof: {
      label: 'Antirrotación', props: ['floor', 'cableMid'],
      a: P(both({ e1: [94, 76], w1: [112, 74] })),
      b: P(both({ e1: [124, 72], w1: [150, 72] }))
    },
    facepull: {
      label: 'Tracción a la cara', props: ['floor', 'cableHigh'],
      a: P(both({ e1: [124, 56], w1: [150, 50] })),
      b: P(both({ e1: [84, 46], w1: [106, 36] }))
    },
    neck: {
      label: 'Cuello', props: ['floor', 'band'],
      a: P(both({ h: [111, 42] })),
      b: P(both({ h: [93, 35] }))
    },
    rotation: {
      label: 'Rotación', props: ['floor', 'cableMid'],
      a: P(both({ e1: [122, 70], w1: [148, 70] })),
      b: P({ h: [98, 36], e1: [80, 70], w1: [56, 70], e2: [84, 72], w2: [60, 72] })
    },
    crawl: {
      label: 'Cuadrupedia', props: ['floor'],
      a: plankUp,
      b: Object.assign({}, plankUp, { h: [162, 156], n: [148, 164], p: [88, 166], k1: [118, 168], f1: [100, 182], e1: [128, 168], e2: [128, 168] })
    },
    carry: {
      label: 'Transporte', props: ['floor', 'kb'],
      a: P({ k1: [124, 112], f1: [120, 150], e1: [102, 80], w1: [104, 110] }),
      b: P({ k1: [104, 148], f1: [108, 186], k2: [96, 148], f2: [92, 186], w1: [104, 110] })
    },
    hyper: {
      label: 'Extensión lumbar', props: ['hyperBench'],
      a: both({ p: [100, 110], k1: [136, 118], f1: [172, 126], n: [92, 168], h: [90, 182], e1: [104, 150], w1: [96, 146] }),
      b: both({ p: [100, 110], k1: [136, 118], f1: [172, 126], n: [42, 104], h: [26, 98], e1: [60, 118], w1: [52, 104] })
    },
    bench: {
      label: 'Empuje horizontal', props: ['floor', 'bench', 'barHands'],
      a: both({ h: [52, 114], n: [68, 118], p: [128, 120], k1: [156, 112], f1: [164, 186], e1: [60, 136], w1: [70, 104] }),
      b: both({ h: [52, 114], n: [68, 118], p: [128, 120], k1: [156, 112], f1: [164, 186], e1: [70, 90], w1: [70, 62] })
    },
    punch: {
      label: 'Golpeo', props: ['floor', 'bag'],
      a: { h: [96, 38], n: [100, 54], p: [96, 112], k1: [114, 148], f1: [122, 186], k2: [84, 150], f2: [74, 186], e1: [108, 74], w1: [116, 50], e2: [104, 76], w2: [112, 46] },
      b: { h: [108, 38], n: [112, 54], p: [100, 112], k1: [116, 148], f1: [122, 186], k2: [86, 150], f2: [76, 186], e1: [138, 54], w1: [164, 52], e2: [112, 76], w2: [120, 48] }
    },
    row: {
      label: 'Remo', props: ['floor', 'lowBench', 'db'],
      a: { h: [148, 80], n: [134, 88], p: [74, 108], k1: [82, 148], f1: [80, 186], k2: [64, 148], f2: [60, 186], e1: [132, 116], w1: [130, 146], e2: [138, 114], w2: [142, 140] },
      b: { h: [148, 80], n: [134, 88], p: [74, 108], k1: [82, 148], f1: [80, 186], k2: [64, 148], f2: [60, 186], e1: [108, 74], w1: [120, 104], e2: [138, 114], w2: [142, 140] }
    },
    throwback: {
      label: 'Lanzamiento', props: ['floor', 'ball'],
      a: both({ h: [130, 84], n: [118, 94], p: [72, 130], k1: [112, 140], f1: [102, 186], e1: [118, 124], w1: [108, 148] }),
      b: both({ h: [94, 26], n: [97, 42], p: [104, 100], k1: [104, 140], f1: [100, 184], e1: [86, 18], w1: [70, 2] })
    },
    kneelpress: {
      label: 'Press vertical', props: ['floor', 'db'],
      a: { h: [100, 62], n: [100, 78], p: [100, 134], k1: [130, 136], f1: [130, 186], k2: [90, 184], f2: [58, 186], e1: [112, 96], w1: [108, 74], e2: [98, 104], w2: [100, 130] },
      b: { h: [100, 62], n: [100, 78], p: [100, 134], k1: [130, 136], f1: [130, 186], k2: [90, 184], f2: [58, 186], e1: [102, 52], w1: [102, 28], e2: [98, 104], w2: [100, 130] }
    },
    ohp: {
      label: 'Press vertical', props: ['floor', 'db'],
      a: P(both({ e1: [112, 72], w1: [108, 52] })),
      b: P(both({ e1: [102, 26], w1: [102, 4] }))
    },
    wrist: {
      label: 'Muñeca', props: ['floor', 'cableLow'],
      a: P(both({ e1: [102, 82], w1: [128, 94] })),
      b: P(both({ e1: [102, 82], w1: [130, 70] }))
    },
    bike: {
      label: 'Bici', props: ['bike'],
      a: { h: [118, 36], n: [110, 50], p: [88, 96], k1: [122, 104], f1: [108, 134], k2: [112, 128], f2: [108, 166], e1: [124, 72], w1: [136, 56], e2: [116, 74], w2: [124, 62] },
      b: { h: [118, 36], n: [110, 50], p: [88, 96], k2: [122, 104], f2: [108, 134], k1: [112, 128], f1: [108, 166], e2: [124, 72], w2: [136, 56], e1: [116, 74], w1: [124, 62] }
    },
    pushup: {
      label: 'Flexión', props: ['floor'],
      a: plankUp,
      b: Object.assign({}, plankUp, { h: [162, 160], n: [148, 166], p: [88, 170], k1: [58, 177], k2: [58, 177], e1: [128, 168], e2: [128, 168] })
    },
    curl: {
      label: 'Flexión de codo', props: ['floor', 'db'],
      a: P(both({ e1: [101, 80], w1: [104, 108] })),
      b: P(both({ e1: [101, 80], w1: [114, 56] }))
    },
    pushdown: {
      label: 'Extensión de codo', props: ['floor', 'cableTop'],
      a: P(both({ e1: [102, 82], w1: [124, 64] })),
      b: P(both({ e1: [102, 82], w1: [106, 110] }))
    },
    hipthrust: {
      label: 'Empuje de cadera', props: ['floor', 'smallBench', 'barHands'],
      a: both({ h: [48, 104], n: [62, 108], p: [96, 160], k1: [130, 128], f1: [140, 186], e1: [80, 128], w1: [96, 152] }),
      b: both({ h: [48, 104], n: [62, 108], p: [100, 108], k1: [136, 110], f1: [140, 186], e1: [80, 116], w1: [100, 102] })
    },
    lunge: {
      label: 'Zancada', props: ['floor', 'db'],
      a: P({}),
      b: { h: [100, 70], n: [100, 86], p: [100, 142], k1: [134, 142], f1: [136, 186], k2: [96, 182], f2: [64, 186], e1: [102, 114], w1: [104, 142], e2: [98, 114], w2: [96, 142] }
    },
    plank: {
      label: 'Isométrico', props: ['floor'],
      a: both({ h: [160, 146], n: [146, 152], p: [86, 158], k1: [58, 170], f1: [30, 184], e1: [146, 184], w1: [168, 184] }),
      b: both({ h: [160, 145], n: [146, 151], p: [86, 155], k1: [58, 169], f1: [30, 184], e1: [146, 184], w1: [168, 184] })
    },
    calf: {
      label: 'Gemelo', props: ['floor', 'db'],
      a: P({}),
      b: Object.assign(shift(P({}), 0, -10), { f1: [106, 184], f2: [106, 184] })
    }
  };

  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const ln = (a, b, cls) => `<line class="${cls}" x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}"/>`;

  function props(list, q) {
    let s = '';
    for (const pr of list) {
      switch (pr) {
        case 'floor': s += '<line class="prop-floor" x1="10" y1="190" x2="190" y2="190"/>'; break;
        case 'barBack': s += `<circle class="prop-plate" cx="${q.n[0] - 6}" cy="${q.n[1] - 2}" r="13"/><line class="prop-bar" x1="${q.n[0] - 30}" y1="${q.n[1] - 2}" x2="${q.n[0] + 18}" y2="${q.n[1] - 2}"/>`; break;
        case 'barHands': s += `<circle class="prop-plate" cx="${q.w1[0]}" cy="${q.w1[1]}" r="14"/><circle class="prop-dot" cx="${q.w1[0]}" cy="${q.w1[1]}" r="3"/>`; break;
        case 'db': s += `<rect class="prop-db" x="${q.w1[0] - 9}" y="${q.w1[1] - 4}" width="18" height="8" rx="3"/>`; break;
        case 'kb': s += `<circle class="prop-kb" cx="${q.w1[0]}" cy="${q.w1[1] + 10}" r="9"/>`; break;
        case 'ball': s += `<circle class="prop-ball" cx="${q.w1[0]}" cy="${q.w1[1]}" r="11"/>`; break;
        case 'pullbar': s += '<line class="prop-bar" x1="55" y1="12" x2="145" y2="12"/><line class="prop-floor" x1="55" y1="12" x2="55" y2="190"/><line class="prop-floor" x1="145" y1="12" x2="145" y2="190"/>'; break;
        case 'cableMid': s += `<line class="prop-cable" x1="192" y1="72" x2="${q.w1[0]}" y2="${q.w1[1]}"/><rect class="prop-machine" x="188" y="20" width="8" height="170" rx="2"/>`; break;
        case 'cableHigh': s += `<line class="prop-cable" x1="192" y1="40" x2="${q.w1[0]}" y2="${q.w1[1]}"/><rect class="prop-machine" x="188" y="20" width="8" height="170" rx="2"/>`; break;
        case 'cableLow': s += `<line class="prop-cable" x1="150" y1="186" x2="${q.w1[0]}" y2="${q.w1[1]}"/>`; break;
        case 'cableTop': s += `<line class="prop-cable" x1="130" y1="-6" x2="${q.w1[0]}" y2="${q.w1[1]}"/>`; break;
        case 'band': s += `<line class="prop-band" x1="12" y1="34" x2="${q.h[0]}" y2="${q.h[1]}"/><rect class="prop-machine" x="6" y="20" width="8" height="170" rx="2"/>`; break;
        case 'bench': s += '<rect class="prop-machine" x="36" y="126" width="112" height="8" rx="3"/><line class="prop-floor" x1="50" y1="134" x2="50" y2="190"/><line class="prop-floor" x1="136" y1="134" x2="136" y2="190"/>'; break;
        case 'smallBench': s += '<rect class="prop-machine" x="30" y="112" width="40" height="8" rx="3"/><line class="prop-floor" x1="50" y1="120" x2="50" y2="190"/>'; break;
        case 'lowBench': s += '<rect class="prop-machine" x="120" y="142" width="66" height="8" rx="3"/><line class="prop-floor" x1="176" y1="150" x2="176" y2="190"/><line class="prop-floor" x1="130" y1="150" x2="130" y2="190"/>'; break;
        case 'hyperBench': s += '<rect class="prop-machine" x="86" y="116" width="28" height="10" rx="4"/><line class="prop-floor" x1="100" y1="126" x2="150" y2="190"/><circle class="prop-machine" cx="172" cy="134" r="6"/><line class="prop-floor" x1="172" y1="140" x2="150" y2="190"/><line class="prop-floor" x1="10" y1="190" x2="190" y2="190"/>'; break;
        case 'bag': s += '<line class="prop-cable" x1="178" y1="0" x2="178" y2="30"/><rect class="prop-bag" x="166" y="30" width="26" height="100" rx="10"/><line class="prop-floor" x1="10" y1="190" x2="190" y2="190"/>'; break;
        case 'bike': s += '<circle class="prop-machine-o" cx="158" cy="160" r="26"/><line class="prop-floor" x1="88" y1="100" x2="108" y2="150"/><line class="prop-floor" x1="108" y1="150" x2="158" y2="160"/><line class="prop-floor" x1="140" y1="58" x2="150" y2="140"/><line class="prop-floor" x1="78" y1="100" x2="98" y2="100"/><circle class="prop-dot" cx="108" cy="150" r="4"/><line class="prop-floor" x1="70" y1="190" x2="190" y2="190"/>'; break;
      }
    }
    return s;
  }

  function figureSVG(q, pattern) {
    const back = props(pattern.props.filter(p => ['barBack', 'pullbar', 'bench', 'smallBench', 'lowBench', 'hyperBench', 'bag', 'bike', 'cableMid', 'cableHigh', 'cableLow', 'cableTop', 'band', 'floor'].includes(p)), q);
    const front = props(pattern.props.filter(p => ['barHands', 'db', 'kb', 'ball'].includes(p)), q);
    return back +
      ln(q.p, q.k2, 'limb far') + ln(q.k2, q.f2, 'limb far') +
      ln(q.n, q.e2, 'limb far') + ln(q.e2, q.w2, 'limb far') +
      ln(q.n, q.p, 'limb torso') +
      ln(q.p, q.k1, 'limb') + ln(q.k1, q.f1, 'limb') +
      `<circle class="head" cx="${q.h[0].toFixed(1)}" cy="${q.h[1].toFixed(1)}" r="12"/>` +
      ln(q.n, q.e1, 'limb') + ln(q.e1, q.w1, 'limb') +
      front;
  }

  /* Monta una animación en el elemento. Devuelve una función para pararla. */
  function animate(el, patternKey) {
    const pattern = PATTERNS[patternKey] || PATTERNS.squat;
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 -12 200 210');
    svg.setAttribute('class', 'figure');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Animación del movimiento: ' + pattern.label);
    el.innerHTML = '';
    el.appendChild(svg);
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const period = 2600;
    let raf = null, stopped = false;
    const t0 = performance.now();
    const frame = (now) => {
      if (stopped) return;
      const ph = ((now - t0) % period) / period;
      const t = reduce ? 1 : (1 - Math.cos(ph * Math.PI * 2)) / 2;
      const q = {};
      for (const k in pattern.a) q[k] = lerp(pattern.a[k], pattern.b[k] || pattern.a[k], t);
      svg.innerHTML = figureSVG(q, pattern);
      if (!reduce && document.body.contains(svg)) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { stopped = true; if (raf) cancelAnimationFrame(raf); };
  }

  /* Miniatura estática (posición final) */
  function thumb(patternKey) {
    const pattern = PATTERNS[patternKey] || PATTERNS.squat;
    const q = {};
    for (const k in pattern.a) q[k] = lerp(pattern.a[k], pattern.b[k] || pattern.a[k], 0.65);
    return `<svg class="figure thumb" viewBox="0 -12 200 210" aria-hidden="true">${figureSVG(q, pattern)}</svg>`;
  }

  /* ---------- Mapa muscular ---------- */
  const FRONT = {
    cuello: ['<rect x="45" y="26" width="10" height="8" rx="3"/>'],
    hombros: ['<ellipse cx="29" cy="42" rx="7" ry="6"/>', '<ellipse cx="71" cy="42" rx="7" ry="6"/>'],
    pecho: ['<ellipse cx="41" cy="51" rx="9" ry="7"/>', '<ellipse cx="59" cy="51" rx="9" ry="7"/>'],
    biceps: ['<ellipse cx="24" cy="61" rx="4.5" ry="9"/>', '<ellipse cx="76" cy="61" rx="4.5" ry="9"/>'],
    antebrazo: ['<ellipse cx="20" cy="84" rx="4" ry="10"/>', '<ellipse cx="80" cy="84" rx="4" ry="10"/>'],
    abdomen: ['<rect x="43" y="60" width="14" height="32" rx="4"/>'],
    oblicuos: ['<ellipse cx="36.5" cy="76" rx="3.5" ry="12"/>', '<ellipse cx="63.5" cy="76" rx="3.5" ry="12"/>'],
    aductores: ['<ellipse cx="46.5" cy="114" rx="2.6" ry="10"/>', '<ellipse cx="53.5" cy="114" rx="2.6" ry="10"/>'],
    cuadriceps: ['<ellipse cx="40" cy="124" rx="6" ry="18"/>', '<ellipse cx="60" cy="124" rx="6" ry="18"/>'],
    gemelos: ['<ellipse cx="40" cy="162" rx="3.5" ry="11"/>', '<ellipse cx="60" cy="162" rx="3.5" ry="11"/>']
  };
  const BACK = {
    cuello: ['<rect x="45" y="26" width="10" height="8" rx="3"/>'],
    trapecio: ['<path d="M50 30 L66 40 L50 64 L34 40 Z"/>'],
    hombros: ['<ellipse cx="29" cy="42" rx="7" ry="6"/>', '<ellipse cx="71" cy="42" rx="7" ry="6"/>'],
    espalda: ['<ellipse cx="39" cy="62" rx="8" ry="14"/>', '<ellipse cx="61" cy="62" rx="8" ry="14"/>'],
    triceps: ['<ellipse cx="24" cy="61" rx="4.5" ry="9"/>', '<ellipse cx="76" cy="61" rx="4.5" ry="9"/>'],
    antebrazo: ['<ellipse cx="20" cy="84" rx="4" ry="10"/>', '<ellipse cx="80" cy="84" rx="4" ry="10"/>'],
    lumbar: ['<rect x="43" y="78" width="14" height="16" rx="4"/>'],
    gluteos: ['<ellipse cx="42.5" cy="104" rx="8" ry="8"/>', '<ellipse cx="57.5" cy="104" rx="8" ry="8"/>'],
    isquios: ['<ellipse cx="41" cy="130" rx="5.5" ry="15"/>', '<ellipse cx="59" cy="130" rx="5.5" ry="15"/>'],
    gemelos: ['<ellipse cx="40" cy="162" rx="5" ry="12"/>', '<ellipse cx="60" cy="162" rx="5" ry="12"/>']
  };
  const SILHOUETTE = `
    <circle cx="50" cy="15" r="10"/>
    <rect x="44" y="23" width="12" height="12" rx="3"/>
    <path d="M30 36 Q50 30 70 36 L68 98 Q50 104 32 98 Z"/>
    <rect x="18" y="38" width="12" height="38" rx="6"/>
    <rect x="70" y="38" width="12" height="38" rx="6"/>
    <rect x="15" y="72" width="10" height="28" rx="5"/>
    <rect x="75" y="72" width="10" height="28" rx="5"/>
    <rect x="33" y="96" width="16" height="52" rx="7"/>
    <rect x="51" y="96" width="16" height="52" rx="7"/>
    <rect x="35" y="146" width="12" height="36" rx="6"/>
    <rect x="53" y="146" width="12" height="36" rx="6"/>`;

  function bodyMap(primary, secondary = []) {
    const draw = (map) => Object.keys(map).map(m => {
      const cls = m === primary ? 'm-primary' : secondary.includes(m) ? 'm-secondary' : 'm-idle';
      return `<g class="${cls}">${map[m].join('')}</g>`;
    }).join('');
    return `<div class="bodymap">
      <figure><svg viewBox="0 0 100 190" role="img" aria-label="Vista frontal"><g class="silhouette">${SILHOUETTE}</g>${draw(FRONT)}</svg><figcaption>Frontal</figcaption></figure>
      <figure><svg viewBox="0 0 100 190" role="img" aria-label="Vista trasera"><g class="silhouette">${SILHOUETTE}</g>${draw(BACK)}</svg><figcaption>Trasera</figcaption></figure>
    </div>`;
  }

  return { animate, thumb, bodyMap, PATTERNS };
})();
