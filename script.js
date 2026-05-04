const questionsData = [
    {
        category: "Atalhos",
        question: "Qual o atalho para copiar um texto selecionado?",
        options: ["Ctrl + V", "Ctrl + C", "Ctrl + X", "Ctrl + P"],
        answer: "Ctrl + C",
        explanation: "O <strong>Ctrl + C</strong> é usado para duplicar um item ou texto sem removê-lo do lugar original. O 'C' vem de 'Copy' (Copiar)."
    },
    {
        category: "Atalhos",
        question: "Qual o atalho para colar um texto que foi copiado?",
        options: ["Ctrl + V", "Ctrl + C", "Ctrl + P", "Ctrl + Z"],
        answer: "Ctrl + V",
        explanation: "O <strong>Ctrl + V</strong> insere o conteúdo que está na sua 'área de transferência'. É o par inseparável do Ctrl+C."
    },
    {
        category: "Atalhos",
        question: "Qual tecla apaga o caractere à esquerda do cursor?",
        options: ["Delete", "Backspace", "Enter", "Shift"],
        answer: "Backspace",
        explanation: "O <strong>Backspace</strong> (a seta acima do Enter) apaga o que você acabou de digitar. O Delete apaga o que vem à frente."
    },
    {
        category: "Atalhos",
        question: "Como se coloca o ponto de interrogação (?) no teclado?",
        options: ["Shift + W", "Alt + ?", "Shift + /", "Ctrl + ?"],
        answer: "Shift + /",
        explanation: "O <strong>Shift</strong> serve para ativar a 'segunda função' das teclas. Em muitos teclados, a interrogação compartilha a tecla com a barra (/). "
    },
    {
        category: "Atalhos",
        question: "Qual o atalho para selecionar todo o texto de um documento?",
        options: ["Ctrl + S", "Ctrl + A", "Ctrl + T", "Ctrl + All"],
        answer: "Ctrl + A",
        explanation: "O <strong>Ctrl + A</strong> seleciona 'Tudo' (All). É muito útil para formatar documentos inteiros de uma vez."
    },
    {
        category: "Atalhos",
        question: "Qual atalho é usado para desfazer a última ação?",
        options: ["Ctrl + Z", "Ctrl + Y", "Ctrl + D", "Ctrl + U"],
        answer: "Ctrl + Z",
        explanation: "O <strong>Ctrl + Z</strong> é o seu 'salva-vidas'. Ele volta o tempo um passo atrás quando você comete um erro."
    },
    {
        category: "Sistema",
        question: "Para que serve a tecla 'Caps Lock'?",
        options: ["Sair de um programa", "Fixar letras maiúsculas", "Atualizar a página", "Apagar arquivos"],
        answer: "Fixar letras maiúsculas",
        explanation: "O <strong>Caps Lock</strong> (ou Fixa) mantém o teclado em modo de letras maiúsculas até que você o desative."
    },
    {
        category: "Sistema",
        question: "Qual tecla abre o Menu Iniciar no Windows?",
        options: ["Tecla Windows (logo)", "Alt", "Ctrl", "Esc"],
        answer: "Tecla Windows (logo)",
        explanation: "A <strong>Tecla Windows</strong> é o atalho rápido para abrir o menu de programas e pesquisar no computador."
    },
    {
        category: "Navegação",
        question: "O que é o Google Chrome?",
        options: ["Sistema operacional", "Navegador de internet", "Editor de texto", "Antivírus"],
        answer: "Navegador de internet",
        explanation: "Um <strong>Navegador</strong> (ou Browser) é o programa que permite você entrar e visualizar sites na internet."
    },
    {
        category: "Navegação",
        question: "Qual tecla é usada para atualizar uma página na internet?",
        options: ["F2", "F5", "F11", "F12"],
        answer: "F5",
        explanation: "O <strong>F5</strong> recarrega a página. Útil quando um site trava ou quando você quer ver informações novas."
    },
    {
        category: "Navegação",
        question: "Qual o atalho para fechar uma aba no navegador?",
        options: ["Ctrl + W", "Ctrl + N", "Ctrl + T", "Ctrl + Q"],
        answer: "Ctrl + W",
        explanation: "O <strong>Ctrl + W</strong> fecha apenas a aba atual, economizando tempo de clicar no pequeno 'x'."
    },
    {
        category: "Atalhos",
        question: "Qual o atalho para imprimir um documento?",
        options: ["Ctrl + I", "Ctrl + P", "Alt + P", "Shift + P"],
        answer: "Ctrl + P",
        explanation: "O <strong>Ctrl + P</strong> abre a janela de impressão. O 'P' vem de 'Print' (Imprimir)."
    },
    {
        category: "Navegação",
        question: "O que significa a sigla WWW?",
        options: ["World Wide Web", "Wide Web World", "Web World Wide", "Way Web Wide"],
        answer: "World Wide Web",
        explanation: "<strong>World Wide Web</strong> é a teia mundial de computadores que conecta todos os sites que acessamos."
    },
    {
        category: "Sistema",
        question: "Qual tecla apaga o caractere à direita do cursor?",
        options: ["Backspace", "Delete", "End", "Home"],
        answer: "Delete",
        explanation: "Diferente do Backspace, o <strong>Delete</strong> 'puxa' e apaga o que está na frente do cursor."
    },
    {
        category: "Atalhos",
        question: "Qual o atalho para recortar um item selecionado?",
        options: ["Ctrl + C", "Ctrl + X", "Ctrl + R", "Ctrl + K"],
        answer: "Ctrl + X",
        explanation: "O <strong>Ctrl + X</strong> 'corta' o item de um lugar para você colocá-lo em outro. Pense no X como uma tesoura."
    },
    {
        category: "Sistema",
        question: "O que é Hardware?",
        options: ["Parte lógica (programas)", "Parte física (peças)", "Um tipo de vírus", "Um site de notícias"],
        answer: "Parte física (peças)",
        explanation: "<strong>Hardware</strong> é tudo o que é físico: monitor, teclado, mouse, e as peças dentro do computador."
    },
    {
        category: "Sistema",
        question: "O que é Software?",
        options: ["Peças do computador", "Programas e Aplicativos", "O gabinete", "A energia elétrica"],
        answer: "Programas e Aplicativos",
        explanation: "<strong>Software</strong> são as instruções que o computador segue, ou seja, os programas como Word, Chrome e Jogos."
    },
    {
        category: "Navegação",
        question: "Qual o atalho para abrir uma nova aba no navegador?",
        options: ["Ctrl + A", "Ctrl + T", "Ctrl + N", "Ctrl + B"],
        answer: "Ctrl + T",
        explanation: "O <strong>Ctrl + T</strong> abre uma nova aba (Tab). Muito útil para pesquisar várias coisas ao mesmo tempo."
    },
    {
        category: "Sistema",
        question: "Qual o atalho para alternar entre programas abertos?",
        options: ["Alt + Tab", "Ctrl + Tab", "Shift + Tab", "Alt + F4"],
        answer: "Alt + Tab",
        explanation: "O <strong>Alt + Tab</strong> permite que você pule de um programa para outro rapidamente sem usar o mouse."
    },
    {
        category: "Navegação",
        question: "O que é um 'Download'?",
        options: ["Enviar um arquivo para a web", "Baixar um arquivo para o seu PC", "Excluir um e-mail", "Desligar o roteador"],
        answer: "Baixar um arquivo para o seu PC",
        explanation: "<strong>Download</strong> é o ato de 'baixar' algo da internet para dentro do seu computador ou celular."
    }
];

