/* =========================================================
   Datos base: grupos musculares, tipos de registro,
   biblioteca de ejercicios y rutinas iniciales.
   Las rutinas iniciales salen de tus documentos
   "CONTRASTES NOVIEMBRE", "Plan de Resistencia"
   y "Pre-Temporada 2027".
   ========================================================= */

const MUSCLES = {
  pecho: 'Pecho',
  espalda: 'Espalda (dorsales)',
  trapecio: 'Trapecio',
  hombros: 'Hombros',
  biceps: 'Bíceps',
  triceps: 'Tríceps',
  antebrazo: 'Antebrazo',
  abdomen: 'Abdomen',
  oblicuos: 'Oblicuos',
  lumbar: 'Lumbar',
  gluteos: 'Glúteos',
  cuadriceps: 'Cuádriceps',
  isquios: 'Isquiotibiales',
  gemelos: 'Gemelos',
  aductores: 'Aductores',
  cuello: 'Cuello',
  cardio: 'Cardio / acondicionamiento'
};

/* Qué se apunta en cada serie según el tipo de ejercicio */
const TYPES = {
  weight:     { label: 'Peso y repeticiones',        fields: [{ k: 'kg', l: 'kg' }, { k: 'reps', l: 'Reps' }] },
  bodyweight: { label: 'Peso corporal (+ lastre)',   fields: [{ k: 'kg', l: '+kg' }, { k: 'reps', l: 'Reps' }] },
  reps:       { label: 'Solo repeticiones',          fields: [{ k: 'reps', l: 'Reps' }] },
  time:       { label: 'Tiempo',                     fields: [{ k: 'seg', l: 'Seg' }] },
  bike:       { label: 'Intervalo (tiempo y vatios)', fields: [{ k: 'seg', l: 'Seg' }, { k: 'w', l: 'Vatios' }] },
  carry:      { label: 'Peso y pasos',               fields: [{ k: 'kg', l: 'kg' }, { k: 'pasos', l: 'Pasos' }] }
};

const EQUIPMENT = ['Barra', 'Mancuerna', 'Kettlebell', 'Polea', 'Máquina', 'Peso corporal', 'Banda elástica', 'Balón medicinal', 'Saco', 'AirBike', 'Otro'];

