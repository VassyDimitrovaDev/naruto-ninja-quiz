// ////////////////////////////////////////////////////////
// KONOHA NINJA QUIZ GAME - 100% UNIQUE REPOSITORY CODE
// ////////////////////////////////////////////////////////

const ninjaQuestions = [
    {
        question: "1. What is your ultimate goal in life?",
        options: [
            { text: "To protect my friends and become a leader everyone respects!", score: "naruto" },
            { text: "To achieve power, restore my family name, and get revenge.", score: "sasuke" },
            { text: "To support the person I care about and improve my healing skills.", score: "sakura" },
            { text: "To guide the next generation and live a peaceful life.", score: "kakashi" }
        ]
    },
    {
        question: "2. Choose your favorite type of Ninja Technique (Jutsu):",
        options: [
            { text: "Shadow Clones or Sage Mode - brute force and pure will!", score: "naruto" },
            { text: "Chidori or Sharingan - elegant, fast, and deadly precision.", score: "sasuke" },
            { text: "Chakra Enhanced Strength - smart control and medical skill.", score: "sakura" },
            { text: "Lightning Blade or Copying other skills - tactical flexibility.", score: "kakashi" }
        ]
    },
    {
        question: "3. How do you react when a massive crisis hits the village?",
        options: [
            { text: "I run straight into the battle without thinking twice!", score: "naruto" },
            { text: "I analyze the situation calmly from the shadows and fight alone.", score: "sasuke" },
            { text: "I organize the hospital team and coordinate the defense strategy.", score: "sakura" },
            { text: "I read the battlefield carefully and create a secure plan.", score: "kakashi" }
        ]
    },
    {
        question: "4. What is your favorite way to spend a free day in Konoha?",
        options: [
            { text: "Eating endless bowls of hot ramen at Ichiraku Ramen!", score: "naruto" },
            { text: "Training alone in the deep forest to maximize my power.", score: "sasuke" },
            { text: "Going shopping or hanging out with my best friends.", score: "sakura" },
            { text: "Relaxing on a roof reading my favorite adult novel series.", score: "kakashi" }
        ]
    },
    {
        question: "5. What do you value most in a teammate?",
        options: [
            { text: "Unbreakable loyalty and never abandoning their friends!", score: "naruto" },
            { text: "High skill level, absolute focus, and independence.", score: "sasuke" },
            { text: "Emotional intelligence, kindness, and strong support.", score: "sakura" },
            { text: "Teamwork, discipline, and the ability to adapt to changes.", score: "kakashi" }
        ]
    },
    {
        question: "6. Pick a personal motto that guides your ninja path:",
        options: [
            { text: "I never go back on my word! That's my ninja way!", score: "naruto" },
            { text: "Only the strongest survive and reshape the future.", score: "sasuke" },
            { text: "True strength comes from protecting the ones you love.", score: "sakura" },
            { text: "Those who break the rules are trash, but those who abandon friends are worse than trash.", score: "kakashi" }
        ]
    }
];

const characterProfiles = {
    naruto: {
        name: "Uzumaki Naruto! 🦊🍥",
        desc: "You possess an indomitable spirit and endless determination! You never give up, no matter how hard life gets. You value friendship above everything else and your loud, cheerful energy inspires everyone around you. Believe it! Dattebayo!"
    },
    sasuke: {
        name: "Uchiha Sasuke! ⚡🦅",
        desc: "You are a cool, silent, and highly analytical individual. You prefer walking a lone path to achieve your grand ambitions. Your focus is absolute, your skills are sharp, and you don't care about distractions. Power and honor are your main drivers."
    },
    sakura: {
        name: "Haruno Sakura! 🌸💪",
        desc: "You are incredibly smart, deeply caring, and possess explosive inner strength! You have evolved from a quiet supporter into a powerful medical ninja capable of healing any wound and breaking massive boulders with your bare fists. CHA!"
    },
    kakashi: {
        name: "Hatake Kakashi! 🥷📖",
        desc: "The legendary Copy Ninja! You are calm, mysterious, and highly tactical. You have seen a lot in life, which makes you deeply wise and relaxed. You believe that teamwork is the ultimate weapon and you always prioritize protecting your comrades."
    }
};

let currentQuestionIndex = 0;
let pointsTracker = { naruto: 0, sasuke: 0, sakura: 0, kakashi: 0 };

const questionHeader = document.getElementById('question-header');
const answersList = document.getElementById('answers-list');
const quizCard = document.getElementById('quiz-card');
const finalVerdictBox = document.getElementById('final-verdict-box');
const characterNameDisplay = document.getElementById('character-name-display');
const characterDescriptionDisplay = document.getElementById('character-description-display');
const tryAgainButton = document.getElementById('try-again-button');

function beginNinjaExam() {
    currentQuestionIndex = 0;
    pointsTracker = { naruto: 0, sasuke: 0, sakura: 0, kakashi: 0 };
    finalVerdictBox.classList.add('hidden-element');
    quizCard.classList.remove('hidden-element');
    renderCurrentQuestion();
}

function renderCurrentQuestion() {
    answersList.innerHTML = '';
    let activeQuestion = ninjaQuestions[currentQuestionIndex];
    questionHeader.textContent = activeQuestion.question;

    activeQuestion.options.forEach(option => {
        const actionButton = document.createElement('button');
        actionButton.textContent = option.text;
        actionButton.addEventListener('click', () => handleOptionSelection(option.score));
        answersList.appendChild(actionButton);
    });
}

function handleOptionSelection(chosenScore) {
    pointsTracker[chosenScore]++;
    currentQuestionIndex++;

    if (currentQuestionIndex < ninjaQuestions.length) {
        renderCurrentQuestion();
    } else {
        displayFinalNinjaVerdict();
    }
}

function displayFinalNinjaVerdict() {
    quizCard.classList.add('hidden-element');
    finalVerdictBox.classList.remove('hidden-element');

    let ultimateWinner = Object.keys(pointsTracker).reduce((a, b) => pointsTracker[a] > pointsTracker[b] ? a : b);
    let finalProfile = characterProfiles[ultimateWinner];

    characterNameDisplay.textContent = finalProfile.name;
    characterDescriptionDisplay.textContent = finalProfile.desc;
}

tryAgainButton.addEventListener('click', beginNinjaExam);

beginNinjaExam();
