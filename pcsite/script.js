// ══════════════════════════════════════════════
// IT Kvíz – Hlavní logika
// ══════════════════════════════════════════════

const QUESTIONS_DB = {
  programming: { name: "Programování", data: programmingQuestions },
  hardware:    { name: "Hardware",      data: hardwareQuestions },
  networks:    { name: "Počítačové sítě", data: networksQuestions },
  web:         { name: "Webové technologie", data: typeof webTotal !== 'undefined' ? webTotal : webQuestions },
  databases:   { name: "Databáze", data: typeof dbTotal !== 'undefined' ? dbTotal : [] }
};

// ── State ────────────────────────────────────
let currentCategory = null;
let quizMode = 'full'; // 'quick' or 'full'
let questions = [];
let currentIndex = 0;
let correctCount = 0;
let incorrectCount = 0;
let selectedAnswer = null;
let answered = false;

// ── DOM elements ─────────────────────────────
const screens = {
  start:    document.getElementById("start-screen"),
  category: document.getElementById("category-screen"),
  mode:     document.getElementById("mode-screen"),
  quiz:     document.getElementById("quiz-screen"),
  result:   document.getElementById("result-screen"),
  stats:    document.getElementById("stats-screen")
};

const els = {
  btnStart:       document.getElementById("btn-start"),
  btnBackHome:    document.getElementById("btn-back-home"),
  btnBackCategory:document.getElementById("btn-back-category"),
  btnQuit:        document.getElementById("btn-quit"),
  btnNext:        document.getElementById("btn-next"),
  btnRetry:       document.getElementById("btn-retry"),
  btnCategories:  document.getElementById("btn-categories"),
  categoryCards:  document.querySelectorAll(".category-card"),
  modeCards:      document.querySelectorAll(".mode-card"),
  modeCategoryName: document.getElementById("mode-category-name"),
  fullModeCount:  document.getElementById("full-mode-count"),
  categoryLabel:  document.getElementById("quiz-category-label"),
  questionCounter:document.getElementById("question-counter"),
  progressBar:    document.getElementById("progress-bar"),
  questionText:   document.getElementById("question-text"),
  answersContainer: document.getElementById("answers-container"),
  feedback:       document.getElementById("feedback"),
  resultIcon:     document.getElementById("result-icon"),
  resultTitle:    document.getElementById("result-title"),
  resultSubtitle: document.getElementById("result-subtitle"),
  scorePercent:   document.getElementById("score-percent"),
  scoreRing:      document.getElementById("score-ring"),
  correctCount:   document.getElementById("correct-count"),
  incorrectCount: document.getElementById("incorrect-count"),
  totalQuestions: document.getElementById("total-questions"),
  btnStats:       document.getElementById("btn-stats"),
  btnBackHomeStats: document.getElementById("btn-back-home-stats"),
  btnClearHistory:document.getElementById("btn-clear-history"),
  historyList:    document.getElementById("history-list"),
  progressionChart: document.getElementById("progressionChart")
};

// ── Utility ──────────────────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove("active"));
  screens[name].classList.add("active");
}

// ── Navigation ───────────────────────────────
els.btnStart.addEventListener("click", () => showScreen("category"));
els.btnBackHome.addEventListener("click", () => showScreen("start"));
els.btnBackCategory.addEventListener("click", () => showScreen("category"));
els.btnBackHomeStats.addEventListener("click", () => showScreen("start"));
els.btnQuit.addEventListener("click", () => {
  if (confirm("Opravdu chcete ukončit kvíz?")) showScreen("category");
});
els.btnRetry.addEventListener("click", () => startQuiz(currentCategory, quizMode));
els.btnCategories.addEventListener("click", () => showScreen("category"));
els.btnStats.addEventListener("click", () => {
  renderStats();
  showScreen("stats");
});
els.btnClearHistory.addEventListener("click", () => {
  if (confirm("Opravdu chcete vymazat celou historii výsledků?")) {
    localStorage.removeItem("itQuizHistory");
    renderStats();
  }
});

// Category → Mode selection
els.categoryCards.forEach(card => {
  card.addEventListener("click", () => {
    currentCategory = card.dataset.category;

    if (currentCategory === 'mix') {
      startQuiz('mix', 'quick');
      return;
    }

    const cat = QUESTIONS_DB[currentCategory];
    els.modeCategoryName.textContent = cat.name;
    els.fullModeCount.textContent = cat.data.length + " otázek";
    showScreen("mode");
  });
});

// Mode → Start quiz
els.modeCards.forEach(card => {
  card.addEventListener("click", () => {
    const mode = card.dataset.mode;
    startQuiz(currentCategory, mode);
  });
});

