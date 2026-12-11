(function () {
  var SHLOKA_PUZZLES = [
    {
      id: 'charaka-garbha-4-5',
      tabLabel: '1. Ch Sha 4/5',
      ref: 'CHARAKA SAMHITA, SHARIRA STHANA 4/5',
      title: 'Acharya Charaka: Definition of Garbha (गर्भ लक्षण)',
      tokens: ['शुक्र', 'शोणित', 'जीवसंयोगे', 'तु', 'खलु', 'कुक्षिगते', 'गर्भसञ्ज्ञा', 'भवति||']
    },
    {
      id: 'charaka-garbha-4-6',
      tabLabel: '2. Ch Sha 4/6',
      ref: 'CHARAKA SAMHITA, SHARIRA STHANA 4/6',
      title: 'Acharya Charaka: Composition of Garbha (गर्भ घटक)',
      tokens: ['गर्भस्तु', 'खल्वन्तरिक्ष', 'वाय्वग्नि', 'तोयभूमि', 'विकार', 'श्चेतनाधिष्ठानभूतः|']
    },
    {
      id: 'dalhana-garbha-3-1',
      tabLabel: '3. Dalhana 3/1',
      ref: 'DALHANA, SUSHRUTA SAMHITA, SHARIRA STHANA 3/1',
      title: 'Acharya Dalhana (Nibandha Sangraha): Explanation of Garbha (डल्हण व्याख्या)',
      tokens: ['अत्र', 'हि', 'शुक्रशोणितं', 'गर्भाशयस्थमात्म', 'प्रकृति', 'विकार', 'सम्मूर्च्छितं', 'गर्भ', 'इत्युच्यते |']
    },
    {
      id: 'sushruta-garbha-5-3',
      tabLabel: '4. Su Sha 5/3',
      ref: 'SUSHRUTA SAMHITA, SHARIRA STHANA 5/3',
      title: 'Acharya Sushruta: Development of Garbha into Sharira (गर्भात् शरीर उत्पत्ति)',
      tokens: [
        'शुक्रशोणितं',
        'गर्भाशयस्थम्',
        'आत्मप्रकृतिविकारसम्मूर्च्छितं',
        '‘गर्भ’ इत्युच्यते |',
        'तं चेतनावस्थितं',
        'वायुर्विभजति,',
        'तेज एनं पचति,',
        'आपः क्लेदयन्ति,',
        'पृथिवी संहन्ति,',
        'आकाशं विवर्धयति;',
        'एवं विवर्धितः स यदा',
        'हस्तपादजिह्वाघ्राणकर्णनितम्बादिभिरङ्गैरुपेतः',
        'तदा ‘शरीरं’ इति सञ्ज्ञां लभते |'
      ]
    },
    {
      id: 'ashtanga-hridaya-garbha-1-1',
      tabLabel: '5. A. Hr. 1/1',
      ref: 'ASHTANGA HRIDAYA, SHARIRA STHANA 1/1',
      title: 'Acharya Vagbhata: Formation of Garbha & The Arani Analogy (अरण्यग्निवत् गर्भ)',
      tokens: ['शुक्रे', 'शोणिते', 'सत्त्वः', 'स्वकर्मक्लेशचोदितः', 'गर्भः', 'सम्पद्यते', 'युक्तिवशादग्निरिवारणौ।']
    }
  ];

  var puzzleState = {
    initialized: false,
    activeIdx: 0,
    puzzles: {},
    solvedIds: {},
    dragPayload: null,
    isPlaying: false
  };

  function shuffleArray(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    // Ensure shuffled order differs from the exact solved order
    if (copy.length > 1 && copy.every(function (item, idx) { return item.idx === idx; })) {
      var first = copy[0];
      copy[0] = copy[1];
      copy[1] = first;
    }
    return copy;
  }

  function createPuzzleData(def) {
    var indexed = def.tokens.map(function (text, i) { return { idx: i, text: text }; });
    return {
      bank: shuffleArray(indexed),
      slots: new Array(def.tokens.length).fill(null)
    };
  }

  function ensurePuzzle(idx) {
    var def = SHLOKA_PUZZLES[idx];
    if (!puzzleState.puzzles[def.id]) {
      puzzleState.puzzles[def.id] = createPuzzleData(def);
    }
    return puzzleState.puzzles[def.id];
  }

  function isPuzzleComplete(pData) {
    return pData.slots.every(function (slot) { return slot !== null; });
  }

  function isPuzzleCorrect(pData) {
    return isPuzzleComplete(pData) && pData.slots.every(function (slot, i) {
      return slot && slot.idx === i;
    });
  }

  function moveBankToSlot(pData, bankPos, slotIdx) {
    var token = pData.bank[bankPos];
    if (!token) return;
    pData.bank.splice(bankPos, 1);
    if (pData.slots[slotIdx] !== null) {
      pData.bank.push(pData.slots[slotIdx]);
    }
    pData.slots[slotIdx] = token;
  }

  function moveSlotToSlot(pData, fromSlot, toSlot) {
    if (fromSlot === toSlot) return;
    var temp = pData.slots[toSlot];
    pData.slots[toSlot] = pData.slots[fromSlot];
    pData.slots[fromSlot] = temp;
  }

  function moveSlotToBank(pData, slotIdx) {
    var token = pData.slots[slotIdx];
    if (!token) return;
    pData.slots[slotIdx] = null;
    pData.bank.push(token);
  }

  function stopPuzzlePlayback() {
    puzzleState.isPlaying = false;
    if (typeof stopSpeech === 'function') {
      stopSpeech();
    } else if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }

  function playSolvedShloka(def) {
    if (!isPuzzleCorrect(ensurePuzzle(puzzleState.activeIdx))) return;

    if (puzzleState.isPlaying) {
      stopPuzzlePlayback();
      renderPuzzle();
      return;
    }

    puzzleState.isPlaying = true;
    renderPuzzle();

    if (typeof reciteSloka === 'function' && typeof TOPICS_DATA !== 'undefined' && TOPICS_DATA.length) {
      reciteSloka(def.id, '#puzzleSolvedShloka');
      // Monitor speech completion to reset button state
      var checkTimer = setInterval(function () {
        if (!window.speechSynthesis || (!window.speechSynthesis.speaking && !window.speechSynthesis.pending)) {
          clearInterval(checkTimer);
          if (puzzleState.isPlaying) {
            puzzleState.isPlaying = false;
            renderPuzzle();
          }
        }
      }, 300);
      return;
    }

    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      var utt = new SpeechSynthesisUtterance(def.tokens.join(' '));
      utt.lang = 'hi-IN';
      utt.rate = 0.88;
      utt.onend = function () {
        puzzleState.isPlaying = false;
        renderPuzzle();
      };
      utt.onerror = function () {
        puzzleState.isPlaying = false;
        renderPuzzle();
      };
      window.speechSynthesis.speak(utt);
    }
  }

  function renderPuzzle() {
    var container = document.getElementById('garbhaPuzzleContainer');
    if (!container) return;

    var def = SHLOKA_PUZZLES[puzzleState.activeIdx];
    var pData = ensurePuzzle(puzzleState.activeIdx);
    var complete = isPuzzleComplete(pData);
    var correct = isPuzzleCorrect(pData);

    if (correct) {
      puzzleState.solvedIds[def.id] = true;
    } else {
      delete puzzleState.solvedIds[def.id];
      if (puzzleState.isPlaying) stopPuzzlePlayback();
    }

    var solvedCount = Object.keys(puzzleState.solvedIds).length;

    var tabsHtml = SHLOKA_PUZZLES.map(function (s, idx) {
      var cls = 'garbha-shloka-tab' +
        (idx === puzzleState.activeIdx ? ' active' : '') +
        (puzzleState.solvedIds[s.id] ? ' solved' : '');
      var mark = puzzleState.solvedIds[s.id] ? ' ✓' : '';
      return '<button type="button" class="' + cls + '" data-shloka-idx="' + idx + '">' + s.tabLabel + mark + '</button>';
    }).join('');

    var bankHtml = pData.bank.length
      ? pData.bank.map(function (tok, pos) {
          return '<div class="garbha-drag-word" draggable="true" data-source="bank" data-pos="' + pos + '">' + tok.text + '</div>';
        }).join('')
      : '<span class="garbha-slot-num">All words placed in the boxes below.</span>';

    var slotsHtml = pData.slots.map(function (tok, slotIdx) {
      var slotCls = 'garbha-drop-slot';
      if (tok) {
        slotCls += ' filled';
        slotCls += (tok.idx === slotIdx) ? ' is-correct' : ' is-wrong';
      }

      var inner = tok
        ? '<div class="garbha-drag-word shloka-word" draggable="true" data-source="slot" data-pos="' + slotIdx + '" data-word="' + tok.text + '">' + tok.text + '</div>'
        : '<span class="garbha-slot-num">' + (slotIdx + 1) + '</span>';

      return '<div class="' + slotCls + '" data-slot-idx="' + slotIdx + '">' + inner + '</div>';
    }).join('');

    var statusHtml = '';
    if (correct) {
      statusHtml =
        '<div class="garbha-quiz-feedback is-correct">' +
          '<strong>✓ Shloka Arranged Correctly!</strong> You can now listen to the recitation using the Play button below.' +
        '</div>';
    } else if (complete) {
      statusHtml =
        '<div class="garbha-quiz-feedback is-wrong">' +
          '<strong>✕ Not in the right order yet.</strong> Drag the words between boxes (or click a word to remove it) until the shloka is in exact order.' +
        '</div>';
    }

    // Play button ONLY rendered when arranged in correct order
    var playBtnHtml = correct
      ? '<button type="button" class="garbha-play-unlocked" id="puzzlePlayBtn">' +
          (puzzleState.isPlaying ? '⏹ Stop Shloka' : '▶ Play Shloka') +
        '</button>'
      : '';

    container.innerHTML =
      '<div class="garbha-puzzle-topbar">' +
        '<span class="badge badge-maroon">5 Shloka Puzzles</span>' +
        '<span class="badge badge-saffron">Solved: ' + solvedCount + ' / ' + SHLOKA_PUZZLES.length + '</span>' +
      '</div>' +
      '<div class="garbha-shloka-selector">' + tabsHtml + '</div>' +
      '<div class="garbha-puzzle-meta">' +
        '<span class="badge badge-maroon">' + def.ref + '</span>' +
        '<h3 class="garbha-puzzle-meta-title">' + def.title + '</h3>' +
      '</div>' +
      '<div class="garbha-puzzle-section-label">Jumbled Words (Drag into the empty boxes below, or click to place)</div>' +
      '<div class="garbha-jumble-bank" id="puzzleJumbleBank">' + bankHtml + '</div>' +
      '<div class="garbha-puzzle-section-label">Arrange Shloka in Order (' + def.tokens.length + ' boxes)</div>' +
      '<div class="garbha-drop-slots" id="puzzleSolvedShloka">' + slotsHtml + '</div>' +
      statusHtml +
      '<div class="garbha-activity-actions">' +
        '<div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center;">' +
          '<button type="button" class="btn btn-secondary" id="puzzleResetBtn">↻ Jumble &amp; Reset</button>' +
          playBtnHtml +
        '</div>' +
        '<div style="display:flex; gap:8px; flex-wrap:wrap;">' +
          '<button type="button" class="btn btn-secondary" id="puzzlePrevBtn"' + (puzzleState.activeIdx === 0 ? ' disabled' : '') + '>← Previous</button>' +
          '<button type="button" class="btn btn-secondary" id="puzzleNextBtn"' + (puzzleState.activeIdx === SHLOKA_PUZZLES.length - 1 ? ' disabled' : '') + '>Next Shloka →</button>' +
        '</div>' +
      '</div>';

    bindPuzzleEvents(container, def, pData);
  }

  function bindPuzzleEvents(container, def, pData) {
    // Shloka selector tabs
    container.querySelectorAll('.garbha-shloka-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        stopPuzzlePlayback();
        puzzleState.activeIdx = parseInt(btn.getAttribute('data-shloka-idx'), 10);
        renderPuzzle();
      });
    });

    // Draggable words (bank & slots)
    container.querySelectorAll('.garbha-drag-word').forEach(function (el) {
      el.addEventListener('dragstart', function (e) {
        puzzleState.dragPayload = {
          source: el.getAttribute('data-source'),
          pos: parseInt(el.getAttribute('data-pos'), 10)
        };
        if (e.dataTransfer) {
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', JSON.stringify(puzzleState.dragPayload));
        }
      });

      // Click fallback: bank -> first empty slot; slot -> back to bank
      el.addEventListener('click', function () {
        var source = el.getAttribute('data-source');
        var pos = parseInt(el.getAttribute('data-pos'), 10);
        if (source === 'bank') {
          var emptyIdx = pData.slots.indexOf(null);
          if (emptyIdx !== -1) {
            moveBankToSlot(pData, pos, emptyIdx);
            renderPuzzle();
          }
        } else if (source === 'slot') {
          moveSlotToBank(pData, pos);
          renderPuzzle();
        }
      });
    });

    // Drop slots
    container.querySelectorAll('.garbha-drop-slot').forEach(function (slotEl) {
      slotEl.addEventListener('dragover', function (e) {
        e.preventDefault();
        slotEl.classList.add('drag-over');
      });
      slotEl.addEventListener('dragleave', function () {
        slotEl.classList.remove('drag-over');
      });
      slotEl.addEventListener('drop', function (e) {
        e.preventDefault();
        slotEl.classList.remove('drag-over');
        var payload = puzzleState.dragPayload;
        if (!payload) return;
        var targetSlot = parseInt(slotEl.getAttribute('data-slot-idx'), 10);
        if (payload.source === 'bank') {
          moveBankToSlot(pData, payload.pos, targetSlot);
        } else if (payload.source === 'slot') {
          moveSlotToSlot(pData, payload.pos, targetSlot);
        }
        puzzleState.dragPayload = null;
        renderPuzzle();
      });
    });

    // Drop back to jumble bank
    var bankEl = document.getElementById('puzzleJumbleBank');
    if (bankEl) {
      bankEl.addEventListener('dragover', function (e) {
        e.preventDefault();
        bankEl.classList.add('drag-over');
      });
      bankEl.addEventListener('dragleave', function () {
        bankEl.classList.remove('drag-over');
      });
      bankEl.addEventListener('drop', function (e) {
        e.preventDefault();
        bankEl.classList.remove('drag-over');
        var payload = puzzleState.dragPayload;
        if (payload && payload.source === 'slot') {
          moveSlotToBank(pData, payload.pos);
          puzzleState.dragPayload = null;
          renderPuzzle();
        }
      });
    }

    var resetBtn = document.getElementById('puzzleResetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        stopPuzzlePlayback();
        puzzleState.puzzles[def.id] = createPuzzleData(def);
        delete puzzleState.solvedIds[def.id];
        renderPuzzle();
      });
    }

    var playBtn = document.getElementById('puzzlePlayBtn');
    if (playBtn) {
      playBtn.addEventListener('click', function () {
        playSolvedShloka(def);
      });
    }

    var prevBtn = document.getElementById('puzzlePrevBtn');
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        if (puzzleState.activeIdx > 0) {
          stopPuzzlePlayback();
          puzzleState.activeIdx--;
          renderPuzzle();
        }
      });
    }

    var nextBtn = document.getElementById('puzzleNextBtn');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (puzzleState.activeIdx < SHLOKA_PUZZLES.length - 1) {
          stopPuzzlePlayback();
          puzzleState.activeIdx++;
          renderPuzzle();
        }
      });
    }
  }

  window.initGarbhaPuzzle = function () {
    if (!puzzleState.initialized) {
      puzzleState.initialized = true;
      puzzleState.activeIdx = 0;
      puzzleState.puzzles = {};
      puzzleState.solvedIds = {};
      puzzleState.isPlaying = false;
    }
    renderPuzzle();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', window.initGarbhaPuzzle);
  } else {
    window.initGarbhaPuzzle();
  }
})();