let questions = []; // Onde as questões embaralhadas ficarão

const questionsContainer = document.getElementById('questions-container');
const quizForm = document.getElementById('quiz-form');
const resultContainer = document.getElementById('result-container');
const resultTitle = document.getElementById('result-title');
const scoreValue = document.getElementById('score-value');
const resultMessage = document.getElementById('result-message');
const feedbackDetails = document.getElementById('feedback-details');
const restartBtn = document.getElementById('restart-btn');
const resultIcon = document.getElementById('result-icon');
const progressBar = document.getElementById('progress-bar');
const progressPercent = document.getElementById('progress-percent');

// Função para embaralhar array (Fisher-Yates)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Inicializar o quiz
function initQuiz() {
    // Embaralhar questões
    questions = shuffleArray([...questionsData]);
    
    questionsContainer.innerHTML = '';
    questions.forEach((q, index) => {
        // Embaralhar opções de cada questão
        q.currentOptions = shuffleArray([...q.options]);

        const questionCard = document.createElement('div');
        questionCard.className = 'question-card';
        questionCard.style.animationDelay = `${index * 0.1}s`;
        
        let optionsHTML = '';
        q.currentOptions.forEach((option, oIndex) => {
            optionsHTML += `
                <li class="option-item">
                    <input type="radio" name="q${index}" id="q${index}o${oIndex}" value="${option}" required>
                    <label for="q${index}o${oIndex}">
                        <span class="radio-custom"></span>
                        ${option}
                    </label>
                </li>
            `;
        });

        questionCard.innerHTML = `
            <span class="category-badge">${q.category}</span>
            <span class="question-text">${index + 1}. ${q.question}</span>
            <ul class="options-list">
                ${optionsHTML}
            </ul>
        `;
        questionsContainer.appendChild(questionCard);
    });

    const allInputs = quizForm.querySelectorAll('input[type="radio"]');
    allInputs.forEach(input => {
        input.addEventListener('change', updateProgress);
    });

    // Reset progress bar visualmente
    progressBar.style.width = '0%';
    progressPercent.textContent = '0';
}

