/* ============================================================
   Test de Moss · script.js
   Adaptabilidad Social — Habilidades Interpersonales
   ============================================================ */

/* ════════════════════════════════════════════════════════════
   FONDO — Canvas de estrellas
   ════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('stars');
  const ctx    = canvas.getContext('2d', { alpha: true });
  let W, H, stars = [];
  const DPR = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    canvas.width  = Math.floor(W * DPR);
    canvas.height = Math.floor(H * DPR);
    canvas.style.width  = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const n = Math.max(90, Math.min(220, Math.floor(120 * (W * H) / (1200 * 700))));
    stars = Array.from({ length: n }, () => ({
      x:  Math.random() * W,   y:  Math.random() * H,
      r:  Math.random() * 1.35 + 0.25,
      a:  Math.random() * 0.6  + 0.15,
      vx: (Math.random() - 0.5) * 0.06,
      vy: (Math.random() - 0.5) * 0.06,
      tw: Math.random() * 0.012 + 0.003,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const g = ctx.createRadialGradient(W*.75, H*.35, 0, W*.75, H*.35, Math.max(W,H)*.8);
    g.addColorStop(0,    'rgba(225,123,215,0.10)');
    g.addColorStop(0.35, 'rgba(107,225,227,0.08)');
    g.addColorStop(1,    'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (const s of stars) {
      s.x += s.vx; s.y += s.vy;
      if (s.x < -10) s.x = W + 10; if (s.x > W + 10) s.x = -10;
      if (s.y < -10) s.y = H + 10; if (s.y > H + 10) s.y = -10;
      s.a += Math.sin((s.x + s.y) * 0.002) * s.tw;
      const alpha = Math.max(0.08, Math.min(0.85, s.a));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(254,254,255,${alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  resize(); draw();
  window.addEventListener('resize', resize);
});


/* ════════════════════════════════════════════════════════════
   CONSTANTES
   ════════════════════════════════════════════════════════════ */
const GAS_URL     = 'https://script.google.com/macros/s/AKfycbxFJNIoZHPunWmoe1C79G-LTnexmz7TCu00DPKWDTCfTHQ36Vs7ucI4vSa7JwEMBR9D/exec';
const HOJA        = 'Respuestas';
const SESSION_KEY = 'moss_sesion';
const LETRAS      = ['a', 'b', 'c', 'd'];


/* ════════════════════════════════════════════════════════════
   PREGUNTAS — 30 ítems exactos del cuadernillo oficial
   ════════════════════════════════════════════════════════════ */
