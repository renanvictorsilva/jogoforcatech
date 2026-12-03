
const BANK = [
  // PROGRAMAÇÃO
  {word:'ALGORITMO',category:'PROGRAMAÇÃO',hint:'Conjunto de passos organizados para resolver um problema.'},
  {word:'VARIAVEL',category:'PROGRAMAÇÃO',hint:'Espaço usado para guardar uma informação no programa.'},
  {word:'CODIGO',category:'PROGRAMAÇÃO',hint:'Conjunto de instruções escritas em uma linguagem de programação.'},
  {word:'COMANDO',category:'PROGRAMAÇÃO',hint:'Instrução que diz ao computador o que fazer.'},
  {word:'SEQUENCIA',category:'PROGRAMAÇÃO',hint:'Organização das etapas na ordem correta.'},
  {word:'DEBUG',category:'PROGRAMAÇÃO',hint:'Processo de encontrar e corrigir erros em um programa.'},
  {word:'CONDICIONAL',category:'PROGRAMAÇÃO',hint:'Estrutura que permite ao programa tomar decisões.'},
  {word:'REPETICAO',category:'PROGRAMAÇÃO',hint:'Estrutura que executa uma ou mais instruções várias vezes.'},
  {word:'FUNCAO',category:'PROGRAMAÇÃO',hint:'Bloco de código criado para realizar uma tarefa específica.'},
  {word:'LINGUAGEM',category:'PROGRAMAÇÃO',hint:'Sistema de regras usado para escrever programas.'},

  // ROBÓTICA
  {word:'ARDUINO',category:'ROBÓTICA',hint:'Placa eletrônica muito usada em projetos de robótica.'},
  {word:'SENSOR',category:'ROBÓTICA',hint:'Componente que percebe informações do ambiente.'},
  {word:'MOTOR',category:'ROBÓTICA',hint:'Componente que transforma energia em movimento.'},
  {word:'CIRCUITO',category:'ROBÓTICA',hint:'Caminho fechado por onde a corrente elétrica pode passar.'},
  {word:'ROBOTICA',category:'ROBÓTICA',hint:'Área que reúne construção e programação de robôs.'},
  {word:'ATUADOR',category:'ROBÓTICA',hint:'Componente que realiza uma ação, como girar ou acender.'},
  {word:'ULTRASSOM',category:'ROBÓTICA',hint:'Tecnologia que pode ser usada para medir distâncias.'},
  {word:'PROTOTIPO',category:'ROBÓTICA',hint:'Primeira versão de um projeto, feita para testar uma ideia.'},
  {word:'AUTOMACAO',category:'ROBÓTICA',hint:'Uso da tecnologia para realizar tarefas automaticamente.'},
  {word:'ELETRONICA',category:'ROBÓTICA',hint:'Área que estuda circuitos e componentes elétricos.'},

  // TECNOLOGIA
  {word:'HARDWARE',category:'TECNOLOGIA',hint:'Parte física do computador, aquilo que podemos tocar.'},
  {word:'SOFTWARE',category:'TECNOLOGIA',hint:'Parte lógica: programas e aplicativos de um dispositivo.'},
  {word:'TECLADO',category:'TECNOLOGIA',hint:'Dispositivo usado para digitar letras e números.'},
  {word:'PROCESSADOR',category:'TECNOLOGIA',hint:'Componente que executa instruções e processa dados.'},
  {word:'ARQUIVO',category:'TECNOLOGIA',hint:'Documento ou conjunto de dados salvo no computador.'},
  {word:'DADOS',category:'TECNOLOGIA',hint:'Informações que podem ser armazenadas e analisadas.'},
  {word:'PIXEL',category:'TECNOLOGIA',hint:'Pequeno ponto que compõe uma imagem digital.'},
  {word:'INTELIGENCIA',category:'TECNOLOGIA',hint:'Capacidade relacionada a aprender, raciocinar e resolver problemas.'},

  // INTERNET
  {word:'NAVEGADOR',category:'INTERNET',hint:'Programa usado para acessar páginas da internet.'},
  {word:'SENHA',category:'INTERNET',hint:'Código secreto que ajuda a proteger uma conta.'},
  {word:'PHISHING',category:'INTERNET',hint:'Golpe que tenta enganar pessoas para roubar dados.'},
  {word:'PRIVACIDADE',category:'INTERNET',hint:'Direito de controlar informações pessoais.'},
  {word:'DOWNLOAD',category:'INTERNET',hint:'Ação de baixar um arquivo da internet para um dispositivo.'},
  {word:'INTERNET',category:'INTERNET',hint:'Rede mundial que conecta dispositivos e pessoas.'},
  {word:'CRIPTOGRAFIA',category:'INTERNET',hint:'Técnica que protege informações transformando sua leitura.'},

  // PENSAMENTO COMPUTACIONAL
  {word:'DECOMPOSICAO',category:'PENSAMENTO COMPUTACIONAL',hint:'Dividir um problema grande em partes menores.'},
  {word:'ABSTRACAO',category:'PENSAMENTO COMPUTACIONAL',hint:'Focar no que é importante e deixar detalhes de lado.'},
  {word:'PADROES',category:'PENSAMENTO COMPUTACIONAL',hint:'Semelhanças que se repetem e ajudam a resolver problemas.'},
  {word:'LOGICA',category:'PENSAMENTO COMPUTACIONAL',hint:'Forma organizada de pensar para chegar a uma solução.'},
  {word:'ESTRATEGIA',category:'PENSAMENTO COMPUTACIONAL',hint:'Plano pensado para alcançar um objetivo.'}
];

