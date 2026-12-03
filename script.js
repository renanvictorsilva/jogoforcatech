
const BANK = [
  // PROGRAMAÇÃO
  {word:"ALGORITMO",category:"PROGRAMAÇÃO",hint:"Conjunto de passos para resolver um problema."},
  {word:"VARIAVEL",category:"PROGRAMAÇÃO",hint:"Espaço usado para guardar informações."},
  {word:"CODIGO",category:"PROGRAMAÇÃO",hint:"Instruções escritas para o computador."},
  {word:"COMANDO",category:"PROGRAMAÇÃO",hint:"Instrução que indica o que fazer."},
  {word:"SEQUENCIA",category:"PROGRAMAÇÃO",hint:"Organização de etapas em uma ordem."},
  {word:"DEBUG",category:"PROGRAMAÇÃO",hint:"Processo de encontrar e corrigir erros."},
  {word:"CONDICIONAL",category:"PROGRAMAÇÃO",hint:"Estrutura usada para tomar decisões."},
  {word:"REPETICAO",category:"PROGRAMAÇÃO",hint:"Executar comandos várias vezes."},
  {word:"FUNCAO",category:"PROGRAMAÇÃO",hint:"Bloco de código que realiza uma tarefa."},
  {word:"LINGUAGEM",category:"PROGRAMAÇÃO",hint:"Sistema utilizado para escrever programas."},

  // ROBÓTICA
  {word:"ARDUINO",category:"ROBÓTICA",hint:"Placa eletrônica usada em projetos de robótica."},
  {word:"SENSOR",category:"ROBÓTICA",hint:"Componente que percebe informações do ambiente."},
  {word:"MOTOR",category:"ROBÓTICA",hint:"Componente que produz movimento."},
  {word:"CIRCUITO",category:"ROBÓTICA",hint:"Caminho por onde passa a corrente elétrica."},
  {word:"ROBOTICA",category:"ROBÓTICA",hint:"Área que envolve construção e programação de robôs."},
  {word:"ATUADOR",category:"ROBÓTICA",hint:"Componente que realiza uma ação física."},
  {word:"ULTRASSOM",category:"ROBÓTICA",hint:"Tecnologia utilizada para medir distâncias."},
  {word:"PROTOTIPO",category:"ROBÓTICA",hint:"Primeira versão de um projeto."},
  {word:"AUTOMACAO",category:"ROBÓTICA",hint:"Tecnologia que permite realizar tarefas automaticamente."},
  {word:"ELETRONICA",category:"ROBÓTICA",hint:"Área que estuda circuitos e componentes."},

  // TECNOLOGIA
  {word:"HARDWARE",category:"TECNOLOGIA",hint:"Parte física do computador."},
  {word:"SOFTWARE",category:"TECNOLOGIA",hint:"Programas e aplicativos de um dispositivo."},
  {word:"TECLADO",category:"TECNOLOGIA",hint:"Dispositivo usado para digitar."},
  {word:"PROCESSADOR",category:"TECNOLOGIA",hint:"Componente que processa informações."},
  {word:"ARQUIVO",category:"TECNOLOGIA",hint:"Documento salvo no computador."},
  {word:"DADOS",category:"TECNOLOGIA",hint:"Informações armazenadas ou analisadas."},
  {word:"PIXEL",category:"TECNOLOGIA",hint:"Pequeno ponto que forma uma imagem digital."},
  {word:"INTELIGENCIA",category:"TECNOLOGIA",hint:"Capacidade de aprender e resolver problemas."},

  // INTERNET
  {word:"NAVEGADOR",category:"INTERNET",hint:"Programa usado para acessar páginas da internet."},
  {word:"SENHA",category:"INTERNET",hint:"Código secreto que protege uma conta."},
  {word:"PHISHING",category:"INTERNET",hint:"Golpe virtual que tenta roubar informações."},
  {word:"PRIVACIDADE",category:"INTERNET",hint:"Direito de proteger suas informações pessoais."},
  {word:"DOWNLOAD",category:"INTERNET",hint:"Ação de baixar um arquivo."},
  {word:"INTERNET",category:"INTERNET",hint:"Rede mundial que conecta computadores."},
  {word:"CRIPTOGRAFIA",category:"INTERNET",hint:"Técnica utilizada para proteger informações."},

  // PENSAMENTO COMPUTACIONAL
  {word:"DECOMPOSICAO",category:"PENSAMENTO COMPUTACIONAL",hint:"Dividir um problema em partes menores."},
  {word:"ABSTRACAO",category:"PENSAMENTO COMPUTACIONAL",hint:"Dar atenção ao que é mais importante."},
  {word:"PADROES",category:"PENSAMENTO COMPUTACIONAL",hint:"Identificar semelhanças e repetições."},
  {word:"LOGICA",category:"PENSAMENTO COMPUTACIONAL",hint:"Pensamento organizado para encontrar soluções."},
  {word:"ESTRATEGIA",category:"PENSAMENTO COMPUTACIONAL",hint:"Plano para alcançar um objetivo."}
];

