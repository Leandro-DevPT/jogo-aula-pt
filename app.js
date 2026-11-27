const questions = [
  {
    category: "FERNANDO PESSOA",
    text: "Em que cidade nasceu Fernando Pessoa?",
    answers: ["Porto", "Lisboa", "Coimbra", "Funchal"],
    correct: 1
  },
  {
    category: "FERNANDO PESSOA",
    text: "Em que ano nasceu Fernando Pessoa?",
    answers: ["1878", "1898", "1888", "1908"],
    correct: 2
  },
  {
    category: "FERNANDO PESSOA",
    text: "Qual destes é um dos principais heterónimos de Pessoa?",
    answers: ["Eça de Queirós", "Alberto Caeiro", "Camilo Pessanha", "Antero de Quental"],
    correct: 1
  },
  {
    category: "FERNANDO PESSOA",
    text: "Que heterónimo é conhecido como engenheiro naval e autor de «Ode Triunfal»?",
    answers: ["Ricardo Reis", "Bernardo Soares", "Álvaro de Campos", "Alberto Caeiro"],
    correct: 2
  },
  {
    category: "FERNANDO PESSOA",
    text: "Como se chama a obra de poesia épica nacional publicada por Pessoa em 1934?",
    answers: ["Mensagem", "Livro do Desassossego", "A Mensagem do Mar", "O Guardador de Rebanhos"],
    correct: 0
  },
  {
    category: "FERNANDO PESSOA",
    text: "Que expressão descreve melhor a criação de várias personalidades literárias por Pessoa?",
    answers: ["Futurismo", "Heteronímia", "Naturalismo", "Parnasianismo"],
    correct: 1
  },
  {
    category: "FERNANDO PESSOA",
    text: "Em que ano morreu Fernando Pessoa?",
    answers: ["1925", "1945", "1935", "1955"],
    correct: 2
  },
  {
    category: "FERNANDO PESSOA",
    text: "Qual destas figuras históricas ocupa um lugar central no imaginário de Mensagem?",
    answers: ["D. Afonso Henriques", "D. Sebastião", "Vasco da Gama", "Marquês de Pombal"],
    correct: 1
  },
  {
    category: "O POEMA «NEVOEIRO»",
    text: "Em que obra se encontra o poema «Nevoeiro»?",
    answers: ["Mensagem", "Poesias de Álvaro de Campos", "Cancioneiro", "Livro do Desassossego"],
    correct: 0
  },
  {
    category: "O POEMA «NEVOEIRO»",
    text: "Em que parte de Mensagem está incluído «Nevoeiro»?",
    answers: ["Brasão", "Mar Português", "O Encoberto", "Os Castelos"],
    correct: 2
  },
  {
    category: "O POEMA «NEVOEIRO»",
    text: "Qual é o primeiro verso de «Nevoeiro»?",
    answers: ["Ó Portugal, hoje és nevoeiro", "Nem rei nem lei, nem paz nem guerra", "Vale a pena? Tudo vale a pena", "Deus quer, o homem sonha, a obra nasce"],
    correct: 1
  },
  {
    category: "O POEMA «NEVOEIRO»",
    text: "Que imagem domina o título e a atmosfera do poema?",
    answers: ["Um mar de verão", "Um céu estrelado", "Uma paisagem coberta de nevoeiro", "Uma cidade em festa"],
    correct: 2
  },
  {
    category: "O POEMA «NEVOEIRO»",
    text: "Que palavras iniciam o segundo verso?",
    answers: ["Nem rei nem lei", "Ó Portugal", "É a Hora", "Tudo é incerto"],
    correct: 0
  },
  {
    category: "O POEMA «NEVOEIRO»",
    text: "Que expressão conclui o poema?",
    answers: ["E o mar acabou", "É a Hora!", "Tudo dorme", "Volta, D. Sebastião"],
    correct: 1
  },
  {
    category: "O POEMA «NEVOEIRO»",
    text: "Qual é uma interpretação possível do nevoeiro no poema?",
    answers: [
      "A incerteza e a crise que envolvem Portugal, antes de uma esperança de despertar",
      "A descrição científica do clima português",
      "A alegria de uma viagem marítima",
      "A recordação da infância do poeta"
    ],
    correct: 0
  }
];

const startScreen = document.querySelector("#start-screen");
const quizScreen = document.querySelector("#quiz-screen");
const resultScreen = document.querySelector("#result-screen");
const playerNameInput = document.querySelector("#player-name");
const startError = document.querySelector("#start-error");
const answerList = document.querySelector("#answer-list");
const nextButton = document.querySelector("#next-button");
const leaderboard = document.querySelector("#leaderboard");

let playerName = "";
let questionIndex = 0;
let score = 0;
let selectedAnswer = null;
let answerLocked = false;

function renderQuestion() {
  const question = questions[questionIndex];
  const number = questionIndex + 1;
  document.querySelector("#question-count").textContent =
    `PERGUNTA ${String(number).padStart(2, "0")} / ${questions.length}`;
  document.querySelector("#question-category").textContent = question.category;
  document.querySelector("#question-text").textContent = question.text;
  document.querySelector("#progress-bar").style.width = `${(number / questions.length) * 100}%`;
  document.querySelector("#answer-hint").textContent = "ESCOLHE UMA RESPOSTA";
  answerList.replaceChildren();
  selectedAnswer = null;
  answerLocked = false;
  nextButton.disabled = true;
  nextButton.innerHTML = number === questions.length
    ? 'Ver resultado <span aria-hidden="true">→</span>'
    : 'Confirmar resposta <span aria-hidden="true">→</span>';

  question.answers.forEach((answer, answerIndex) => {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "answer-option";
    option.innerHTML = `<span class="answer-letter">${String.fromCharCode(65 + answerIndex)}</span><span></span>`;
    option.lastElementChild.textContent = answer;
    option.addEventListener("click", () => selectAnswer(answerIndex));
    answerList.append(option);
  });
}

