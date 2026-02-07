let currentStep = 0;
let totalScore = 0;
let selectedAnswers = [];

const quizData = [
    { question: "Where was our very first 'group outing'?", options: ["Olive", "Corner House", "Zudio", "Alauddin"], correct: [0] },
    { question: "Which one of us is most likely to be the 'Mom' of the group?", options: ["Sahashtra", "Pooja", "Harika", "Sana"], correct: [3] },
    { question: "The moment the four of us officially clicked?", options: ["1st year of uni", "3rd year of uni", "2nd year of uni", "God only knows"], correct: [2] },
    { question: "What is the one thing we all collectively agree is 'The Worst'?", options: ["All men", "Pineapple on pizza", "CHRIST", "Waking up before 9:00 AM"], correct: [0, 2, 3] },
    { question: "In 40 years, what will be our 'Signature Move'?", options: ["Judging outfits", "Sneaking snacks", "Using dead slang", "Complaining about music"], correct: [0, 1, 2, 3] },
    { question: "Who is most likely to have 500+ unread texts?", options: ["Harika", "Pooja", "Chanti", "Sana"], correct: [2] },
    { question: "If we all got matching tattoos, what would it be?", options: ["Pinterest Aesthetic", "Inside joke doodle", "Meeting date", "Arguing over the font"], correct: [3] },
    { question: "Who looks the prettiest even in her night clothes?", options: ["Harika", "Sana", "Pooja", "Chanti"], correct: [0] },
    { question: "Pooja's favourite term?", options: ["pichidhaana", "dengey", "ente needhi", "G muskoni pove"], correct: [1] },
    { question: "What is our 'Holy Grail' memory?", options: ["Siddharth Menon concert", "Peri peri burger", "Bunking classes", "All of the above"], correct: [0, 1, 2, 3] }
];

const sassyComments = ["Ha! Nice try! 💅", "Not today, bestie! ✋", "You missed! 😂", "Click 'Yes' already... 🙄", "Error 404: 'No' not found 🚫"];

function loadQuestion() {
    const data = quizData[currentStep];
    document.getElementById('quiz-question').innerText = data.question;
    const grid = document.getElementById('options-grid');
    grid.innerHTML = '';
    selectedAnswers = [];

    data.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.innerText = opt;
        btn.className = 'option-btn';
        btn.onclick = () => {
            btn.classList.toggle('selected');
            if (selectedAnswers.includes(index)) {
                selectedAnswers = selectedAnswers.filter(i => i !== index);
            } else {
                selectedAnswers.push(index);
            }
        };
        grid.appendChild(btn);
    });
}

function checkAnswers() {
    if (selectedAnswers.length === 0) return;
    const correctIndices = quizData[currentStep].correct;
    const isCorrect = selectedAnswers.some(val => correctIndices.includes(val));
    if (isCorrect) {
        totalScore++;
        document.getElementById('current-score').innerText = totalScore;
    }
    currentStep++;
    if (currentStep < quizData.length) {
        loadQuestion();
    } else {
        showFinalResult();
    }
}

function showFinalResult() {
    document.getElementById('quiz-container').innerHTML = `
        <p style="color:white; font-size:1.1rem; margin-bottom:15px;">Final Score: ${totalScore}/${quizData.length}</p>
        <button id="submit-btn" onclick="goToProposal()">OPEN CHEYI RA... ✨</button>
    `;
}

function goToProposal() {
    document.getElementById('quiz-container').classList.add('hidden');
    document.getElementById('proposal-section').classList.remove('hidden');
}

const noBtn = document.getElementById('no-btn');
noBtn.addEventListener('mouseover', () => {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    noBtn.style.position = 'fixed';
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
    const randomMsg = sassyComments[Math.floor(Math.random() * sassyComments.length)];
    document.getElementById('sassy-comment').innerText = randomMsg;
});

function showCelebration() {
    document.getElementById('main-card').classList.add('hidden');
    document.getElementById('celebration-screen').classList.remove('hidden');
}

loadQuestion();