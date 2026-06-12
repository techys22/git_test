const questions = [
    { question: "What is the time complexity of Binary Search?",
      options: ["O(n)", "O(log n)", "O(n²)", "O(1)"], correct: 1 },
    { question: "Which data structure uses LIFO?",
      options: ["Queue", "Array", "Stack", "Linked List"], correct: 2 },
    { question: "What does BFS use for traversal?",
      options: ["Stack", "Queue", "Recursion", "Array"], correct: 1 },
    { question: "Kadane's Algorithm solves which problem?",
      options: ["Shortest Path", "Maximum Subarray", "Cycle Detection", "Sorting"], correct: 1 },
    { question: "Floyd's Algorithm detects?",
      options: ["Shortest path", "Cycle in linked list", "Maximum subarray", "Connected components"], correct: 1 },
    { question: "What is memoization in DP?",
      options: ["Sorting subproblems", "Storing results of subproblems", "Dividing equally", "Greedy selection"], correct: 1 },
    { question: "Space complexity of DFS on graph with V vertices?",
      options: ["O(1)", "O(V)", "O(V²)", "O(log V)"], correct: 1 },
    { question: "Which traversal gives sorted order in BST?",
      options: ["Preorder", "Postorder", "Inorder", "Level Order"], correct: 2 },
    { question: "Topological sort works only on?",
      options: ["Undirected graph", "Directed Acyclic Graph", "Weighted graph", "Complete graph"], correct: 1 },
    { question: "Recurrence for Climbing Stairs?",
      options: ["dp[i]=dp[i-1]×dp[i-2]", "dp[i]=dp[i-1]+dp[i-2]", "dp[i]=max(dp[i-1],dp[i-2])", "dp[i]=dp[i-1]-dp[i-2]"], correct: 1 }
];

let currentQ = 0, score = 0, correct = 0, wrong = 0, skipped = 0;
let timer, timeLeft = 30, answered = false;

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

document.getElementById('start-btn').addEventListener('click', startQuiz);
document.getElementById('restart-btn').addEventListener('click', restartQuiz);

function startQuiz() {
    startScreen.style.display = 'none';
    quizScreen.style.display = 'block';
    loadQuestion();
}

function loadQuestion() {
    answered = false;
    timeLeft = 30;
    clearInterval(timer);

    const q = questions[currentQ];
    document.getElementById('question-num').textContent = `Q${currentQ+1}/${questions.length}`;
    document.getElementById('score-display').textContent = `Score: ${score}`;
    document.getElementById('progress').style.width = `${(currentQ/questions.length)*100}%`;
    document.getElementById('question-text').textContent = q.question;

    const timerBox = document.getElementById('timer-box');
    timerBox.className = '';
    document.getElementById('timer').textContent = 30;

    document.getElementById('options-container').innerHTML = q.options.map((opt, i) => `
        <button class="option-btn" onclick="selectAnswer(${i})">
            ${String.fromCharCode(65+i)}. ${opt}
        </button>
    `).join('');

    startTimer();
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        document.getElementById('timer').textContent = timeLeft;
        if(timeLeft <= 5) document.getElementById('timer-box').classList.add('danger');
        if(timeLeft === 0) {
            clearInterval(timer);
            if(!answered) { skipped++; showAnswer(-1); }
        }
    }, 1000);
}

function selectAnswer(selected) {
    if(answered) return;
    answered = true;
    clearInterval(timer);
    if(selected === questions[currentQ].correct) { correct++; score += 10; }
    else wrong++;
    showAnswer(selected);
}

function showAnswer(selected) {
    const correctIdx = questions[currentQ].correct;
    const buttons = document.querySelectorAll('.option-btn');
    buttons.forEach((btn, i) => {
        btn.disabled = true;
        if(i === correctIdx) btn.classList.add('correct');
        else if(i === selected) btn.classList.add('wrong');
    });
    setTimeout(() => {
        currentQ++;
        if(currentQ < questions.length) loadQuestion();
        else showResult();
    }, 1500);
}

function showResult() {
    quizScreen.style.display = 'none';
    resultScreen.style.display = 'block';
    const pct = Math.round((correct/questions.length)*100);
    document.getElementById('final-score').textContent = `${correct}/${questions.length}`;
    document.getElementById('percentage').textContent = `${pct}% Score`;
    document.getElementById('correct-count').textContent = correct;
    document.getElementById('wrong-count').textContent = wrong;
    document.getElementById('skipped-count').textContent = skipped;

    let message = '';
    if(pct >= 80) message = '🚀 Excellent! DSA master in the making!';
    else if(pct >= 60) message = '💪 Good job! Keep practicing!';
    else if(pct >= 40) message = '📚 Not bad! Review weak topics!';
    else message = '🔥 Keep studying! You will get there!';
    document.getElementById('result-message').textContent = message;
}

function restartQuiz() {
    currentQ = 0; score = 0; correct = 0; wrong = 0; skipped = 0;
    resultScreen.style.display = 'none';
    quizScreen.style.display = 'block';
    document.getElementById('timer-box').className = '';
    loadQuestion();
}