/* =========================================================
   Catálogo ampliado de ejercicios de gimnasio.
   - EXTRA_INFO añade "errores comunes" a los ejercicios base.
   - GYM_EXERCISES son ejercicios estándar por grupo muscular.
   Se carga después de data.js y antes de store.js.
   ========================================================= */

EQUIPMENT.splice(EQUIPMENT.indexOf('Otro'), 0, 'Cajón', 'Comba', 'Cuerdas', 'Trineo', 'Rueda abdominal');

const EXTRA_INFO = {
  'sentadilla-profunda': ['Levantar los talones o dejar que las rodillas se vayan hacia dentro.', 'Redondear la zona lumbar al llegar abajo ("butt wink" exagerado).', 'Inclinar el tronco en exceso y convertirla en un "buenos días".'],
  'jump-squat': ['Aterrizar con las piernas rígidas o con las rodillas hacia dentro.', 'Seguir la serie cuando los saltos ya salen lentos.', 'Bajar demasiado y perder la reactividad.'],
  'split-squat-jump': ['Aterrizar con la rodilla delantera hacia dentro.', 'Golpear el suelo con la rodilla trasera.', 'Inclinar el tronco hacia delante en el salto.'],
  'dominada-pesada': ['Hacer medias repeticiones sin estirar los brazos abajo.', 'Balancearse o dar patadas para subir (kipping).', 'Subir encogiendo los hombros hacia las orejas.'],
  'dominada-explosiva': ['Encadenar repeticiones con rebote en lugar de empezar desde parado.', 'Perder la tensión del core y balancearse.', 'Bajar dejándose caer de golpe.'],
  'peso-muerto': ['Separar la barra de las piernas.', 'Redondear la espalda al arrancar desde el suelo.', 'Subir primero la cadera y tirar luego con la espalda.', 'Hiperextender la zona lumbar al bloquear arriba.'],
  'kb-swing': ['Hacer una sentadilla en lugar de una bisagra de cadera.', 'Subir la kettlebell con los hombros y los brazos.', 'Arquear la espalda arriba en lugar de apretar glúteos.'],
  'pallof': ['Dejar que el tronco gire hacia la polea.', 'Usar tan poco peso que no exista reto antirrotación.', 'Bloquear la respiración durante toda la serie.'],
  'face-pull': ['Tirar con los codos bajos (se convierte en un remo).', 'Balancear el tronco hacia atrás.', 'Usar demasiado peso y acortar el recorrido.'],
  'cuello-banda': ['Hacer movimientos rápidos o con rebote.', 'Compensar moviendo los hombros o el tronco.', 'Usar demasiada tensión al principio.'],
  'rotacion-polea': ['Girar solo con los brazos sin rotar la cadera.', 'Doblar los codos y acortar la palanca.', 'Perder el control en la vuelta.'],
  'spiderman-crawl': ['Dejar caer la cadera durante el desplazamiento.', 'Hacerlo rápido y sin rango de movimiento.', 'No acercar la rodilla al codo.'],
  'granjero': ['Inclinarse hacia el lado de la carga.', 'Dar pasos cortos y rápidos sin controlar.', 'Encoger el hombro de la mano que lleva el peso.'],
  'hiperextensiones': ['Subir más allá de la línea del cuerpo y arquear la zona lumbar.', 'Hacerlo con impulso.', 'Redondear la espalda al bajar con carga.'],
  'press-banca': ['Despegar los glúteos del banco.', 'Abrir los codos a 90° (más estrés en el hombro).', 'Rebotar la barra en el pecho.', 'Perder la retracción de las escápulas.'],
  'directo-saco': ['Golpear solo con el brazo sin girar cadera y pie.', 'Bajar la otra mano y perder la guardia.', 'Golpear con la muñeca doblada.'],
  'remo-unilateral': ['Rotar el tronco para subir más peso.', 'Tirar con el bíceps en lugar de con la espalda.', 'Redondear la espalda.'],
  'lanzamiento-balon': ['Lanzar con los brazos sin extender la cadera.', 'No tener espacio libre detrás.', 'Redondear la espalda al recoger el balón.'],
  'press-militar-caballero': ['Inclinar el tronco hacia el lado contrario.', 'Arquear la zona lumbar.', 'No apretar el glúteo de la pierna apoyada.'],
  'antebrazo-supinacion': ['Mover los codos o el hombro.', 'Recorrido corto.', 'Usar impulso.'],
  'antebrazo-pronacion': ['Mover los codos o el hombro.', 'Recorrido corto.', 'Usar demasiado peso y perder el control.'],
  'airbike-sprint': ['Empezar el sprint a medio gas.', 'Descansos activos demasiado intensos.', 'Usar solo las piernas y olvidar los brazos.'],
  'airbike-asalto': ['Hacer las aceleraciones al 100% (es RPE 8-9).', 'No bajar de verdad el ritmo en la parte suave.', 'Perder la postura con la fatiga.'],
  'saco-lactico': ['Bajar la guardia con el cansancio.', 'Bloquear los codos al extender.', 'Empezar demasiado rápido y no mantener el ritmo.'],
  'press-inclinado': ['Inclinar el banco demasiado (pasa a ser un press de hombro).', 'Chocar las mancuernas arriba y perder tensión.', 'Bajar sin control.'],
  'flexiones': ['Dejar caer la cadera o subirla en pico.', 'Abrir los codos a 90°.', 'Bajar solo medio recorrido.'],
  'remo-barra': ['Incorporar el tronco en cada repetición.', 'Dar tirones con la zona lumbar.', 'Tirar hacia el pecho en lugar de hacia el ombligo.'],
  'jalon-pecho': ['Tirar la barra detrás de la nuca.', 'Echarse muy atrás y usar el peso del cuerpo.', 'Subir los hombros arriba en cada repetición.'],
  'press-militar': ['Arquear la zona lumbar para empujar.', 'Llevar la barra por delante en lugar de por encima de la cabeza.', 'Usar las piernas (pasa a ser un push press).'],
  'curl-biceps': ['Balancear el cuerpo para subir el peso.', 'Adelantar los codos.', 'Bajar de golpe sin controlar.'],
  'triceps-polea': ['Separar los codos del cuerpo.', 'Inclinarse encima del peso.', 'Subir las manos por encima del pecho y perder tensión.'],
  'hip-thrust': ['Arquear la zona lumbar en vez de extender la cadera.', 'Empujar con la punta de los pies.', 'No llegar a la extensión completa.'],
  'zancadas': ['Dejar que la rodilla delantera se vaya hacia dentro.', 'Paso demasiado corto.', 'Inclinar el tronco hacia delante.'],
  'peso-muerto-rumano': ['Doblar mucho las rodillas (se convierte en peso muerto convencional).', 'Redondear la espalda para bajar más.', 'Separar la barra de las piernas.'],
  'plancha': ['Dejar caer la cadera.', 'Subir la cadera en pico.', 'Aguantar la respiración.'],
  'gemelos': ['Rebotar abajo.', 'Recorrido corto.', 'Doblar las rodillas para ayudarse.']
};
for (const ex of BUILTIN_EXERCISES) if (EXTRA_INFO[ex.id] && !ex.mistakes) ex.mistakes = EXTRA_INFO[ex.id];

