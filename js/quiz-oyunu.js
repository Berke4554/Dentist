// ===== DENTAL QUIZ GAME =====

const quizQuestions = [
  {
    question: "Günde kaç kere diş fırçalamalıyız?",
    options: ["1 kere", "2 kere", "5 kere", "Hiç fırçalamaya gerek yok"],
    correct: 1,
    explanation: "Günde en az 2 kere, sabah ve akşam dişlerimizi fırçalamalıyız!"
  },
  {
    question: "Dişin en sert kısmı hangisidir?",
    options: ["Pulpa", "Dentin", "Mine", "Sement"],
    correct: 2,
    explanation: "Mine (enamel), vücudumuzun en sert maddesidir ve dişin en dış katmanını oluşturur!"
  },
  {
    question: "Diş teli ne işe yarar?",
    options: ["Dişleri boyar", "Dişleri düzeltir", "Dişleri beyazlatır", "Dişleri büyütür"],
    correct: 1,
    explanation: "Diş teli, çapraşık veya eğri dişleri düzgün bir şekilde sıralanması için kullanılır!"
  },
  {
    question: "Çürük oluşmasını önlemek için ne yapmalıyız?",
    options: ["Çok şeker yemeliyiz", "Dişlerimizi fırçalamalıyız", "Hiçbir şey yapmaya gerek yok", "Sadece su içmeliyiz"],
    correct: 1,
    explanation: "Düzenli diş fırçalama, çürükleri önlemenin en etkili yoludur!"
  },
  {
    question: "Dolgu ne işe yarar?",
    options: ["Dişi beyazlatır", "Çürüğü kapatır", "Dişi büyütür", "Diş ağrısı yapar"],
    correct: 1,
    explanation: "Dolgu, çürük nedeniyle oluşan deliği kapatmak ve dişi yeniden güçlü yapmak için kullanılır!"
  },
  {
    question: "Hangi yiyecek dişlerimiz için en iyisidir?",
    options: ["Şeker", "Elma", "Çikolata", "Yapışkan sakız"],
    correct: 1,
    explanation: "Elma gibi meyveler hem sağlıklıdır hem de dişleri doğal olarak temizlemeye yardımcı olur!"
  },
  {
    question: "Dişin içindeki sinirlerin bulunduğu bölgeye ne denir?",
    options: ["Mine", "Dentin", "Pulpa", "Sement"],
    correct: 2,
    explanation: "Pulpa (diş özü), dişin kalbindeki yumuşak dokudur ve içinde sinirler ve kan damarları bulunur!"
  },
  {
    question: "Bir insanın kaç tane kalıcı dişi vardır?",
    options: ["20", "28", "32", "40"],
    correct: 2,
    explanation: "Yetişkin bir insanın toplam 32 kalıcı dişi bulunur!"
  },
  {
    question: "Diş fırçalamak en az kaç dakika sürmeli?",
    options: ["10 saniye", "30 saniye", "2 dakika", "10 dakika"],
    correct: 2,
    explanation: "Dişleri etkili bir şekilde temizlemek için en az 2 dakika fırçalamalıyız!"
  },
  {
    question: "Süt dişleri ne zaman çıkmaya başlar?",
    options: ["Doğduğumuzda", "6 aylıkken", "3 yaşında", "6 yaşında"],
    correct: 1,
    explanation: "Süt dişleri genellikle bebekler 6 aylıkken çıkmaya başlar!"
  }
];

let currentQuizQuestion = 0;
let quizScore = 0;
let shuffledQuiz = [];
let quizAnswered = false;

function startQuiz() {
  const container = document.getElementById('quiz-container');
  const restartBtn = document.getElementById('quiz-restart');
  if (!container) return;

  // Reset
  currentQuizQuestion = 0;
  quizScore = 0;
  quizAnswered = false;
  shuffledQuiz = [...quizQuestions];
  shuffleQuizArray(shuffledQuiz);

  if (restartBtn) restartBtn.style.display = 'none';
  updateQuizScore();
  showQuizQuestion();
}