const $ = id => document.getElementById(id);

const screens = [
  'setupScreen',
  'gameScreen',
  'feedbackScreen',
  'switchScreen',
  'resultScreen'
];

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const MAX_ERRORS = 6;

let players = [];
let currentPlayer = 0;
let turnWords = [[], []];
let wordIndex = 0;
let currentWord = null;
let guessed = [];
let mistakes = 0;
let hintUsed = false;
let wordScore = 10;
let wordFinished = false;

// MOSTRAR TELA
function showScreen(id) {
  screens.forEach(screen => {
    $(screen).classList.toggle('hidden', screen !== id);
  });
}

// EMBARALHAR PALAVRAS
function shuffle(list) {
  const a = [...list];

  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }

  return a;
}

// INICIAR PARTIDA
function startMatch() {
  const n1 = $('name1').value.trim() || 'Jogador 1';
  const n2 = $('name2').value.trim() || 'Jogador 2';

  players = [
    { name: n1, score: 0 },
    { name: n2, score: 0 }
  ];

  currentPlayer = 0;

  // Seleciona 20 palavras sem repetição
  const chosen = shuffle(BANK).slice(0, 20);

  turnWords = [
    chosen.slice(0, 10),
    chosen.slice(10, 20)
  ];

  $('scoreName1').textContent = n1;
  $('scoreName2').textContent = n2;

  updateScores();
  startTurn();
}

// ATUALIZAR PLACAR
function updateScores() {
  $('score1').textContent = players[0].score + ' pts';
  $('score2').textContent = players[1].score + ' pts';

  $('scoreCard1').classList.toggle('active', currentPlayer === 0);
  $('scoreCard2').classList.toggle('active', currentPlayer === 1);
}

// INICIAR TURNO
function startTurn() {
  wordIndex = 0;
  showScreen('gameScreen');
  loadWord();
}

// CARREGAR PALAVRA
function loadWord() {
  currentWord = turnWords[currentPlayer][wordIndex];

  guessed = [];
  mistakes = 0;
  hintUsed = false;
  wordScore = 10;
  wordFinished = false;

  $('turnLabel').textContent =
    'VEZ DE ' + (currentPlayer === 0 ? 'JOGADOR 1' : 'JOGADOR 2');

  $('currentName').textContent = players[currentPlayer].name;

  $('wordNumber').textContent = wordIndex + 1;
  $('category').textContent = currentWord.category;
  $('hint').textContent = currentWord.hint;

  $('hintBtn').disabled = false;
  $('hintBtn').style.opacity = '1';

  renderWord();
  renderKeyboard();
  renderHangman();
  updatePotential();
  updateScores();
}

// MOSTRAR ESPAÇOS DAS LETRAS
function renderWord() {
  const box = $('wordSlots');
  box.innerHTML = '';

  [...currentWord.word].forEach(letter => {
    const el = document.createElement('span');

    el.className = 'slot';
    el.textContent = guessed.includes(letter) ? letter : '';

    if (guessed.includes(letter)) {
      el.classList.add('revealed');
    }

    box.appendChild(el);
  });
}

// CRIAR TECLADO
function renderKeyboard() {
  const box = $('keyboard');
  box.innerHTML = '';

  alphabet.forEach(letter => {
    const b = document.createElement('button');

    b.className = 'key';
    b.textContent = letter;
    b.type = 'button';

    b.disabled = guessed.includes(letter);

    if (guessed.includes(letter)) {
      b.classList.add(
        currentWord.word.includes(letter) ? 'correct' : 'wrong'
      );
    }

    b.addEventListener('click', () => guess(letter));

    box.appendChild(b);
  });
}

// DESENHAR FORCA
function renderHangman() {
  const parts = [
    'head',
    'body',
    'armL',
    'armR',
    'legL',
    'legR'
  ];

  parts.forEach((id, i) => {
    $(id).classList.toggle('show', mistakes > i);
  });

  $('mistakesLabel').textContent =
    mistakes + ' / ' + MAX_ERRORS + ' erros';

  [...$('lives').children].forEach((el, i) => {
    el.classList.toggle('lost', i < mistakes);
  });
}

// ATUALIZAR PONTOS POSSÍVEIS
function updatePotential() {
  $('potentialPoints').textContent =
    'VALENDO ' + Math.max(0, wordScore) + ' PONTOS';
}

