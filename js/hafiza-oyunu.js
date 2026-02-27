// ===== MEMORY CARD GAME =====

const memoryCardData = [
  { id: 'toothbrush', emoji: '🪥', name: 'Diş Fırçası' },
  { id: 'toothpaste', emoji: '🧴', name: 'Diş Macunu' },
  { id: 'tooth', emoji: '🦷', name: 'Diş' },
  { id: 'apple', emoji: '🍎', name: 'Elma' },
  { id: 'water', emoji: '💧', name: 'Su' },
  { id: 'smile', emoji: '😁', name: 'Gülümseme' }
];

let memoryCards = [];
let flippedCards = [];
let matchedPairs = 0;
let memoryMoves = 0;
let memoryLocked = false;

function startMemoryGame() {
  const grid = document.getElementById('memory-grid');
  if (!grid) return;

  // Reset state
  flippedCards = [];
  matchedPairs = 0;
  memoryMoves = 0;
  memoryLocked = false;

  // Create pairs and shuffle
  memoryCards = [...memoryCardData, ...memoryCardData]
    .map((card, i) => ({ ...card, index: i }));
  shuffleArray(memoryCards);

  // Render cards
  grid.innerHTML = '';
  memoryCards.forEach((card, i) => {
    const cardEl = document.createElement('div');
    cardEl.className = 'memory-card';
    cardEl.setAttribute('data-index', i);
    cardEl.innerHTML = `
      <div class="memory-card-inner">
        <div class="memory-card-front">🦷</div>
        <div class="memory-card-back">
          <span>${card.emoji}</span>
        </div>
      </div>
    `;
    cardEl.addEventListener('click', () => flipMemoryCard(cardEl, i));
    grid.appendChild(cardEl);
  });

  updateMemoryUI();
}

function flipMemoryCard(cardEl, index) {
  // Don't flip if locked, already flipped, or already matched
  if (memoryLocked) return;
  if (cardEl.classList.contains('flipped')) return;
  if (cardEl.classList.contains('matched')) return;
  if (flippedCards.length >= 2) return;

  cardEl.classList.add('flipped');
  flippedCards.push({ el: cardEl, index: index, card: memoryCards[index] });

  if (flippedCards.length === 2) {
    memoryMoves++;
    updateMemoryUI();
    checkMemoryMatch();
  }
}

function checkMemoryMatch() {
  const [card1, card2] = flippedCards;

  if (card1.card.id === card2.card.id) {
    // Match found!
    matchedPairs++;
    card1.el.classList.add('matched');
    card2.el.classList.add('matched');
    flippedCards = [];
    updateMemoryUI();

    if (matchedPairs === memoryCardData.length) {
      // All pairs found!
      setTimeout(() => {
        if (typeof showConfetti === 'function') showConfetti();
        alert('🎉 Tebrikler! Tüm kartları ' + memoryMoves + ' hamlede eşleştirdin!');
      }, 500);
    }
  } else {
    // No match - flip back
    memoryLocked = true;
    setTimeout(() => {
      card1.el.classList.remove('flipped');
      card2.el.classList.remove('flipped');
      flippedCards = [];
      memoryLocked = false;
    }, 900);
  }
}

function updateMemoryUI() {
  const movesEl = document.getElementById('memory-moves');
  const pairsEl = document.getElementById('memory-pairs');
  if (movesEl) movesEl.textContent = 'Hamle: ' + memoryMoves;
  if (pairsEl) pairsEl.textContent = 'Eşleşme: ' + matchedPairs + '/' + memoryCardData.length;
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}