const PREGUNTAS = [
  {
    n: 1,
    texto: 'Se le ha asignado un puesto en una gran empresa. La mejor forma de establecer relaciones amistosas y cordiales con sus nuevos compañeros será:',
    opciones: [
      'Evitando tomar nota de los errores en que incurran.',
      'Hablando bien de ellos al jefe.',
      'Mostrando interés en el trabajo de ellos.',
      'Pidiéndoles les permitan hacer los trabajos que usted puede hacer mejor.',
    ],
  },
  {
    n: 2,
    texto: 'Tiene usted un empleado muy eficiente pero que constantemente se queja del trabajo; sus quejas producen mal efecto en los demás empleados. Lo mejor sería:',
    opciones: [
      'Pedir a los demás empleados que no hagan caso.',
      'Averiguar la causa de esa actitud y procurar su modificación.',
      'Cambiarlo de departamento donde quede a cargo de otro jefe.',
      'Permitirle planear lo más posible acerca de su trabajo.',
    ],
  },
  {
    n: 3,
    texto: 'Un empleado de 60 años de edad que ha sido leal a la empresa durante 25 años se queja del exceso de trabajo. Lo mejor sería:',
    opciones: [
      'Decirle que vuelva a su trabajo porque si no será desvinculado.',
      'Despedirlo, substituyéndolo por alguien más joven.',
      'Darle un aumento de sueldo que evite que continúe quejándose.',
      'Aminorar su trabajo.',
    ],
  },
  {
    n: 4,
    texto: 'Uno de los socios, sin autoridad sobre usted, le ordena haga algo en forma bien distinta de lo que planeaba. ¿Qué haría usted?',
    opciones: [
      'Acatar la orden y no armar mayor revuelo.',
      'Ignorar las indicaciones y hacerlo según había planeado.',
      'Decirle que esto no es asunto que a usted le interesa y que usted hará las cosas a su modo.',
      'Decirle que lo haga él mismo.',
    ],
  },
  {
    n: 5,
    texto: 'Usted visita a un amigo íntimo que ha estado enfermo por algún tiempo. Lo mejor sería:',
    opciones: [
      'Platicarle sus diversiones recientes.',
      'Platicarle nuevas cosas referentes a sus amigos mutuos.',
      'Comentar su enfermedad.',
      'Enfatizar lo mucho que le apena verle enfermo.',
    ],
  },
  {
    n: 6,
    texto: 'Trabaja usted en una industria y su jefe quiere que tome un curso relacionado con su carrera pero que sea compatible con el horario de su trabajo. Lo mejor sería:',
    opciones: [
      'Continuar normalmente su carrera e informar al jefe sí pregunta.',
      'Explicar la situación u obtener su opinión en cuanto a la importancia relativa de ambas situaciones.',
      'Dejar la escuela en relación a los intereses del trabajo.',
      'Asistir en forma alterna y no hacer comentarios.',
    ],
  },
  {
    n: 7,
    texto: 'Un agente viajero con 15 años de antigüedad decide, presionado por su familia, sentar raíces. Se le cambia a las oficinas generales. Es de esperar que:',
    opciones: [
      'Guste de los descansos del trabajo de oficina.',
      'Se sienta inquieto por la rutina de la oficina.',
      'Busque otro trabajo.',
      'Resulte muy ineficiente en el trabajo de oficina.',
    ],
  },
  {
    n: 8,
    texto: 'Tiene dos invitados a cenar, el uno radical y el otro conservador. Surge una acalorada discusión respecto a la política. Lo mejor sería:',
    opciones: [
      'Tomar partido.',
      'Intentar cambiar de tema.',
      'Intervenir dando los propios puntos de vista y mostrar donde ambos pecan de extremosos.',
      'Pedir cambien de tema para evitar mayor discusión.',
    ],
  },
  {
    n: 9,
    texto: 'Un joven invita a una dama al teatro; al llegar se percata de que ha olvidado la cartera. Sería mejor:',
    opciones: [
      'Tratar de obtener boletos dejando el reloj en prenda.',
      'Buscar a algún amigo a quien pedir prestado.',
      'Decidir de acuerdo con ella lo procedente.',
      'Dar una excusa plausible para ir a casa por dinero.',
    ],
  },
  {
    n: 10,
    texto: 'Usted ha tenido experiencia como vendedor y acaba de conseguir de una tienda un empleo. La mejor forma de relacionarse con los empleados del departamento sería:',
    opciones: [
      'Permitirle hacer la mayoría de las ventas por unos días en tanto observa sus métodos.',
      'Tratar de instituir los métodos que anteriormente le fueron útiles.',
      'Adaptarse mejor a las condiciones y aceptar consejos de sus compañeros.',
      'Pedir al jefe todo el consejo necesario.',
    ],
  },
  {
    n: 11,
    texto: 'Es usted un joven empleado que va a comer con una maestra a quien conoce superficialmente. Lo mejor sería iniciar la conversación acerca de:',
    opciones: [
      'Algún tópico de actualidad.',
      'Algún aspecto interesante de su propio trabajo.',
      'Las tendencias actuales en el terreno docente.',
      'Las sociedades de padres de familia.',
    ],
  },
  {
    n: 12,
    texto: 'Una señora de especiales méritos que por largo tiempo ha dirigido trabajos benéficos dejando las labores de su casa a cargo de la servidumbre, se cambia a otra población. Es de esperarse que ella:',
    opciones: [
      'Se sienta insatisfecha de su nuevo hogar.',
      'Se interese más por los trabajos domésticos.',
      'Intervenga poco a poco en la vida de la comunidad, continuando así sus intereses.',
      'Adopte nuevos intereses en la nueva comunidad.',
    ],
  },
  {
    n: 13,
    texto: 'Quiere pedirle un favor a un conocido con quien tiene poca confianza. La mejor forma de lograrlo sería:',
    opciones: [
      'Haciéndole creer que será él quien se beneficie más.',
      'Enfatice la importancia que para usted tiene que se le conceda.',
      'Ofrecer algo de retribución.',
      'Decir que lo que desea en forma breve indicando los motivos.',
    ],
  },
  {
    n: 14,
    texto: 'Un joven de 24 años gasta bastante tiempo y dinero en diversiones; solo ha hecho ver que así no logrará el éxito en el trabajo. Probablemente cambie sus costumbres si:',
    opciones: [
      'Sus hábitos nocturnos lesionan su salud.',
      'Sus amigos enfatizan el daño que se hace a sí mismo.',
      'Su jefe se da cuenta y lo previene.',
      'Se interesa en el desarrollo de alguna fase de su trabajo.',
    ],
  },
  {
    n: 15,
    texto: 'Tras de haber hecho un buen número de favores a un amigo, este empieza a dar por hecho que usted será quien le resuelva todas sus pequeñas dificultades. La mejor forma de readaptar la situación sin ofenderle sería:',
    opciones: [
      'Explicar el daño que se está causando.',
      'Pedir a un amigo mutuo que trate de arreglar las cosas.',
      'Ayudarle una vez más pero de tal manera que sienta que mejor hubiera sido no haberlo solicitado.',
      'Darle una excusa para no seguir ayudándole.',
    ],
  },
  {
    n: 16,
    texto: 'Una persona recién ascendida a un mejor puesto de autoridad lograría mejor sus metas y la buena voluntad de los empleados:',
    opciones: [
      'Tratando de que cada empleado entienda qué es la verdadera eficiencia.',
      'Ascendiendo cuanto antes a quienes considere lo merezcan.',
      'Preguntando confidencialmente a cada empleado en cuanto a los cambios que estiman necesarios.',
      'Seguir los sistemas del anterior jefe y gradualmente hacer los cambios necesarios.',
    ],
  },
  {
    n: 17,
    texto: 'Vive a 15 km. del centro y ha ofrecido llevar de regreso a un amigo a las 16:00 p.m.; él lo espera desde las 15:00 y a las 16:00 horas usted se entera que no podrá salir antes de las 17:30. Sería mejor:',
    opciones: [
      'Pedirle un taxi.',
      'Explicarle y dejar que él decida.',
      'Pedirle que espere hasta las 17:30 horas.',
      'Proponerle que se lleve su auto.',
    ],
  },
  {
    n: 18,
    texto: 'Es usted un ejecutivo y dos de sus empleados se llevan mal; ambos son eficientes. Lo mejor sería:',
    opciones: [
      'Despedir al menos eficiente.',
      'Dar trabajo en común que a ambos interese.',
      'Hacerles ver el daño que se hacen.',
      'Darles trabajos distintos.',
    ],
  },
  {
    n: 19,
    texto: 'El señor González ha estado conservando su puesto subordinado por 10 años; desempeña su trabajo callado y confidencialmente y se le extrañará cuando se vaya. De obtener el trabajo en otra empresa, muy probablemente:',
    opciones: [
      'Asuma fácilmente responsabilidad como supervisor.',
      'Haga ver de inmediato su valor.',
      'Sea lento para abrirse las necesarias oportunidades.',
      'Renuncie ante la más ligera crítica de su trabajo.',
    ],
  },
  {
    n: 20,
    texto: 'Va usted a ser maestro de ceremonias en una cena el próximo sábado; día en que por la mañana, debido a enfermedad de su familia, se ve imposibilitado para asistir. Lo mejor sería:',
    opciones: [
      'Cancelar la cena.',
      'Encontrar quien lo sustituya.',
      'Detallar los planes que tenía y evitarlos.',
      'Enviar una nota explicando la causa de su ausencia.',
    ],
  },
  {
    n: 21,
    texto: 'En igualdad de circunstancias, el empleado que mejor se adapta a un nuevo puesto es aquel que:',
    opciones: [
      'Ha sido bueno en puestos anteriores.',
      'Ha tenido éxito durante 10 años en su puesto.',
      'Tiene sus propias ideas e invariablemente se rige por ellas.',
      'Cuenta con una buena recomendación de su jefe anterior.',
    ],
  },
  {
    n: 22,
    texto: 'Un conocido le platica acerca de una afición que él tiene; su conversación le aburre. Lo mejor sería:',
    opciones: [
      'Escuchar de manera cortés, pero aburrida.',
      'Escuchar con fingido interés.',
      'Decirle francamente que el tema no le interesa.',
      'Mirar el reloj con impaciencia.',
    ],
  },
  {
    n: 23,
    texto: 'Es usted un empleado ordinario en una oficina grande. El jefe entra cuando usted lee en vez de trabajar. Lo mejor sería:',
    opciones: [
      'Doblar el periódico y volver al trabajo.',
      'Pretender que obtiene recortes necesarios al trabajo.',
      'Tratar de interesar al jefe leyéndole un encabezado importante.',
      'Seguir leyendo sin mostrar embarazo.',
    ],
  },
  {
    n: 24,
    texto: 'Es usted un maestro de primaria. Camino a la escuela, tras de la primera nevada, algunos de sus alumnos lanzan bolas de nieve. Desde el punto de vista de la buena administración escolar, usted debería:',
    opciones: [
      'Castigarle ahí mismo por su indisciplina.',
      'Decirles que de volverlo a hacer los castigará.',
      'Pasar la queja a sus padres.',
      'Tomarlo como broma y no hacer caso al respecto.',
    ],
  },
  {
    n: 25,
    texto: 'Preside el Comité de Mejoras Materiales en su colonia; las últimas reuniones han sido de escasa asistencia. Se mejoraría la asistencia:',
    opciones: [
      'Visitando vecinos prominentes explicándoles los problemas.',
      'Avisar de un programa interesante para la reunión.',
      'Poner avisos en los lugares públicos.',
      'Enviar avisos personales.',
    ],
  },
  {
    n: 26,
    texto: 'Salinas, eficiente pero de esos que "todo lo saben", critica a Montoya; el jefe opina que la idea de Montoya ahorra tiempo. Probablemente Salinas:',
    opciones: [
      'Pida otro trabajo al jefe.',
      'Lo haga a su modo sin comentarios.',
      'Lo haga con Montoya, pero siga criticándolo.',
      'Lo haga con Montoya, pero mal a propósito.',
    ],
  },
  {
    n: 27,
    texto: 'Un hombre de 64 años tuvo algún éxito cuando joven como político; sus modos directos le han impedido descollar los últimos 20 años. Lo más probable es que:',
    opciones: [
      'Persista en su manera de ser.',
      'Cambie para lograr éxito.',
      'Forme un nuevo partido político.',
      'Abandone la política por inmoral.',
    ],
  },
  {
    n: 28,
    texto: 'Es usted un joven que encuentra en la calle a una mujer de más edad a quien apenas conoce y que parece haber estado llorando. Lo mejor sería:',
    opciones: [
      'Preguntarle por qué está triste.',
      'Pasarle el brazo por el hombro y consolarla.',
      'Simular no advertir su pena.',
      'Simular no haberla visto.',
    ],
  },
  {
    n: 29,
    texto: 'Un compañero flojea de tal manera que a usted le toca más trabajo del que le corresponde. La mejor forma de conservar las relaciones sería:',
    opciones: [
      'Explicar el caso al jefe cortésmente.',
      'Cortésmente indicarle que debe hacer lo que le corresponde o que usted se quejará con el jefe.',
      'Hacer tanto como pueda eficientemente y no decir nada del caso al jefe.',
      'Hacer lo suyo y dejar pendiente lo que el compañero no haga.',
    ],
  },
  {
    n: 30,
    texto: 'Se le ha asignado un puesto ejecutivo en una organización. Para ganar el respeto y la admiración de sus subordinados, sin perjuicio de sus planes, habría que:',
    opciones: [
      'Ceder en todos los pequeños puntos posibles.',
      'Tratar de convencerlos de todas sus ideas.',
      'Ceder parcialmente en todas las cuestiones importantes.',
      'Abogar por muchas reformas.',
    ],
  },
];