function selectAnswer(answerIndex) {
  if (answerLocked) return;
  selectedAnswer = answerIndex;
  answerList.querySelectorAll(".answer-option").forEach((option, index) => {
    option.classList.toggle("selected", index === answerIndex);
  });
  nextButton.disabled = false;
}

function confirmAnswer() {
  if (selectedAnswer === null || answerLocked) return;
  answerLocked = true;
  const correctAnswer = questions[questionIndex].correct;
  const options = answerList.querySelectorAll(".answer-option");
  options.forEach((option, index) => {
    option.disabled = true;
    if (index === correctAnswer) option.classList.add("correct");
    if (index === selectedAnswer && index !== correctAnswer) option.classList.add("incorrect");
  });
  if (selectedAnswer === correctAnswer) score += 1;
  document.querySelector("#answer-hint").textContent =
    selectedAnswer === correctAnswer ? "RESPOSTA CERTA" : "A RESPOSTA CERTA ESTÁ A VERDE";
  nextButton.innerHTML = questionIndex === questions.length - 1
    ? 'Terminar desafio <span aria-hidden="true">→</span>'
    : 'Próxima pergunta <span aria-hidden="true">→</span>';
}

function showResult() {
  quizScreen.hidden = true;
  resultScreen.hidden = false;
  document.querySelector("#final-score").textContent = score;

  let heading = "Boa viagem.";
  let message = "Chegaste ao fim do desafio. Cada leitura abre um novo caminho.";
  if (score >= 13) {
    heading = "Conheces bem o caminho.";
    message = "Uma leitura admirável — atravessaste o nevoeiro com distinção.";
  } else if (score >= 9) {
    heading = "Quase a hora.";
    message = "Um excelente resultado. A poesia de Pessoa ainda guarda outros caminhos.";
  } else if (score < 5) {
    heading = "O caminho começa aqui.";
    message = "Descobre Mensagem e volta a tentar: há sempre mais para encontrar.";
  }
  document.querySelector("#result-heading").textContent = heading;
  document.querySelector("#result-message").textContent = message;
  saveScore();
}

async function saveScore() {
  const scoreStatus = document.querySelector("#score-status");
  scoreStatus.textContent = "A guardar resultado na classificação online…";
  try {
    const response = await fetch("/api/scores", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: playerName, score })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Não foi possível guardar.");
    scoreStatus.textContent = "Resultado guardado na classificação online.";
    await loadLeaderboard();
  } catch {
    scoreStatus.textContent = "Não foi possível guardar online. Verifica a ligação e tenta novamente.";
  }
}

async function loadLeaderboard() {
  try {
    const response = await fetch("/api/leaderboard");
    if (!response.ok) throw new Error("Falha ao carregar a classificação.");
    const entries = await response.json();
    leaderboard.replaceChildren();
    if (entries.length === 0) {
      const empty = document.createElement("p");
      empty.className = "leaderboard-empty";
      empty.textContent = "Sê o primeiro a entrar na classificação.";
      leaderboard.append(empty);
      return;
    }

    entries.forEach((entry, index) => {
      const row = document.createElement("div");
      row.className = "leaderboard-row";
      const rank = document.createElement("span");
      rank.className = "rank";
      rank.textContent = String(index + 1).padStart(2, "0");
      const name = document.createElement("span");
      name.className = "player-name";
      name.textContent = entry.name;
      const points = document.createElement("span");
      points.className = "leaderboard-score";
      points.append(document.createTextNode(String(entry.score)));
      const total = document.createElement("small");
      total.textContent = " / 15";
      points.append(total);
      row.append(rank, name, points);
      leaderboard.append(row);
    });
  } catch {
    leaderboard.replaceChildren();
    const unavailable = document.createElement("p");
    unavailable.className = "leaderboard-empty";
    unavailable.textContent = "Classificação indisponível. Tenta atualizar a página.";
    leaderboard.append(unavailable);
  }
}

document.querySelector("#start-button").addEventListener("click", () => {
  const name = playerNameInput.value.trim();
  if (!name) {
    startError.textContent = "Escreve o teu nome antes de começar.";
    playerNameInput.focus();
    return;
  }
  playerName = name;
  startError.textContent = "";
  startScreen.hidden = true;
  quizScreen.hidden = false;
  renderQuestion();
});

playerNameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") document.querySelector("#start-button").click();
});

nextButton.addEventListener("click", () => {
  if (!answerLocked) {
    confirmAnswer();
    return;
  }
  if (questionIndex === questions.length - 1) {
    showResult();
    return;
  }
  questionIndex += 1;
  renderQuestion();
});

document.querySelector("#play-again-button").addEventListener("click", () => {
  questionIndex = 0;
  score = 0;
  resultScreen.hidden = true;
  startScreen.hidden = false;
  playerNameInput.value = playerName;
});

loadLeaderboard();