function showQuizQuestion() {
  const container = document.getElementById('quiz-container');
  if (!container) return;

  if (currentQuizQuestion >= shuffledQuiz.length) {
    showQuizResults();
    return;
  }

  const q = shuffledQuiz[currentQuizQuestion];
  quizAnswered = false;

  // Progress dots
  let dotsHtml = '<div class="quiz-progress">';
  for (let i = 0; i < shuffledQuiz.length; i++) {
    let dotClass = 'quiz-dot';
    if (i === currentQuizQuestion) dotClass += ' current';
    else if (i < currentQuizQuestion) dotClass += ' correct';
    dotsHtml += `<div class="${dotClass}"></div>`;
  }
  dotsHtml += '</div>';

  // Question
  let html = dotsHtml;
  html += `<div class="quiz-question">${q.question}</div>`;
  html += '<div class="quiz-options">';
  q.options.forEach((opt, i) => {
    html += `<button class="quiz-option" onclick="selectQuizAnswer(${i})" data-index="${i}">${opt}</button>`;
  });
  html += '</div>';
  html += '<div id="quiz-explanation" style="margin-top: 15px; display: none;"></div>';

  container.innerHTML = html;
}

function selectQuizAnswer(selected) {
  if (quizAnswered) return;
  quizAnswered = true;

  const q = shuffledQuiz[currentQuizQuestion];
  const options = document.querySelectorAll('.quiz-option');
  const explanationEl = document.getElementById('quiz-explanation');

  // Disable all options
  options.forEach(opt => opt.classList.add('disabled'));

  // Mark correct and wrong
  if (selected === q.correct) {
    options[selected].classList.add('correct');
    quizScore++;
    updateQuizScore();

    if (explanationEl) {
      explanationEl.innerHTML = `<div class="info-box green"><p>✅ <strong>Doğru! Aferin!</strong> ${q.explanation}</p></div>`;
      explanationEl.style.display = 'block';
    }
  } else {
    options[selected].classList.add('wrong');
    options[q.correct].classList.add('correct');

    if (explanationEl) {
      explanationEl.innerHTML = `<div class="info-box orange"><p>❌ <strong>Olmadı!</strong> ${q.explanation}</p></div>`;
      explanationEl.style.display = 'block';
    }
  }

  // Auto-advance after delay
  setTimeout(() => {
    currentQuizQuestion++;
    showQuizQuestion();
  }, 2500);
}

function showQuizResults() {
  const container = document.getElementById('quiz-container');
  const restartBtn = document.getElementById('quiz-restart');
  if (!container) return;

  const total = shuffledQuiz.length;
  const percent = Math.round((quizScore / total) * 100);

  let emoji, title, message;

  if (percent >= 90) {
    emoji = '🏆';
    title = 'Muhteşem! Diş Uzmanı Oldun!';
    message = 'Sen gerçek bir diş uzmanısın! Tüm bilgileri çok iyi öğrenmişsin!';
    if (typeof showConfetti === 'function') showConfetti();
  } else if (percent >= 70) {
    emoji = '🌟';
    title = 'Çok İyi!';
    message = 'Harika bir iş çıkardın! Biraz daha çalışarak tam puan yapabilirsin!';
  } else if (percent >= 50) {
    emoji = '💪';
    title = 'İyi Deneme!';
    message = 'Güzel başlangıç! Sayfaları okuyup tekrar denemeye ne dersin?';
  } else {
    emoji = '📚';
    title = 'Daha Fazla Öğrenelim!';
    message = 'Endişelenme! Diş Yapısı, Diş Teli ve Dolgu sayfalarını okuyup tekrar dene!';
  }

  // Star rating
  let stars = '';
  if (percent >= 90) stars = '⭐⭐⭐';
  else if (percent >= 70) stars = '⭐⭐';
  else if (percent >= 40) stars = '⭐';
  else stars = '💫';

  container.innerHTML = `
    <div class="quiz-result">
      <span class="big-emoji">${emoji}</span>
      <h2>${title}</h2>
      <p style="font-size: 2rem; margin: 10px 0;">${stars}</p>
      <p style="font-size: 1.3rem; font-weight: 700; color: var(--primary);">
        ${quizScore} / ${total} Doğru (%${percent})
      </p>
      <p style="margin-top: 10px; color: var(--text-light);">${message}</p>
    </div>
  `;

  if (restartBtn) restartBtn.style.display = 'inline-block';
}

function updateQuizScore() {
  const scoreEl = document.getElementById('quiz-score');
  if (scoreEl) scoreEl.textContent = 'Skor: ' + quizScore;
}

function shuffleQuizArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}