/* ════════════════════════════════════════════════════════════
   ESTADO — persistido en localStorage
   ════════════════════════════════════════════════════════════ */
let estado = (() => {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return {
    nombre: '', apellido: '', correo: '',
    respuestas: {},   // { n: opcionIdx (0-based) }
    pregActual: 0,    // índice dentro de PREGUNTAS (0-29)
    iniciado: false,
  };
})();

let timerStart = 0;
let bloqueado  = false;

function save() {
  try { localStorage.setItem(SESSION_KEY, JSON.stringify(estado)); } catch (_) {}
}


/* ════════════════════════════════════════════════════════════
   PANTALLAS
   ════════════════════════════════════════════════════════════ */
const IDS = ['sReg', 'sInstr', 'sTest', 'sLoading', 'sFin'];

function show(id) {
  IDS.forEach(s => {
    const el = document.getElementById(s);
    if (el) s === id ? el.classList.remove('hidden') : el.classList.add('hidden');
  });
}


/* ════════════════════════════════════════════════════════════
   REGISTRO
   ════════════════════════════════════════════════════════════ */
function goInstrucciones() {
  const n = document.getElementById('iNombre').value.trim();
  const a = document.getElementById('iApellido').value.trim();
  const c = document.getElementById('iCorreo').value.trim();
  if (!n || !a || !c)                       { alert('Por favor complete todos los campos.'); return; }
  if (!c.includes('@') || !c.includes('.')) { alert('Ingrese un correo válido.'); return; }
  estado.nombre = n; estado.apellido = a; estado.correo = c;
  save();
  show('sInstr');
}