const BUILTIN_EXERCISES = [
  {
    id: 'sentadilla-profunda', name: 'Sentadilla profunda', muscle: 'cuadriceps', secondary: ['gluteos', 'aductores', 'lumbar'],
    type: 'weight', equipment: 'Barra', pattern: 'squat',
    desc: 'Ejercicio básico de fuerza para todo el tren inferior. La barra apoyada sobre los trapecios y bajada controlada por debajo del paralelo.',
    steps: ['Barra sobre los trapecios, pies a la anchura de los hombros y puntas ligeramente abiertas.', 'Coge aire, aprieta el abdomen y baja llevando la cadera atrás y abajo.', 'Baja por debajo del paralelo manteniendo la espalda neutra y las rodillas en línea con los pies.', 'Sube empujando el suelo con todo el pie y expulsa el aire al final.'],
    tips: 'Si te falta movilidad de tobillo, calza los talones con un disco pequeño.'
  },
  {
    id: 'jump-squat', name: 'Jump squat (salto vertical)', muscle: 'cuadriceps', secondary: ['gluteos', 'gemelos'],
    type: 'bodyweight', equipment: 'Peso corporal', pattern: 'jump',
    desc: 'Salto vertical desde media sentadilla. Trabajo de potencia para enlazar con la sentadilla pesada.',
    steps: ['Pies a la anchura de la cadera, baja a media sentadilla balanceando los brazos atrás.', 'Extiende cadera, rodillas y tobillos lo más rápido posible.', 'Aterriza suave, con las rodillas flexionadas, y reajusta antes del siguiente salto.'],
    tips: 'Cada repetición a máxima velocidad. Si una repetición sale lenta, para la serie.'
  },
  {
    id: 'split-squat-jump', name: 'Split squat jump', muscle: 'cuadriceps', secondary: ['gluteos', 'gemelos'],
    type: 'bodyweight', equipment: 'Peso corporal', pattern: 'splitjump',
    desc: 'Zancada con salto. Potencia unilateral y estabilidad de cadera.',
    steps: ['Colócate en posición de zancada con el tronco recto.', 'Baja un poco y salta explosivamente hacia arriba.', 'Aterriza en la misma posición de zancada (o alternando piernas) y amortigua.'],
    tips: 'Mantén la rodilla delantera alineada con el pie al aterrizar.'
  },
  {
    id: 'dominada-pesada', name: 'Dominada lastrada', muscle: 'espalda', secondary: ['biceps', 'antebrazo', 'trapecio'],
    type: 'bodyweight', equipment: 'Peso corporal', pattern: 'pullup',
    desc: 'Dominada con lastre para trabajar fuerza máxima de tracción vertical.',
    steps: ['Agarre prono algo más ancho que los hombros, cuerpo colgado y escápulas activas.', 'Tira llevando los codos hacia las costillas hasta pasar la barbilla por encima de la barra.', 'Baja controlado hasta la extensión completa de los brazos.'],
    tips: 'Si aún no haces dominadas estrictas, usa una goma de asistencia (apunta el lastre en negativo).'
  },
  {
    id: 'dominada-explosiva', name: 'Dominada explosiva', muscle: 'espalda', secondary: ['biceps', 'antebrazo'],
    type: 'bodyweight', equipment: 'Peso corporal', pattern: 'pullup',
    desc: 'Dominada a máxima velocidad de subida. Parte explosiva del contraste de tracción.',
    steps: ['Cuelga de la barra con los brazos extendidos.', 'Tira lo más rápido posible intentando llevar el pecho a la barra.', 'Baja controlado y vuelve a empezar desde parado.'],
    tips: 'Prioriza la velocidad, no el número de repeticiones.'
  },
  {
    id: 'peso-muerto', name: 'Peso muerto convencional', muscle: 'isquios', secondary: ['gluteos', 'lumbar', 'trapecio', 'antebrazo'],
    type: 'weight', equipment: 'Barra', pattern: 'hinge',
    desc: 'Levantamiento de la barra desde el suelo con bisagra de cadera. Fuerza de toda la cadena posterior.',
    steps: ['Pies bajo la barra a la anchura de la cadera, barra pegada a las espinillas.', 'Agarra la barra, pecho arriba, espalda neutra y hombros ligeramente por delante de la barra.', 'Empuja el suelo y extiende cadera y rodillas a la vez con la barra rozando las piernas.', 'Bloquea arriba apretando glúteos y baja controlado.'],
    tips: 'La barra siempre pegada al cuerpo. No redondees la zona lumbar.'
  },
  {
    id: 'kb-swing', name: 'Kettlebell swing', muscle: 'gluteos', secondary: ['isquios', 'lumbar', 'hombros'],
    type: 'weight', equipment: 'Kettlebell', pattern: 'swing',
    desc: 'Balanceo explosivo de kettlebell impulsado por la cadera.',
    steps: ['Pies algo más anchos que la cadera, kettlebell delante de ti.', 'Lleva la kettlebell entre las piernas con una bisagra de cadera.', 'Extiende la cadera de forma explosiva para proyectarla hasta la altura del pecho.', 'Deja que caiga y encadena la siguiente repetición.'],
    tips: 'Los brazos solo guían: la fuerza sale de la cadera.'
  },
  {
    id: 'pallof', name: 'Press Pallof en polea', muscle: 'oblicuos', secondary: ['abdomen'],
    type: 'weight', equipment: 'Polea', pattern: 'pallof',
    desc: 'Ejercicio antirrotación para el core: resistes la tracción lateral de la polea.',
    steps: ['De lado a la polea, agarre a la altura del pecho.', 'Aprieta el abdomen y extiende los brazos hacia delante sin dejar que el tronco gire.', 'Aguanta un segundo y vuelve al pecho controlado. Repite por el otro lado.'],
    tips: 'Usa un peso exigente que te deje unas 3 repeticiones en recámara.'
  },
  {
    id: 'face-pull', name: 'Face pull en polea', muscle: 'hombros', secondary: ['trapecio'],
    type: 'weight', equipment: 'Polea', pattern: 'facepull',
    desc: 'Tracción hacia la cara con cuerda. Deltoides posterior y salud del hombro.',
    steps: ['Polea a la altura de la cara, agarre con cuerda.', 'Tira hacia la frente separando las manos y llevando los codos altos y hacia atrás.', 'Aprieta las escápulas un segundo y vuelve controlado.'],
    tips: 'Sin balanceo del tronco; peso moderado.'
  },
  {
    id: 'cuello-banda', name: 'Cuello con banda', muscle: 'cuello', secondary: ['trapecio'],
    type: 'reps', equipment: 'Banda elástica', pattern: 'neck',
    desc: 'Fortalecimiento del cuello con banda elástica en flexión y extensión.',
    steps: ['Coloca la goma en la cabeza, anclada detrás (o delante) de ti.', 'Lleva la cabeza contra la resistencia de la banda en un movimiento lento.', 'Vuelve controlando: la cabeza no "rebota", el cuello vence la tensión en todo el recorrido.'],
    tips: 'Haz las series con la goma desde atrás y desde delante.'
  },
  {
    id: 'rotacion-polea', name: 'Rotación de tronco en polea', muscle: 'oblicuos', secondary: ['abdomen', 'hombros'],
    type: 'weight', equipment: 'Polea', pattern: 'rotation',
    desc: 'Rotación de tronco contra la resistencia de la polea. Potencia rotacional, útil para el golpeo.',
    steps: ['De lado a la polea, brazos extendidos agarrando el maneral a la altura del pecho.', 'Gira el tronco alejándote de la polea, pivotando el pie trasero.', 'Vuelve controlado sin perder la postura.'],
    tips: 'El giro nace de la cadera y el tronco, no de los brazos.'
  },
  {
    id: 'spiderman-crawl', name: 'Spiderman crawl con flexión', muscle: 'abdomen', secondary: ['pecho', 'hombros', 'aductores'],
    type: 'time', equipment: 'Peso corporal', pattern: 'crawl',
    desc: 'Desplazamiento en cuadrupedia baja llevando la rodilla al codo, con una flexión entre pasos.',
    steps: ['Empieza en posición de plancha alta.', 'Avanza una mano y lleva la rodilla del mismo lado hacia el codo.', 'Haz una flexión y repite con el otro lado.'],
    tips: 'Buscas activación, no fatiga. 20-30 segundos por serie.'
  },
  {
    id: 'granjero', name: 'Paseo del granjero a una mano', muscle: 'oblicuos', secondary: ['antebrazo', 'trapecio', 'abdomen'],
    type: 'carry', equipment: 'Kettlebell', pattern: 'carry',
    desc: 'Caminar con una kettlebell en una mano resistiendo la inclinación lateral.',
    steps: ['Coge la kettlebell con una mano y colócate erguido.', 'Camina con el core en tensión sin inclinarte hacia el lado de la carga.', 'Sube la rodilla hasta la altura de la cadera en cada paso, sin prisa.'],
    tips: '25 pasos por lado. Controlado y buscando estabilidad.'
  },
  {
    id: 'hiperextensiones', name: 'Hiperextensiones', muscle: 'lumbar', secondary: ['gluteos', 'isquios'],
    type: 'bodyweight', equipment: 'Máquina', pattern: 'hyper',
    desc: 'Extensión de cadera y tronco en banco de hiperextensiones.',
    steps: ['Apoya la cadera en el cojín y los tobillos bajo el soporte.', 'Baja el tronco con la espalda neutra.', 'Sube hasta alinear el cuerpo y aguanta 1 segundo arriba.'],
    tips: 'No hiperextiendas la zona lumbar arriba; aprieta glúteos.'
  },
  {
    id: 'press-banca', name: 'Press banca', muscle: 'pecho', secondary: ['triceps', 'hombros'],
    type: 'weight', equipment: 'Barra', pattern: 'bench',
    desc: 'Empuje horizontal básico tumbado en banco plano.',
    steps: ['Túmbate con los ojos bajo la barra, escápulas juntas y pies firmes en el suelo.', 'Agarre algo más ancho que los hombros; saca la barra.', 'Baja controlado a la parte baja del pecho con los codos a unos 45°.', 'Empuja hasta extender los brazos sin despegar la espalda.'],
    tips: 'Trabaja sobre el 80% de tu 1RM (RIR 2-3).'
  },
  {
    id: 'directo-saco', name: 'Directo con potencia al saco', muscle: 'hombros', secondary: ['pecho', 'triceps', 'oblicuos'],
    type: 'reps', equipment: 'Saco', pattern: 'punch',
    desc: 'Golpe recto a máxima potencia. Parte explosiva del contraste de empuje.',
    steps: ['En guardia, a distancia de golpeo del saco.', 'Lanza el directo girando cadera y pie trasero.', 'Vuelve a la guardia rápido y resetea antes del siguiente golpe.'],
    tips: '3 golpes por brazo, cada uno al 100% de potencia.'
  },
  {
    id: 'remo-unilateral', name: 'Remo unilateral con mancuerna', muscle: 'espalda', secondary: ['biceps', 'trapecio'],
    type: 'weight', equipment: 'Mancuerna', pattern: 'row',
    desc: 'Remo a una mano con apoyo en banco. Tracción horizontal.',
    steps: ['Apoya mano y rodilla en el banco, espalda paralela al suelo.', 'Tira de la mancuerna llevando el codo hacia la cadera.', 'Baja controlado hasta estirar el brazo.'],
    tips: 'No gires el tronco para subir más peso.'
  },
  {
    id: 'lanzamiento-balon', name: 'Lanzamiento de balón medicinal hacia atrás', muscle: 'gluteos', secondary: ['isquios', 'lumbar', 'hombros'],
    type: 'weight', equipment: 'Balón medicinal', pattern: 'throwback',
    desc: 'Lanzamiento explosivo por encima de la cabeza hacia atrás. Potencia de extensión de cadera.',
    steps: ['Balón entre las piernas, en media sentadilla.', 'Extiende cadera y piernas de forma explosiva.', 'Lanza el balón por encima de la cabeza hacia atrás lo más lejos posible.'],
    tips: 'Asegúrate de tener espacio libre detrás.'
  },
  {
    id: 'press-militar-caballero', name: 'Press militar en caballero', muscle: 'hombros', secondary: ['triceps', 'abdomen'],
    type: 'weight', equipment: 'Mancuerna', pattern: 'kneelpress',
    desc: 'Press vertical a una mano en posición de rodilla al suelo. Fuerza de hombro con estabilidad de core.',
    steps: ['Rodilla al suelo, la otra pierna adelantada a 90°.', 'Mancuerna a la altura del hombro del lado de la rodilla apoyada.', 'Empuja hacia arriba sin inclinar el tronco y baja controlado.'],
    tips: 'Aprieta el glúteo de la pierna apoyada para estabilizar.'
  },
  {
    id: 'antebrazo-supinacion', name: 'Antebrazo en supinación (polea baja)', muscle: 'antebrazo', secondary: [],
    type: 'weight', equipment: 'Polea', pattern: 'wrist',
    desc: 'Flexión de muñeca con las palmas hacia arriba. Flexores del antebrazo.',
    steps: ['Polea baja, codos pegados al cuerpo y palmas hacia arriba.', 'Aísla el movimiento: solo se mueve la muñeca.', 'Sube y baja controlado en todo el recorrido.'],
    tips: '2×20 por lado.'
  },
  {
    id: 'antebrazo-pronacion', name: 'Antebrazo en pronación (polea alta)', muscle: 'antebrazo', secondary: [],
    type: 'weight', equipment: 'Polea', pattern: 'wrist',
    desc: 'Extensión de muñeca con las palmas hacia abajo. Extensores del antebrazo.',
    steps: ['Polea alta, codos pegados al cuerpo y palmas hacia abajo.', 'Mueve solo la muñeca contra la resistencia.', 'Controla la vuelta sin soltar la tensión.'],
    tips: '2×20 por lado.'
  },
  {
    id: 'airbike-sprint', name: 'Sprint en AirBike', muscle: 'cardio', secondary: ['cuadriceps', 'gluteos', 'hombros'],
    type: 'bike', equipment: 'AirBike', pattern: 'bike',
    desc: 'Sprints cortos a máxima intensidad (RPE 10) para potencia anaeróbica.',
    steps: ['Pedalea suave para calentar.', 'En cada sprint, empuja y tira con brazos y piernas a tope desde el primer segundo.', 'En el descanso, pedaleo muy suave.'],
    tips: 'Vigila que los vatios no bajen en exceso entre sprints.'
  },
  {
    id: 'airbike-asalto', name: 'Asalto en AirBike (potencia aeróbica)', muscle: 'cardio', secondary: ['cuadriceps', 'hombros'],
    type: 'bike', equipment: 'AirBike', pattern: 'bike',
    desc: 'Asaltos de 3 minutos alternando aceleraciones y pedaleo suave.',
    steps: ['Dentro de cada asalto: 20" de aceleración (RPE 8-9).', 'Seguido de 40" de pedaleo suave (RPE 3-4).', 'Repite hasta completar los 3 minutos y descansa 45" entre asaltos.'],
    tips: 'Apunta los vatios medios de las aceleraciones.'
  },
  {
    id: 'saco-lactico', name: 'Golpeo continuo al saco', muscle: 'hombros', secondary: ['triceps', 'antebrazo', 'cardio'],
    type: 'time', equipment: 'Saco', pattern: 'punch',
    desc: 'Golpes rectos alternos y continuos para resistencia láctica de brazos y hombros.',
    steps: ['Golpes rectos alternos y continuos.', 'Extensión completa sin bloquear los codos.', 'Ritmo elevado y constante; prioriza frecuencia sobre potencia.', 'Mantén la técnica bajo fatiga.'],
    tips: 'Intensidad 8-9/10. Mismo ritmo en todas las series.'
  },
  // ---- Ejercicios de gimnasio habituales ----
  {
    id: 'press-inclinado', name: 'Press inclinado con mancuernas', muscle: 'pecho', secondary: ['hombros', 'triceps'],
    type: 'weight', equipment: 'Mancuerna', pattern: 'bench',
    desc: 'Empuje en banco inclinado (30-45°) con énfasis en la parte alta del pecho.',
    steps: ['Banco a 30-45°, mancuernas a la altura del pecho.', 'Empuja hacia arriba juntando ligeramente las mancuernas.', 'Baja controlado hasta notar el estiramiento del pecho.'],
    tips: 'Escápulas retraídas durante todo el movimiento.'
  },
  {
    id: 'flexiones', name: 'Flexiones', muscle: 'pecho', secondary: ['triceps', 'hombros', 'abdomen'],
    type: 'reps', equipment: 'Peso corporal', pattern: 'pushup',
    desc: 'Empuje horizontal con el propio peso corporal.',
    steps: ['Manos algo más anchas que los hombros, cuerpo en línea recta.', 'Baja el pecho casi hasta el suelo con los codos a 45°.', 'Empuja hasta extender los brazos.'],
    tips: 'No dejes caer la cadera.'
  },
  {
    id: 'remo-barra', name: 'Remo con barra', muscle: 'espalda', secondary: ['biceps', 'trapecio', 'lumbar'],
    type: 'weight', equipment: 'Barra', pattern: 'row',
    desc: 'Remo inclinado con barra para el grosor de la espalda.',
    steps: ['Inclina el tronco unos 45° con la espalda neutra.', 'Tira de la barra hacia el ombligo.', 'Baja controlado.'],
    tips: 'Evita dar tirones con la zona lumbar.'
  },
  {
    id: 'jalon-pecho', name: 'Jalón al pecho', muscle: 'espalda', secondary: ['biceps'],
    type: 'weight', equipment: 'Polea', pattern: 'pullup',
    desc: 'Tracción vertical en polea alta. Alternativa o complemento a las dominadas.',
    steps: ['Siéntate con los muslos bajo los rodillos y agarre ancho.', 'Tira de la barra hacia la parte alta del pecho.', 'Sube controlado hasta estirar los brazos.'],
    tips: 'Saca pecho y lleva los codos hacia abajo y atrás.'
  },
  {
    id: 'press-militar', name: 'Press militar con barra', muscle: 'hombros', secondary: ['triceps', 'trapecio'],
    type: 'weight', equipment: 'Barra', pattern: 'ohp',
    desc: 'Empuje vertical de pie con barra.',
    steps: ['Barra a la altura de las clavículas, glúteos y abdomen apretados.', 'Empuja la barra por encima de la cabeza apartando la cara.', 'Bloquea arriba y baja controlado.'],
    tips: 'No arquees la zona lumbar.'
  },
  {
    id: 'curl-biceps', name: 'Curl de bíceps con mancuernas', muscle: 'biceps', secondary: ['antebrazo'],
    type: 'weight', equipment: 'Mancuerna', pattern: 'curl',
    desc: 'Flexión de codo para el bíceps.',
    steps: ['De pie, mancuernas a los lados con palmas al frente.', 'Flexiona los codos sin moverlos de su sitio.', 'Baja despacio.'],
    tips: 'Sin balanceo del cuerpo.'
  },
  {
    id: 'triceps-polea', name: 'Extensión de tríceps en polea', muscle: 'triceps', secondary: [],
    type: 'weight', equipment: 'Polea', pattern: 'pushdown',
    desc: 'Extensión de codo en polea alta.',
    steps: ['Codos pegados al cuerpo, agarre a la altura del pecho.', 'Extiende los codos hasta abajo.', 'Sube controlado sin separar los codos.'],
    tips: 'Solo se mueve el antebrazo.'
  },
  {
    id: 'hip-thrust', name: 'Hip thrust', muscle: 'gluteos', secondary: ['isquios'],
    type: 'weight', equipment: 'Barra', pattern: 'hipthrust',
    desc: 'Extensión de cadera con la espalda apoyada en un banco.',
    steps: ['Espalda alta en el banco y barra sobre la cadera.', 'Empuja con los talones elevando la cadera.', 'Aprieta glúteos arriba y baja controlado.'],
    tips: 'Barbilla hacia el pecho para no arquear la espalda.'
  },
  {
    id: 'zancadas', name: 'Zancadas con mancuernas', muscle: 'cuadriceps', secondary: ['gluteos', 'aductores'],
    type: 'weight', equipment: 'Mancuerna', pattern: 'lunge',
    desc: 'Paso adelante bajando la rodilla trasera hacia el suelo.',
    steps: ['De pie con una mancuerna en cada mano.', 'Da un paso largo y baja hasta que la rodilla trasera casi toque el suelo.', 'Empuja con la pierna delantera para volver.'],
    tips: 'Tronco erguido y rodilla delantera alineada con el pie.'
  },
  {
    id: 'peso-muerto-rumano', name: 'Peso muerto rumano', muscle: 'isquios', secondary: ['gluteos', 'lumbar'],
    type: 'weight', equipment: 'Barra', pattern: 'hinge',
    desc: 'Bisagra de cadera con rodillas casi extendidas. Énfasis en isquiotibiales.',
    steps: ['De pie con la barra, rodillas ligeramente flexionadas.', 'Lleva la cadera atrás bajando la barra pegada a las piernas.', 'Sube apretando glúteos cuando notes el estiramiento.'],
    tips: 'Espalda neutra en todo momento.'
  },
  {
    id: 'plancha', name: 'Plancha', muscle: 'abdomen', secondary: ['oblicuos', 'hombros'],
    type: 'time', equipment: 'Peso corporal', pattern: 'plank',
    desc: 'Isométrico de core apoyado en antebrazos.',
    steps: ['Antebrazos en el suelo, codos bajo los hombros.', 'Cuerpo en línea recta de cabeza a talones.', 'Aprieta abdomen y glúteos y aguanta.'],
    tips: 'Respira de forma continua.'
  },
  {
    id: 'gemelos', name: 'Elevación de gemelos', muscle: 'gemelos', secondary: [],
    type: 'weight', equipment: 'Máquina', pattern: 'calf',
    desc: 'Extensión de tobillo para los gemelos.',
    steps: ['Puntas de los pies sobre un escalón.', 'Sube lo más alto posible.', 'Baja despacio hasta estirar.'],
    tips: 'Pausa de 1 segundo arriba.'
  },
  // ---- Pre-temporada 2027 ----
  {
    id: 'monster-walk', name: 'Monster walk con banda', muscle: 'gluteos', secondary: ['aductores', 'cuadriceps'],
    type: 'time', equipment: 'Banda elástica', pattern: 'monsterwalk',
    desc: 'Desplazamiento lateral con una banda elástica entre las piernas. Activa el glúteo medio y estabiliza la cadera antes de la fuerza.',
    steps: ['Coloca la banda por encima de las rodillas (o en los tobillos) y baja a un cuarto de sentadilla.', 'Da pasos laterales separando al máximo la banda, sin juntar los pies del todo.', 'Sigue caminando hasta sentir quemazón y activación completa del glúteo.', 'Descansa 2 minutos y haz la segunda serie.'],
    tips: 'Tronco erguido y rodillas empujando hacia fuera en todo momento.',
    mistakes: ['Dejar que las rodillas se vayan hacia dentro.', 'Balancear el tronco de lado a lado.', 'Juntar los pies y perder la tensión de la banda.']
  },
  {
    id: 'abduccion-polea', name: 'Abducción de cadera en polea', muscle: 'gluteos', secondary: [],
    type: 'weight', equipment: 'Polea', pattern: 'cableabduct',
    desc: 'De pie con tobillera en la polea baja, separar la pierna hacia fuera. Glúteo medio y estabilidad de cadera.',
    steps: ['Tobillera en la pierna más alejada de la polea y agárrate a la máquina.', 'Separa la pierna hacia fuera sin inclinar el tronco.', 'Vuelve despacio sin dejar que el peso choque.'],
    tips: 'Busca control en todo el recorrido: elige un peso que te permita hacer todas las repeticiones sin compensar.',
    mistakes: ['Inclinar el tronco hacia el lado contrario.', 'Girar la punta del pie hacia arriba.', 'Volver de golpe.']
  },
  {
    id: 'aduccion-polea', name: 'Aducción de cadera en polea', muscle: 'aductores', secondary: [],
    type: 'weight', equipment: 'Polea', pattern: 'cableadduct',
    desc: 'De pie con tobillera en la polea baja, llevar la pierna hacia dentro cruzando por delante de la de apoyo.',
    steps: ['Tobillera en la pierna más cercana a la polea, de lado a la máquina.', 'Lleva la pierna hacia dentro hasta cruzar por delante de la de apoyo.', 'Vuelve controlado hasta notar estiramiento.'],
    tips: 'Pierna casi recta y cadera estable.',
    mistakes: ['Rotar la cadera para ganar recorrido.', 'Usar impulso.', 'Dejar que el peso tire de la pierna en la vuelta.']
  },
  {
    id: 'woodchopper-ascendente', name: 'Woodchopper ascendente en polea', muscle: 'oblicuos', secondary: ['abdomen', 'hombros', 'gluteos'],
    type: 'weight', equipment: 'Polea', pattern: 'woodchopup',
    desc: 'Tracción diagonal de abajo arriba desde la polea baja, girando cadera y tronco de forma coordinada.',
    steps: ['Colócate de lado a la polea baja y sujeta el agarre con ambas manos.', 'Llévalo en diagonal desde la cadera hasta la altura del hombro contrario, girando cadera y tronco a la vez.', 'Mantén los brazos ligeramente flexionados.', 'Vuelve lentamente a la posición inicial.'],
    tips: 'El giro nace de la cadera; los brazos solo transmiten la fuerza.',
    mistakes: ['Tirar solo con los brazos.', 'Redondear la espalda al bajar.', 'Volver de golpe sin controlar.']
  },
  {
    id: 'split-squat', name: 'Split squat', muscle: 'cuadriceps', secondary: ['gluteos', 'aductores'],
    type: 'weight', equipment: 'Mancuerna', pattern: 'splitsquat',
    desc: 'Sentadilla en posición de zancada fija, sin dar pasos. Fuerza unilateral y estabilidad de cadera y rodilla.',
    steps: ['Colócate en posición de zancada con los pies separados a la anchura de la cadera.', 'Baja recto hasta que la rodilla trasera casi toque el suelo.', 'Sube empujando con la pierna delantera y repite sin mover los pies.', 'Completa las repeticiones y cambia de pierna.'],
    tips: 'Puedes hacerlo sin carga o con una mancuerna en cada mano. Apunta los kg totales.',
    mistakes: ['Dejar que la rodilla delantera se vaya hacia dentro.', 'Inclinar el tronco hacia delante.', 'Rebotar con la rodilla en el suelo.']
  }
];