const $ = id => document.getElementById(id);

const screens = [
  "setupScreen",
  "gameScreen",
  "feedbackScreen",
  "switchScreen",
  "resultScreen"
];

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const MAX_ERRORS = 6;
const WORDS_PER_PLAYER = 10;

let players = [];
let currentPlayer = 0;
let words = [[], []];

let wordIndex = 0;
let currentWord = null;

let guessed = [];
let mistakes = 0;
let hintUsed = false;
let wordScore = 10;
let wordFinished = false;

// MOSTRAR TELAS
function showScreen(id) {
  screens.forEach(screen => {
    $(screen).classList.toggle("hidden", screen !== id);
  });
}

// EMBARALHAR PALAVRAS
function shuffle(array) {
  let result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));

    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

// INICIAR PARTIDA
function startMatch() {

  let name1 = $("name1").value.trim() || "Jogador 1";
  let name2 = $("name2").value.trim() || "Jogador 2";

  players = [
    {name: name1, score: 0},
    {name: name2, score: 0}
  ];

  currentPlayer = 0;

  // ZERAR CONTADORES
  wordIndex = 0;

  // ESCOLHER 20 PALAVRAS DIFERENTES
  let selected = shuffle(BANK).slice(0, 20);

  words[0] = selected.slice(0, 10);
  words[1] = selected.slice(10, 20);

  $("scoreName1").textContent = name1;
  $("scoreName2").textContent = name2;

  updateScores();

  startTurn();
}

// INICIAR TURNO DO JOGADOR
function startTurn() {

  wordIndex = 0;

  showScreen("gameScreen");

  loadWord();
}

// CARREGAR PALAVRA
function loadWord() {

  currentWord = words[currentPlayer][wordIndex];

  guessed = [];
  mistakes = 0;
  hintUsed = false;
  wordScore = 10;
  wordFinished = false;

  $("turnLabel").textContent =
    "VEZ DE JOGADOR " + (currentPlayer + 1);

  $("currentName").textContent =
    players[currentPlayer].name;

  $("wordNumber").textContent = wordIndex + 1;

  $("category").textContent = currentWord.category;

  $("hint").textContent = currentWord.hint;

  $("hintBtn").disabled = false;
  $("hintBtn").style.opacity = "1";

  renderWord();
  renderKeyboard();
  renderHangman();
  updatePotential();
  updateScores();
}

// MOSTRAR LETRAS
function renderWord() {

  let box = $("wordSlots");

  box.innerHTML = "";

  [...currentWord.word].forEach(letter => {

    let span = document.createElement("span");

    span.className = "slot";

    if (guessed.includes(letter)) {
      span.textContent = letter;
      span.classList.add("revealed");
    }

    box.appendChild(span);
  });
}

// CRIAR TECLADO
function renderKeyboard() {

  let box = $("keyboard");

  box.innerHTML = "";

  alphabet.forEach(letter => {

    let button = document.createElement("button");

    button.className = "key";
    button.textContent = letter;
    button.type = "button";

    if (guessed.includes(letter)) {

      button.disabled = true;

      if (currentWord.word.includes(letter)) {
        button.classList.add("correct");
      } else {
        button.classList.add("wrong");
      }
    }

    button.addEventListener("click", function() {
      guess(letter);
    });

    box.appendChild(button);
  });
}

// DESENHAR FORCA
function renderHangman() {

  let parts = [
    "head",
    "body",
    "armL",
    "armR",
    "legL",
    "legR"
  ];

  parts.forEach((id, index) => {

    $(id).classList.toggle(
      "show",
      mistakes > index
    );
  });

  $("mistakesLabel").textContent =
    mistakes + " / " + MAX_ERRORS + " erros";

  [...$("lives").children].forEach((item, index) => {

    item.classList.toggle("lost", index < mistakes);

  });
}

// ATUALIZAR PONTUAÇÃO POSSÍVEL
function updatePotential() {

  $("potentialPoints").textContent =
    "VALENDO " + Math.max(0, wordScore) + " PONTOS";
}

// ESCOLHER LETRA
function guess(letter) {

  if (wordFinished) return;

  if (guessed.includes(letter)) return;

  guessed.push(letter);

  // LETRA ERRADA
  if (!currentWord.word.includes(letter)) {

    mistakes++;

    wordScore = Math.max(0, wordScore - 1);
  }

  renderWord();
  renderKeyboard();
  renderHangman();
  updatePotential();

  // VERIFICAR SE ACERTOU A PALAVRA
  let won = [...currentWord.word].every(letter =>
    guessed.includes(letter)
  );

  if (won) {

    finishWord(true);

  } else if (mistakes >= MAX_ERRORS) {

    finishWord(false);

  }
}

// USAR DICA EXTRA
function useHint() {

  if (hintUsed || wordFinished) return;

  hintUsed = true;

  wordScore = Math.max(0, wordScore - 2);

  $("hintBtn").disabled = true;
  $("hintBtn").style.opacity = "0.4";

  $("hint").textContent =
    "DICA EXTRA: a palavra possui " +
    currentWord.word.length +
    " letras.";

  updatePotential();
}