/* ════════════════════════════════════════════════════════════
   INSTRUCCIONES → TEST
   ════════════════════════════════════════════════════════════ */
function goTest() {
  estado.respuestas = {};
  estado.pregActual = 0;
  estado.iniciado   = true;
  timerStart        = Date.now();
  save();
  show('sTest');
  renderPregunta();
}


/* ════════════════════════════════════════════════════════════
   RENDER — una pregunta a la vez
   ════════════════════════════════════════════════════════════ */
function renderPregunta() {
  bloqueado = false;
  const preg = PREGUNTAS[estado.pregActual];
  const sel  = estado.respuestas[preg.n]; // undefined o 0-based

  /* Progreso */
  const pct = Math.round((estado.pregActual / PREGUNTAS.length) * 100);
  document.getElementById('progFill').style.width = pct + '%';
  document.getElementById('progPct').textContent  = pct + '%';
  document.getElementById('progNum').textContent  = `Pregunta ${estado.pregActual + 1} de ${PREGUNTAS.length}`;

  /* Botón atrás */
  document.getElementById('btnPrev').disabled = (estado.pregActual === 0);

  /* Opciones */
  let opcionesHtml = '';
  preg.opciones.forEach((op, opIdx) => {
    const isSelected = sel === opIdx;
    opcionesHtml += `
      <div class="opt-card ${isSelected ? 'selected' : ''}" onclick="responder(${opIdx})">
        <div class="opt-radio"><div class="opt-radio-dot"></div></div>
        <span class="opt-letra">${LETRAS[opIdx]}.</span>
        <span class="opt-texto">${op}</span>
      </div>`;
  });

  document.getElementById('itemContainer').innerHTML = `
    <div class="item-card fade-up">
      <div class="item-badge">
        <div class="item-badge-dot"></div>
        Pregunta ${preg.n} de 30
      </div>
      <p class="text-sm font-semibold text-gray-800 leading-snug mb-4">${preg.texto}</p>
      <div class="space-y-2">${opcionesHtml}</div>
    </div>`;

  window.scrollTo({ top: 0, behavior: 'smooth' });
}


