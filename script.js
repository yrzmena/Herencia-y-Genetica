/* =====================================================
   ZONA INTERACTIVA: MITOS DE LA GENÉTICA
   =====================================================
   Aquí puedes editar fácilmente los mitos, cambiar la
   pregunta, la respuesta correcta o la explicación.
   ===================================================== */

// === DATOS DE LOS MITOS ===
const myths = [
  {
    emoji: '🧬',
    text: 'El ADN de todos los seres humanos es casi idéntico.',
    answer: true,
    explanation: 'Más del 99.9% del ADN es igual entre todas las personas; lo que cambia son pequeñas variaciones.'
  },
  {
    emoji: '👁️',
    text: 'El color de ojos depende de un solo gen.',
    answer: false,
    explanation: 'Intervienen varios genes que regulan la producción de pigmentos.'
  },
  {
    emoji: '🧬',
    text: 'Los hijos heredan el 50% del ADN de cada padre.',
    answer: true,
    explanation: 'Cada padre aporta la mitad del material genético en la reproducción sexual.'
  },
  {
    emoji: '🧠',
    text: 'La genética es el único factor que define la personalidad.',
    answer: false,
    explanation: 'El ambiente, la educación y las experiencias también influyen en la personalidad.'
  },
  {
    emoji: '👀',
    text: 'Dos padres con ojos cafés pueden tener un hijo con ojos azules.',
    answer: true,
    explanation: 'Si ambos portan genes recesivos para ojos claros, es posible.'
  },
  {
    emoji: '🧪',
    text: 'Las pruebas de ADN pueden determinar parentesco con alta precisión.',
    answer: true,
    explanation: 'Comparan marcadores genéticos y tienen una precisión muy alta.'
  },
  {
    emoji: '🧬',
    text: 'Los genes siempre determinan exactamente cómo será una persona.',
    answer: false,
    explanation: 'La expresión genética puede variar según el ambiente y otros factores.'
  },
  {
    emoji: '👶',
    text: 'Los gemelos idénticos tienen exactamente el mismo ADN.',
    answer: true,
    explanation: 'Provienen del mismo óvulo fecundado, por eso comparten el mismo material genético.'
  },
  {
    emoji: '👨‍👩‍👧',
    text: 'Solo uno de los padres transmite información genética a los hijos.',
    answer: false,
    explanation: 'Ambos padres aportan la misma cantidad de ADN; no hay uno más importante que otro.'
  },
  {
    emoji: '🧫',
    text: 'El ADN puede cambiar con el tiempo por factores ambientales.',
    answer: true,
    explanation: 'Algunos cambios pueden ocurrir por mutaciones o influencias externas.'
  }
];

// === ESTADO DEL JUEGO ===
let currentIndex = 0;
let score = 0;
let correctCount = 0;
let userAnswers = [];

// === CARGAR MITO ACTUAL ===
function loadMyth(){
  const m = myths[currentIndex];
  document.getElementById('mythNumber').textContent = currentIndex + 1;
  document.getElementById('mythEmoji').textContent = m.emoji;
  document.getElementById('mythStatement').textContent = '"' + m.text + '"';
  document.getElementById('currentMyth').textContent = currentIndex + 1;

  // Resetear estado de los botones
  document.querySelectorAll('.btn-answer').forEach(b => {
    b.disabled = false;
    b.classList.remove('selected-correct', 'selected-wrong', 'is-correct-answer');
  });
  document.getElementById('feedback').classList.remove('show', 'correct', 'wrong');
  document.getElementById('nextBtn').disabled = true;

  // Actualizar barra de progreso
  const progress = ((currentIndex) / myths.length) * 100;
  document.getElementById('progressFill').style.width = progress + '%';
}