/* Rutinas iniciales (sacadas de tus documentos) */
const SEED_ROUTINES = [
  {
    id: 'pretemp-a', name: 'Día A · Pre-temporada 2027 (tren inferior)', tag: 'Pre-temporada',
    notes: 'Tren inferior, cadera y cadena posterior. Objetivo diciembre-enero: más fuerza absoluta y tendones y articulaciones más fuertes sin ganar peso innecesario, para llegar a febrero con una base sobre la que desarrollar potencia. Empieza con movilidad EBK. Fuerza pesada: ~80% del 1RM (RIR 2-3: deja 2-3 repeticiones en la recámara) y descansa 2-3 min entre series. Si tu mejor repetición en press banca es de 100 kg, trabajas con 80 kg. Fuerza estructural: elige un peso que te permita hacer todas las repeticiones con control absoluto de la postura y la estabilidad.',
    items: [
      { exerciseId: 'monster-walk', section: 'Calentamiento', sets: 2, target: 'Hasta quemazón', rest: 120, note: 'Extiende al máximo la goma entre las piernas hasta sentir activación completa. Descansa 2 min y haz la segunda serie.' },
      { exerciseId: 'granjero', section: 'Calentamiento', sets: 2, target: '30 pasos', rest: 45, note: 'Kettlebell en una mano y elevación de rodilla en cada paso, 1 s arriba. Equilíbrate con el core. Una serie con cada mano.' },
      { exerciseId: 'sentadilla-profunda', section: 'Fuerza pesada', sets: 4, target: '6', rest: 150, note: 'Calza los talones con un disco. Pies firmes, abdomen activo y rodillas alineadas con los pies.' },
      { exerciseId: 'peso-muerto', section: 'Fuerza pesada', sets: 4, target: '6', rest: 150, note: 'Barra desde el suelo, columna neutra y barra pegada al cuerpo todo el recorrido.' },
      { exerciseId: 'hip-thrust', section: 'Fuerza pesada', sets: 3, target: '8', rest: 150, note: 'Empuja con los pies y contrae glúteos sin hiperextender la zona lumbar. Descenso controlado.' },
      { exerciseId: 'abduccion-polea', section: 'Fuerza estructural', sets: 2, target: '10', rest: 60 },
      { exerciseId: 'aduccion-polea', section: 'Fuerza estructural', sets: 2, target: '10', rest: 60 },
      { exerciseId: 'pallof', section: 'Fuerza estructural', sets: 2, target: '8', rest: 60 }
    ]
  },
  {
    id: 'pretemp-b', name: 'Día B · Pre-temporada 2027 (tronco, empuje y tracción)', tag: 'Pre-temporada',
    notes: 'Tronco, empuje y tracción. Objetivo diciembre-enero: más fuerza absoluta y estabilidad de tronco, hombros y cadera. Empieza con movilidad EBK. Fuerza pesada: ~80% del 1RM (RIR 2-3: deja 2-3 repeticiones en la recámara) y descansa 2-3 min entre series. Si tu mejor repetición en press banca es de 100 kg, trabajas con 80 kg. Fuerza estructural: elige un peso que te permita hacer todas las repeticiones con control absoluto de la postura y la estabilidad.',
    items: [
      { exerciseId: 'spiderman-crawl', section: 'Calentamiento', sets: 3, target: '20-30 s', rest: 30, note: 'Avanzando con flexión. Buscas activación, no fatiga.' },
      { exerciseId: 'hiperextensiones', section: 'Calentamiento', sets: 2, target: '10', rest: 60, note: '1 s de pausa arriba.' },
      { exerciseId: 'press-banca', section: 'Fuerza pesada', sets: 4, target: '6', rest: 150 },
      { exerciseId: 'dominada-pesada', section: 'Fuerza pesada', sets: 4, target: '6', rest: 150, note: 'Estrictas: cabeza por encima de la barra al subir y brazos estirados al bajar. Si no completas las series, usa goma; si ya las completas, añade lastre.' },
      { exerciseId: 'woodchopper-ascendente', section: 'Fuerza pesada', sets: 3, target: '8', rest: 150, note: 'De la cadera al hombro contrario girando cadera y tronco a la vez. Vuelta lenta.' },
      { exerciseId: 'face-pull', section: 'Fuerza estructural', sets: 2, target: '10', rest: 60 },
      { exerciseId: 'split-squat', section: 'Fuerza estructural', sets: 2, target: '6/lado', rest: 60 },
      { exerciseId: 'antebrazo-supinacion', section: 'Fuerza estructural', sets: 2, target: '20', rest: 60, note: 'Aísla la muñeca: codos pegados al cuerpo y palmas hacia arriba.' },
      { exerciseId: 'antebrazo-pronacion', section: 'Fuerza estructural', sets: 2, target: '20', rest: 60 }
    ]
  },
  {
    id: 'dia-a', name: 'Noviembre · Día A (contrastes)', tag: 'Fuerza',
    notes: 'Empieza con movilidad EBK. Fuerza principal: ~80% del 1RM (RIR 2-3), descansa 2-3 min entre contrastes. Parte explosiva sin carga o con una carga que no frene la velocidad.',
    items: [
      { exerciseId: 'pallof', section: 'Calentamiento + explosividad', sets: 2, target: '10/lado', rest: 60, note: 'Peso exigente dejando 3 reps en recámara.' },
      { exerciseId: 'split-squat-jump', section: 'Calentamiento + explosividad', sets: 2, target: '8/lado', rest: 60 },
      { exerciseId: 'sentadilla-profunda', section: 'Fuerza principal por contrastes', pair: 'c1', sets: 3, target: '4', rest: 30, note: 'Calza los talones.' },
      { exerciseId: 'jump-squat', section: 'Fuerza principal por contrastes', pair: 'c1', sets: 3, target: '3', rest: 150, note: 'Explosivo, máxima velocidad.' },
      { exerciseId: 'dominada-pesada', section: 'Fuerza principal por contrastes', pair: 'c2', sets: 3, target: '4', rest: 30, note: 'Lastre si las dominas; goma si aún no son estrictas.' },
      { exerciseId: 'dominada-explosiva', section: 'Fuerza principal por contrastes', pair: 'c2', sets: 3, target: '3', rest: 150 },
      { exerciseId: 'peso-muerto', section: 'Fuerza principal por contrastes', pair: 'c3', sets: 3, target: '4', rest: 30 },
      { exerciseId: 'kb-swing', section: 'Fuerza principal por contrastes', pair: 'c3', sets: 3, target: '3', rest: 150, note: 'Explosivo.' },
      { exerciseId: 'face-pull', section: 'Trabajo complementario', sets: 2, target: '10', rest: 60 },
      { exerciseId: 'cuello-banda', section: 'Trabajo complementario', sets: 2, target: '15-20', rest: 45, note: 'Goma desde atrás y desde delante. Lento y controlado.' },
      { exerciseId: 'rotacion-polea', section: 'Trabajo complementario', sets: 2, target: '8-10', rest: 60 }
    ]
  },
  {
    id: 'dia-b', name: 'Noviembre · Día B (contrastes)', tag: 'Fuerza',
    notes: 'Empieza con movilidad EBK. Fuerza principal: ~80% del 1RM (RIR 2-3), 2-3 min entre contrastes. Fuerza estructural: control absoluto, terminando con 3-4 reps en reserva.',
    items: [
      { exerciseId: 'spiderman-crawl', section: 'Calentamiento', sets: 3, target: '20-30 s', rest: 30, note: 'Activación, no fatiga.' },
      { exerciseId: 'granjero', section: 'Calentamiento', sets: 2, target: '25 pasos', rest: 45, note: 'Una serie por lado. Rodilla a la altura de la cadera.' },
      { exerciseId: 'hiperextensiones', section: 'Calentamiento', sets: 3, target: '10', rest: 60, note: '1 s de pausa arriba.' },
      { exerciseId: 'press-banca', section: 'Fuerza principal por contrastes', pair: 'c1', sets: 4, target: '8', rest: 30 },
      { exerciseId: 'directo-saco', section: 'Fuerza principal por contrastes', pair: 'c1', sets: 3, target: '3/brazo', rest: 150 },
      { exerciseId: 'remo-unilateral', section: 'Fuerza principal por contrastes', pair: 'c2', sets: 3, target: '8/brazo', rest: 30 },
      { exerciseId: 'lanzamiento-balon', section: 'Fuerza principal por contrastes', pair: 'c2', sets: 3, target: '3', rest: 150 },
      { exerciseId: 'press-militar-caballero', section: 'Fuerza estructural', sets: 3, target: '10/lado', rest: 90 },
      { exerciseId: 'antebrazo-supinacion', section: 'Fuerza estructural', sets: 2, target: '20/lado', rest: 60 },
      { exerciseId: 'antebrazo-pronacion', section: 'Fuerza estructural', sets: 2, target: '20/lado', rest: 60 }
    ]
  },
  {
    id: 'dia-c', name: 'Día C · Sprints AirBike', tag: 'Resistencia',
    notes: 'Progresión de 4 semanas (RPE 10). S1: 6 × 20" / 1\'15". S2: 7 × 15" / 1\'. S3: 8 × 10" / 1\'. S4: 10 × 7" / 45". Pedaleo muy suave en los descansos. Ajusta las series y el descanso según la semana.',
    items: [
      { exerciseId: 'airbike-sprint', section: 'Sprints', sets: 6, target: '20 s', rest: 75, note: 'Que los vatios no caigan en exceso entre sprints.' }
    ]
  },
  {
    id: 'resistencia-a', name: 'Resistencia · Semana A (AirBike)', tag: 'Resistencia',
    notes: 'Accesorio a la técnica, mejor de lunes a miércoles, lejos del sparring del viernes y de la sesión de fuerza.',
    items: [
      { exerciseId: 'airbike-asalto', section: 'Potencia aeróbica', sets: 6, target: '3 min', rest: 45, note: '20" aceleración (RPE 8-9) + 40" suave (RPE 3-4).' }
    ]
  },
  {
    id: 'resistencia-b', name: 'Resistencia láctica · Semana B (Saco)', tag: 'Resistencia',
    notes: 'Intensidad 8-9/10. Objetivo: mismo ritmo de golpeo en todas las series.',
    items: [
      { exerciseId: 'saco-lactico', section: 'Bloque 1', sets: 6, target: '30 s', rest: 20, note: 'Al terminar el bloque: 3 min de descanso.' },
      { exerciseId: 'saco-lactico', section: 'Bloque 2', sets: 6, target: '30 s', rest: 20 }
    ]
  }
];