/* ════════════════════════════════════════════════════════════
   RESPONDER — selecciona y avanza automáticamente
   ════════════════════════════════════════════════════════════ */
function responder(opIdx) {
  if (bloqueado) return;
  bloqueado = true;

  const preg = PREGUNTAS[estado.pregActual];
  estado.respuestas[preg.n] = opIdx;
  save();

  /* Marcar visualmente */
  document.querySelectorAll('.opt-card').forEach((el, i) => {
    el.classList.toggle('selected', i === opIdx);
    el.style.pointerEvents = 'none';
  });

  /* Avanzar en 380ms */
  setTimeout(() => {
    if (estado.pregActual < PREGUNTAS.length - 1) {
      estado.pregActual++;
      save();
      renderPregunta();
    } else {
      enviar();
    }
  }, 380);
}


/* ════════════════════════════════════════════════════════════
   VOLVER A LA PREGUNTA ANTERIOR
   ════════════════════════════════════════════════════════════ */
function navAnt() {
  if (estado.pregActual > 0) {
    estado.pregActual--;
    save();
    renderPregunta();
  }
}


/* ════════════════════════════════════════════════════════════
   FORMATO TIEMPO
   ════════════════════════════════════════════════════════════ */
function segsAStr(segs) {
  return `${Math.floor(segs / 60)}m ${segs % 60}s`;
}


