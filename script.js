const targetWordEl = document.getElementById('target-word');
const optionsContainer = document.getElementById('options-container');
const messageEl = document.getElementById('message');
const nextButton = document.getElementById('next-button');

// Define your rhyming pairs: [Target Word, Correct Rhyme, Wrong Rhyme 1, Wrong Rhyme 2]
const initialRhymeSets = [
    ["CAT", "HAT", "DOG", "CAR"],
    ["SUN", "FUN", "MOON", "RAIN"],
    ["BLUE", "TWO", "RED", "GREEN"],
    ["RING", "SING", "HOUSE", "TREE"],
    // New word added:
    ["SIGN", "FINE", "STOP", "ROAD"], 
    ["MUG", "RUG", "CUP", "BAG"],
    ["TOWN", "DOWN", "UP", "SIDE"]
];

// Use a copy of the array so we can reset the game later if needed
let rhymeSets = [...initialRhymeSets];

let currentRhymeSet = [];

function getRandomRhymeSet() {
    const randomIndex = Math.floor(Math.random() * rhymeSets.length);
    currentRhymeSet = rhymeSets[randomIndex];
    // Remove the selected set so it's not repeated
    rhymeSets.splice(randomIndex, 1);
    return currentRhymeSet;
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function loadNewRound() {
    if (rhymeSets.length === 0) {
        targetWordEl.textContent = "GAME OVER!";
        optionsContainer.innerHTML = "";
        messageEl.textContent = "You finished all the words! Click 'Restart' to play again.";
        nextButton.textContent = "Restart Game";
        nextButton.removeEventListener('click', loadNewRound);
        nextButton.addEventListener('click', restartGame);
        nextButton.style.display = 'block';
        return;
    }

    // Reset the Next button for a normal round
    nextButton.textContent = "Next Word";
    nextButton.style.display = 'none';

    const [targetWord, correctRhyme, wrong1, wrong2] = getRandomRhymeSet();
    targetWordEl.textContent = targetWord;
    messageEl.textContent = "";
    optionsContainer.innerHTML = ""; // Clear old buttons

    const options = [
        { word: correctRhyme, isCorrect: true },
        { word: wrong1, isCorrect: false },
        { word: wrong2, isCorrect: false }
    ];

    shuffleArray(options); // Randomize button order

    options.forEach(option => {
        const button = document.createElement('button');
        button.classList.add('option-btn');
        button.textContent = option.word;
        button.dataset.isCorrect = option.isCorrect;
        button.addEventListener('click', handleOptionClick);
        optionsContainer.appendChild(button);
    });
}

function handleOptionClick(event) {
    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.isCorrect === 'true';

    // Disable all buttons after a choice is made
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.removeEventListener('click', handleOptionClick);
    });

    if (isCorrect) {
        messageEl.textContent = "Correct! That rhymes.";
        selectedButton.classList.add('correct');
    } else {
        messageEl.textContent = "Oops! Try again next time.";
        selectedButton.classList.add('incorrect');
        // Highlight the correct one
        document.querySelector('[data-is-correct="true"]').classList.add('correct');
    }
    
    nextButton.style.display = 'block';
}

function restartGame() {
    // Re-initialize the rhyme sets and start over
    rhymeSets = [...initialRhymeSets];
    nextButton.removeEventListener('click', restartGame);
    nextButton.addEventListener('click', loadNewRound);
    loadNewRound();
}

nextButton.addEventListener('click', loadNewRound);

// Start the game
loadNewRound();