function updateProgress() {
    const answeredCount = new Set();
    const allInputs = quizForm.querySelectorAll('input[type="radio"]:checked');
    allInputs.forEach(input => {
        answeredCount.add(input.name);
    });

    const percent = Math.round((answeredCount.size / questions.length) * 100);
    progressBar.style.width = `${percent}%`;
    progressPercent.textContent = percent;
}

function getPatent(score) {
    if (score === 20) return { title: "Mestre da Computação 🚀", color: "#fbbf24" };
    if (score >= 15) return { title: "Usuário Avançado 💻", color: "#34d399" };
    if (score >= 10) return { title: "Explorador da Web 🌐", color: "#60a5fa" };
    return { title: "Novato Digital 🐣", color: "#f87171" };
}

function fireConfetti() {
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 3,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#6366f1', '#a855f7', '#fbbf24']
        });
        confetti({
            particleCount: 3,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#6366f1', '#a855f7', '#fbbf24']
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}

// Lidar com o envio do quiz
quizForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let score = 0;
    let feedbackHTML = '';
    
    questions.forEach((q, index) => {
        const selectedOption = document.querySelector(`input[name="q${index}"]:checked`);
        const userAnswerValue = selectedOption.value;
        const isCorrect = userAnswerValue === q.answer;
        
        if (isCorrect) {
            score++;
        }
        
        feedbackHTML += `
            <div class="feedback-item ${isCorrect ? 'correct' : 'incorrect'}">
                <div class="feedback-question">Pergunta ${index + 1}: ${q.question}</div>
                <div class="feedback-status ${isCorrect ? 'correct' : 'incorrect'}">
                    ${isCorrect ? '✅ Resposta correta!' : '❌ Ops! Você errou.'}
                </div>
                <div style="font-size: 0.85rem; color: var(--text-muted); margin-top: 5px;">
                    Sua resposta: ${userAnswerValue} | <strong>Correto: ${q.answer}</strong>
                </div>
                <div class="feedback-explanation">
                    <strong>Por que?</strong> ${q.explanation}
                </div>
            </div>
        `;
    });

    const patent = getPatent(score);

    // Exibir resultados
    scoreValue.textContent = score;
    feedbackDetails.innerHTML = feedbackHTML;
    
    resultTitle.innerHTML = `<span style="color: ${patent.color}">${patent.title}</span>`;
    
    if (score === questions.length) {
        resultIcon.textContent = "🏆";
        resultMessage.textContent = "Incrível! Você gabaritou o teste. Seu conhecimento é de um verdadeiro mestre!";
        fireConfetti();
    } else if (score >= 15) {
        resultIcon.textContent = "⭐";
        resultMessage.textContent = "Excelente! Você tem um domínio fantástico sobre as ferramentas digitais.";
        fireConfetti();
    } else if (score >= 10) {
        resultIcon.textContent = "📖";
        resultMessage.textContent = "Bom trabalho! Você conhece bem o básico, continue praticando para chegar ao topo.";
    } else {
        resultIcon.textContent = "💡";
        resultMessage.textContent = "Não desanime! Cada erro é uma chance de aprender algo novo. Tente ler as explicações abaixo.";
    }

    resultContainer.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
});

// Reiniciar quiz
restartBtn.addEventListener('click', () => {
    resultContainer.classList.add('hidden');
    document.body.style.overflow = 'auto';
    quizForm.reset();
    initQuiz();
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Iniciar
initQuiz();
