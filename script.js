// ==========================================
// 1. CAMBIO DE PESTAÑAS EN EL SIMULADOR
// ==========================================
const demoTabs = document.querySelectorAll('.demo-tab');
const demoPanels = document.querySelectorAll('.demo-panel');

function cambiarModoDemo(targetId) {
  demoTabs.forEach(tab => {
    tab.classList.toggle('active', tab.getAttribute('data-target') === targetId);
  });
  demoPanels.forEach(panel => {
    panel.classList.toggle('active', panel.id === targetId);
  });
}

demoTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    cambiarModoDemo(tab.getAttribute('data-target'));
  });
});

// ==========================================
// 2. INTERFAZ COTIDIANO: RUTAS Y CONTRASTE SOLAR
// ==========================================
function mostrarRutaCotidiano(destino, transporte, tiempo, estado) {
  const box = document.getElementById('resultado-cotidiano');
  const titulo = document.getElementById('res-cot-titulo');
  const badge = document.getElementById('res-cot-badge');
  const texto = document.getElementById('res-cot-texto');

  box.classList.remove('hidden');
  titulo.textContent = `Destino: ${destino}`;

  if (estado === 'red') {
    box.style.borderColor = '#DC2626';
    box.style.backgroundColor = '#FEF2F2';
    badge.className = 'tag-status st-red';
    badge.textContent = 'SUSPENDIDO';
    texto.innerHTML = `<strong>Alerta:</strong> El ${transporte} tiene el tramo Este cerrado por obras. <strong>Recomendación:</strong> No acuda al paradero; tome el Corredor Azul a 2 cuadras.`;
  } else {
    box.style.borderColor = '#15803D';
    box.style.backgroundColor = '#F0FDF4';
    badge.className = 'tag-status st-green';
    badge.textContent = 'RUTA ÓPTIMA';
    texto.innerHTML = `<strong>Transporte:</strong> ${transporte} • <strong>Tiempo estimado:</strong> ${tiempo}. Unidad operando con normalidad.`;
  }
}

const btnContraste = document.getElementById('btn-contraste-sol');
let contrasteActivo = true;
btnContraste.addEventListener('click', () => {
  contrasteActivo = !contrasteActivo;
  btnContraste.textContent = contrasteActivo
    ? '☀️ Contraste Solar: ON'
    : '🌤️ Contraste Normal';
  document.body.style.filter = contrasteActivo ? 'contrast(1.06)' : 'none';
});

// ==========================================
// 3. INTERFAZ OCUPADO: VOZ REAL Y SIMULADA
// ==========================================
const btnMic = document.getElementById('btn-microfono');
const micEstadoTexto = document.getElementById('mic-estado-texto');
const textoUsuarioVoz = document.getElementById('texto-usuario-voz');
const textoRespuestaVoz = document.getElementById('texto-respuesta-voz');

function hablarRespuesta(mensaje) {
  textoRespuestaVoz.textContent = mensaje;
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const voz = new SpeechSynthesisUtterance(mensaje);
    voz.lang = 'es-ES';
    voz.rate = 1.05;
    window.speechSynthesis.speak(voz);
  }
}

function ejecutarComandoVoz(consulta) {
  textoUsuarioVoz.textContent = `"${consulta}"`;
  const q = consulta.toLowerCase();

  let respuesta = 'Los corredores principales funcionan con normalidad. El próximo autobús pasa en 4 minutos.';
  if (q.includes('ciclovía')) {
    respuesta = 'La ciclovía de la avenida Arequipa está completamente despejada y segura para circular.';
  } else if (q.includes('bicicleta')) {
    respuesta = 'En la estación número 14 quedan 2 bicicletas públicas disponibles y 8 espacios libres.';
  } else if (q.includes('metropolitano') || q.includes('bus')) {
    respuesta = 'El Metropolitano Troncal opera con normalidad. La próxima unidad llega en 3 minutos.';
  } else if (q.includes('rojo') || q.includes('problema')) {
    respuesta = 'Atención: El Corredor Rojo tiene el tramo Este suspendido por obras. Usa el Corredor Azul.';
  }

  hablarRespuesta(respuesta);
}

btnMic.addEventListener('click', () => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    ejecutarComandoVoz('¿Hay algún problema con el Corredor Rojo hoy?');
    return;
  }

  const rec = new SpeechRecognition();
  rec.lang = 'es-ES';
  rec.start();

  btnMic.classList.add('active-mic');
  micEstadoTexto.textContent = 'ESCUCHANDO...';

  rec.onresult = (e) => {
    ejecutarComandoVoz(e.results[0][0].transcript);
  };

  rec.onend = () => {
    btnMic.classList.remove('active-mic');
    micEstadoTexto.textContent = 'TOCAR Y HABLAR';
  };
});

// ==========================================
// 4. INTERFAZ ADULTO MAYOR: GUIADO SIMPLE
// ==========================================
function elegirDestinoMayor(destino, bus, tarifa, semaforo) {
  document.getElementById('mayor-paso-1').classList.add('hidden');
  document.getElementById('mayor-paso-2').classList.remove('hidden');
  document.getElementById('mayor-paso-label').textContent = 'Paso 2 de 2 • Listo para viajar';

  document.getElementById('mayor-destino-titulo').textContent = `Destino: ${destino}`;
  document.getElementById('mayor-bus').textContent = bus;
  document.getElementById('mayor-tarifa').textContent = tarifa;

  const aviso = document.getElementById('mayor-semaforo-aviso');
  if (semaforo === 'green') {
    aviso.style.backgroundColor = '#16A34A';
    aviso.textContent = '✅ PUEDE SALIR TRANQUILO: El autobús está pasando con normalidad.';
  } else if (semaforo === 'orange') {
    aviso.style.backgroundColor = '#EA580C';
    aviso.textContent = '⚠️ ESPERE UNOS MINUTOS EN CASA: Hay tráfico lento y el autobús tardará 15 minutos.';
  } else {
    aviso.style.backgroundColor = '#DC2626';
    aviso.textContent = '🛑 NO SALGA TODAVÍA: Esta ruta está suspendida por reparaciones en la pista.';
  }
}

function reiniciarMayor() {
  document.getElementById('mayor-paso-2').classList.add('hidden');
  document.getElementById('mayor-paso-1').classList.remove('hidden');
  document.getElementById('mayor-paso-label').textContent = 'Paso 1 de 2 • Sin formularios';
}

// ==========================================
// 5. FEEDBACK EN TIEMPO REAL ROTATIVO
// ==========================================
const alertasLive = [
  'FEEDBACK EN TIEMPO REAL: Corredor Azul pasando cada 4 min • Ciclovía Av. Arequipa libre.',
  'ALERTA EN VIVO: Corredor Rojo Tramo Este suspendido por obras • Evite acudir al paradero.',
  'ACTUALIZACIÓN: Estación de Bicicletas #14 con 2 unidades disponibles • Metropolitano operando normal.'
];
let idx = 0;
setInterval(() => {
  idx = (idx + 1) % alertasLive.length;
  document.getElementById('app-ticker-msg').textContent = alertasLive[idx];
}, 5500);