const GYM_EXERCISES = [
  // ===================== PECHO =====================
  {
    id: 'press-banca-mancuernas', name: 'Press banca con mancuernas', muscle: 'pecho', secondary: ['triceps', 'hombros'],
    type: 'weight', equipment: 'Mancuerna', pattern: 'bench',
    desc: 'Empuje horizontal en banco plano con mancuernas. Más recorrido y trabajo de estabilidad que con barra.',
    steps: ['Siéntate con las mancuernas sobre los muslos y túmbate llevándolas al pecho.', 'Escápulas juntas y hacia abajo, pies firmes en el suelo.', 'Empuja hacia arriba acercando ligeramente las mancuernas.', 'Baja controlado hasta que los codos queden algo por debajo del banco.'],
    tips: 'Codos a unos 45° del tronco.',
    mistakes: ['Bajar sin control y perder la posición de los hombros.', 'Abrir los codos a 90°.', 'Soltar las mancuernas de golpe al acabar en lugar de llevarlas a los muslos.']
  },
  {
    id: 'press-inclinado-barra', name: 'Press inclinado con barra', muscle: 'pecho', secondary: ['hombros', 'triceps'],
    type: 'weight', equipment: 'Barra', pattern: 'bench',
    desc: 'Press en banco inclinado a 30° para la parte superior del pecho.',
    steps: ['Banco a unos 30°, ojos bajo la barra.', 'Saca la barra con los brazos extendidos y las escápulas juntas.', 'Baja hasta la parte alta del pecho, bajo las clavículas.', 'Empuja hacia arriba y ligeramente hacia atrás.'],
    tips: 'Más inclinación = más hombro y menos pecho.',
    mistakes: ['Banco demasiado inclinado.', 'Despegar los glúteos.', 'Rebotar la barra en el pecho.']
  },
  {
    id: 'press-declinado', name: 'Press declinado', muscle: 'pecho', secondary: ['triceps'],
    type: 'weight', equipment: 'Barra', pattern: 'bench',
    desc: 'Press con el banco declinado, con énfasis en la parte inferior del pecho.',
    steps: ['Sujeta bien las piernas en el soporte del banco declinado.', 'Saca la barra con ayuda o desde los soportes.', 'Baja a la parte baja del pecho controlando.', 'Empuja hasta extender los brazos.'],
    tips: 'Usa siempre seguros o un compañero: la salida es más incómoda.',
    mistakes: ['Bajar la barra hacia el cuello.', 'No asegurar los pies.', 'Usar más peso del que controlas en la bajada.']
  },
  {
    id: 'press-pecho-maquina', name: 'Press de pecho en máquina', muscle: 'pecho', secondary: ['triceps', 'hombros'],
    type: 'weight', equipment: 'Máquina', pattern: 'bench',
    desc: 'Empuje horizontal guiado. Útil para acumular volumen de forma segura.',
    steps: ['Ajusta el asiento para que los agarres queden a la altura del pecho medio.', 'Espalda pegada al respaldo y escápulas juntas.', 'Empuja hasta casi extender los codos.', 'Vuelve despacio hasta notar el estiramiento.'],
    tips: 'Buen ejercicio para llegar cerca del fallo sin riesgo.',
    mistakes: ['Asiento demasiado alto o bajo.', 'Despegar la espalda del respaldo.', 'Soltar el peso de golpe en la vuelta.']
  },
  {
    id: 'aperturas-mancuernas', name: 'Aperturas con mancuernas', muscle: 'pecho', secondary: ['hombros'],
    type: 'weight', equipment: 'Mancuerna', pattern: 'fly',
    desc: 'Aislamiento de pecho abriendo los brazos en arco tumbado en banco plano (la animación es vista desde arriba).',
    steps: ['Túmbate con las mancuernas arriba, palmas enfrentadas y codos ligeramente flexionados.', 'Abre los brazos en arco hasta notar estiramiento en el pecho.', 'Cierra el arco como si abrazaras un árbol.', 'Mantén el mismo ángulo de codo todo el recorrido.'],
    tips: 'Peso moderado: la palanca es larga.',
    mistakes: ['Convertirlo en un press doblando y estirando los codos.', 'Bajar demasiado y forzar el hombro.', 'Usar demasiado peso.']
  },
  {
    id: 'cruce-poleas', name: 'Cruce de poleas', muscle: 'pecho', secondary: ['hombros'],
    type: 'weight', equipment: 'Polea', pattern: 'crossover',
    desc: 'Aperturas de pie con dos poleas altas. Tensión constante en el pecho.',
    steps: ['Poleas altas, un paso adelante y tronco ligeramente inclinado.', 'Codos algo flexionados y brazos abiertos.', 'Junta las manos delante de la cadera en un arco.', 'Vuelve despacio hasta notar el estiramiento.'],
    tips: 'Variando la altura de las poleas cambias la zona del pecho que más trabaja.',
    mistakes: ['Doblar mucho los codos y empujar.', 'Balancear el cuerpo.', 'Perder la tensión en la vuelta.']
  },
  {
    id: 'pec-deck', name: 'Contractor de pecho (pec deck)', muscle: 'pecho', secondary: ['hombros'],
    type: 'weight', equipment: 'Máquina', pattern: 'pecdeck',
    desc: 'Aperturas guiadas en máquina sentado.',
    steps: ['Ajusta el asiento para que los brazos queden a la altura del pecho.', 'Espalda apoyada y escápulas juntas.', 'Junta los brazos delante apretando el pecho.', 'Abre controlado sin pasar de la línea de los hombros.'],
    tips: 'Pausa de un segundo con los brazos juntos.',
    mistakes: ['Abrir tanto que el hombro va hacia delante.', 'Despegar la espalda del respaldo.', 'Hacerlo con impulso.']
  },
  {
    id: 'fondos-pecho', name: 'Fondos en paralelas', muscle: 'pecho', secondary: ['triceps', 'hombros'],
    type: 'bodyweight', equipment: 'Peso corporal', pattern: 'dip',
    desc: 'Empuje con el peso del cuerpo en paralelas. Inclinando el tronco trabaja más el pecho.',
    steps: ['Apóyate en las paralelas con los brazos extendidos.', 'Inclina un poco el tronco hacia delante.', 'Baja hasta que los hombros queden a la altura de los codos.', 'Empuja hasta extender los brazos.'],
    tips: 'Si no llegas, usa goma o máquina asistida. Con lastre apunta los kg extra.',
    mistakes: ['Bajar demasiado y forzar los hombros.', 'Encoger los hombros hacia las orejas.', 'Balancear las piernas.']
  },
  {
    id: 'pullover-mancuerna', name: 'Pullover con mancuerna', muscle: 'pecho', secondary: ['espalda', 'triceps'],
    type: 'weight', equipment: 'Mancuerna', pattern: 'pullover',
    desc: 'Movimiento en arco por detrás de la cabeza que trabaja pecho y dorsal.',
    steps: ['Túmbate en el banco con una mancuerna agarrada con ambas manos sobre el pecho.', 'Con los codos ligeramente flexionados, baja la mancuerna en arco por detrás de la cabeza.', 'Vuelve sobre el pecho manteniendo los brazos casi rectos.'],
    tips: 'Mantén la cadera baja y el abdomen activo.',
    mistakes: ['Doblar los codos y convertirlo en un press francés.', 'Arquear la zona lumbar al bajar.', 'Bajar más de lo que permite tu movilidad de hombro.']
  },
  {
    id: 'flexiones-diamante', name: 'Flexiones diamante', muscle: 'triceps', secondary: ['pecho', 'hombros'],
    type: 'reps', equipment: 'Peso corporal', pattern: 'pushup',
    desc: 'Flexiones con las manos juntas formando un rombo. Mucho trabajo de tríceps.',
    steps: ['Manos juntas bajo el pecho tocándose pulgares e índices.', 'Cuerpo en línea recta.', 'Baja el pecho hacia las manos con los codos pegados.', 'Empuja hasta extender.'],
    tips: 'Si cuestan, hazlas con las rodillas apoyadas.',
    mistakes: ['Abrir los codos hacia fuera.', 'Dejar caer la cadera.', 'Recorrido corto.']
  },

  // ===================== ESPALDA =====================
  {
    id: 'dominada-supina', name: 'Dominada supina (chin-up)', muscle: 'espalda', secondary: ['biceps', 'antebrazo'],
    type: 'bodyweight', equipment: 'Peso corporal', pattern: 'pullup',
    desc: 'Dominada con las palmas hacia ti y agarre a la anchura de los hombros. Más implicación del bíceps.',
    steps: ['Cuelga con agarre supino a la anchura de los hombros.', 'Activa las escápulas bajando los hombros.', 'Tira hasta pasar la barbilla por encima de la barra.', 'Baja controlado hasta estirar.'],
    tips: 'Buena opción para empezar a hacer dominadas estrictas.',
    mistakes: ['Hacer medias repeticiones.', 'Balancearse.', 'Adelantar la barbilla en lugar de subir el pecho.']
  },
  {
    id: 'jalon-estrecho', name: 'Jalón con agarre estrecho', muscle: 'espalda', secondary: ['biceps'],
    type: 'weight', equipment: 'Polea', pattern: 'latpull',
    desc: 'Jalón con maneral en V o agarre neutro. Mucha amplitud de recorrido para el dorsal.',
    steps: ['Siéntate con los muslos bajo los rodillos y agarra el maneral.', 'Pecho arriba y ligera inclinación atrás.', 'Tira hacia la parte alta del abdomen llevando los codos pegados.', 'Sube hasta estirar del todo los brazos.'],
    tips: 'Piensa en llevar los codos a los bolsillos.',
    mistakes: ['Echarse muy atrás y balancearse.', 'Encoger los hombros.', 'No estirar arriba.']
  },
  {
    id: 'remo-polea-baja', name: 'Remo en polea baja', muscle: 'espalda', secondary: ['biceps', 'trapecio'],
    type: 'weight', equipment: 'Polea', pattern: 'seatedrow',
    desc: 'Tracción horizontal sentado con cable. Clásico para el grosor de la espalda.',
    steps: ['Siéntate con los pies en el apoyo y las rodillas algo flexionadas.', 'Espalda recta y brazos estirados.', 'Tira del maneral hacia el abdomen juntando las escápulas.', 'Vuelve estirando los brazos sin redondear la espalda.'],
    tips: 'El tronco apenas se mueve: unos pocos grados adelante y atrás.',
    mistakes: ['Balancear el tronco como si remaras en una barca.', 'Redondear la espalda al estirar.', 'Subir los hombros hacia las orejas.']
  },
  {
    id: 'remo-maquina', name: 'Remo en máquina con apoyo de pecho', muscle: 'espalda', secondary: ['biceps', 'trapecio'],
    type: 'weight', equipment: 'Máquina', pattern: 'seatedrow',
    desc: 'Remo guiado con el pecho apoyado. Aísla la espalda sin cargar la zona lumbar.',
    steps: ['Ajusta el asiento para que los agarres queden a la altura del pecho.', 'Pecho pegado al apoyo.', 'Tira llevando los codos atrás y juntando escápulas.', 'Vuelve controlado.'],
    tips: 'Prueba agarre neutro y prono para variar.',
    mistakes: ['Despegar el pecho del apoyo.', 'Recorrido corto.', 'Tirar solo con los brazos.']
  },
  {
    id: 'remo-t', name: 'Remo en T', muscle: 'espalda', secondary: ['biceps', 'trapecio', 'lumbar'],
    type: 'weight', equipment: 'Barra', pattern: 'row',
    desc: 'Remo con una barra anclada en un extremo (landmine) o en máquina de remo en T.',
    steps: ['Pies a cada lado de la barra, inclina el tronco unos 45°.', 'Agarra el maneral con la espalda neutra.', 'Tira hacia el pecho bajo llevando los codos atrás.', 'Baja controlado.'],
    tips: 'Permite mover bastante peso con menos estrés lumbar que el remo con barra.',
    mistakes: ['Incorporar el tronco en cada repetición.', 'Redondear la espalda.', 'Dar tirones.']
  },
  {
    id: 'remo-pendlay', name: 'Remo Pendlay', muscle: 'espalda', secondary: ['trapecio', 'biceps', 'lumbar'],
    type: 'weight', equipment: 'Barra', pattern: 'row',
    desc: 'Remo con barra desde el suelo en cada repetición, con el tronco paralelo al suelo. Explosivo.',
    steps: ['Barra en el suelo, tronco paralelo al suelo y espalda neutra.', 'Tira explosivo hasta tocar la parte baja del pecho.', 'Devuelve la barra al suelo y resetea.'],
    tips: 'Cada repetición empieza parada: ideal para potencia.',
    mistakes: ['Levantar el tronco para subir la barra.', 'Redondear la espalda.', 'No devolver la barra al suelo.']
  },
  {
    id: 'pullover-polea', name: 'Pullover en polea alta (brazos rectos)', muscle: 'espalda', secondary: ['triceps', 'abdomen'],
    type: 'weight', equipment: 'Polea', pattern: 'straightpull',
    desc: 'Tracción con brazos rectos que aísla el dorsal.',
    steps: ['De pie frente a la polea alta con barra o cuerda.', 'Brazos casi rectos y ligera inclinación del tronco.', 'Lleva la barra hasta los muslos en un arco.', 'Sube controlado hasta la altura de la cabeza.'],
    tips: 'Buen ejercicio para "sentir" el dorsal antes de dominadas o jalones.',
    mistakes: ['Doblar los codos (pasa a ser un tríceps).', 'Mover el tronco para ayudarte.', 'Recorrido corto arriba.']
  },
  {
    id: 'remo-invertido', name: 'Remo invertido', muscle: 'espalda', secondary: ['biceps', 'trapecio', 'abdomen'],
    type: 'bodyweight', equipment: 'Peso corporal', pattern: 'invrow',
    desc: 'Remo con el propio peso colgado bajo una barra baja o anillas.',
    steps: ['Colócate bajo una barra a la altura de la cadera y agárrala.', 'Cuerpo recto de talones a cabeza.', 'Tira llevando el pecho a la barra.', 'Baja hasta estirar los brazos.'],
    tips: 'Cuanto más horizontal estés, más difícil.',
    mistakes: ['Dejar caer la cadera.', 'Subir la barbilla en lugar del pecho.', 'Hacerlo con impulso.']
  },

  // ===================== TRAPECIO =====================
  {
    id: 'encogimientos-mancuernas', name: 'Encogimientos con mancuernas', muscle: 'trapecio', secondary: ['antebrazo', 'cuello'],
    type: 'weight', equipment: 'Mancuerna', pattern: 'shrug',
    desc: 'Elevación de hombros con carga para el trapecio superior.',
    steps: ['De pie con una mancuerna en cada mano a los lados.', 'Sube los hombros hacia las orejas en vertical.', 'Aguanta un segundo arriba.', 'Baja despacio hasta estirar.'],
    tips: 'Sube recto, sin hacer círculos con los hombros.',
    mistakes: ['Girar los hombros en círculo.', 'Doblar los codos.', 'Recorrido corto.']
  },
  {
    id: 'encogimientos-barra', name: 'Encogimientos con barra', muscle: 'trapecio', secondary: ['antebrazo'],
    type: 'weight', equipment: 'Barra', pattern: 'shrug',
    desc: 'Encogimientos con barra delante de los muslos. Permite mucha carga.',
    steps: ['Barra delante de los muslos con agarre a la anchura de los hombros.', 'Sube los hombros hacia las orejas.', 'Pausa arriba y baja controlado.'],
    tips: 'Usa straps si el agarre falla antes que el trapecio.',
    mistakes: ['Usar las piernas para impulsar.', 'Adelantar la cabeza.', 'Rebotar abajo.']
  },

  // ===================== HOMBROS =====================
  {
    id: 'press-hombro-mancuernas', name: 'Press de hombro con mancuernas', muscle: 'hombros', secondary: ['triceps', 'trapecio'],
    type: 'weight', equipment: 'Mancuerna', pattern: 'shoulderpress',
    desc: 'Empuje vertical sentado o de pie con mancuernas.',
    steps: ['Mancuernas a la altura de las orejas, palmas al frente.', 'Abdomen y glúteos activos.', 'Empuja hacia arriba hasta casi juntar las mancuernas.', 'Baja hasta que los codos queden a la altura de los hombros.'],
    tips: 'Sentado con respaldo a 80-90° cargas menos la zona lumbar.',
    mistakes: ['Arquear la espalda.', 'Bajar poco.', 'Chocar las mancuernas arriba.']
  },
  {
    id: 'press-arnold', name: 'Press Arnold', muscle: 'hombros', secondary: ['triceps'],
    type: 'weight', equipment: 'Mancuerna', pattern: 'shoulderpress',
    desc: 'Press de hombro con rotación: empiezas con las palmas hacia ti y terminas con ellas al frente.',
    steps: ['Mancuernas delante de la cara con las palmas hacia ti.', 'Empuja hacia arriba mientras abres los codos y giras las palmas.', 'Termina arriba con las palmas al frente.', 'Deshaz el giro al bajar.'],
    tips: 'Peso algo menor que en el press normal.',
    mistakes: ['Girar tarde, cuando ya estás arriba.', 'Arquear la zona lumbar.', 'Hacerlo rápido.']
  },
  {
    id: 'press-maquina-hombro', name: 'Press de hombro en máquina', muscle: 'hombros', secondary: ['triceps'],
    type: 'weight', equipment: 'Máquina', pattern: 'shoulderpress',
    desc: 'Empuje vertical guiado. Seguro para trabajar cerca del fallo.',
    steps: ['Ajusta el asiento para que los agarres queden a la altura de los hombros.', 'Espalda pegada al respaldo.', 'Empuja hasta casi extender.', 'Baja controlado.'],
    tips: 'Exhala al empujar.',
    mistakes: ['Despegar la espalda.', 'Bloquear los codos de golpe.', 'Recorrido corto.']
  },
  {
    id: 'elevaciones-laterales', name: 'Elevaciones laterales con mancuernas', muscle: 'hombros', secondary: ['trapecio'],
    type: 'weight', equipment: 'Mancuerna', pattern: 'lateralraise',
    desc: 'Aislamiento del deltoides lateral para dar anchura a los hombros.',
    steps: ['De pie, mancuernas a los lados y ligera flexión de codos.', 'Sube los brazos en cruz hasta la altura de los hombros.', 'Lidera con los codos, no con las manos.', 'Baja despacio.'],
    tips: 'Mejor poco peso y técnica estricta: 12-20 repeticiones.',
    mistakes: ['Balancear el cuerpo.', 'Subir por encima de los hombros encogiendo el trapecio.', 'Usar demasiado peso.']
  },
  {
    id: 'elevaciones-laterales-polea', name: 'Elevación lateral en polea', muscle: 'hombros', secondary: [],
    type: 'weight', equipment: 'Polea', pattern: 'lateralraise',
    desc: 'Elevación lateral a una mano con cable: tensión constante en todo el recorrido.',
    steps: ['De lado a la polea baja, agarra el maneral con la mano más alejada.', 'Sube el brazo en cruz hasta la altura del hombro.', 'Baja controlado sin soltar la tensión.'],
    tips: 'Sujétate a la máquina con la otra mano para no balancearte.',
    mistakes: ['Inclinarse para ayudar.', 'Doblar el codo cada vez más.', 'Subir el hombro hacia la oreja.']
  },
  {
    id: 'elevaciones-frontales', name: 'Elevaciones frontales', muscle: 'hombros', secondary: ['pecho'],
    type: 'weight', equipment: 'Mancuerna', pattern: 'frontraise',
    desc: 'Elevación de los brazos al frente para el deltoides anterior.',
    steps: ['De pie con mancuernas delante de los muslos.', 'Sube los brazos al frente hasta la altura de los ojos.', 'Baja controlado.'],
    tips: 'Si ya haces mucho press, este ejercicio suele ser prescindible.',
    mistakes: ['Balancear el cuerpo.', 'Subir demasiado alto.', 'Arquear la espalda.']
  },
  {
    id: 'pajaros', name: 'Pájaros (elevaciones posteriores)', muscle: 'hombros', secondary: ['trapecio', 'espalda'],
    type: 'weight', equipment: 'Mancuerna', pattern: 'reardelt',
    desc: 'Aperturas inclinado hacia delante para el deltoides posterior.',
    steps: ['Inclina el tronco casi paralelo al suelo con la espalda neutra.', 'Mancuernas colgando bajo los hombros, codos algo flexionados.', 'Abre los brazos hacia los lados hasta la altura del tronco.', 'Baja controlado.'],
    tips: 'Peso ligero; piensa en llevar las manos lejos, no atrás.',
    mistakes: ['Incorporar el tronco al subir.', 'Juntar las escápulas en exceso (pasa a ser trapecio).', 'Usar impulso.']
  },
  {
    id: 'contractor-inverso', name: 'Contractor inverso (deltoides posterior)', muscle: 'hombros', secondary: ['trapecio'],
    type: 'weight', equipment: 'Máquina', pattern: 'reversedeck',
    desc: 'Aperturas hacia atrás en la máquina de contractor, sentado mirando al respaldo.',
    steps: ['Siéntate mirando a la máquina con el pecho apoyado.', 'Agarra los manerales con los brazos al frente.', 'Abre los brazos hacia atrás hasta la línea de los hombros.', 'Vuelve controlado.'],
    tips: 'Pausa de un segundo atrás.',
    mistakes: ['Despegar el pecho del apoyo.', 'Doblar los codos y tirar.', 'Recorrido corto.']
  },
  {
    id: 'remo-menton', name: 'Remo al mentón', muscle: 'hombros', secondary: ['trapecio', 'biceps'],
    type: 'weight', equipment: 'Barra', pattern: 'uprightrow',
    desc: 'Tracción vertical de la barra pegada al cuerpo hasta el pecho. Deltoides lateral y trapecio.',
    steps: ['Barra delante de los muslos con agarre algo más ancho que los hombros.', 'Sube la barra pegada al cuerpo llevando los codos altos.', 'Para a la altura del pecho bajo.', 'Baja controlado.'],
    tips: 'Agarre ancho y no subir más allá del pecho: más amable con el hombro.',
    mistakes: ['Agarre muy estrecho.', 'Subir la barra hasta la barbilla con dolor de hombro.', 'Balancear el cuerpo.']
  },
  {
    id: 'push-press', name: 'Push press', muscle: 'hombros', secondary: ['triceps', 'cuadriceps', 'gluteos'],
    type: 'weight', equipment: 'Barra', pattern: 'ohp',
    desc: 'Press militar ayudado por un pequeño impulso de piernas. Potencia de todo el cuerpo.',
    steps: ['Barra en las clavículas, pies a la anchura de la cadera.', 'Flexiona ligeramente las rodillas manteniendo el tronco vertical.', 'Extiende las piernas de forma explosiva y empuja la barra arriba.', 'Bloquea arriba y baja amortiguando con las piernas.'],
    tips: 'El impulso es corto: un cuarto de sentadilla, no más.',
    mistakes: ['Inclinar el tronco en el impulso.', 'Bajar demasiado en el dip.', 'Arquear la zona lumbar arriba.']
  },

  // ===================== BÍCEPS =====================
  {
    id: 'curl-barra', name: 'Curl con barra', muscle: 'biceps', secondary: ['antebrazo'],
    type: 'weight', equipment: 'Barra', pattern: 'curl',
    desc: 'Flexión de codos con barra recta o Z.',
    steps: ['De pie, barra con agarre supino a la anchura de los hombros.', 'Codos pegados al cuerpo.', 'Sube la barra hasta el pecho sin mover los codos.', 'Baja despacio hasta estirar.'],
    tips: 'La barra Z es más cómoda para las muñecas.',
    mistakes: ['Balancear el tronco.', 'Adelantar los codos al subir.', 'No estirar abajo.']
  },
  {
    id: 'curl-martillo', name: 'Curl martillo', muscle: 'biceps', secondary: ['antebrazo'],
    type: 'weight', equipment: 'Mancuerna', pattern: 'curl',
    desc: 'Curl con agarre neutro (palmas enfrentadas). Trabaja braquial y braquiorradial.',
    steps: ['De pie con mancuernas a los lados y palmas hacia el cuerpo.', 'Flexiona el codo sin girar la muñeca.', 'Baja controlado.'],
    tips: 'Puedes alternar brazos o hacerlo cruzado hacia el pecho.',
    mistakes: ['Balancear el cuerpo.', 'Mover los codos.', 'Girar la muñeca.']
  },
  {
    id: 'curl-predicador', name: 'Curl en banco Scott (predicador)', muscle: 'biceps', secondary: ['antebrazo'],
    type: 'weight', equipment: 'Barra', pattern: 'curl',
    desc: 'Curl con los brazos apoyados en el banco Scott. Elimina el balanceo.',
    steps: ['Apoya la parte de atrás de los brazos en el cojín.', 'Baja la barra hasta casi estirar los codos.', 'Sube hasta que los antebrazos queden casi verticales.'],
    tips: 'Controla especialmente la parte baja.',
    mistakes: ['Despegar los codos del cojín.', 'Dejar caer el peso abajo.', 'Bloquear los codos con carga.']
  },
  {
    id: 'curl-concentrado', name: 'Curl concentrado', muscle: 'biceps', secondary: [],
    type: 'weight', equipment: 'Mancuerna', pattern: 'curl',
    desc: 'Curl a una mano sentado con el codo apoyado en el muslo.',
    steps: ['Sentado, apoya el codo en la cara interna del muslo.', 'Sube la mancuerna hacia el hombro.', 'Aprieta arriba y baja despacio.'],
    tips: 'Ideal para terminar la sesión de brazo.',
    mistakes: ['Mover el hombro para subir.', 'Hacerlo rápido.', 'Recorrido corto.']
  },
  {
    id: 'curl-polea', name: 'Curl en polea baja', muscle: 'biceps', secondary: ['antebrazo'],
    type: 'weight', equipment: 'Polea', pattern: 'curl',
    desc: 'Curl con cable: tensión constante en todo el recorrido.',
    steps: ['De pie frente a la polea baja con barra o cuerda.', 'Codos pegados al cuerpo.', 'Flexiona los codos hasta el pecho.', 'Baja despacio.'],
    tips: 'Buen ejercicio para series largas o dropsets.',
    mistakes: ['Echarse atrás.', 'Mover los codos.', 'Soltar la tensión abajo.']
  },
  {
    id: 'curl-inclinado', name: 'Curl inclinado con mancuernas', muscle: 'biceps', secondary: [],
    type: 'weight', equipment: 'Mancuerna', pattern: 'curl',
    desc: 'Curl sentado en banco inclinado con los brazos colgando por detrás del cuerpo. Gran estiramiento del bíceps.',
    steps: ['Banco a 45-60°, espalda apoyada y brazos colgando.', 'Flexiona los codos sin adelantarlos.', 'Baja hasta estirar del todo.'],
    tips: 'Usa menos peso que en el curl de pie.',
    mistakes: ['Adelantar los hombros.', 'Despegar la espalda.', 'Recorrido corto.']
  },

  // ===================== TRÍCEPS =====================
  {
    id: 'press-frances', name: 'Press francés', muscle: 'triceps', secondary: [],
    type: 'weight', equipment: 'Barra', pattern: 'skull',
    desc: 'Extensión de codos tumbado con barra Z llevando la barra hacia la frente.',
    steps: ['Túmbate con la barra sobre el pecho y los brazos extendidos.', 'Flexiona solo los codos bajando la barra a la frente o detrás de la cabeza.', 'Extiende de nuevo sin mover los codos.'],
    tips: 'Llevar los brazos un poco hacia atrás mantiene la tensión arriba.',
    mistakes: ['Abrir los codos.', 'Mover los hombros y convertirlo en un press.', 'Bajar sin control hacia la cara.']
  },
  {
    id: 'extension-triceps-cabeza', name: 'Extensión de tríceps sobre la cabeza', muscle: 'triceps', secondary: [],
    type: 'weight', equipment: 'Mancuerna', pattern: 'overhead',
    desc: 'Extensión de codos con la mancuerna detrás de la cabeza. Trabaja mucho la cabeza larga del tríceps.',
    steps: ['De pie o sentado, sujeta una mancuerna con ambas manos por encima de la cabeza.', 'Baja la mancuerna detrás de la cabeza flexionando los codos.', 'Extiende hasta arriba sin abrir los codos.'],
    tips: 'También se puede hacer con cuerda en polea.',
    mistakes: ['Abrir los codos hacia los lados.', 'Arquear la zona lumbar.', 'Recorrido corto.']
  },
  {
    id: 'triceps-cuerda', name: 'Extensión de tríceps con cuerda', muscle: 'triceps', secondary: [],
    type: 'weight', equipment: 'Polea', pattern: 'pushdown',
    desc: 'Extensión en polea alta con cuerda, separando las manos al final.',
    steps: ['Codos pegados al cuerpo y cuerda a la altura del pecho.', 'Extiende los codos separando las manos al final.', 'Sube controlado.'],
    tips: 'Aprieta un segundo abajo.',
    mistakes: ['Separar los codos.', 'Inclinarse sobre la cuerda.', 'Subir demasiado alto.']
  },
  {
    id: 'fondos-banco', name: 'Fondos en banco', muscle: 'triceps', secondary: ['pecho', 'hombros'],
    type: 'bodyweight', equipment: 'Peso corporal', pattern: 'dip',
    desc: 'Fondos con las manos apoyadas en un banco detrás de ti.',
    steps: ['Manos en el borde del banco y piernas estiradas delante.', 'Baja flexionando los codos hacia atrás hasta unos 90°.', 'Empuja hasta extender los brazos.'],
    tips: 'Con las rodillas flexionadas es más fácil.',
    mistakes: ['Bajar demasiado y forzar los hombros.', 'Abrir los codos.', 'Alejar la cadera del banco.']
  },
  {
    id: 'press-cerrado', name: 'Press banca agarre cerrado', muscle: 'triceps', secondary: ['pecho', 'hombros'],
    type: 'weight', equipment: 'Barra', pattern: 'bench',
    desc: 'Press de banca con las manos a la anchura de los hombros para cargar el tríceps.',
    steps: ['Agarre a la anchura de los hombros.', 'Baja la barra a la parte baja del pecho con los codos pegados.', 'Empuja hasta extender.'],
    tips: 'No hace falta juntar las manos del todo: cuida las muñecas.',
    mistakes: ['Agarre demasiado estrecho.', 'Abrir los codos.', 'Rebotar en el pecho.']
  },
  {
    id: 'patada-triceps', name: 'Patada de tríceps', muscle: 'triceps', secondary: [],
    type: 'weight', equipment: 'Mancuerna', pattern: 'trikick',
    desc: 'Extensión de codo hacia atrás con el tronco inclinado y apoyo en el banco.',
    steps: ['Apoya mano y rodilla en el banco, espalda paralela al suelo.', 'Brazo pegado al cuerpo con el codo a 90°.', 'Extiende el codo hasta estirar el brazo hacia atrás.', 'Vuelve sin mover el brazo.'],
    tips: 'Mantén el brazo paralelo al suelo todo el tiempo.',
    mistakes: ['Dejar caer el codo.', 'Balancear la mancuerna.', 'Usar demasiado peso.']
  },

  // ===================== ANTEBRAZO =====================
  {
    id: 'curl-muneca', name: 'Curl de muñeca con barra', muscle: 'antebrazo', secondary: [],
    type: 'weight', equipment: 'Barra', pattern: 'wrist',
    desc: 'Flexión de muñeca con los antebrazos apoyados en un banco.',
    steps: ['Antebrazos sobre los muslos o un banco, palmas arriba.', 'Deja bajar la barra hasta los dedos.', 'Flexiona las muñecas subiendo la barra.'],
    tips: 'Series largas de 15-25.',
    mistakes: ['Levantar los antebrazos.', 'Recorrido corto.', 'Hacerlo rápido.']
  },
  {
    id: 'curl-inverso', name: 'Curl inverso', muscle: 'antebrazo', secondary: ['biceps'],
    type: 'weight', equipment: 'Barra', pattern: 'curl',
    desc: 'Curl con agarre prono (palmas abajo). Trabaja extensores y braquiorradial.',
    steps: ['Barra con agarre prono a la anchura de los hombros.', 'Flexiona los codos sin moverlos.', 'Baja despacio.'],
    tips: 'Usa menos peso que en el curl normal.',
    mistakes: ['Doblar las muñecas.', 'Balancear el cuerpo.', 'Mover los codos.']
  },
  {
    id: 'colgarse-barra', name: 'Colgarse de la barra (dead hang)', muscle: 'antebrazo', secondary: ['espalda', 'hombros'],
    type: 'time', equipment: 'Peso corporal', pattern: 'pullup',
    desc: 'Aguantar colgado de la barra. Fuerza de agarre y descompresión de hombros.',
    steps: ['Cuelga de la barra con agarre prono.', 'Hombros activos, sin colgarte de los ligamentos.', 'Aguanta el tiempo marcado respirando.'],
    tips: 'Apunta los segundos; con lastre se vuelve un gran ejercicio de agarre.',
    mistakes: ['Hombros totalmente pasivos con dolor.', 'Balancearse.', 'Aguantar la respiración.']
  },

  // ===================== ABDOMEN =====================
  {
    id: 'crunch', name: 'Crunch abdominal', muscle: 'abdomen', secondary: [],
    type: 'reps', equipment: 'Peso corporal', pattern: 'crunch',
    desc: 'Flexión de tronco tumbado. Básico para el recto abdominal.',
    steps: ['Túmbate boca arriba con las rodillas flexionadas.', 'Manos en el pecho o junto a las sienes.', 'Despega los hombros del suelo encogiendo el abdomen.', 'Baja despacio.'],
    tips: 'Exhala al subir.',
    mistakes: ['Tirar del cuello con las manos.', 'Subir con impulso.', 'Despegar la zona lumbar del suelo.']
  },
  {
    id: 'crunch-polea', name: 'Crunch en polea alta', muscle: 'abdomen', secondary: ['oblicuos'],
    type: 'weight', equipment: 'Polea', pattern: 'kneelcrunch',
    desc: 'Crunch de rodillas con cuerda en polea alta. Permite añadir carga.',
    steps: ['De rodillas frente a la polea alta con la cuerda junto a la cabeza.', 'Flexiona el tronco llevando los codos hacia los muslos.', 'Sube controlado sin mover la cadera.'],
    tips: 'La cadera se queda quieta: el movimiento es del tronco.',
    mistakes: ['Sentarse sobre los talones y bajar con la cadera.', 'Tirar con los brazos.', 'Recorrido corto.']
  },
  {
    id: 'elevacion-piernas-colgado', name: 'Elevación de piernas colgado', muscle: 'abdomen', secondary: ['antebrazo'],
    type: 'reps', equipment: 'Peso corporal', pattern: 'legraise',
    desc: 'Colgado de la barra, sube las piernas hasta la horizontal o más.',
    steps: ['Cuelga de la barra con los hombros activos.', 'Sube las piernas rectas (o las rodillas) sin balanceo.', 'Baja controlado.'],
    tips: 'Si es muy difícil, empieza subiendo las rodillas al pecho.',
    mistakes: ['Balancearse.', 'Bajar de golpe.', 'Usar solo los flexores de cadera sin enrollar la pelvis.']
  },
  {
    id: 'elevacion-piernas-suelo', name: 'Elevación de piernas tumbado', muscle: 'abdomen', secondary: [],
    type: 'reps', equipment: 'Peso corporal', pattern: 'lyingleg',
    desc: 'Tumbado boca arriba, sube y baja las piernas rectas.',
    steps: ['Túmbate con las manos bajo los glúteos o a los lados.', 'Zona lumbar pegada al suelo.', 'Sube las piernas hasta la vertical.', 'Baja sin llegar a tocar el suelo.'],
    tips: 'Si la lumbar se despega, flexiona un poco las rodillas.',
    mistakes: ['Arquear la zona lumbar.', 'Bajar de golpe.', 'Impulsarse.']
  },
  {
    id: 'rueda-abdominal', name: 'Rueda abdominal', muscle: 'abdomen', secondary: ['hombros', 'espalda'],
    type: 'reps', equipment: 'Rueda abdominal', pattern: 'abwheel',
    desc: 'Rodar la rueda hacia delante desde rodillas y volver resistiendo la extensión de la espalda.',
    steps: ['De rodillas con la rueda bajo los hombros.', 'Rueda hacia delante con el abdomen apretado y la espalda neutra.', 'Llega hasta donde puedas sin arquear la zona lumbar.', 'Vuelve tirando con el abdomen.'],
    tips: 'Empieza con recorridos cortos y amplía poco a poco.',
    mistakes: ['Arquear la zona lumbar.', 'Ir más lejos de lo que controlas.', 'Volver subiendo la cadera primero.']
  },
  {
    id: 'dead-bug', name: 'Dead bug', muscle: 'abdomen', secondary: ['oblicuos'],
    type: 'reps', equipment: 'Peso corporal', pattern: 'deadbug',
    desc: 'Tumbado boca arriba, extiende brazo y pierna contrarios manteniendo la zona lumbar pegada al suelo.',
    steps: ['Brazos hacia el techo y rodillas a 90° sobre la cadera.', 'Pega la zona lumbar al suelo.', 'Extiende un brazo atrás y la pierna contraria.', 'Vuelve y cambia de lado.'],
    tips: 'Lento y con respiración: exhala al extender.',
    mistakes: ['Despegar la zona lumbar.', 'Ir rápido.', 'Mover brazo y pierna del mismo lado.']
  },
  {
    id: 'escalador', name: 'Escaladores (mountain climbers)', muscle: 'abdomen', secondary: ['hombros', 'cardio'],
    type: 'time', equipment: 'Peso corporal', pattern: 'climber',
    desc: 'En plancha alta, lleva las rodillas al pecho alternando rápido.',
    steps: ['Posición de plancha alta con las manos bajo los hombros.', 'Lleva una rodilla al pecho y vuelve.', 'Alterna las piernas a ritmo alto.'],
    tips: 'Apunta el tiempo de trabajo.',
    mistakes: ['Subir la cadera.', 'Dejar los hombros por detrás de las manos.', 'Recorrido corto de rodilla.']
  },

  // ===================== OBLICUOS =====================
  {
    id: 'plancha-lateral', name: 'Plancha lateral', muscle: 'oblicuos', secondary: ['abdomen', 'gluteos', 'hombros'],
    type: 'time', equipment: 'Peso corporal', pattern: 'sideplank',
    desc: 'Isométrico de lado apoyado en el antebrazo.',
    steps: ['De lado, codo bajo el hombro y piernas apiladas.', 'Eleva la cadera hasta alinear tobillos, cadera y hombros.', 'Aguanta el tiempo marcado y cambia de lado.'],
    tips: 'Más fácil con la rodilla de abajo apoyada.',
    mistakes: ['Dejar caer la cadera.', 'Rotar el tronco hacia el suelo.', 'Hombro lejos del codo.']
  },
  {
    id: 'lenador-polea', name: 'Leñador en polea', muscle: 'oblicuos', secondary: ['abdomen', 'hombros'],
    type: 'weight', equipment: 'Polea', pattern: 'woodchop',
    desc: 'Tracción diagonal de alto a bajo girando el tronco.',
    steps: ['De lado a la polea alta, agarra el maneral con ambas manos.', 'Tira en diagonal hacia la rodilla contraria rotando tronco y cadera.', 'Vuelve controlado. Repite por el otro lado.'],
    tips: 'También se puede hacer de abajo arriba.',
    mistakes: ['Tirar solo con los brazos.', 'Redondear la espalda.', 'Pies fijos sin dejar pivotar.']
  },
  {
    id: 'inclinacion-lateral', name: 'Inclinación lateral con mancuerna', muscle: 'oblicuos', secondary: ['lumbar'],
    type: 'weight', equipment: 'Mancuerna', pattern: 'sidebend',
    desc: 'Flexión lateral del tronco con una mancuerna en una mano.',
    steps: ['De pie con una mancuerna en una mano.', 'Inclínate hacia el lado de la mancuerna sin girar.', 'Vuelve a la posición recta usando el oblicuo contrario.'],
    tips: 'Una sola mancuerna: con dos se compensan y no trabaja.',
    mistakes: ['Girar o inclinarse hacia delante.', 'Usar una mancuerna en cada mano.', 'Hacerlo rápido.']
  },
  {
    id: 'giro-ruso', name: 'Giros rusos', muscle: 'oblicuos', secondary: ['abdomen'],
    type: 'reps', equipment: 'Balón medicinal', pattern: 'russian',
    desc: 'Sentado en V, gira el tronco de lado a lado con un balón o disco.',
    steps: ['Sentado, inclina el tronco atrás con la espalda recta.', 'Pies apoyados o elevados.', 'Gira el tronco llevando el balón a un lado y al otro.'],
    tips: 'Cuenta cada lado como una repetición.',
    mistakes: ['Redondear la espalda.', 'Mover solo los brazos.', 'Ir demasiado rápido.']
  },

  // ===================== LUMBAR =====================
  {
    id: 'buenos-dias', name: 'Buenos días', muscle: 'lumbar', secondary: ['isquios', 'gluteos'],
    type: 'weight', equipment: 'Barra', pattern: 'goodmorning',
    desc: 'Bisagra de cadera con la barra sobre los trapecios.',
    steps: ['Barra en la espalda como en la sentadilla, rodillas ligeramente flexionadas.', 'Lleva la cadera atrás inclinando el tronco con la espalda neutra.', 'Baja hasta notar tensión en los isquios.', 'Sube apretando glúteos.'],
    tips: 'Empieza con poco peso: es exigente para la zona lumbar.',
    mistakes: ['Redondear la espalda.', 'Doblar mucho las rodillas.', 'Bajar más de lo que permite tu flexibilidad.']
  },
  {
    id: 'bird-dog', name: 'Bird dog', muscle: 'lumbar', secondary: ['gluteos', 'abdomen', 'hombros'],
    type: 'reps', equipment: 'Peso corporal', pattern: 'birddog',
    desc: 'En cuadrupedia, extiende brazo y pierna contrarios sin mover la cadera.',
    steps: ['A cuatro patas, manos bajo los hombros y rodillas bajo la cadera.', 'Extiende un brazo al frente y la pierna contraria atrás.', 'Aguanta 2 segundos y vuelve. Alterna.'],
    tips: 'Imagina un vaso de agua en tu zona lumbar.',
    mistakes: ['Arquear la zona lumbar.', 'Girar la cadera.', 'Hacerlo rápido.']
  },
  {
    id: 'superman', name: 'Superman', muscle: 'lumbar', secondary: ['gluteos', 'hombros'],
    type: 'reps', equipment: 'Peso corporal', pattern: 'superman',
    desc: 'Tumbado boca abajo, eleva brazos y piernas a la vez.',
    steps: ['Boca abajo con los brazos estirados al frente.', 'Eleva brazos, pecho y piernas a la vez.', 'Aguanta un segundo y baja.'],
    tips: 'Mirada al suelo para no forzar el cuello.',
    mistakes: ['Echar la cabeza atrás.', 'Subir con impulso.', 'Doblar las rodillas.']
  },

  // ===================== GLÚTEOS =====================
  {
    id: 'puente-gluteo', name: 'Puente de glúteo', muscle: 'gluteos', secondary: ['isquios'],
    type: 'weight', equipment: 'Peso corporal', pattern: 'bridge',
    desc: 'Elevación de cadera tumbado en el suelo. Puede hacerse con barra o disco.',
    steps: ['Boca arriba con las rodillas flexionadas y los pies apoyados.', 'Empuja con los talones elevando la cadera.', 'Aprieta glúteos arriba y baja controlado.'],
    tips: 'Si notas los isquios más que el glúteo, acerca los pies.',
    mistakes: ['Arquear la zona lumbar.', 'Empujar con las puntas.', 'Rodillas hacia dentro.']
  },
  {
    id: 'patada-gluteo-polea', name: 'Patada de glúteo en polea', muscle: 'gluteos', secondary: ['isquios'],
    type: 'weight', equipment: 'Polea', pattern: 'kickback',
    desc: 'Extensión de cadera a una pierna con tobillera en polea baja.',
    steps: ['Tobillera en la polea baja y agárrate a la máquina.', 'Lleva la pierna atrás extendiendo la cadera.', 'Aprieta el glúteo y vuelve controlado.'],
    tips: 'Tronco ligeramente inclinado y abdomen firme.',
    mistakes: ['Arquear la zona lumbar para subir más.', 'Balancear la pierna.', 'Girar la cadera.']
  },
  {
    id: 'abduccion-maquina', name: 'Abducción de cadera en máquina', muscle: 'gluteos', secondary: [],
    type: 'weight', equipment: 'Máquina', pattern: 'abduct',
    desc: 'Separar las piernas contra resistencia sentado. Glúteo medio.',
    steps: ['Siéntate con los cojines por fuera de las rodillas.', 'Abre las piernas lo más posible.', 'Vuelve controlado sin que choquen las placas.'],
    tips: 'Inclinar el tronco adelante enfatiza el glúteo.',
    mistakes: ['Volver de golpe.', 'Balancear el tronco.', 'Recorrido corto.']
  },
  {
    id: 'peso-muerto-sumo', name: 'Peso muerto sumo', muscle: 'gluteos', secondary: ['cuadriceps', 'aductores', 'isquios', 'lumbar'],
    type: 'weight', equipment: 'Barra', pattern: 'hinge',
    desc: 'Peso muerto con los pies muy abiertos y las manos por dentro de las piernas.',
    steps: ['Pies muy abiertos con las puntas hacia fuera y la barra pegada a las espinillas.', 'Agarra la barra por dentro de las piernas con el pecho alto.', 'Empuja el suelo abriendo las rodillas y extiende la cadera.', 'Bloquea arriba y baja controlado.'],
    tips: 'Las rodillas siguen la dirección de los pies.',
    mistakes: ['Rodillas hacia dentro.', 'Cadera demasiado alta al arrancar.', 'Redondear la espalda.']
  },
  {
    id: 'kb-swing-ruso', name: 'Swing a una mano con kettlebell', muscle: 'gluteos', secondary: ['isquios', 'oblicuos', 'antebrazo'],
    type: 'weight', equipment: 'Kettlebell', pattern: 'swing',
    desc: 'Swing con una sola mano: añade trabajo antirrotación.',
    steps: ['Kettlebell en una mano, bisagra de cadera.', 'Proyecta con una extensión explosiva de cadera hasta la altura del pecho.', 'Deja caer y encadena. Cambia de mano.'],
    tips: 'Los hombros se mantienen cuadrados al frente.',
    mistakes: ['Girar el tronco.', 'Subir con el brazo.', 'Sentadilla en lugar de bisagra.']
  },

  // ===================== CUÁDRICEPS =====================
  {
    id: 'sentadilla-frontal', name: 'Sentadilla frontal', muscle: 'cuadriceps', secondary: ['gluteos', 'abdomen'],
    type: 'weight', equipment: 'Barra', pattern: 'squat',
    desc: 'Sentadilla con la barra delante, apoyada en los hombros. Tronco más vertical y más cuádriceps.',
    steps: ['Barra sobre los deltoides delanteros con los codos altos.', 'Baja manteniendo el tronco lo más vertical posible.', 'Sube empujando el suelo con los codos arriba.'],
    tips: 'Si te cuesta el agarre, cruza los brazos sobre la barra.',
    mistakes: ['Dejar caer los codos.', 'Inclinar el tronco y perder la barra.', 'Talones despegados.']
  },
  {
    id: 'sentadilla-goblet', name: 'Sentadilla goblet', muscle: 'cuadriceps', secondary: ['gluteos', 'abdomen'],
    type: 'weight', equipment: 'Kettlebell', pattern: 'goblet',
    desc: 'Sentadilla con una kettlebell o mancuerna sujeta al pecho. Ideal para aprender la técnica.',
    steps: ['Sujeta la kettlebell por las asas a la altura del pecho.', 'Pies a la anchura de los hombros.', 'Baja entre las piernas con el pecho alto.', 'Sube empujando el suelo.'],
    tips: 'Los codos pueden rozar la cara interna de las rodillas abajo.',
    mistakes: ['Separar el peso del pecho.', 'Redondear la espalda.', 'Rodillas hacia dentro.']
  },
  {
    id: 'prensa', name: 'Prensa de piernas', muscle: 'cuadriceps', secondary: ['gluteos', 'isquios'],
    type: 'weight', equipment: 'Máquina', pattern: 'legpress',
    desc: 'Empuje de piernas guiado en máquina inclinada.',
    steps: ['Espalda y cadera pegadas al respaldo, pies en el centro de la plataforma.', 'Quita los seguros y baja la plataforma flexionando las rodillas.', 'Baja hasta unos 90° sin que la cadera se despegue.', 'Empuja hasta casi extender.'],
    tips: 'Pies más altos = más glúteo; más bajos = más cuádriceps.',
    mistakes: ['Bloquear las rodillas arriba.', 'Bajar tanto que la cadera se despega.', 'Rodillas hacia dentro.']
  },
  {
    id: 'extension-cuadriceps', name: 'Extensión de cuádriceps', muscle: 'cuadriceps', secondary: [],
    type: 'weight', equipment: 'Máquina', pattern: 'legext',
    desc: 'Extensión de rodillas sentado en máquina. Aislamiento del cuádriceps.',
    steps: ['Ajusta el respaldo para que la rodilla quede alineada con el eje.', 'Rodillo sobre los tobillos.', 'Extiende las rodillas hasta arriba.', 'Baja controlado.'],
    tips: 'Pausa de un segundo arriba.',
    mistakes: ['Despegar la cadera del asiento.', 'Bajar de golpe.', 'Eje de la máquina mal alineado con la rodilla.']
  },
  {
    id: 'sentadilla-bulgara', name: 'Sentadilla búlgara', muscle: 'cuadriceps', secondary: ['gluteos', 'aductores'],
    type: 'weight', equipment: 'Mancuerna', pattern: 'bulgarian',
    desc: 'Sentadilla a una pierna con el pie trasero apoyado en un banco.',
    steps: ['De espaldas al banco, apoya el empeine del pie trasero.', 'Pie delantero adelantado para que la rodilla no sobrepase mucho la punta.', 'Baja en vertical hasta que la rodilla trasera casi toque el suelo.', 'Sube empujando con la pierna delantera.'],
    tips: 'Tronco algo inclinado = más glúteo; vertical = más cuádriceps.',
    mistakes: ['Pie delantero demasiado cerca del banco.', 'Rodilla delantera hacia dentro.', 'Empujar con la pierna de atrás.']
  },
  {
    id: 'sentadilla-hack', name: 'Sentadilla hack', muscle: 'cuadriceps', secondary: ['gluteos'],
    type: 'weight', equipment: 'Máquina', pattern: 'squat',
    desc: 'Sentadilla en máquina hack con la espalda apoyada.',
    steps: ['Espalda pegada al respaldo y hombros bajo los cojines.', 'Pies en el centro de la plataforma.', 'Baja hasta al menos 90° de rodilla.', 'Sube sin bloquear las rodillas.'],
    tips: 'Permite trabajar el cuádriceps a fondo sin cargar tanto la espalda.',
    mistakes: ['Despegar la cadera del respaldo.', 'Recorrido corto.', 'Talones despegados.']
  },
  {
    id: 'sentadilla-multipower', name: 'Sentadilla en multipower', muscle: 'cuadriceps', secondary: ['gluteos'],
    type: 'weight', equipment: 'Máquina', pattern: 'squat',
    desc: 'Sentadilla con barra guiada (Smith).',
    steps: ['Barra sobre los trapecios y pies ligeramente adelantados.', 'Quita los seguros girando la barra.', 'Baja controlado hasta el paralelo o más.', 'Sube empujando el suelo.'],
    tips: 'Pon los seguros de la máquina a la altura adecuada.',
    mistakes: ['Pies justo debajo de la barra (carga las rodillas).', 'Bajar sin control.', 'Olvidar los seguros.']
  },
  {
    id: 'step-up', name: 'Subida al cajón (step-up)', muscle: 'cuadriceps', secondary: ['gluteos'],
    type: 'weight', equipment: 'Mancuerna', pattern: 'stepup',
    desc: 'Subir a un cajón o banco con una pierna, con o sin mancuernas.',
    steps: ['Apoya todo el pie en el cajón.', 'Sube empujando con la pierna de arriba, sin impulsarte con la de abajo.', 'Baja controlado. Haz todas las repeticiones de una pierna y cambia.'],
    tips: 'Cajón a la altura de la rodilla.',
    mistakes: ['Impulsarse con la pierna de abajo.', 'Rodilla hacia dentro.', 'Bajar dejándose caer.']
  },
  {
    id: 'salto-cajon', name: 'Salto al cajón', muscle: 'cuadriceps', secondary: ['gluteos', 'gemelos'],
    type: 'reps', equipment: 'Cajón', pattern: 'boxjump',
    desc: 'Salto explosivo a un cajón. Potencia de piernas.',
    steps: ['De pie a un paso del cajón.', 'Balancea los brazos y salta con ambas piernas.', 'Aterriza suave en el centro del cajón en media sentadilla.', 'Baja andando, no saltando.'],
    tips: 'La altura no importa tanto como aterrizar bien.',
    mistakes: ['Cajón demasiado alto que obliga a aterrizar en sentadilla profunda.', 'Aterrizar con las rodillas hacia dentro.', 'Bajar saltando hacia atrás.']
  },
  {
    id: 'thruster', name: 'Thruster', muscle: 'cuadriceps', secondary: ['hombros', 'gluteos', 'triceps', 'cardio'],
    type: 'weight', equipment: 'Barra', pattern: 'thruster',
    desc: 'Sentadilla frontal encadenada con un press por encima de la cabeza en un solo movimiento.',
    steps: ['Barra en posición frontal sobre los hombros.', 'Haz una sentadilla frontal.', 'Al subir, usa el impulso para empujar la barra arriba.', 'Baja la barra a los hombros mientras vuelves a bajar.'],
    tips: 'También con mancuernas o kettlebells.',
    mistakes: ['Pararse entre la sentadilla y el press.', 'Arquear la espalda arriba.', 'Codos bajos en la sentadilla.']
  },

  // ===================== ISQUIOTIBIALES =====================
  {
    id: 'curl-femoral-tumbado', name: 'Curl femoral tumbado', muscle: 'isquios', secondary: ['gemelos'],
    type: 'weight', equipment: 'Máquina', pattern: 'legcurl',
    desc: 'Flexión de rodillas boca abajo en máquina.',
    steps: ['Túmbate boca abajo con el rodillo sobre los tobillos.', 'Rodillas justo fuera del borde del banco.', 'Lleva los talones hacia los glúteos.', 'Baja controlado hasta casi estirar.'],
    tips: 'La cadera no debe despegarse del banco.',
    mistakes: ['Levantar la cadera.', 'Bajar de golpe.', 'Recorrido corto.']
  },
  {
    id: 'curl-femoral-sentado', name: 'Curl femoral sentado', muscle: 'isquios', secondary: [],
    type: 'weight', equipment: 'Máquina', pattern: 'seatedcurl',
    desc: 'Flexión de rodillas sentado. Trabaja el isquio en posición más estirada.',
    steps: ['Ajusta el respaldo para que la rodilla quede alineada con el eje.', 'Rodillo sobre los tobillos y el cojín sobre los muslos.', 'Flexiona las rodillas hacia abajo y atrás.', 'Vuelve controlado.'],
    tips: 'Inclinar el tronco ligeramente adelante aumenta el estiramiento.',
    mistakes: ['Despegar los muslos del asiento.', 'Volver de golpe.', 'Eje mal ajustado.']
  },
  {
    id: 'curl-nordico', name: 'Curl nórdico', muscle: 'isquios', secondary: ['gluteos'],
    type: 'reps', equipment: 'Peso corporal', pattern: 'nordic',
    desc: 'De rodillas con los tobillos sujetos, déjate caer hacia delante frenando con los isquios.',
    steps: ['De rodillas sobre una esterilla con los tobillos anclados.', 'Cuerpo recto de rodillas a cabeza.', 'Déjate caer hacia delante lo más despacio posible.', 'Frena con las manos y vuelve arriba ayudándote lo mínimo.'],
    tips: 'Gran prevención de lesiones de isquios. Empieza con pocas repeticiones.',
    mistakes: ['Doblar la cadera.', 'Caer de golpe al principio.', 'Hacer demasiado volumen las primeras semanas.']
  },
  {
    id: 'peso-muerto-mancuernas', name: 'Peso muerto rumano con mancuernas', muscle: 'isquios', secondary: ['gluteos', 'lumbar'],
    type: 'weight', equipment: 'Mancuerna', pattern: 'hinge',
    desc: 'Bisagra de cadera con mancuernas y rodillas casi extendidas.',
    steps: ['De pie con una mancuerna en cada mano delante de los muslos.', 'Lleva la cadera atrás bajando las mancuernas pegadas a las piernas.', 'Baja hasta notar el estiramiento de los isquios.', 'Sube apretando glúteos.'],
    tips: 'Versión a una pierna: más equilibrio y trabajo de glúteo.',
    mistakes: ['Redondear la espalda.', 'Doblar mucho las rodillas.', 'Separar las mancuernas del cuerpo.']
  },

  // ===================== GEMELOS =====================
  {
    id: 'gemelo-sentado', name: 'Elevación de gemelos sentado', muscle: 'gemelos', secondary: [],
    type: 'weight', equipment: 'Máquina', pattern: 'seatedcalf',
    desc: 'Elevación de talones sentado con carga sobre las rodillas. Trabaja más el sóleo.',
    steps: ['Siéntate con las puntas en la plataforma y el cojín sobre los muslos.', 'Baja los talones hasta estirar.', 'Sube lo más alto posible y aguanta un segundo.'],
    tips: 'Series de 12-20 con pausas arriba y abajo.',
    mistakes: ['Rebotar abajo.', 'Recorrido corto.', 'Hacerlo demasiado rápido.']
  },
  {
    id: 'gemelo-prensa', name: 'Gemelos en prensa', muscle: 'gemelos', secondary: [],
    type: 'weight', equipment: 'Máquina', pattern: 'calf',
    desc: 'Extensión de tobillo con las puntas en el borde de la plataforma de la prensa.',
    steps: ['Siéntate en la prensa con las piernas casi extendidas y las puntas en el borde.', 'Deja que la plataforma baje los talones.', 'Empuja con las puntas lo más lejos posible.'],
    tips: 'No quites los seguros si no hace falta; mantén las rodillas casi rectas.',
    mistakes: ['Doblar las rodillas.', 'Recorrido corto.', 'Pies a punto de resbalar de la plataforma.']
  },

  // ===================== ADUCTORES =====================
  {
    id: 'aduccion-maquina', name: 'Aducción de cadera en máquina', muscle: 'aductores', secondary: [],
    type: 'weight', equipment: 'Máquina', pattern: 'adduct',
    desc: 'Cerrar las piernas contra resistencia sentado.',
    steps: ['Siéntate con los cojines por dentro de las rodillas.', 'Junta las piernas apretando los aductores.', 'Abre controlado hasta notar estiramiento.'],
    tips: 'Empieza con un rango cómodo y amplía con las semanas.',
    mistakes: ['Abrir demasiado de golpe.', 'Volver sin control.', 'Despegar la espalda.']
  },
  {
    id: 'zancada-lateral', name: 'Zancada lateral', muscle: 'aductores', secondary: ['cuadriceps', 'gluteos'],
    type: 'weight', equipment: 'Mancuerna', pattern: 'latlunge',
    desc: 'Paso lateral bajando sobre una pierna mientras la otra queda estirada.',
    steps: ['De pie con los pies juntos.', 'Da un paso amplio al lado y baja la cadera atrás sobre esa pierna.', 'La otra pierna queda estirada.', 'Empuja para volver al centro.'],
    tips: 'Puedes sujetar una kettlebell o mancuerna al pecho.',
    mistakes: ['Rodilla hacia dentro.', 'Levantar el talón de la pierna que flexiona.', 'Redondear la espalda.']
  },
  {
    id: 'sentadilla-sumo', name: 'Sentadilla sumo', muscle: 'aductores', secondary: ['gluteos', 'cuadriceps'],
    type: 'weight', equipment: 'Kettlebell', pattern: 'goblet',
    desc: 'Sentadilla con los pies muy abiertos y las puntas hacia fuera, con una kettlebell o mancuerna.',
    steps: ['Pies bastante más anchos que los hombros y puntas hacia fuera.', 'Sujeta la pesa colgando entre las piernas o al pecho.', 'Baja abriendo las rodillas en la dirección de los pies.', 'Sube apretando glúteos.'],
    tips: 'Tronco vertical durante todo el movimiento.',
    mistakes: ['Rodillas hacia dentro.', 'Inclinar el tronco.', 'Recorrido corto.']
  },

  // ===================== CUERPO COMPLETO =====================
  {
    id: 'cargada-potencia', name: 'Cargada de potencia (power clean)', muscle: 'gluteos', secondary: ['isquios', 'trapecio', 'cuadriceps', 'hombros'],
    type: 'weight', equipment: 'Barra', pattern: 'clean',
    desc: 'Levantamiento olímpico: llevar la barra del suelo a los hombros en un movimiento explosivo.',
    steps: ['Posición de peso muerto con agarre algo más ancho que los hombros.', 'Despega la barra controlando hasta pasar las rodillas.', 'Extiende cadera, rodillas y tobillos de forma explosiva y encoge los hombros.', 'Métete bajo la barra y recíbela sobre los hombros con los codos altos en media sentadilla.', 'Ponte de pie.'],
    tips: 'Técnica compleja: aprende con poco peso o con un entrenador.',
    mistakes: ['Tirar con los brazos antes de extender la cadera.', 'Separar la barra del cuerpo.', 'Recibir con los codos bajos.']
  },

  // ===================== CARDIO =====================
  {
    id: 'cinta-correr', name: 'Carrera en cinta', muscle: 'cardio', secondary: ['cuadriceps', 'gemelos', 'isquios'],
    type: 'time', equipment: 'Máquina', pattern: 'run',
    desc: 'Carrera continua o por intervalos en cinta.',
    steps: ['Calienta caminando 3-5 minutos.', 'Sube la velocidad al ritmo objetivo.', 'Zancada corta y cadencia alta, sin agarrarte a las barras.', 'Enfría caminando.'],
    tips: 'Una inclinación del 1% compensa la falta de viento.',
    mistakes: ['Agarrarse a las barras.', 'Zancada demasiado larga aterrizando con el talón por delante.', 'Mirar los pies.']
  },
  {
    id: 'remo-ergometro', name: 'Remo ergómetro', muscle: 'cardio', secondary: ['espalda', 'cuadriceps', 'gluteos'],
    type: 'time', equipment: 'Máquina', pattern: 'rower',
    desc: 'Remo en máquina de aire. Cardio de cuerpo completo.',
    steps: ['Ajusta los pies y agarra el maneral con los brazos estirados.', 'Empuja primero con las piernas, luego inclina el tronco y por último tira con los brazos.', 'Vuelve en orden inverso: brazos, tronco y piernas.'],
    tips: 'Relación aproximada: 60% piernas, 20% tronco, 20% brazos.',
    mistakes: ['Tirar primero con los brazos.', 'Doblar las rodillas antes de que las manos pasen las rodillas en la vuelta.', 'Encorvarse.']
  },
  {
    id: 'eliptica', name: 'Elíptica', muscle: 'cardio', secondary: ['cuadriceps', 'gluteos'],
    type: 'time', equipment: 'Máquina', pattern: 'run',
    desc: 'Cardio de bajo impacto en máquina elíptica.',
    steps: ['Sube con los pies centrados en los pedales.', 'Empuja y tira de los brazos acompañando a las piernas.', 'Mantén el tronco erguido.'],
    tips: 'Buena opción para cardio en días de descanso de piernas.',
    mistakes: ['Apoyarse en los brazos.', 'Resistencia tan baja que no hay trabajo.', 'Ir de puntillas.']
  },
  {
    id: 'bici-estatica', name: 'Bicicleta estática', muscle: 'cardio', secondary: ['cuadriceps', 'gluteos'],
    type: 'time', equipment: 'Máquina', pattern: 'bike',
    desc: 'Pedaleo continuo o por intervalos en bici estática o de spinning.',
    steps: ['Ajusta el sillín a la altura de la cadera.', 'Pedalea con la rodilla casi extendida abajo.', 'Ajusta la resistencia según el objetivo.'],
    tips: 'Si tu bici marca vatios, usa el registro de AirBike.',
    mistakes: ['Sillín demasiado bajo.', 'Balancear la cadera.', 'Resistencia demasiado alta con cadencia muy baja.']
  },
  {
    id: 'comba', name: 'Saltar a la comba', muscle: 'cardio', secondary: ['gemelos', 'hombros'],
    type: 'time', equipment: 'Comba', pattern: 'jumprope',
    desc: 'Saltos continuos con comba. Coordinación y resistencia.',
    steps: ['Codos pegados al cuerpo y la cuerda girada con las muñecas.', 'Salta lo justo para que pase la cuerda, sobre las puntas.', 'Mantén un ritmo constante.'],
    tips: 'Clásico del boxeo: rondas de 3 minutos.',
    mistakes: ['Saltar demasiado alto.', 'Girar la cuerda con los hombros.', 'Aterrizar con los talones.']
  },
  {
    id: 'burpees', name: 'Burpees', muscle: 'cardio', secondary: ['pecho', 'cuadriceps', 'hombros'],
    type: 'reps', equipment: 'Peso corporal', pattern: 'burpee',
    desc: 'Agacharse, saltar a plancha, recoger y saltar. Acondicionamiento de cuerpo completo.',
    steps: ['Agáchate y apoya las manos en el suelo.', 'Salta con los pies atrás a plancha (puedes añadir flexión).', 'Recoge los pies hacia las manos.', 'Salta con los brazos arriba.'],
    tips: 'Mantén un ritmo que puedas sostener toda la serie.',
    mistakes: ['Dejar caer la cadera en la plancha.', 'Aterrizar con las piernas rígidas.', 'Redondear la espalda al agacharse.']
  },
  {
    id: 'jumping-jacks', name: 'Jumping jacks', muscle: 'cardio', secondary: ['hombros', 'gemelos'],
    type: 'time', equipment: 'Peso corporal', pattern: 'jack',
    desc: 'Saltos abriendo y cerrando brazos y piernas. Calentamiento clásico.',
    steps: ['De pie con los brazos a los lados.', 'Salta abriendo piernas y subiendo los brazos por encima de la cabeza.', 'Salta de nuevo cerrando.'],
    tips: 'Úsalo para subir pulsaciones en el calentamiento.',
    mistakes: ['Aterrizar con los talones.', 'Brazos a medio recorrido.', 'Rodillas rígidas.']
  },
  {
    id: 'cuerdas-batalla', name: 'Cuerdas de batalla', muscle: 'cardio', secondary: ['hombros', 'antebrazo', 'abdomen'],
    type: 'time', equipment: 'Cuerdas', pattern: 'ropes',
    desc: 'Ondas alternas con cuerdas pesadas. Intervalos de alta intensidad.',
    steps: ['Media sentadilla con una cuerda en cada mano.', 'Sube y baja los brazos alternando a ritmo alto.', 'Mantén las ondas hasta el anclaje.'],
    tips: 'Intervalos de 20-30 s a tope.',
    mistakes: ['Ponerse de pie recto y cargar la espalda.', 'Ondas pequeñas que no llegan al anclaje.', 'Aguantar la respiración.']
  },
  {
    id: 'empuje-trineo', name: 'Empuje de trineo', muscle: 'cardio', secondary: ['cuadriceps', 'gluteos', 'gemelos'],
    type: 'carry', equipment: 'Trineo', pattern: 'sled',
    desc: 'Empujar un trineo cargado. Potencia y acondicionamiento sin impacto.',
    steps: ['Agarra los postes con los brazos estirados y el cuerpo inclinado.', 'Empuja dando pasos cortos y potentes.', 'Mantén la espalda neutra.'],
    tips: 'Apunta los kg y los pasos (o metros) de cada tramo.',
    mistakes: ['Pasos demasiado largos.', 'Redondear la espalda.', 'Ir de puntillas sin empujar con todo el pie.']
  }
];

BUILTIN_EXERCISES.push(...GYM_EXERCISES);