// ── Quiz flow ────────────────────────────────
function startQuiz(categoryKey, mode) {
  currentCategory = categoryKey;
  quizMode = mode || 'full';
  
  if (categoryKey === 'mix') {
    els.categoryLabel.textContent = "🎲 Zkouška ze všeho";
    
    let allQ = [];
    Object.keys(QUESTIONS_DB).forEach(k => {
      allQ = allQ.concat(QUESTIONS_DB[k].data);
    });
    
    let prepared = shuffle(allQ).map(q => {
      const answerObjs = q.answers.map((text, idx) => ({ text, isCorrect: idx === q.correct }));
      const shuffled = shuffle(answerObjs);
      return {
        question: q.question,
        answers: shuffled.map(a => a.text),
        correct: shuffled.findIndex(a => a.isCorrect)
      };
    });
    
    questions = prepared.slice(0, 25);
  } else {
    const cat = QUESTIONS_DB[categoryKey];
    els.categoryLabel.textContent = cat.name + (quizMode === 'quick' ? ' · ⚡ Rychlokvíz' : '');

    // Prepare questions: shuffle and also shuffle answers within each
    let prepared = shuffle(cat.data).map(q => {
      const answerObjs = q.answers.map((text, idx) => ({ text, isCorrect: idx === q.correct }));
      const shuffled = shuffle(answerObjs);
      return {
        question: q.question,
        answers: shuffled.map(a => a.text),
        correct: shuffled.findIndex(a => a.isCorrect)
      };
    });

    // Limit to 25 for quick mode
    if (quizMode === 'quick') {
      prepared = prepared.slice(0, 25);
    }
    questions = prepared;
  }

  currentIndex = 0;
  correctCount = 0;
  incorrectCount = 0;

  showScreen("quiz");
  renderQuestion();
}

function renderQuestion() {
  const q = questions[currentIndex];
  const total = questions.length;

  // Counter & progress
  els.questionCounter.textContent = `${currentIndex + 1} / ${total}`;
  els.progressBar.style.width = `${((currentIndex) / total) * 100}%`;

  // Question text
  els.questionText.textContent = q.question;

  // Reset state
  selectedAnswer = null;
  answered = false;
  els.btnNext.disabled = true;
  els.feedback.classList.add("hidden");
  els.feedback.classList.remove("correct", "incorrect");

  // Render answers
  const letters = ["A", "B", "C", "D", "E"];
  els.answersContainer.innerHTML = "";
  q.answers.forEach((text, idx) => {
    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.innerHTML = `<span class="answer-letter">${letters[idx]}</span><span>${text}</span>`;
    btn.addEventListener("click", () => selectAnswer(idx));
    els.answersContainer.appendChild(btn);
  });
}

function selectAnswer(idx) {
  if (answered) return;

  selectedAnswer = idx;
  // Highlight selected
  const btns = els.answersContainer.querySelectorAll(".answer-btn");
  btns.forEach((b, i) => {
    b.classList.toggle("selected", i === idx);
  });
  els.btnNext.disabled = false;
}

// ── Confirm answer ───────────────────────────
els.btnNext.addEventListener("click", () => {
  if (selectedAnswer === null) return;

  if (!answered) {
    // Confirm the answer
    answered = true;
    const q = questions[currentIndex];
    const isCorrect = selectedAnswer === q.correct;

    if (isCorrect) {
      correctCount++;
      els.feedback.textContent = "✓ Správná odpověď!";
      els.feedback.classList.add("correct");
    } else {
      incorrectCount++;
      els.feedback.textContent = "✗ Špatná odpověď";
      els.feedback.classList.add("incorrect");
    }
    els.feedback.classList.remove("hidden");

    // Show correct/incorrect on buttons
    const btns = els.answersContainer.querySelectorAll(".answer-btn");
    btns.forEach((b, i) => {
      b.classList.add("locked");
      if (i === q.correct) b.classList.add("correct-answer");
      if (i === selectedAnswer && !isCorrect) b.classList.add("incorrect-answer");
    });

    // Change button text
    if (currentIndex < questions.length - 1) {
      els.btnNext.querySelector("span").textContent = "Další otázka";
    } else {
      els.btnNext.querySelector("span").textContent = "Zobrazit výsledky";
    }
  } else {
    // Move to next question or results
    if (currentIndex < questions.length - 1) {
      currentIndex++;
      els.btnNext.querySelector("span").textContent = "Další otázka";
      renderQuestion();
    } else {
      showResults();
    }
  }
});