// ESCOLHER LETRA
function guess(letter) {
  if (wordFinished || guessed.includes(letter)) return;

  guessed.push(letter);

  if (!currentWord.word.includes(letter)) {
    mistakes++;
    wordScore = Math.max(0, wordScore - 1);
  }

  renderWord();
  renderKeyboard();
  renderHangman();
  updatePotential();

  const won = [...currentWord.word].every(letter =>
    guessed.includes(letter)
  );

  if (won) {
    finishWord(true);
  } else if (mistakes >= MAX_ERRORS) {
    finishWord(false);
  }
}

// UTILIZAR DICA
function useHint() {
  if (hintUsed || wordFinished) return;

  hintUsed = true;

  wordScore = Math.max(0, wordScore - 2);

  $('hintBtn').disabled = true;
  $('hintBtn').style.opacity = '.4';

  $('hint').textContent =
    'DICA EXTRA: a palavra tem ' +
    currentWord.word.length +
    ' letras.';

  updatePotential();
}

// FINALIZAR PALAVRA
function finishWord(won) {
  wordFinished = true;

  const earned = won ? wordScore : 0;

  players[currentPlayer].score += earned;

  updateScores();

  $('feedbackIcon').textContent = won ? '✓' : '✕';

  $('feedbackIcon').style.color =
    won ? 'var(--green)' : 'var(--red)';

  $('feedbackIcon').style.background =
    won ? '#123a37' : '#3a202d';

  $('feedbackEyebrow').textContent =
    won ? 'PALAVRA DESCOBERTA' : 'FIM DAS TENTATIVAS';

  $('feedbackTitle').textContent =
    won ? 'Mandaram bem!' : 'Não foi dessa vez!';

  $('feedbackText').textContent = won
    ? 'A dupla descobriu ' + currentWord.word +
      '. Vocês marcaram ' + earned + ' pontos nesta palavra.'
    : 'A palavra era ' + currentWord.word +
      '. Esta palavra valeu 0 pontos. Continuem tentando!';

  $('feedbackScore').textContent = '+' + earned + ' PONTOS';

  $('continueBtn').textContent =
    wordIndex === 9
      ? (currentPlayer === 0
          ? 'FINALIZAR SUA VEZ'
          : 'VER RESULTADO FINAL')
      : 'PRÓXIMA PALAVRA →';

  showScreen('feedbackScreen');
}

// CONTINUAR JOGO
function continueGame() {
  if (wordIndex < 9) {
    wordIndex++;
    loadWord();
    return;
  }

  if (currentPlayer === 0) {
    $('nextPlayerName').textContent = players[1].name;
    $('switchTitle').textContent = 'Troquem de lugar!';

    showScreen('switchScreen');
  } else {
    showResults();
  }
}

// RESULTADO FINAL
function showResults() {
  const a = players[0];
  const b = players[1];

  let title;
  let detail;

  if (a.score > b.score) {
    title = 'Vitória de ' + a.name + '!';
    detail = 'Parabéns! Você venceu o desafio FORCA TECH.';
  } else if (b.score > a.score) {
    title = 'Vitória de ' + b.name + '!';
    detail = 'Parabéns! Você venceu o desafio FORCA TECH.';
  } else {
    title = 'Empate!';
    detail = 'Os dois tiveram o mesmo desempenho. Uma revanche?';
  }

  $('winnerTitle').textContent = title;
  $('winnerText').textContent = detail;

  const sorted = [
    { ...a },
    { ...b }
  ].sort((x, y) => y.score - x.score);

  $('finalScores').innerHTML = sorted.map((p, i) => `
    <div class="final-card ${i === 0 && a.score !== b.score ? 'winner' : ''}">
      <span>${i === 0 && a.score !== b.score ? '🏆 VENCEDOR' : 'JOGADOR'}</span>
      <strong>${escapeHTML(p.name)}</strong>
      <small>${p.score} PONTOS</small>
    </div>
  `).join('');

  showScreen('resultScreen');
}

// PROTEGER NOMES NO RESULTADO
function escapeHTML(s) {
  return s.replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

// VOLTAR À TELA INICIAL
function resetSetup() {
  $('name1').value = '';
  $('name2').value = '';
  showScreen('setupScreen');
}

// EVENTOS DOS BOTÕES
$('startBtn').addEventListener('click', startMatch);

$('hintBtn').addEventListener('click', useHint);

$('continueBtn').addEventListener('click', continueGame);

$('switchBtn').addEventListener('click', () => {
  currentPlayer = 1;
  startTurn();
});

$('playAgainBtn').addEventListener('click', startMatch);

$('resetBtn').addEventListener('click', resetSetup);

// PERMITIR ESCOLHER LETRAS PELO TECLADO FÍSICO
document.addEventListener('keydown', e => {
  if (!$('gameScreen').classList.contains('hidden')) {
    const k = e.key.toUpperCase();

    if (/^[A-Z]$/.test(k)) {
      guess(k);
    }
  }
});
