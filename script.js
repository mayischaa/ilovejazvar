// Interactive Opening Memory Game
const cards = [...document.querySelectorAll('.card')];
let flippedCards = [];
let matchedPairs = 0;

cards.forEach(card => {
    card.addEventListener('click', flipCard);
});

function flipCard() {
    this.classList.toggle('flip');
    flippedCards.push(this);

    if (flippedCards.length === 2) {
        setTimeout(checkForMatch, 1000);
    }
}

function checkForMatch() {
    const [firstCard, secondCard] = flippedCards;
    
    if (firstCard.dataset.card === secondCard.dataset.card) {
        matchedPairs++;
        resetFlippedCards();
    } else {
        firstCard.classList.remove('flip');
        secondCard.classList.remove('flip');
        resetFlippedCards();
    }
}

function resetFlippedCards() {
    flippedCards = [];
}

// Animated Love Letter Reveal with Typewriter Effect
function typeWriter(element, text, delay) {
    let index = 0;
    
    function type() {
        if (index < text.length) {
            element.innerHTML += text.charAt(index);
            index++;
            setTimeout(type, delay);
        }
    }
    type();
}

// Floating Hearts Animation
const heartsContainer = document.querySelector('.hearts');
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 3000);
}

setInterval(createHeart, 1000);

// Audio Controls for Lullaby Background Music
audio = new Audio('path/to/lullaby.mp3');
document.querySelector('#play').addEventListener('click', () => audio.play());
document.querySelector('#pause').addEventListener('click', () => audio.pause());

// Interactive Closing Notes Functionality
document.querySelector('#close-notes').addEventListener('click', () => {
    const notes = document.querySelectorAll('.note');
    notes.forEach(note => note.classList.toggle('hidden'));
});