// === RESPONDER MITO ===
function answerMyth(userAnswer){
  const m = myths[currentIndex];
  const isCorrect = userAnswer === m.answer;
  const buttons = document.querySelectorAll('.btn-answer');

  // Deshabilitar todos los botones
  buttons.forEach(b => b.disabled = true);

  // Marcar el botón seleccionado
  const btnTrue = document.querySelector('.btn-answer.true');
  const btnFalse = document.querySelector('.btn-answer.false');
  const userBtn = userAnswer ? btnTrue : btnFalse;
  const correctBtn = m.answer ? btnTrue : btnFalse;

  if(isCorrect){
    userBtn.classList.add('selected-correct');
    score += 10;
    correctCount += 1;
  } else {
    userBtn.classList.add('selected-wrong');
    correctBtn.classList.add('is-correct-answer');
  }

  // Guardar la respuesta del usuario
  userAnswers[currentIndex] = {
    user: userAnswer,
    correct: m.answer,
    isCorrect: isCorrect
  };

  // Actualizar estadísticas
  document.getElementById('score').textContent = score;
  document.getElementById('correctCount').textContent = correctCount;

  // Mostrar feedback
  const fb = document.getElementById('feedback');
  fb.classList.add('show', isCorrect ? 'correct' : 'wrong');
  document.getElementById('verdict').textContent = isCorrect ? '✓ ¡Correcto! +10 puntos' : '✗ Incorrecto';
  document.getElementById('explanation').textContent = '💡 ' + m.explanation;

  // Habilitar botón "Siguiente"
  document.getElementById('nextBtn').disabled = false;
  if(currentIndex === myths.length - 1){
    document.getElementById('nextBtn').textContent = 'Ver resultados →';
  }

  // Actualizar progreso
  const progress = ((currentIndex + 1) / myths.length) * 100;
  document.getElementById('progressFill').style.width = progress + '%';
}

// === SIGUIENTE MITO ===
function nextMyth(){
  if(currentIndex < myths.length - 1){
    currentIndex++;
    loadMyth();
    document.getElementById('mythCard').scrollIntoView({ behavior: 'smooth', block: 'center' });
  } else {
    showFinalResults();
  }
}

// === MOSTRAR RESULTADOS FINALES ===
function showFinalResults(){
  document.getElementById('mythCard').style.display = 'none';
  document.querySelector('.myth-controls').style.display = 'none';

  const fr = document.getElementById('finalResult');
  fr.classList.add('show');

  document.getElementById('finalScore').textContent = score + ' pts';

  // Mensaje según puntaje
  let msg = '';
  if(score === 100)      msg = '🏆 ¡PERFECTO! Eres un genio de la genética.';
  else if(score >= 80)   msg = '🌟 ¡Excelente! Dominas el tema.';
  else if(score >= 60)   msg = '👍 ¡Buen trabajo! Sigue practicando.';
  else if(score >= 40)   msg = '📚 Vas por buen camino. Repasa los conceptos.';
  else                   msg = '💪 No te rindas. Vuelve a leer la información y prueba de nuevo.';
  document.getElementById('finalMsg').textContent = msg;

  // Construir tabla de resultados
  const tbody = document.getElementById('resultsTableBody');
  tbody.innerHTML = '';
  myths.forEach((m, i) => {
    const ans = userAnswers[i];
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${i + 1}</strong></td>
      <td style="font-size:13px">${m.text}</td>
      <td>${ans.user ? '✔ V' : '❌ F'}</td>
      <td>${m.answer ? '✔ V' : '❌ F'}</td>
      <td class="${ans.isCorrect ? 'result-ok' : 'result-bad'}">${ans.isCorrect ? '✓ OK' : '✗ Mal'}</td>
    `;
    tbody.appendChild(tr);
  });
}

// === REINICIAR JUEGO ===
function resetGame(){
  currentIndex = 0;
  score = 0;
  correctCount = 0;
  userAnswers = [];
  document.getElementById('score').textContent = '0';
  document.getElementById('correctCount').textContent = '0';
  document.getElementById('mythCard').style.display = 'block';
  document.querySelector('.myth-controls').style.display = 'flex';
  document.getElementById('finalResult').classList.remove('show');
  document.getElementById('nextBtn').textContent = 'Siguiente mito →';
  loadMyth();
}

// === INICIALIZAR AL CARGAR LA PÁGINA ===
loadMyth();

// === CERRAR MENÚ AL HACER CLICK EN UN ENLACE (móvil) ===
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
  });
});

// === ANIMACIÓN DE APARICIÓN AL HACER SCROLL ===
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('in');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
