const items = [
    { word: 'Parafuso', syllables: 4, emoji: '🔩' },
    { word: 'Jipe', syllables: 2, emoji: '🚙' },
    { word: 'Canguru', syllables: 3, emoji: '🦘' },
    { word: 'Camelo', syllables: 3, emoji: '🐪' },
    { word: 'Abelha', syllables: 3, emoji: '🐝' },
    { word: 'Abacate', syllables: 4, emoji: '🥑' },
    { word: 'Monge', syllables: 2, emoji: '🧘' },
    { word: 'Celular', syllables: 3, emoji: '📱' },
    { word: 'Bigode', syllables: 3, emoji: '👨' }
];

let selectedColor = '';
let userAnswers = {};

function initGame() {
    const grid = document.getElementById('exercise-grid');
    grid.innerHTML = '';
    userAnswers = {};

    items.forEach((item, index) => {
        userAnswers[index] = null;

        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <emoji>${item.emoji}</emoji>
            <div class="word">${item.word}</div>
            <div class="options">
                <button class="number-btn" onclick="answer(${index}, 1, this)">1</button>
                <button class="number-btn" onclick="answer(${index}, 2, this)">2</button>
                <button class="number-btn" onclick="answer(${index}, 3, this)">3</button>
                <button class="number-btn" onclick="answer(${index}, 4, this)">4</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function selectColor(element, color) {
    document.querySelectorAll('.color-box').forEach(box => box.classList.remove('selected'));
    element.classList.add('selected');
    selectedColor = color;
}

function answer(itemIndex, chosenSyllable, buttonElement) {
    if (!selectedColor) {
        alert('Por favor, selecione uma cor na paleta primeiro!');
        return;
    }

    if (chosenSyllable !== items[itemIndex].syllables) {
        alert('Ops! Resposta incorreta. Você terá que recomeçar a atividade do zero!');
        resetGame();
        return;
    }

    const parentOptions = buttonElement.parentElement;
    parentOptions.querySelectorAll('.number-btn').forEach(btn => btn.style.backgroundColor = '');
    
    buttonElement.style.backgroundColor = selectedColor;
    userAnswers[itemIndex] = chosenSyllable;
}

function resetGame() {
    document.querySelectorAll('.color-box').forEach(box => box.classList.remove('selected'));
    selectedColor = '';
    document.getElementById('student-name').value = '';
    document.getElementById('activity-date').value = '';
    initGame();
}

function checkResults() {
    const nameField = document.getElementById('student-name').value.trim();
    const dateField = document.getElementById('activity-date').value.trim();

    if (!nameField || !dateField) {
        alert('Por favor, preencha o seu NOME e a DATA antes de finalizar!');
        return;
    }

    const allAnswered = Object.values(userAnswers).every(answer => answer !== null);

    if (!allAnswered) {
        alert('Você ainda não respondeu todas as palavras da folha!');
        return;
    }

    alert(`Parabéns, ${nameField}! Você completou toda a atividade sem errar nenhuma sílaba! 🎉`);
}

initGame();
