(function () {
  var GARBHA_QUIZ_QUESTIONS = [
    {
      ref: 'Charaka Samhita · Ch. Sha. 4/5',
      question: '1. According to Charaka Samhita (Ch. Sha. 4/5), Garbha is formed by the union of which of the following?',
      options: [
        'Shukra, Shonita and Vayu',
        'Shukra, Shonita and Jiva',
        'Shukra, Atma and Prakriti',
        'Shonita, Sattva and Agni'
      ],
      correctIndex: 1,
      explanation: 'Correct Answer: B. Shukra, Shonita and Jiva.'
    },
    {
      ref: 'Charaka Samhita · Ch. Sha. 4/6',
      question: '2. According to Charaka Samhita (Ch. Sha. 4/6), Garbha is the product of modifications of how many Mahabhutas?',
      options: [
        'Three',
        'Four',
        'Five',
        'Six'
      ],
      correctIndex: 2,
      explanation: 'Correct Answer: C. Five.'
    },
    {
      ref: 'Panchamahabhuta · Garbha Development',
      question: '3. Which of the following Mahabhutas provides space for the growth and development of Garbha?',
      options: [
        'Vayu',
        'Agni',
        'Prithvi',
        'Akasha'
      ],
      correctIndex: 3,
      explanation: 'Correct Answer: D. Akasha.'
    },
    {
      ref: 'Sushruta Samhita · Su. Sha. 5/3',
      question: '4. According to Sushruta Samhita (Su. Sha. 5/3), which Mahabhuta is responsible for the division and differentiation of Garbha?',
      options: [
        'Vayu',
        'Tejas',
        'Aap',
        'Prithvi'
      ],
      correctIndex: 0,
      explanation: 'Correct Answer: A. Vayu.'
    },
    {
      ref: 'Sushruta Samhita · Su. Sha. 5/3',
      question: '5. Which Mahabhuta is responsible for moistening the Garbha according to Sushruta Samhita?',
      options: [
        'Akasha',
        'Prithvi',
        'Aap',
        'Agni'
      ],
      correctIndex: 2,
      explanation: 'Correct Answer: C. Aap.'
    },
    {
      ref: 'Sushruta Samhita · Su. Sha. 5/3',
      question: '6. According to Sushruta Samhita (Su. Sha. 5/3), when does Garbha attain the designation of Sharira?',
      options: [
        'When Shukra and Shonita unite',
        'When consciousness is established',
        'When it develops organs such as hands, feet, tongue, nose and ears',
        'When the five Mahabhutas unite'
      ],
      correctIndex: 2,
      explanation: 'Correct Answer: C. When it develops organs such as hands, feet, tongue, nose and ears.'
    },
    {
      ref: 'Ashtanga Hridaya · A.H. Sha. 1/1',
      question: '7. According to Ashtanga Hridaya (A.H. Sha. 1/1), the formation of Garbha is compared to which phenomenon?',
      options: [
        'Formation of a seed',
        'Production of fire by friction between two Arani woods',
        'Formation of clouds',
        'Transformation of food'
      ],
      correctIndex: 1,
      explanation: 'Correct Answer: B. Production of fire by friction between two Arani woods.'
    },
    {
      ref: 'Ashtanga Hridaya · A.H. Sha. 1/1',
      question: '8. According to Ashtanga Hridaya, which factors impel Sattva to associate with Shukra and Shonita in the formation of Garbha?',
      options: [
        'Dosha and Dhatu',
        'Rasa and Rakta',
        'Karma and Klesha',
        'Vayu and Agni'
      ],
      correctIndex: 2,
      explanation: 'Correct Answer: C. Karma and Klesha.'
    },
    {
      ref: 'Dalhana · Su. Sha. 3/1',
      question: '9. According to Dalhana\'s commentary on Sushruta Samhita (Su. Sha. 3/1), which of the following combines with Shukra and Shonita in the formation of Garbha?',
      options: [
        'Atma, Prakriti and their modifications',
        'Only Panchamahabhutas',
        'Dosha, Dhatu and Mala',
        'Rasa, Rakta and Mamsa'
      ],
      correctIndex: 0,
      explanation: 'Correct Answer: A. Atma, Prakriti and their modifications.'
    },
    {
      ref: 'Sushruta Samhita · Mahabhuta Functions',
      question: '10. Match the Mahabhutas with their respective functions in Garbha development according to Sushruta Samhita.',
      options: [
        'Vayu – Moistening',
        'Tejas – Consolidation',
        'Prithvi – Consolidation',
        'Akasha – Digestion'
      ],
      correctIndex: 2,
      explanation: 'Correct Answer: C. Prithvi – Consolidation.'
    }
  ];

  var quizState = {
    initialized: false,
    currentIndex: 0,
    score: 0,
    answered: [],
    selectedOptions: []
  };

  function resetQuizState() {
    quizState.currentIndex = 0;
    quizState.score = 0;
    quizState.answered = new Array(GARBHA_QUIZ_QUESTIONS.length).fill(false);
    quizState.selectedOptions = new Array(GARBHA_QUIZ_QUESTIONS.length).fill(null);
  }

  function renderQuiz() {
    var container = document.getElementById('garbhaQuizContainer');
    if (!container) return;

    if (quizState.currentIndex >= GARBHA_QUIZ_QUESTIONS.length) {
      renderQuizSummary(container);
      return;
    }

    var q = GARBHA_QUIZ_QUESTIONS[quizState.currentIndex];
    var total = GARBHA_QUIZ_QUESTIONS.length;
    var isAnswered = quizState.answered[quizState.currentIndex];
    var selected = quizState.selectedOptions[quizState.currentIndex];
    var progressPct = Math.round(((quizState.currentIndex + (isAnswered ? 1 : 0)) / total) * 100);
    var keys = ['A', 'B', 'C', 'D'];

    var optionsHtml = q.options.map(function (opt, idx) {
      var cls = 'garbha-quiz-option';
      if (isAnswered) {
        if (idx === q.correctIndex) cls += ' correct';
        else if (idx === selected) cls += ' incorrect';
      }
      return (
        '<button type="button" class="' + cls + '" data-opt-idx="' + idx + '"' +
        (isAnswered ? ' disabled' : '') + '>' +
        '<span class="garbha-quiz-option-key">' + keys[idx] + '</span>' +
        '<span>' + opt + '</span>' +
        '</button>'
      );
    }).join('');

    var feedbackHtml = '';
    if (isAnswered) {
      var gotIt = selected === q.correctIndex;
      feedbackHtml =
        '<div class="garbha-quiz-feedback ' + (gotIt ? 'is-correct' : 'is-wrong') + '">' +
        '<strong>' + (gotIt ? '✓ Correct! ' : '✕ Incorrect. ') + '</strong>' +
        q.explanation +
        '</div>';
    }

    var sanskritHtml = q.sanskrit ? '<div class="garbha-quiz-sanskrit">' + q.sanskrit + '</div>' : '';

    var isLast = quizState.currentIndex === total - 1;
    container.innerHTML =
      '<div class="garbha-quiz-topbar">' +
        '<span class="badge badge-maroon">' + q.ref + '</span>' +
        '<span class="badge badge-saffron">Question ' + (quizState.currentIndex + 1) + ' of ' + total + ' · Score: ' + quizState.score + '/' + total + '</span>' +
      '</div>' +
      '<div class="garbha-progress-track"><div class="garbha-progress-fill" style="width:' + progressPct + '%"></div></div>' +
      '<h3 class="garbha-quiz-question">' + q.question + '</h3>' +
      sanskritHtml +
      '<div class="garbha-quiz-options">' + optionsHtml + '</div>' +
      feedbackHtml +
      '<div class="garbha-activity-actions">' +
        '<button type="button" class="btn btn-secondary" id="quizPrevBtn"' + (quizState.currentIndex === 0 ? ' disabled' : '') + '>← Previous</button>' +
        '<button type="button" class="btn btn-primary" id="quizNextBtn"' + (!isAnswered ? ' disabled' : '') + '>' +
          (isLast ? 'Finish Quiz →' : 'Next Question →') +
        '</button>' +
      '</div>';

    container.querySelectorAll('.garbha-quiz-option').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = parseInt(btn.getAttribute('data-opt-idx'), 10);
        selectQuizOption(idx);
      });
    });

    var prevBtn = document.getElementById('quizPrevBtn');
    var nextBtn = document.getElementById('quizNextBtn');
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        if (quizState.currentIndex > 0) {
          quizState.currentIndex--;
          renderQuiz();
        }
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (quizState.answered[quizState.currentIndex]) {
          quizState.currentIndex++;
          renderQuiz();
        }
      });
    }
  }

  function selectQuizOption(idx) {
    var cur = quizState.currentIndex;
    if (quizState.answered[cur]) return;
    quizState.answered[cur] = true;
    quizState.selectedOptions[cur] = idx;
    if (idx === GARBHA_QUIZ_QUESTIONS[cur].correctIndex) {
      quizState.score++;
    }
    renderQuiz();
  }

  function renderQuizSummary(container) {
    var total = GARBHA_QUIZ_QUESTIONS.length;
    var pct = Math.round((quizState.score / total) * 100);
    var message = pct >= 85
      ? 'Excellent command of Garbha Sharira Samhita verses!'
      : pct >= 60
        ? 'Good progress! Review the verse notes to aim for 100%.'
        : 'Keep practicing! Revisit the Garbha Sharira verses and try again.';

    container.innerHTML =
      '<div class="garbha-quiz-summary">' +
        '<div class="garbha-score-circle">' +
          '<span>' + pct + '%</span>' +
          '<small>' + quizState.score + ' / ' + total + '</small>' +
        '</div>' +
        '<h3>Quiz Complete</h3>' +
        '<p class="prototype-inline-style-28" style="margin-bottom:20px;">' + message + '</p>' +
        '<div class="garbha-activity-actions" style="justify-content:center;">' +
          '<button type="button" class="btn btn-primary" id="quizRetakeBtn">↻ Retake Quiz</button>' +
          '<a href="puzzle.html" class="btn btn-secondary" style="text-decoration:none;">🧩 Try Puzzle</a>' +
          '<button type="button" class="btn btn-secondary" onclick="goBackToTopic1()">🌿 Back to Verses</button>' +
        '</div>' +
      '</div>';

    var retakeBtn = document.getElementById('quizRetakeBtn');
    if (retakeBtn) {
      retakeBtn.addEventListener('click', function () {
        resetQuizState();
        renderQuiz();
      });
    }
  }

  window.initGarbhaQuiz = function () {
    if (!quizState.initialized) {
      quizState.initialized = true;
      resetQuizState();
    }
    renderQuiz();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', window.initGarbhaQuiz);
  } else {
    window.initGarbhaQuiz();
  }
})();