// FINALIZAR PALAVRA
function finishWord(won) {

  if (wordFinished) return;

  wordFinished = true;

  let points = won ? wordScore : 0;

  players[currentPlayer].score += points;

  updateScores();

  $("feedbackIcon").textContent = won ? "✓" : "✕";

  $("feedbackIcon").style.color =
    won ? "var(--green)" : "var(--red)";

  $("feedbackIcon").style.background =
    won ? "#123a37" : "#3a202d";

  $("feedbackEyebrow").textContent =
    won ? "PALAVRA DESCOBERTA" : "FIM DAS TENTATIVAS";

  $("feedbackTitle").textContent =
    won ? "Muito bem!" : "Não foi dessa vez!";

  $("feedbackText").textContent =
    won
      ? "Vocês descobriram " + currentWord.word +
        " e ganharam " + points + " pontos!"
      : "A palavra era " + currentWord.word +
        ". Não desanime! A próxima palavra está chegando.";

  $("feedbackScore").textContent =
    "+" + points + " PONTOS";

  $("continueBtn").textContent =
    "PRÓXIMA PALAVRA →";

  showScreen("feedbackScreen");
}

// AVANÇAR PARA PRÓXIMA PALAVRA
function continueGame() {

  // AVANÇAR O CONTADOR
  wordIndex++;

  // SE AINDA TEM PALAVRAS, CONTINUA
  if (wordIndex < WORDS_PER_PLAYER) {

    loadWord();

    return;
  }

  // PRIMEIRO JOGADOR TERMINOU
  if (currentPlayer === 0) {

    $("nextPlayerName").textContent = players[1].name;

    $("switchTitle").textContent = "Troquem de lugar!";

    showScreen("switchScreen");

    return;
  }

  // SEGUNDO JOGADOR TERMINOU
  // AGORA SIM MOSTRAR RESULTADO
  showResults();
}

// ATUALIZAR PLACAR
function updateScores() {

  $("score1").textContent =
    players[0].score + " pts";

  $("score2").textContent =
    players[1].score + " pts";

  $("scoreCard1").classList.toggle(
    "active",
    currentPlayer === 0
  );

  $("scoreCard2").classList.toggle(
    "active",
    currentPlayer === 1
  );
}

// MOSTRAR RESULTADO FINAL
function showResults() {

  let p1 = players[0];
  let p2 = players[1];

  if (p1.score > p2.score) {

    $("winnerTitle").textContent =
      "Vitória de " + p1.name + "!";

    $("winnerText").textContent =
      "Parabéns! Você venceu o desafio FORCA TECH.";

  } else if (p2.score > p1.score) {

    $("winnerTitle").textContent =
      "Vitória de " + p2.name + "!";

    $("winnerText").textContent =
      "Parabéns! Você venceu o desafio FORCA TECH.";

  } else {

    $("winnerTitle").textContent = "Empate!";

    $("winnerText").textContent =
      "Os dois jogadores tiveram a mesma pontuação!";
  }

  let ranking = [p1, p2].sort(
    (a, b) => b.score - a.score
  );

  $("finalScores").innerHTML = "";

  ranking.forEach((player, index) => {

    let card = document.createElement("div");

    card.className = "final-card";

    if (p1.score !== p2.score && index === 0) {
      card.classList.add("winner");
    }

    let position = document.createElement("span");

    position.textContent =
      p1.score === p2.score
        ? "JOGADOR"
        : index === 0 ? "🏆 VENCEDOR" : "JOGADOR";

    let name = document.createElement("strong");

    name.textContent = player.name;

    let score = document.createElement("small");

    score.textContent = player.score + " PONTOS";

    card.appendChild(position);
    card.appendChild(name);
    card.appendChild(score);

    $("finalScores").appendChild(card);
  });

  showScreen("resultScreen");
}

// REINICIAR PARA NOVA PARTIDA COM A MESMA DUPLA
function playAgain() {

  startMatch();
}

// TROCAR DUPLA
function resetSetup() {

  $("name1").value = "";
  $("name2").value = "";

  showScreen("setupScreen");
}

// BOTÕES
$("startBtn").addEventListener("click", startMatch);

$("hintBtn").addEventListener("click", useHint);

$("continueBtn").addEventListener("click", continueGame);

// TROCA PARA O SEGUNDO JOGADOR
$("switchBtn").addEventListener("click", function() {

  currentPlayer = 1;

  startTurn();

});

$("playAgainBtn").addEventListener("click", playAgain);

$("resetBtn").addEventListener("click", resetSetup);

// TECLADO FÍSICO
document.addEventListener("keydown", function(event) {

  if (!$("gameScreen").classList.contains("hidden")) {

    let letter = event.key.toUpperCase();

    if (/^[A-Z]$/.test(letter)) {

      guess(letter);

    }
  }
});