/* ════════════════════════════════════════════════════════════
   ENVÍO — JSON via no-cors
   Formato: {Xm Ys - 1,2,3,...} (opción elegida 1-based por pregunta)
   ════════════════════════════════════════════════════════════ */
async function enviar() {
  show('sLoading');

  const now   = new Date();
  const fecha = now.toLocaleDateString('es-AR', {
    day: '2-digit', month: '2-digit', year: 'numeric',
  }) + ', ' + now.toLocaleTimeString('es-AR', {
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
  });

  const segsTotal = Math.floor((Date.now() - timerStart) / 1000);
  const tiempoStr = segsAStr(segsTotal);

  /* Respuestas: opción elegida (1-based) en orden de pregunta 1-30 */
  const vals = PREGUNTAS
    .map(p => estado.respuestas[p.n] !== undefined ? (estado.respuestas[p.n] + 1) : '')
    .join(',');

  const respStr = `{${tiempoStr} - ${vals}}`;
  const fila    = [fecha, estado.nombre, estado.apellido, estado.correo, respStr];

  try {
    await fetch(GAS_URL, {
      method:  'POST',
      mode:    'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ nombreHoja: HOJA, fila }),
    });
  } catch (e) { console.error('GAS error:', e); }

  const nombre = estado.nombre + ' ' + estado.apellido;

  document.getElementById('finMsg').innerHTML =
    `Las respuestas de <strong>${nombre}</strong> han sido registradas correctamente.<br>
     El profesional a cargo podrá revisarlas en el panel de administración.`;

  localStorage.removeItem(SESSION_KEY);
  estado = { nombre: '', apellido: '', correo: '', respuestas: {}, pregActual: 0, iniciado: false };

  show('sFin');
}


/* ════════════════════════════════════════════════════════════
   REINICIAR
   ════════════════════════════════════════════════════════════ */
function reiniciar() {
  localStorage.removeItem(SESSION_KEY);
  estado = { nombre: '', apellido: '', correo: '', respuestas: {}, pregActual: 0, iniciado: false };
  ['iNombre', 'iApellido', 'iCorreo'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  show('sReg');
}


/* ════════════════════════════════════════════════════════════
   RESTAURAR SESIÓN al recargar
   ════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  if (estado.iniciado) { show('sTest'); renderPregunta(); }
});