// ── Results ──────────────────────────────────
function showResults() {
  const total = questions.length;
  const pct = Math.round((correctCount / total) * 100);

  els.resultSubtitle.textContent = currentCategory === 'mix' ? 'Zkouška ze všeho' : QUESTIONS_DB[currentCategory].name;
  els.correctCount.textContent = correctCount;
  els.incorrectCount.textContent = incorrectCount;
  els.totalQuestions.textContent = total;

  // Save to localStorage
  const history = JSON.parse(localStorage.getItem('itQuizHistory') || '[]');
  history.push({
    date: new Date().toISOString(),
    category: currentCategory === 'mix' ? 'Mix' : QUESTIONS_DB[currentCategory].name,
    mode: quizMode === 'quick' ? 'Rychlokvíz' : 'Celý kvíz',
    correct: correctCount,
    total: total,
    pct: pct
  });
  localStorage.setItem('itQuizHistory', JSON.stringify(history));

  // Icon and title based on score
  if (pct >= 90) {
    els.resultIcon.textContent = "🏆";
    els.resultTitle.textContent = "Výborně!";
  } else if (pct >= 70) {
    els.resultIcon.textContent = "🎉";
    els.resultTitle.textContent = "Skvělá práce!";
  } else if (pct >= 50) {
    els.resultIcon.textContent = "👍";
    els.resultTitle.textContent = "Dobrý výkon";
  } else {
    els.resultIcon.textContent = "📚";
    els.resultTitle.textContent = "Zkus to znovu";
  }

  showScreen("result");

  // Animate score circle
  const circumference = 2 * Math.PI * 52; // r=52
  const offset = circumference - (pct / 100) * circumference;

  // Add SVG gradient if not exists
  let svg = document.querySelector(".score-circle");
  if (!svg.querySelector("defs")) {
    const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
    const grad = document.createElementNS("http://www.w3.org/2000/svg", "linearGradient");
    grad.id = "scoreGradient";
    grad.innerHTML = `<stop offset="0%" stop-color="#a29bfe"/><stop offset="100%" stop-color="#81ecec"/>`;
    defs.appendChild(grad);
    svg.prepend(defs);
  }

  els.scoreRing.style.stroke = "url(#scoreGradient)";
  els.scoreRing.style.strokeDasharray = circumference;
  els.scoreRing.style.strokeDashoffset = circumference;

  // Animate after a short delay
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      els.scoreRing.style.strokeDashoffset = offset;
    });
  });

  // Animate percentage number
  animateCounter(els.scorePercent, 0, pct, 1000);
}

function animateCounter(el, from, to, duration) {
  const start = performance.now();
  function tick(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const value = Math.round(from + (to - from) * eased);
    el.textContent = value + "%";
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

// ── Stats / Progression ──────────────────────
let progressionChartInst = null;

function renderStats() {
  const history = JSON.parse(localStorage.getItem('itQuizHistory') || '[]');
  els.historyList.innerHTML = "";

  if (history.length === 0) {
    els.historyList.innerHTML = `<li class="history-empty">Zatím nemáte žádné uložené výsledky. Zkuste si první test!</li>`;
  } else {
    // Populate list (reverse chronologically)
    const reversed = [...history].reverse();
    reversed.forEach(h => {
      const date = new Date(h.date);
      const formattedDate = date.toLocaleDateString('cs-CZ', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
      const li = document.createElement("li");
      li.className = "history-item";
      li.innerHTML = `
        <div class="history-item-info">
          <span class="history-cat">${h.category} <span style="font-size:0.8rem; font-weight:normal;">(${h.mode})</span></span>
          <span class="history-date">${formattedDate}</span>
        </div>
        <div class="history-score">${h.correct}/${h.total} (${h.pct}%)</div>
      `;
      els.historyList.appendChild(li);
    });
  }

  // Draw Chart
  const ctx = els.progressionChart.getContext('2d');
  if (progressionChartInst) {
    progressionChartInst.destroy();
  }

  if (history.length === 0) {
    // Render blank or minimal placeholder chart if needed, but destroying is fine
    return;
  }

  const labels = history.map((h, i) => `Zkouška ${i + 1}`);
  const dataPts = history.map(h => h.pct);

  progressionChartInst = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: 'Úspěšnost (%)',
        data: dataPts,
        borderColor: '#00cec9',
        backgroundColor: 'rgba(0, 206, 201, 0.1)',
        borderWidth: 3,
        pointBackgroundColor: '#6c5ce7',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 5,
        fill: true,
        tension: 0.3
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { labels: { color: '#dfe6e9' } },
        tooltip: {
          callbacks: {
            label: function(context) {
              const hist = history[context.dataIndex];
              return `${hist.category}: ${context.parsed.y}%`;
            }
          }
        }
      },
      scales: {
        y: {
          min: 0,
          max: 100,
          ticks: { color: '#b2bec3', stepSize: 20 },
          grid: { color: 'rgba(255, 255, 255, 0.05)' }
        },
        x: {
          ticks: { color: '#b2bec3' },
          grid: { color: 'rgba(255, 255, 255, 0.05)' }
        }
      }
    }
  });
}
