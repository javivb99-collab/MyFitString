/* =========================================================
   Ilustraciones: figura animada (vista lateral) que muestra
   el patrón de movimiento, y mapa muscular frontal/trasero.
   Todo es SVG generado por código, sin imágenes externas,
   así que funciona sin conexión. Hay vista lateral y frontal.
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

  /* ---------- Vista frontal ----------
     Mismas claves; 1 = lado derecho de la figura (izquierda de la pantalla no),
     2 = lado izquierdo. mir() refleja el lado 1 sobre x=100 si falta el 2. */
  const F = { h: [100, 30], n: [100, 48], p: [100, 108], k1: [111, 146], f1: [113, 186], e1: [121, 78], w1: [124, 106] };
  const SF = { h: [100, 68], n: [100, 86], p: [100, 144], k1: [116, 150], f1: [118, 186], e1: [121, 116], w1: [124, 144] };
  const mir = (o) => {
    const r = Object.assign({}, o);
    for (const [a, b] of [['e1', 'e2'], ['w1', 'w2'], ['k1', 'k2'], ['f1', 'f2']]) if (r[a] && !o[b]) r[b] = [200 - r[a][0], r[a][1]];
    return r;
  };
  const FP = (o) => mir(Object.assign({}, F, o));
  const SFP = (o) => mir(Object.assign({}, SF, o));

  const benchBase = { h: [52, 114], n: [68, 118], p: [128, 120], k1: [156, 112], f1: [164, 186], k2: [156, 112], f2: [164, 186] };
  const runA = { h: [106, 32], n: [104, 48], p: [98, 104], k1: [126, 126], f1: [112, 156], k2: [84, 138], f2: [68, 170], e1: [90, 72], w1: [100, 92], e2: [116, 74], w2: [130, 60] };
  const swap = (o) => ({ h: o.h, n: o.n, p: o.p, k1: o.k2, f1: o.f2, k2: o.k1, f2: o.f1, e1: o.e2, w1: o.w2, e2: o.e1, w2: o.w1 });
  const legext = {
    a: both({ h: [80, 58], n: [82, 74], p: [88, 132], k1: [126, 134], f1: [128, 172], e1: [90, 102], w1: [102, 128] }),
    b: both({ h: [80, 58], n: [82, 74], p: [88, 132], k1: [126, 134], f1: [164, 126], e1: [90, 102], w1: [102, 128] })
  };
  const burpStand = P(both({}));
  const burpCrouch = both({ h: [138, 120], n: [124, 128], p: [84, 156], k1: [118, 146], f1: [104, 186], e1: [130, 154], w1: [136, 182] });

  const MORE = {
    /* ---- Vista frontal ---- */
    lateralraise: {
      label: 'Elevación lateral', view: 'front', props: ['floor', 'dbs'],
      a: FP({}), b: FP({ e1: [140, 58], w1: [167, 56] }),
      phases: ['Sube los brazos en cruz', 'Baja controlado']
    },
    shoulderpress: {
      label: 'Press de hombro (frontal)', view: 'front', props: ['floor', 'dbs'],
      a: FP({ e1: [138, 72], w1: [136, 46] }), b: FP({ e1: [124, 28], w1: [122, 2] }),
      phases: ['Empuja hacia arriba', 'Baja a la altura de las orejas']
    },
    shrug: {
      label: 'Encogimiento', view: 'front', props: ['floor', 'dbs'],
      a: FP({}), b: FP({ n: [100, 41], e1: [121, 71], w1: [124, 99] }),
      phases: ['Sube los hombros', 'Baja despacio']
    },
    uprightrow: {
      label: 'Remo al mentón', view: 'front', props: ['floor', 'barWide'],
      a: FP({ e1: [116, 80], w1: [108, 104] }), b: FP({ e1: [140, 46], w1: [112, 60] }),
      phases: ['Sube con los codos altos', 'Baja controlado']
    },
    crossover: {
      label: 'Cruce de poleas', view: 'front', props: ['floor', 'cablesHigh'],
      a: FP({ e1: [140, 46], w1: [164, 34] }), b: FP({ e1: [124, 78], w1: [106, 98] }),
      phases: ['Cierra los brazos en arco', 'Abre controlado']
    },
    fly: {
      label: 'Aperturas (vista cenital)', view: 'front', props: ['benchTop', 'dbs'],
      a: FP({ e1: [140, 60], w1: [166, 62], k1: [110, 146], f1: [112, 186] }), b: FP({ e1: [124, 48], w1: [108, 44], k1: [110, 146], f1: [112, 186] }),
      phases: ['Cierra los brazos sobre el pecho', 'Abre en arco hasta notar estiramiento']
    },
    pecdeck: {
      label: 'Contractor (pec deck)', view: 'front', props: ['seatF', 'machineBack'],
      a: SFP({ e1: [142, 92], w1: [144, 64] }), b: SFP({ e1: [120, 96], w1: [110, 70] }),
      phases: ['Junta los brazos delante', 'Abre controlado']
    },
    reversedeck: {
      label: 'Contractor inverso', view: 'front', props: ['seatF', 'machineBack'],
      a: SFP({ e1: [124, 98], w1: [110, 92] }), b: SFP({ e1: [142, 90], w1: [168, 90] }),
      phases: ['Abre los brazos hacia atrás', 'Vuelve controlado']
    },
    latpull: {
      label: 'Jalón (frontal)', view: 'front', props: ['seatF', 'barWide', 'cableCenter'],
      a: SFP({ e1: [132, 66], w1: [146, 44] }), b: SFP({ e1: [138, 108], w1: [136, 82] }),
      phases: ['Tira de la barra al pecho', 'Sube controlado']
    },
    abduct: {
      label: 'Abducción sentado', view: 'front', props: ['seatF'],
      a: SFP({ k1: [110, 150], f1: [112, 186], e1: [122, 114], w1: [128, 140] }), b: SFP({ k1: [134, 148], f1: [138, 186], e1: [122, 114], w1: [128, 140] }),
      phases: ['Abre las piernas', 'Cierra controlado']
    },
    adduct: {
      label: 'Aducción sentado', view: 'front', props: ['seatF'],
      a: SFP({ k1: [138, 148], f1: [142, 186], e1: [122, 114], w1: [128, 140] }), b: SFP({ k1: [110, 150], f1: [112, 186], e1: [122, 114], w1: [128, 140] }),
      phases: ['Cierra las piernas', 'Abre controlado']
    },
    jack: {
      label: 'Jumping jack', view: 'front', props: ['floor'],
      a: FP({}), b: shift(FP({ e1: [134, 30], w1: [148, 6], k1: [124, 144], f1: [140, 182] }), 0, -4),
      phases: ['Abre brazos y piernas', 'Cierra'], seg: 420
    },
    sidebend: {
      label: 'Inclinación lateral', view: 'front', props: ['floor', 'db'],
      a: FP({}),
      b: mir(Object.assign({}, F, { h: [117, 34], n: [112, 50], e1: [130, 80], w1: [136, 108], e2: [96, 76], w2: [96, 104] })),
      phases: ['Inclínate hacia la carga', 'Vuelve recto con el oblicuo contrario']
    },
    cableabduct: {
      label: 'Abducción de pie en polea', view: 'front', props: ['floor', 'cableAnkle'],
      a: FP({ e2: [74, 76], w2: [56, 82] }),
      b: FP({ e2: [74, 76], w2: [56, 82], k1: [124, 144], f1: [146, 178], k2: [89, 146], f2: [87, 186] }),
      phases: ['Separa la pierna hacia fuera', 'Vuelve controlado']
    },
    cableadduct: {
      label: 'Aducción de pie en polea', view: 'front', props: ['floor', 'cableAnkleR'],
      a: FP({ e1: [126, 76], w1: [144, 82], k1: [126, 144], f1: [148, 178], k2: [89, 146], f2: [87, 186] }),
      b: FP({ e1: [126, 76], w1: [144, 82], k1: [104, 148], f1: [94, 184], k2: [89, 146], f2: [87, 186] }),
      phases: ['Cruza la pierna por delante', 'Abre controlado']
    },
    monsterwalk: {
      label: 'Monster walk', view: 'front', props: ['floor', 'bandKnees'],
      a: FP({ h: [100, 40], n: [100, 58], p: [100, 116], k1: [118, 150], f1: [118, 186], e1: [114, 86], w1: [108, 108] }),
      b: shift(FP({ h: [100, 40], n: [100, 58], p: [100, 116], k1: [128, 150], f1: [138, 186], k2: [84, 150], f2: [86, 186], e1: [114, 86], w1: [108, 108] }), 6, 0),
      phases: ['Paso lateral abriendo la banda', 'Acerca el otro pie sin juntarlos']
    },
    latlunge: {
      label: 'Zancada lateral', view: 'front', props: ['floor'],
      a: FP({ e1: [114, 80], w1: [104, 100] }),
      b: { h: [118, 64], n: [118, 82], p: [118, 140], k1: [150, 150], f1: [156, 186], k2: [90, 163], f2: [62, 186], e1: [136, 110], w1: [124, 130], e2: [106, 110], w2: [116, 130] },
      phases: ['Paso lateral y baja', 'Empuja para volver']
    },

    /* ---- Vista lateral ---- */
    legpress: {
      label: 'Prensa', props: ['legpressM'],
      a: both({ h: [26, 84], n: [36, 96], p: [70, 140], k1: [92, 110], f1: [126, 122], e1: [52, 122], w1: [70, 148] }),
      b: both({ h: [26, 84], n: [36, 96], p: [70, 140], k1: [105, 126], f1: [140, 112], e1: [52, 122], w1: [70, 148] }),
      phases: ['Empuja la plataforma', 'Baja controlado']
    },
    legext: { label: 'Extensión de rodilla', props: ['legextM', 'pad'], a: legext.a, b: legext.b, phases: ['Extiende las rodillas', 'Baja controlado'] },
    seatedcurl: { label: 'Curl femoral sentado', props: ['legextM', 'pad'], a: legext.b, b: legext.a, phases: ['Flexiona las rodillas', 'Vuelve controlado'] },
    legcurl: {
      label: 'Curl femoral tumbado', props: ['proneBench', 'pad'],
      a: both({ h: [34, 118], n: [48, 124], p: [106, 124], k1: [144, 126], f1: [182, 126], e1: [46, 150], w1: [62, 142] }),
      b: both({ h: [34, 118], n: [48, 124], p: [106, 124], k1: [144, 126], f1: [150, 88], e1: [46, 150], w1: [62, 142] }),
      phases: ['Lleva los talones al glúteo', 'Baja controlado']
    },
    seatedcalf: {
      label: 'Gemelo sentado', props: ['legextM', 'kneePad'],
      a: both({ h: [80, 58], n: [82, 74], p: [88, 132], k1: [126, 136], f1: [128, 178], e1: [100, 100], w1: [122, 126] }),
      b: both({ h: [80, 58], n: [82, 74], p: [88, 132], k1: [126, 128], f1: [129, 170], e1: [100, 98], w1: [122, 118] }),
      phases: ['Sube los talones', 'Baja hasta estirar']
    },
    dip: {
      label: 'Fondos', props: ['dipbars'],
      a: both({ h: [100, 30], n: [100, 46], p: [98, 104], k1: [104, 140], f1: [86, 166], e1: [102, 72], w1: [104, 98] }),
      b: both({ h: [104, 54], n: [102, 70], p: [96, 128], k1: [104, 160], f1: [78, 176], e1: [78, 84], w1: [104, 98] }),
      phases: ['Baja controlado', 'Empuja hasta estirar los brazos']
    },
    crunch: {
      label: 'Encogimiento abdominal', props: ['floor'],
      a: both({ h: [30, 176], n: [44, 180], p: [100, 178], k1: [128, 148], f1: [150, 186], e1: [56, 166], w1: [38, 166] }),
      b: both({ h: [36, 146], n: [48, 154], p: [100, 178], k1: [128, 148], f1: [150, 186], e1: [60, 138], w1: [42, 136] }),
      phases: ['Sube encogiendo el abdomen', 'Baja controlado']
    },
    kneelcrunch: {
      label: 'Crunch en polea', props: ['floor', 'cableTop'],
      a: both({ h: [98, 76], n: [92, 92], p: [80, 148], k1: [76, 186], f1: [40, 186], e1: [112, 84], w1: [104, 68] }),
      b: both({ h: [140, 150], n: [128, 138], p: [80, 148], k1: [76, 186], f1: [40, 186], e1: [142, 120], w1: [140, 142] }),
      phases: ['Flexiona el tronco', 'Sube controlado']
    },
    lyingleg: {
      label: 'Elevación de piernas', props: ['floor'],
      a: both({ h: [30, 176], n: [46, 180], p: [104, 182], k1: [142, 182], f1: [180, 182], e1: [74, 186], w1: [100, 188] }),
      b: both({ h: [30, 176], n: [46, 180], p: [104, 182], k1: [108, 144], f1: [110, 106], e1: [74, 186], w1: [100, 188] }),
      phases: ['Sube las piernas', 'Baja sin tocar el suelo']
    },
    legraise: {
      label: 'Elevación de piernas colgado', props: ['pullbar'],
      a: both({ h: [100, 44], n: [100, 58], p: [100, 116], k1: [104, 150], f1: [98, 182], e1: [100, 36], w1: [100, 14] }),
      b: both({ h: [98, 44], n: [98, 58], p: [96, 116], k1: [132, 108], f1: [168, 100], e1: [100, 36], w1: [100, 14] }),
      phases: ['Sube las piernas sin balanceo', 'Baja controlado']
    },
    deadbug: {
      label: 'Dead bug', props: ['floor'],
      a: both({ h: [30, 176], n: [46, 178], p: [104, 180], k1: [106, 144], f1: [142, 142], e1: [50, 152], w1: [52, 124] }),
      b: Object.assign(both({ h: [30, 176], n: [46, 178], p: [104, 180], k1: [106, 144], f1: [142, 142], e1: [50, 152], w1: [52, 124] }), { e1: [22, 172], w1: [2, 166], k2: [140, 172], f2: [178, 170] }),
      phases: ['Extiende brazo y pierna contrarios', 'Vuelve al centro']
    },
    abwheel: {
      label: 'Rueda abdominal', props: ['floor', 'wheel'],
      a: both({ h: [112, 108], n: [98, 116], p: [56, 148], k1: [52, 186], f1: [20, 184], e1: [104, 144], w1: [106, 174] }),
      b: both({ h: [150, 154], n: [134, 158], p: [82, 164], k1: [52, 186], f1: [20, 184], e1: [160, 168], w1: [186, 176] }),
      phases: ['Rueda hacia delante', 'Vuelve tirando del abdomen']
    },
    birddog: {
      label: 'Bird dog', props: ['floor'],
      a: both({ h: [152, 128], n: [138, 138], p: [80, 140], k1: [80, 178], f1: [44, 184], e1: [138, 162], w1: [138, 184] }),
      b: Object.assign(both({ h: [152, 128], n: [138, 138], p: [80, 140], k1: [80, 178], f1: [44, 184], e1: [138, 162], w1: [138, 184] }), { e1: [164, 134], w1: [192, 130], k2: [44, 140], f2: [8, 138] }),
      phases: ['Extiende brazo y pierna contraria', 'Vuelve sin mover la cadera']
    },
    superman: {
      label: 'Superman', props: ['floor'],
      a: both({ h: [166, 178], n: [152, 182], p: [94, 182], k1: [56, 184], f1: [18, 184], e1: [178, 184], w1: [198, 184] }),
      b: both({ h: [170, 160], n: [152, 170], p: [94, 182], k1: [56, 176], f1: [20, 164], e1: [178, 164], w1: [198, 156] }),
      phases: ['Eleva brazos y piernas', 'Baja controlado']
    },
    sideplank: {
      label: 'Plancha lateral', props: ['floor'],
      a: { h: [164, 140], n: [150, 148], p: [100, 174], k1: [64, 180], f1: [30, 184], k2: [64, 180], f2: [30, 184], e1: [150, 176], w1: [176, 184], e2: [126, 150], w2: [104, 162] },
      b: { h: [164, 140], n: [150, 148], p: [103, 162], k1: [66, 173], f1: [30, 184], k2: [66, 173], f2: [30, 184], e1: [150, 176], w1: [176, 184], e2: [128, 140], w2: [106, 150] },
      phases: ['Eleva la cadera hasta alinear', 'Mantén sin dejarla caer']
    },
    woodchop: {
      label: 'Leñador', props: ['floor', 'cableHighCorner'],
      a: P(both({ e1: [124, 34], w1: [148, 20] })),
      b: both({ h: [110, 52], n: [104, 66], p: [98, 116], k1: [110, 152], f1: [104, 186], e1: [92, 92], w1: [74, 116] }),
      phases: ['Tira en diagonal hacia abajo', 'Vuelve controlado']
    },
    woodchopup: {
      label: 'Leñador ascendente', props: ['floor', 'cableLowCorner'],
      a: both({ h: [110, 52], n: [106, 66], p: [100, 116], k1: [112, 152], f1: [104, 186], e1: [120, 96], w1: [134, 118] }),
      b: P(both({ h: [96, 36], n: [96, 52], e1: [76, 40], w1: [60, 24] })),
      phases: ['Tira en diagonal hacia arriba', 'Vuelve lento a la cadera']
    },
    splitsquat: {
      label: 'Split squat', props: ['floor', 'db'],
      a: { h: [100, 38], n: [100, 54], p: [100, 112], k1: [124, 148], f1: [134, 186], k2: [86, 150], f2: [68, 184], e1: [102, 82], w1: [104, 110], e2: [98, 82], w2: [96, 110] },
      b: { h: [100, 70], n: [100, 86], p: [100, 142], k1: [134, 142], f1: [136, 186], k2: [96, 182], f2: [66, 186], e1: [102, 114], w1: [104, 142], e2: [98, 114], w2: [96, 142] },
      phases: ['Baja recto sin mover los pies', 'Sube con la pierna delantera']
    },
    russian: {
      label: 'Giro ruso', props: ['floor', 'ballHands'],
      a: both({ h: [62, 114], n: [70, 128], p: [100, 176], k1: [130, 150], f1: [160, 162], e1: [94, 144], w1: [120, 150] }),
      b: both({ h: [64, 116], n: [72, 130], p: [100, 176], k1: [130, 150], f1: [160, 162], e1: [80, 154], w1: [96, 172] }),
      phases: ['Gira el tronco a un lado', 'Gira al otro lado']
    },
    goodmorning: {
      label: 'Buenos días', props: ['floor', 'barBack'],
      a: P(both({ e1: [86, 62], w1: [96, 50] })),
      b: both({ h: [136, 82], n: [122, 92], p: [74, 118], k1: [104, 148], f1: [100, 186], e1: [106, 108], w1: [116, 90] }),
      phases: ['Lleva la cadera atrás', 'Sube apretando glúteos']
    },
    bridge: {
      label: 'Puente de glúteo', props: ['floor'],
      a: both({ h: [34, 178], n: [48, 180], p: [88, 182], k1: [122, 160], f1: [140, 186], e1: [66, 186], w1: [88, 188] }),
      b: both({ h: [34, 178], n: [48, 180], p: [94, 158], k1: [130, 148], f1: [140, 186], e1: [66, 186], w1: [88, 188] }),
      phases: ['Eleva la cadera', 'Baja controlado']
    },
    kickback: {
      label: 'Patada de glúteo', props: ['floor', 'cableAnkle'],
      a: both({ h: [110, 40], n: [106, 56], p: [96, 112], k1: [100, 150], f1: [98, 186], e1: [112, 84], w1: [102, 108] }),
      b: Object.assign(both({ h: [112, 42], n: [108, 58], p: [96, 112], k1: [100, 150], f1: [98, 186], e1: [114, 86], w1: [102, 108] }), { k1: [64, 136], f1: [34, 148] }),
      phases: ['Lleva la pierna atrás', 'Vuelve controlado']
    },
    nordic: {
      label: 'Curl nórdico', props: ['floor', 'anchor'],
      a: both({ h: [98, 72], n: [96, 88], p: [92, 146], k1: [90, 184], f1: [54, 184], e1: [108, 112], w1: [116, 96] }),
      b: both({ h: [170, 104], n: [158, 116], p: [117, 157], k1: [90, 184], f1: [54, 184], e1: [168, 140], w1: [180, 162] }),
      phases: ['Déjate caer frenando con los isquios', 'Vuelve arriba']
    },
    seatedrow: {
      label: 'Remo sentado', props: ['rowSeat'],
      a: both({ h: [94, 96], n: [90, 112], p: [80, 168], k1: [116, 156], f1: [150, 170], e1: [114, 118], w1: [140, 118] }),
      b: both({ h: [78, 94], n: [78, 110], p: [80, 168], k1: [116, 156], f1: [150, 170], e1: [56, 122], w1: [84, 126] }),
      phases: ['Tira hacia el abdomen', 'Estira los brazos controlado']
    },
    invrow: {
      label: 'Remo invertido', props: ['lowbar'],
      a: both({ h: [155, 145], n: [140, 150], p: [102, 162], k1: [66, 174], f1: [30, 186], e1: [146, 132], w1: [142, 114] }),
      b: both({ h: [146, 118], n: [132, 126], p: [96, 148], k1: [63, 167], f1: [30, 186], e1: [118, 140], w1: [142, 114] }),
      phases: ['Lleva el pecho a la barra', 'Baja controlado']
    },
    straightpull: {
      label: 'Pullover en polea', props: ['floor', 'cableTop'],
      a: P(both({ e1: [122, 35], w1: [145, 18] })), b: P(both({ e1: [110, 78], w1: [116, 104] })),
      phases: ['Lleva la barra a los muslos', 'Sube con los brazos rectos']
    },
    skull: {
      label: 'Press francés', props: ['floor', 'bench', 'barHands'],
      a: both(Object.assign({}, benchBase, { e1: [70, 90], w1: [70, 62] })),
      b: both(Object.assign({}, benchBase, { e1: [70, 90], w1: [50, 104] })),
      phases: ['Flexiona los codos hacia la frente', 'Extiende sin mover los codos']
    },
    pullover: {
      label: 'Pullover', props: ['floor', 'bench', 'db'],
      a: both(Object.assign({}, benchBase, { e1: [68, 90], w1: [68, 62] })),
      b: both(Object.assign({}, benchBase, { e1: [42, 112], w1: [16, 106] })),
      phases: ['Baja por detrás de la cabeza', 'Vuelve sobre el pecho']
    },
    overhead: {
      label: 'Extensión sobre la cabeza', props: ['floor', 'db'],
      a: P(both({ e1: [104, 24], w1: [84, 40] })), b: P(both({ e1: [104, 24], w1: [106, -4] })),
      phases: ['Extiende los codos', 'Baja detrás de la cabeza']
    },
    trikick: {
      label: 'Patada de tríceps', props: ['floor', 'lowBench', 'db'],
      a: { h: [148, 80], n: [134, 88], p: [74, 108], k1: [82, 148], f1: [80, 186], k2: [64, 148], f2: [60, 186], e1: [108, 94], w1: [110, 122], e2: [138, 114], w2: [142, 140] },
      b: { h: [148, 80], n: [134, 88], p: [74, 108], k1: [82, 148], f1: [80, 186], k2: [64, 148], f2: [60, 186], e1: [108, 94], w1: [80, 90], e2: [138, 114], w2: [142, 140] },
      phases: ['Extiende el codo hacia atrás', 'Vuelve controlado']
    },
    reardelt: {
      label: 'Pájaros', props: ['floor', 'db'],
      a: both({ h: [146, 84], n: [132, 94], p: [74, 116], k1: [100, 148], f1: [98, 186], e1: [134, 122], w1: [136, 150] }),
      b: both({ h: [146, 84], n: [132, 94], p: [74, 116], k1: [100, 148], f1: [98, 186], e1: [150, 104], w1: [166, 98] }),
      phases: ['Abre los brazos', 'Baja controlado']
    },
    frontraise: {
      label: 'Elevación frontal', props: ['floor', 'db'],
      a: P({}), b: P(both({ e1: [127, 50], w1: [155, 48] })),
      phases: ['Eleva al frente', 'Baja controlado']
    },
    goblet: {
      label: 'Sentadilla goblet', props: ['floor', 'kbChest'],
      a: P(both({ e1: [108, 78], w1: [116, 64] })),
      b: both({ h: [118, 78], n: [108, 92], p: [70, 138], k1: [118, 140], f1: [104, 186], e1: [116, 118], w1: [124, 104] }),
      phases: ['Baja con el pecho alto', 'Sube empujando el suelo']
    },
    bulgarian: {
      label: 'Sentadilla búlgara', props: ['floor', 'bulgBench'],
      a: { h: [100, 36], n: [100, 52], p: [100, 110], k1: [116, 146], f1: [120, 186], k2: [76, 140], f2: [58, 152], e1: [102, 80], w1: [104, 108], e2: [98, 80], w2: [96, 108] },
      b: { h: [98, 66], n: [98, 82], p: [96, 140], k1: [128, 146], f1: [126, 186], k2: [90, 176], f2: [58, 152], e1: [100, 110], w1: [102, 138], e2: [96, 110], w2: [94, 138] },
      phases: ['Baja en vertical', 'Sube con la pierna delantera']
    },
    stepup: {
      label: 'Subida al cajón', props: ['floor', 'box'],
      a: { h: [92, 42], n: [90, 58], p: [84, 116], k1: [118, 124], f1: [130, 150], k2: [82, 152], f2: [80, 188], e1: [92, 86], w1: [94, 114], e2: [88, 86], w2: [86, 114] },
      b: { h: [130, -2], n: [130, 14], p: [130, 72], k1: [132, 110], f1: [130, 148], k2: [122, 108], f2: [110, 140], e1: [132, 42], w1: [134, 70], e2: [128, 42], w2: [126, 70] },
      phases: ['Sube empujando con la pierna de arriba', 'Baja controlado']
    },
    boxjump: {
      label: 'Salto al cajón', props: ['floor', 'box'],
      frames: [
        both({ h: [76, 84], n: [66, 98], p: [32, 140], k1: [76, 142], f1: [64, 186], e1: [50, 120], w1: [38, 135] }),
        both({ h: [90, -8], n: [90, 8], p: [90, 66], k1: [96, 102], f1: [92, 140], e1: [102, 30], w1: [116, 16] }),
        both({ h: [140, 18], n: [134, 32], p: [114, 86], k1: [140, 108], f1: [134, 148], e1: [130, 58], w1: [142, 46] })
      ],
      phases: ['Salta con los brazos', 'Aterriza suave en el cajón', 'Baja del cajón'], seg: 700
    },
    burpee: {
      label: 'Burpee', props: ['floor'],
      frames: [burpStand, burpCrouch, plankUp, burpCrouch, shift(P(both({ e1: [104, 24], w1: [106, -4] })), 0, -14)],
      phases: ['Agáchate y apoya las manos', 'Salta atrás a plancha', 'Recoge los pies', 'Salta con los brazos arriba', 'Aterriza'], seg: 520
    },
    climber: {
      label: 'Escalador', props: ['floor'],
      frames: [plankUp, Object.assign({}, plankUp, { k1: [118, 166], f1: [100, 184] }), plankUp, Object.assign({}, plankUp, { k2: [118, 166], f2: [100, 184] })],
      phases: ['Rodilla al pecho', 'Atrás', 'Otra rodilla', 'Atrás'], seg: 300
    },
    rower: {
      label: 'Remo ergómetro', props: ['rowerM'],
      a: both({ h: [132, 106], n: [122, 120], p: [96, 170], k1: [124, 140], f1: [150, 174], e1: [146, 130], w1: [170, 134] }),
      b: both({ h: [54, 100], n: [58, 116], p: [74, 170], k1: [112, 172], f1: [150, 174], e1: [52, 142], w1: [78, 134] }),
      phases: ['Piernas, tronco y brazos', 'Vuelve: brazos, tronco y piernas'], seg: 900
    },
    run: {
      label: 'Carrera', props: ['treadmill'],
      a: runA, b: swap(runA), phases: ['Zancada', 'Zancada'], seg: 380
    },
    jumprope: {
      label: 'Comba', props: ['floor', 'rope'],
      a: P(both({ e1: [110, 76], w1: [124, 94] })),
      b: shift(Object.assign(P(both({ e1: [110, 76], w1: [124, 94] })), { f1: [104, 184], f2: [104, 184] }), 0, -10),
      phases: ['Salta', 'Aterriza'], seg: 300
    },
    ropes: {
      label: 'Cuerdas de batalla', props: ['floor', 'battleRopes'],
      a: { h: [112, 62], n: [106, 78], p: [84, 124], k1: [116, 140], f1: [106, 186], k2: [112, 142], f2: [100, 186], e1: [126, 70], w1: [152, 62], e2: [124, 104], w2: [150, 118] },
      b: { h: [112, 62], n: [106, 78], p: [84, 124], k1: [116, 140], f1: [106, 186], k2: [112, 142], f2: [100, 186], e1: [124, 104], w1: [150, 118], e2: [126, 70], w2: [152, 62] },
      phases: ['Brazo arriba', 'Cambia de brazo'], seg: 320
    },
    sled: {
      label: 'Empuje de trineo', props: ['floor', 'sled'],
      a: { h: [150, 64], n: [138, 76], p: [96, 118], k1: [126, 138], f1: [118, 176], k2: [82, 152], f2: [56, 180], e1: [156, 90], w1: [174, 98], e2: [154, 92], w2: [172, 100] },
      b: { h: [150, 64], n: [138, 76], p: [96, 118], k2: [126, 138], f2: [118, 176], k1: [82, 152], f1: [56, 180], e1: [156, 90], w1: [174, 98], e2: [154, 92], w2: [172, 100] },
      phases: ['Empuja', 'Empuja'], seg: 450
    },
    thruster: {
      label: 'Thruster', props: ['floor', 'barHands'],
      a: both({ h: [118, 78], n: [108, 92], p: [70, 138], k1: [118, 140], f1: [104, 186], e1: [128, 106], w1: [118, 88] }),
      b: P(both({ e1: [104, 24], w1: [106, -4] })),
      phases: ['Sube y empuja la barra arriba', 'Baja a la sentadilla']
    },
    clean: {
      label: 'Cargada', props: ['floor', 'barHands'],
      frames: [
        both({ h: [136, 82], n: [122, 92], p: [74, 118], k1: [104, 148], f1: [100, 186], e1: [120, 120], w1: [118, 148] }),
        shift(P(both({ e1: [104, 80], w1: [106, 108], f1: [106, 184], f2: [106, 184] })), 0, -6),
        both({ h: [110, 56], n: [104, 72], p: [82, 124], k1: [114, 140], f1: [104, 186], e1: [124, 84], w1: [114, 70] }),
        P(both({ e1: [120, 64], w1: [110, 50] }))
      ],
      phases: ['Tirón desde el suelo', 'Extensión explosiva', 'Recepción en media sentadilla', 'Ponte de pie y baja la barra'], seg: 650
    }
  };
  Object.assign(PATTERNS, MORE);

  /* Fases de los patrones originales (de a → b y de b → a) */
  const PHASES = {
    squat: ['Baja controlado', 'Sube empujando el suelo'], jump: ['Salta explosivo', 'Aterriza suave'],
    splitjump: ['Salta', 'Aterriza en zancada'], pullup: ['Tira hasta pasar la barbilla', 'Baja hasta estirar'],
    hinge: ['Extiende la cadera', 'Baja con la espalda neutra'], swing: ['Proyecta con la cadera', 'Deja caer entre las piernas'],
    pallof: ['Extiende los brazos sin girar', 'Vuelve al pecho'], facepull: ['Tira hacia la cara', 'Vuelve controlado'],
    neck: ['Vence la banda', 'Vuelve controlado'], rotation: ['Gira el tronco', 'Vuelve controlado'],
    crawl: ['Rodilla al codo', 'Vuelve a plancha'], carry: ['Paso alto', 'Apoya y sigue'],
    hyper: ['Sube hasta alinear', 'Baja controlado'], bench: ['Empuja hasta estirar', 'Baja al pecho'],
    punch: ['Golpea', 'Vuelve a la guardia'], row: ['Tira del codo hacia la cadera', 'Baja hasta estirar'],
    throwback: ['Extensión explosiva y lanza', 'Recoge abajo'], kneelpress: ['Empuja arriba', 'Baja al hombro'],
    ohp: ['Empuja arriba', 'Baja a las clavículas'], wrist: ['Mueve solo la muñeca', 'Vuelve controlado'],
    bike: ['Pedalada', 'Pedalada'], pushup: ['Baja el pecho', 'Empuja el suelo'],
    curl: ['Flexiona el codo', 'Baja despacio'], pushdown: ['Extiende los codos', 'Sube sin separar los codos'],
    hipthrust: ['Eleva la cadera', 'Baja controlado'], lunge: ['Paso y baja', 'Empuja para volver'],
    plank: ['Aguanta', 'Respira y aguanta'], calf: ['Sube los talones', 'Baja hasta estirar']
  };
  for (const k in PHASES) if (PATTERNS[k] && !PATTERNS[k].phases) PATTERNS[k].phases = PHASES[k];

  /* Normaliza: cada patrón pasa a tener frames[] completos */
  for (const k in PATTERNS) {
    const pt = PATTERNS[k];
    const fr = pt.frames || [pt.a, pt.b || pt.a];
    pt.frames = fr.map(f => Object.assign({}, fr[0], f));
    if (!pt.phases) pt.phases = pt.frames.length === 2 ? ['Movimiento', 'Vuelta controlada'] : pt.frames.map((_, i) => 'Fase ' + (i + 1));
  }

  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const ln = (a, b, cls) => `<line class="${cls}" x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}"/>`;
  const pt = (a) => `${a[0].toFixed(1)},${a[1].toFixed(1)}`;

  /* Qué segmento del muñeco se colorea según el músculo principal */
  const HL = {
    pecho: ['torso'], espalda: ['torso'], trapecio: ['torso'], abdomen: ['torso'], oblicuos: ['torso'], lumbar: ['torso'],
    hombros: ['upper'], biceps: ['upper'], triceps: ['upper'], antebrazo: ['fore'],
    gluteos: ['thigh'], cuadriceps: ['thigh'], isquios: ['thigh'], aductores: ['thigh'],
    gemelos: ['shin'], cuello: ['head'], cardio: []
  };

  const BACK_PROPS = ['floor', 'barBack', 'pullbar', 'bench', 'smallBench', 'lowBench', 'hyperBench', 'bag', 'bike', 'cableMid', 'cableHigh', 'cableLow', 'cableTop', 'band',
    'cablesHigh', 'cableCenter', 'seatF', 'machineBack', 'benchTop', 'legpressM', 'legextM', 'proneBench', 'dipbars', 'box', 'bulgBench', 'rowSeat', 'lowbar', 'cableHighCorner',
    'cableAnkle', 'cableAnkleR', 'cableLowCorner', 'rowerM', 'treadmill', 'sled', 'battleRopes', 'anchor'];

  function props(list, q) {
    let s = '';
    const machine = (x) => `<rect class="prop-machine" x="${x}" y="20" width="8" height="170" rx="2"/>`;
    for (const pr of list) {
      switch (pr) {
        case 'floor': s += '<line class="prop-floor" x1="10" y1="190" x2="190" y2="190"/>'; break;
        case 'barBack': s += `<circle class="prop-plate" cx="${q.n[0] - 6}" cy="${q.n[1] - 2}" r="13"/><line class="prop-bar" x1="${q.n[0] - 30}" y1="${q.n[1] - 2}" x2="${q.n[0] + 18}" y2="${q.n[1] - 2}"/>`; break;
        case 'barHands': s += `<circle class="prop-plate" cx="${q.w1[0]}" cy="${q.w1[1]}" r="14"/><circle class="prop-dot" cx="${q.w1[0]}" cy="${q.w1[1]}" r="3"/>`; break;
        case 'db': s += `<rect class="prop-db" x="${q.w1[0] - 9}" y="${q.w1[1] - 4}" width="18" height="8" rx="3"/>`; break;
        case 'dbs': for (const w of [q.w1, q.w2]) s += `<rect class="prop-db" x="${w[0] - 4}" y="${w[1] - 9}" width="8" height="18" rx="3"/>`; break;
        case 'kb': s += `<circle class="prop-kb" cx="${q.w1[0]}" cy="${q.w1[1] + 10}" r="9"/>`; break;
        case 'kbChest': s += `<circle class="prop-kb" cx="${q.w1[0] + 4}" cy="${q.w1[1] + 6}" r="10"/>`; break;
        case 'ball': s += `<circle class="prop-ball" cx="${q.w1[0]}" cy="${q.w1[1]}" r="11"/>`; break;
        case 'ballHands': s += `<circle class="prop-ball" cx="${q.w1[0] + 4}" cy="${q.w1[1]}" r="10"/>`; break;
        case 'wheel': s += `<circle class="prop-machine-o" cx="${q.w1[0]}" cy="181" r="9"/>`; break;
        case 'pad': s += `<circle class="prop-plate" cx="${q.f1[0] + 2}" cy="${q.f1[1] - 2}" r="6"/>`; break;
        case 'kneePad': s += `<rect class="prop-plate" x="${q.k1[0] - 12}" y="${q.k1[1] - 12}" width="26" height="7" rx="3"/>`; break;
        case 'barWide': s += `<line class="prop-bar" x1="${q.w2[0] - 16}" y1="${q.w2[1]}" x2="${q.w1[0] + 16}" y2="${q.w1[1]}"/>`; break;
        case 'pullbar': s += '<line class="prop-bar" x1="55" y1="12" x2="145" y2="12"/><line class="prop-floor" x1="55" y1="12" x2="55" y2="190"/><line class="prop-floor" x1="145" y1="12" x2="145" y2="190"/>'; break;
        case 'cableMid': s += `<line class="prop-cable" x1="192" y1="72" x2="${q.w1[0]}" y2="${q.w1[1]}"/>${machine(188)}`; break;
        case 'cableHigh': s += `<line class="prop-cable" x1="192" y1="40" x2="${q.w1[0]}" y2="${q.w1[1]}"/>${machine(188)}`; break;
        case 'cableHighCorner': s += `<line class="prop-cable" x1="190" y1="24" x2="${q.w1[0]}" y2="${q.w1[1]}"/>${machine(188)}`; break;
        case 'cableLow': s += `<line class="prop-cable" x1="150" y1="186" x2="${q.w1[0]}" y2="${q.w1[1]}"/>`; break;
        case 'cableTop': s += `<line class="prop-cable" x1="130" y1="-6" x2="${q.w1[0]}" y2="${q.w1[1]}"/>`; break;
        case 'cableAnkleR': s += `<line class="prop-cable" x1="188" y1="180" x2="${q.f1[0]}" y2="${q.f1[1]}"/>${machine(188)}`; break;
        case 'cableLowCorner': s += `<line class="prop-cable" x1="190" y1="176" x2="${q.w1[0]}" y2="${q.w1[1]}"/>${machine(188)}`; break;
        case 'bandKnees': s += `<line class="prop-band" x1="${q.k1[0]}" y1="${q.k1[1] + 4}" x2="${q.k2[0]}" y2="${q.k2[1] + 4}"/>`; break;
        case 'cableAnkle': s += `<line class="prop-cable" x1="12" y1="180" x2="${q.f1[0]}" y2="${q.f1[1]}"/>${machine(4)}`; break;
        case 'cablesHigh': s += `<line class="prop-cable" x1="192" y1="8" x2="${q.w1[0]}" y2="${q.w1[1]}"/><line class="prop-cable" x1="8" y1="8" x2="${q.w2[0]}" y2="${q.w2[1]}"/>${machine(188)}${machine(4)}`; break;
        case 'cableCenter': s += `<line class="prop-cable" x1="100" y1="-12" x2="100" y2="${(q.w1[1] + q.w2[1]) / 2}"/>`; break;
        case 'band': s += `<line class="prop-band" x1="12" y1="34" x2="${q.h[0]}" y2="${q.h[1]}"/>${machine(6)}`; break;
        case 'bench': s += '<rect class="prop-machine" x="36" y="126" width="112" height="8" rx="3"/><line class="prop-floor" x1="50" y1="134" x2="50" y2="190"/><line class="prop-floor" x1="136" y1="134" x2="136" y2="190"/>'; break;
        case 'benchTop': s += '<rect class="prop-machine" x="84" y="14" width="32" height="112" rx="6"/>'; break;
        case 'seatF': s += '<rect class="prop-machine" x="76" y="148" width="48" height="8" rx="3"/><line class="prop-floor" x1="100" y1="156" x2="100" y2="190"/><line class="prop-floor" x1="70" y1="190" x2="130" y2="190"/>'; break;
        case 'machineBack': s += '<rect class="prop-machine" x="86" y="56" width="28" height="92" rx="4"/>'; break;
        case 'smallBench': s += '<rect class="prop-machine" x="30" y="112" width="40" height="8" rx="3"/><line class="prop-floor" x1="50" y1="120" x2="50" y2="190"/>'; break;
        case 'bulgBench': s += '<rect class="prop-machine" x="30" y="156" width="42" height="8" rx="3"/><line class="prop-floor" x1="50" y1="164" x2="50" y2="190"/>'; break;
        case 'lowBench': s += '<rect class="prop-machine" x="120" y="142" width="66" height="8" rx="3"/><line class="prop-floor" x1="176" y1="150" x2="176" y2="190"/><line class="prop-floor" x1="130" y1="150" x2="130" y2="190"/>'; break;
        case 'proneBench': s += '<rect class="prop-machine" x="28" y="132" width="132" height="8" rx="3"/><line class="prop-floor" x1="44" y1="140" x2="44" y2="190"/><line class="prop-floor" x1="146" y1="140" x2="146" y2="190"/><line class="prop-floor" x1="10" y1="190" x2="190" y2="190"/>'; break;
        case 'legextM': s += '<rect class="prop-machine" x="58" y="138" width="74" height="8" rx="3"/><rect class="prop-machine" x="66" y="60" width="8" height="82" rx="3"/><line class="prop-floor" x1="96" y1="146" x2="96" y2="190"/><line class="prop-floor" x1="10" y1="190" x2="190" y2="190"/>'; break;
        case 'legpressM': {
          const f = q.f1, d = [0.37, 0.93];
          s += '<line class="prop-machine-l" x1="18" y1="82" x2="60" y2="150"/><line class="prop-machine-l" x1="56" y1="150" x2="92" y2="150"/><line class="prop-floor" x1="74" y1="150" x2="74" y2="190"/><line class="prop-floor" x1="10" y1="190" x2="190" y2="190"/><line class="prop-cable" x1="120" y1="160" x2="190" y2="96"/>';
          s += `<line class="prop-bar" x1="${f[0] + 5 - d[0] * 22}" y1="${f[1] - d[1] * 22}" x2="${f[0] + 5 + d[0] * 22}" y2="${f[1] + d[1] * 22}"/>`;
          break;
        }
        case 'dipbars': s += '<line class="prop-bar" x1="70" y1="101" x2="140" y2="101"/><line class="prop-floor" x1="132" y1="101" x2="132" y2="190"/><line class="prop-floor" x1="10" y1="190" x2="190" y2="190"/>'; break;
        case 'box': s += '<rect class="prop-machine" x="108" y="150" width="56" height="40" rx="3"/><line class="prop-floor" x1="10" y1="190" x2="190" y2="190"/>'; break;
        case 'rowSeat': s += `<rect class="prop-machine" x="54" y="172" width="54" height="8" rx="3"/><line class="prop-floor" x1="10" y1="190" x2="190" y2="190"/><line class="prop-bar" x1="152" y1="152" x2="158" y2="184"/><line class="prop-cable" x1="188" y1="150" x2="${q.w1[0]}" y2="${q.w1[1]}"/>${machine(186)}`; break;
        case 'lowbar': s += '<line class="prop-bar" x1="118" y1="114" x2="176" y2="114"/><line class="prop-floor" x1="170" y1="114" x2="170" y2="190"/><line class="prop-floor" x1="10" y1="190" x2="190" y2="190"/>'; break;
        case 'anchor': s += `<circle class="prop-plate" cx="${q.f1[0] - 2}" cy="${q.f1[1] - 8}" r="6"/>`; break;
        case 'rowerM': s += `<line class="prop-floor" x1="16" y1="182" x2="186" y2="182"/><circle class="prop-machine-o" cx="176" cy="162" r="15"/><line class="prop-bar" x1="146" y1="160" x2="152" y2="184"/><rect class="prop-machine" x="${q.p[0] - 16}" y="174" width="32" height="6" rx="3"/><line class="prop-cable" x1="170" y1="160" x2="${q.w1[0]}" y2="${q.w1[1]}"/><line class="prop-floor" x1="10" y1="190" x2="190" y2="190"/>`; break;
        case 'treadmill': s += '<rect class="prop-machine" x="24" y="186" width="160" height="6" rx="3"/><line class="prop-floor" x1="178" y1="186" x2="164" y2="92"/><line class="prop-floor" x1="164" y1="96" x2="140" y2="104"/>'; break;
        case 'rope': {
          const lift = Math.max(0, Math.min(1, (186 - q.f1[1]) / 10));
          const cy = -40 + lift * 270, w = q.w1;
          s += `<path class="prop-band" fill="none" d="M${pt(w)} C ${w[0] + 46},${cy} ${w[0] - 70},${cy} ${pt(w)}"/>`;
          break;
        }
        case 'battleRopes': for (const w of [q.w1, q.w2]) s += `<path class="prop-band" fill="none" d="M${pt(w)} Q ${w[0] + 22},${w[1] + 50} 196,178"/>`; break;
        case 'sled': s += '<rect class="prop-machine" x="164" y="170" width="34" height="14" rx="3"/><line class="prop-bar" x1="174" y1="96" x2="180" y2="172"/><line class="prop-floor" x1="10" y1="190" x2="190" y2="190"/>'; break;
        case 'hyperBench': s += '<rect class="prop-machine" x="86" y="116" width="28" height="10" rx="4"/><line class="prop-floor" x1="100" y1="126" x2="150" y2="190"/><circle class="prop-machine" cx="172" cy="134" r="6"/><line class="prop-floor" x1="172" y1="140" x2="150" y2="190"/><line class="prop-floor" x1="10" y1="190" x2="190" y2="190"/>'; break;
        case 'bag': s += '<line class="prop-cable" x1="178" y1="0" x2="178" y2="30"/><rect class="prop-bag" x="166" y="30" width="26" height="100" rx="10"/><line class="prop-floor" x1="10" y1="190" x2="190" y2="190"/>'; break;
        case 'bike': s += '<circle class="prop-machine-o" cx="158" cy="160" r="26"/><line class="prop-floor" x1="88" y1="100" x2="108" y2="150"/><line class="prop-floor" x1="108" y1="150" x2="158" y2="160"/><line class="prop-floor" x1="140" y1="58" x2="150" y2="140"/><line class="prop-floor" x1="78" y1="100" x2="98" y2="100"/><circle class="prop-dot" cx="108" cy="150" r="4"/><line class="prop-floor" x1="70" y1="190" x2="190" y2="190"/>'; break;
      }
    }
    return s;
  }

  function figureSVG(q, pattern, hl = []) {
    const c = (seg, base) => base + (hl.includes(seg) ? ' hl' : '');
    const back = props(pattern.props.filter(p => BACK_PROPS.includes(p)), q);
    const front = props(pattern.props.filter(p => !BACK_PROPS.includes(p)), q);
    const head = `<circle class="${c('head', 'head')}" cx="${q.h[0].toFixed(1)}" cy="${q.h[1].toFixed(1)}" r="12"/>`;
    if (pattern.view === 'front') {
      const sR = [q.n[0] + 15, q.n[1] + 4], sL = [q.n[0] - 15, q.n[1] + 4];
      const hR = [q.p[0] + 9, q.p[1]], hL = [q.p[0] - 9, q.p[1]];
      return back +
        `<polygon class="${c('torso', 'torso-shape')}" points="${pt(sL)} ${pt(sR)} ${pt(hR)} ${pt(hL)}"/>` +
        ln(hR, q.k1, c('thigh', 'limb')) + ln(q.k1, q.f1, c('shin', 'limb')) +
        ln(hL, q.k2, c('thigh', 'limb')) + ln(q.k2, q.f2, c('shin', 'limb')) +
        ln(sR, q.e1, c('upper', 'limb')) + ln(q.e1, q.w1, c('fore', 'limb')) +
        ln(sL, q.e2, c('upper', 'limb')) + ln(q.e2, q.w2, c('fore', 'limb')) +
        head + front;
    }
    return back +
      ln(q.p, q.k2, c('thigh', 'limb far')) + ln(q.k2, q.f2, c('shin', 'limb far')) +
      ln(q.n, q.e2, c('upper', 'limb far')) + ln(q.e2, q.w2, c('fore', 'limb far')) +
      ln(q.n, q.p, c('torso', 'limb torso')) +
      ln(q.p, q.k1, c('thigh', 'limb')) + ln(q.k1, q.f1, c('shin', 'limb')) +
      head +
      ln(q.n, q.e1, c('upper', 'limb')) + ln(q.e1, q.w1, c('fore', 'limb')) +
      front;
  }

  /* Pose en el instante "pos" (0..nº de fases): segmento entero + fracción con suavizado */
  function poseAt(pattern, pos) {
    const fr = pattern.frames, n = fr.length;
    const i = ((Math.floor(pos) % n) + n) % n, f = pos - Math.floor(pos);
    const t = (1 - Math.cos(f * Math.PI)) / 2;
    const A = fr[i], B = fr[(i + 1) % n], q = {};
    for (const k in A) q[k] = lerp(A[k], B[k] || A[k], t);
    return { q, phase: i };
  }

  /* Monta una animación en el elemento. Devuelve una función para pararla.
     opts.controls: añade reproducir/pausa, velocidad y la fase actual.
     opts.muscle: colorea en el muñeco la parte que trabaja. */
  function animate(el, patternKey, opts = {}) {
    const pattern = PATTERNS[patternKey] || PATTERNS.squat;
    const hl = HL[opts.muscle] || [];
    const seg = pattern.seg || 1300;
    const nSeg = pattern.frames.length;
    el.innerHTML = '';
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 -12 200 210');
    svg.setAttribute('class', 'figure');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Animación del movimiento: ' + pattern.label);
    el.appendChild(svg);
    let ui = null;
    if (opts.controls) {
      ui = document.createElement('div');
      ui.className = 'anim-ui';
      ui.innerHTML = `<div class="anim-phase" aria-live="polite"></div>
        <div class="anim-bar"><button type="button" class="anim-btn" data-a="play" aria-label="Pausar">❚❚</button>
        <div class="anim-track">${pattern.phases.map(() => '<i><b></b></i>').join('')}</div>
        <button type="button" class="anim-btn speed" data-a="speed" aria-label="Velocidad">1×</button></div>`;
      el.appendChild(ui);
    }
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let playing = !reduce, speed = 1, pos = reduce ? 0.999 : 0, last = performance.now(), raf = null, stopped = false, lastPhase = -1;
    const draw = () => {
      const { q, phase } = poseAt(pattern, pos);
      svg.innerHTML = figureSVG(q, pattern, hl);
      if (ui) {
        if (phase !== lastPhase) { ui.querySelector('.anim-phase').textContent = `${phase + 1}. ${pattern.phases[phase] || ''}`; lastPhase = phase; }
        ui.querySelectorAll('.anim-track b').forEach((b, i) => { b.style.width = (i < phase ? 100 : i === phase ? (pos - Math.floor(pos)) * 100 : 0) + '%'; });
      }
    };
    const frame = (now) => {
      if (stopped) return;
      if (!el.isConnected) { stopped = true; return; }
      const dt = Math.max(0, Math.min(100, now - last)); last = now;
      if (playing) pos = (pos + dt * speed / seg) % nSeg;
      draw();
      raf = requestAnimationFrame(frame);
    };
    if (ui) {
      ui.addEventListener('click', (e) => {
        const b = e.target.closest('[data-a]'); if (!b) return;
        if (b.dataset.a === 'play') { playing = !playing; b.textContent = playing ? '❚❚' : '▶'; b.setAttribute('aria-label', playing ? 'Pausar' : 'Reproducir'); }
        else { speed = speed === 1 ? 0.5 : speed === 0.5 ? 0.25 : 1; b.textContent = (speed === 1 ? '1' : speed === 0.5 ? '½' : '¼') + '×'; }
      });
      if (!playing) ui.querySelector('[data-a="play"]').textContent = '▶';
    }
    draw();
    raf = requestAnimationFrame(frame);
    return () => { stopped = true; if (raf) cancelAnimationFrame(raf); };
  }

  /* Miniatura estática (cerca de la posición final) */
  function thumb(patternKey) {
    const pattern = PATTERNS[patternKey] || PATTERNS.squat;
    const { q } = poseAt(pattern, 0.62);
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

  /* Fotograma fijo en la posición pos (0 = primera pose, 1 = segunda…) */
  function still(patternKey, pos = 0, muscle) {
    const pattern = PATTERNS[patternKey] || PATTERNS.squat;
    const { q } = poseAt(pattern, pos);
    return `<svg class="figure" viewBox="0 -12 200 210" aria-hidden="true">${figureSVG(q, pattern, HL[muscle] || [])}</svg>`;
  }

  return { animate, thumb, still, bodyMap, PATTERNS };
})();
