    /* ==========================================================================
       MODULE 1 RENDERER (GARBHA SHARIRA)
       ========================================================================== */
    function updateGarbhaMindmapArrows() {
      var stage = document.getElementById('garbhaMindmapStage');
      var hub = document.getElementById('garbhaCenterHub');
      if (!stage || !hub || !stage.clientWidth || !stage.clientHeight) return;
      var sw = stage.clientWidth;
      var sh = stage.clientHeight;
      var svg = stage.querySelector('.asthi-mindmap-svg');
      if (svg) {
        svg.setAttribute('viewBox', '0 0 ' + sw + ' ' + sh);
      }
      var toSvgX = function (px) { return Math.round(px * 10) / 10; };
      var toSvgY = function (py) { return Math.round(py * 10) / 10; };

      var hubCx = hub.offsetLeft;
      var hubCy = hub.offsetTop;
      var hubRx = hub.offsetWidth / 2;
      var hubRy = hub.offsetHeight / 2;

      var t1 = TOPICS_DATA.find(function (t) { return t.id === 'topic-1'; });
      if (!t1) return;

      var isMobile = window.matchMedia('(max-width: 900px)').matches;

      t1.slokas.forEach(function (s, idx) {
        var node = document.getElementById('card-' + s.id);
        if (!node) return;
        var nCx = node.offsetLeft;
        var nCy = node.offsetTop;
        var nHalfW = node.offsetWidth / 2;
        var nHalfH = node.offsetHeight / 2;
        var x1, y1, cx1, cy1, cx2, cy2, x2, y2;

        if (isMobile) {
          if (idx === 0) {
            x1 = hubCx - hubRx * 0.72; y1 = hubCy - hubRy * 0.68;
            x2 = nCx; y2 = nCy + nHalfH + 7;
            cx1 = x1 - 12; cy1 = (y1 + y2) / 2;
            cx2 = x2; cy2 = (y1 + y2) / 2;
          } else if (idx === 1) {
            x1 = hubCx + hubRx * 0.72; y1 = hubCy - hubRy * 0.68;
            x2 = nCx; y2 = nCy + nHalfH + 7;
            cx1 = x1 + 12; cy1 = (y1 + y2) / 2;
            cx2 = x2; cy2 = (y1 + y2) / 2;
          } else if (idx === 2) {
            x1 = hubCx - hubRx * 0.85; y1 = hubCy + hubRy * 0.45;
            x2 = nCx; y2 = nCy - nHalfH - 7;
            cx1 = x1 - 12; cy1 = (y1 + y2) / 2;
            cx2 = x2; cy2 = (y1 + y2) / 2;
          } else if (idx === 3) {
            x1 = hubCx + hubRx * 0.85; y1 = hubCy + hubRy * 0.45;
            x2 = nCx; y2 = nCy - nHalfH - 7;
            cx1 = x1 + 12; cy1 = (y1 + y2) / 2;
            cx2 = x2; cy2 = (y1 + y2) / 2;
          } else {
            x1 = hubCx; y1 = hubCy + hubRy + 2;
            x2 = nCx; y2 = nCy - nHalfH - 7;
            cx1 = x1; cy1 = (y1 + y2) / 2;
            cx2 = x2; cy2 = (y1 + y2) / 2;
          }
        } else if (idx === 0) {
          x1 = hubCx - hubRx * 0.72; y1 = hubCy - hubRy * 0.68;
          x2 = nCx + nHalfW + 10; y2 = nCy;
          cx1 = x1 - 30; cy1 = y2 + 10;
          cx2 = x2 + 40; cy2 = y2;
        } else if (idx === 1) {
          x1 = hubCx + hubRx * 0.72; y1 = hubCy - hubRy * 0.68;
          x2 = nCx - nHalfW - 10; y2 = nCy;
          cx1 = x1 + 30; cy1 = y2 + 10;
          cx2 = x2 - 40; cy2 = y2;
        } else if (idx === 2) {
          x1 = hubCx - hubRx * 0.98; y1 = hubCy + hubRy * 0.05;
          x2 = nCx + nHalfW + 10; y2 = nCy;
          cx1 = (x1 + x2) / 2; cy1 = y1;
          cx2 = (x1 + x2) / 2; cy2 = y2;
        } else if (idx === 3) {
          x1 = hubCx + hubRx * 0.98; y1 = hubCy + hubRy * 0.05;
          x2 = nCx - nHalfW - 10; y2 = nCy;
          cx1 = (x1 + x2) / 2; cy1 = y1;
          cx2 = (x1 + x2) / 2; cy2 = y2;
        } else {
          x1 = hubCx; y1 = hubCy + hubRy + 2;
          x2 = nCx; y2 = nCy - nHalfH - 12;
          cx1 = x1; cy1 = (y1 + y2) / 2;
          cx2 = x2; cy2 = (y1 + y2) / 2;
        }

        var d = 'M ' + toSvgX(x1) + ' ' + toSvgY(y1) +
                ' C ' + toSvgX(cx1) + ' ' + toSvgY(cy1) + ', ' +
                        toSvgX(cx2) + ' ' + toSvgY(cy2) + ', ' +
                        toSvgX(x2) + ' ' + toSvgY(y2);
        stage.querySelectorAll('[data-garbha-branch="' + idx + '"]').forEach(function (p) {
          p.setAttribute('d', d);
        });
      });
    }

    window.addEventListener('resize', updateGarbhaMindmapArrows);

    function renderTopic1() {
      var container = document.getElementById('topic1VerseList');
      var overviewHeader = document.getElementById('topic1OverviewHeader');
      if (!container) return;
      var t1 = TOPICS_DATA.find(function (t) { return t.id === 'topic-1'; });
      if (!t1) return;

      var focusedIdx = state.focusedSlokaId
        ? t1.slokas.findIndex(function (item) { return item.id === state.focusedSlokaId; })
        : -1;
      var isFocusedMode = focusedIdx !== -1;

      if (overviewHeader) {
        overviewHeader.style.display = isFocusedMode ? 'none' : 'block';
      }
      var practiceCanvas1 = document.getElementById('practiceCanvas-topic-1');
      if (practiceCanvas1) {
        practiceCanvas1.style.display = isFocusedMode ? 'none' : '';
      }

      if (!isFocusedMode) {
        var branches = [
          { d: 'M 428 208 C 392 126, 345 108, 306 106', color: '#b45309', marker: 'garbhaArrow0', delay: '0s' },
          { d: 'M 572 208 C 608 126, 655 108, 694 106', color: '#1b5e3a', marker: 'garbhaArrow1', delay: '-0.4s' },
          { d: 'M 402 278 C 365 278, 345 307, 306 307', color: '#8b1e1e', marker: 'garbhaArrow2', delay: '-0.8s' },
          { d: 'M 598 278 C 635 278, 655 307, 694 307', color: '#0f766e', marker: 'garbhaArrow3', delay: '-1.2s' },
          { d: 'M 500 376 C 500 402, 500 422, 500 444', color: '#6d28d9', marker: 'garbhaArrow4', delay: '-1.6s' }
        ];
        var listHtml = '';
        listHtml += '<div class="asthi-mindmap-stage" id="garbhaMindmapStage">';
        listHtml += '  <div class="garbha-orbit-ring"></div>';
        listHtml += '  <svg class="asthi-mindmap-svg" viewBox="0 0 1000 580" preserveAspectRatio="none">';
        listHtml += '    <defs>';
        branches.forEach(function (b) {
          listHtml += '      <marker id="' + b.marker + '" markerWidth="9" markerHeight="9" refX="7.5" refY="4.5" orient="auto">';
          listHtml += '        <path d="M1,1.2 L8,4.5 L1,7.8 L2.8,4.5 Z" fill="' + b.color + '" />';
          listHtml += '      </marker>';
        });
        listHtml += '    </defs>';
        branches.forEach(function (b, idx) {
          listHtml += '    <path data-garbha-branch="' + idx + '" d="' + b.d + '" fill="none" stroke="' + b.color + '" stroke-width="9" stroke-linecap="round" opacity="0.14" />';
          listHtml += '    <path data-garbha-branch="' + idx + '" d="' + b.d + '" fill="none" stroke="' + b.color + '" stroke-width="3" stroke-linecap="round" opacity="0.9" marker-end="url(#' + b.marker + ')" />';
          listHtml += '    <path data-garbha-branch="' + idx + '" class="garbha-branch-pulse" d="' + b.d + '" fill="none" stroke="#fff7d6" stroke-width="2.6" opacity="0.92" style="animation-delay:' + b.delay + ';" />';
        });
        listHtml += '  </svg>';
        listHtml += '  <div class="garbha-center-hub" id="garbhaCenterHub">';
        listHtml += '    <img src="' + (typeof getBasePath === 'function' ? getBasePath() : '../') + 'assets/images/garbha-hub.jpg" alt="Garbha — Formation and Development in Ayurveda">';
        listHtml += '  </div>';
        t1.slokas.forEach(function (s, idx) {
          var shortRef = escapeHtml(s.ref.replace(/^.*?,\s*/, ''));
          var safeSid = escapeHtml(s.id);
          var isStudiedNode = isStudyItemCompleted('topic-1', s.id);
          var isSelectedArm = state.selectedGarbhaArmId === s.id;
          listHtml += '  <div class="asthi-node asthi-node-clickable garbha-node garbha-pos-' + idx + (isSelectedArm ? ' active-arm' : '') + '" id="card-' + safeSid + '" role="button" tabindex="0" aria-pressed="' + isSelectedArm + '" onclick="selectGarbhaMindmapArm(\'' + safeSid + '\')" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();selectGarbhaMindmapArm(\'' + safeSid + '\');}">';
          listHtml += '    <div style="min-width:0; flex:1;">';
          listHtml += '      <div style="font-weight:800; font-size:0.86rem; color:#1b3a2b; line-height:1.3;"><span style="color:var(--maroon);">' + (idx + 1) + '.</span> ' + escapeHtml(s.topic) + (isStudiedNode ? ' <span title="Studied">✅</span>' : '') + '</div>';
          listHtml += '      <div style="font-size:0.74rem; color:var(--ink-secondary); margin-top:3px; line-height:1.25;">' + escapeHtml(s.acharya) + '</div>';
          listHtml += '      <div style="font-size:0.72rem; color:var(--maroon); font-weight:700; margin-top:2px;">' + shortRef + (isSelectedArm ? ' · Selected' : ' ↗') + '</div>';
          listHtml += '    </div>';
          listHtml += '  </div>';
        });
        listHtml += '</div>';

        var activeArm = state.selectedGarbhaArmId
          ? t1.slokas.find(function (item) { return item.id === state.selectedGarbhaArmId; })
          : null;
        if (activeArm) {
          var armRate = state.speechRate || 1.0;
          var armStudied = isStudyItemCompleted('topic-1', activeArm.id);
          var safeArmId = escapeHtml(activeArm.id);
          listHtml += '<div class="garbha-arm-panel" id="garbhaArmPanel">';
          listHtml += '  <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:10px; margin-bottom:12px;">';
          listHtml += '    <div>';
          listHtml += '      <span class="badge badge-maroon">' + escapeHtml(activeArm.ref) + '</span>';
          listHtml += '      <h3 style="font-size:1.35rem; margin:6px 0 2px 0; color:var(--maroon);">' + escapeHtml(activeArm.acharya) + ': ' + escapeHtml(activeArm.topic) + '</h3>';
          listHtml += '    </div>';
          listHtml += '    <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">';
          listHtml += '      <button type="button" class="btn ' + (armStudied ? 'btn-primary' : 'btn-secondary') + '" style="font-size:0.8rem; padding:6px 12px;" onclick="markStudyTopic(\'topic-1\', \'' + safeArmId + '\', \'' + escapeHtml(activeArm.topic) + '\', ' + (!armStudied) + ', function(){ renderTopic1(); })">' + (armStudied ? '✅ Studied' : '✓ Mark as Studied') + '</button>';
          listHtml += '      <button type="button" class="btn btn-primary" style="font-size:0.8rem; padding:6px 12px;" onclick="navigate(\'topic-1/' + safeArmId + '\')">Open Full Study View →</button>';
          listHtml += '    </div>';
          listHtml += '  </div>';
          listHtml += '  <div class="sloka-box" id="arm-card-' + safeArmId + '">';
          listHtml += formatShlokaLinesWithSpans(activeArm.lines, 'arm-' + activeArm.id);
          listHtml += buildShlokaPronunciationHtml(activeArm);
          listHtml += recitationControls(activeArm.id).replaceAll("togglePlayPauseSloka('"+activeArm.id+"')", "togglePlayPauseSloka('"+activeArm.id+"','#arm-card-"+activeArm.id+"')").replaceAll("reciteSloka('"+activeArm.id+"')", "reciteSloka('"+activeArm.id+"','#arm-card-"+activeArm.id+"')");
          listHtml += '  </div>';
          listHtml += '  <div style="margin-top:12px; font-size:0.92rem; line-height:1.6; color:var(--ink-primary);"><b>English Translation:</b> ' + escapeHtml(activeArm.connectedMeaning) + '</div>';
          listHtml += '  <div class="cue-box" style="margin-top:12px;"><div class="cue-label">BAMS Memory Recall Cue</div><div class="cue-formula">' + escapeHtml(activeArm.recallCue) + '</div></div>';
          listHtml += '</div>';
        } else {
          listHtml += '<div class="garbha-arm-panel-empty">Click any arm in the Garbha mind map above to inspect its Shloka, pronunciation, and meaning right here.</div>';
        }
        listHtml += '<div class="garbha-formation-box">';
        listHtml += '  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:14px;">';
        listHtml += '    <h3 style="font-size:1.25rem; color:var(--maroon); margin:0;">Ayurvedic Garbha Formation</h3>';
        listHtml += '    <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">';
        listHtml += '      <button type="button" class="btn-nav" style="font-size:0.78rem; padding:5px 11px;" onclick="var img=document.getElementById(\'garbhaFormationImg\'); if(img) openImageFullscreen(img, \'Ayurvedic Garbha Formation\');">🔍 Full Screen</button>';
        listHtml += '      <span class="badge badge-saffron">Visual Summary</span>';
        listHtml += '    </div>';
        listHtml += '  </div>';
        listHtml += '  <img src="' + (typeof getBasePath === 'function' ? getBasePath() : '../') + 'assets/images/garbha-formation.jpg" alt="Ayurvedic Garbha Formation" style="width:100%; max-width:820px; height:auto; display:block; margin:0 auto; border-radius:14px; border:1px solid var(--gold-border); box-shadow:0 10px 26px rgba(74,44,24,0.12); filter:contrast(1.03) saturate(1.03); image-rendering:-webkit-optimize-contrast;" id="garbhaFormationImg" class="zoomable-summary-img" alt="Ayurvedic Garbha Formation" title="Tap or click to open in full screen" role="button" tabindex="0" onclick="openImageFullscreen(this, \'Ayurvedic Garbha Formation\')" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();openImageFullscreen(this, \'Ayurvedic Garbha Formation\');}">';
        listHtml += '</div>';
        container.innerHTML = listHtml;
        if (typeof requestAnimationFrame === 'function') {
          requestAnimationFrame(updateGarbhaMindmapArrows);
        } else {
          updateGarbhaMindmapArrows();
        }
        return;
      }

      var s = t1.slokas[focusedIdx];
      var prevSloka = focusedIdx > 0 ? t1.slokas[focusedIdx - 1] : null;
      var nextSloka = focusedIdx < t1.slokas.length - 1 ? t1.slokas[focusedIdx + 1] : null;
      var html = '';

      html += '<div class="sloka-focus-bar">';
      html += '  <button type="button" class="btn-back" style="margin-bottom:0;" onclick="navigate(\'topic-1\')">← Back to All Shlokas</button>';
      html += '  <div class="sloka-focus-nav">';
      html += '    <span class="sloka-focus-counter">Shloka ' + (focusedIdx + 1) + ' of ' + t1.slokas.length + '</span>';
      if (prevSloka) {
        html += '    <button type="button" class="btn-nav" onclick="navigate(\'topic-1/' + prevSloka.id + '\')">‹ Previous</button>';
      }
      if (nextSloka) {
        html += '    <button type="button" class="btn-nav" onclick="navigate(\'topic-1/' + nextSloka.id + '\')">Next ›</button>';
      }
      html += '  </div>';
      html += '</div>';

      [s].forEach(function (s) {
        if (!isStudyItemCompleted('topic-1', s.id)) {
          markStudyTopic('topic-1', s.id, s.topic, true);
        }
        var studied1 = isStudyItemCompleted('topic-1', s.id);
        html += '<div class="sloka-card sloka-card-fullpage" id="card-' + s.id + '">';
        html += '  <div class="sloka-header" style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:10px;">';
        html += '    <div>';
        html += '      <span class="badge badge-maroon">' + escapeHtml(s.ref) + '</span>';
        html += '      <h3 style="font-size:1.65rem; margin:6px 0 2px 0;">' + escapeHtml(s.acharya) + ': ' + escapeHtml(s.topic) + '</h3>';
        html += '    </div>';
        html += '    <button type="button" class="btn ' + (studied1 ? 'btn-primary' : 'btn-secondary') + '" style="font-size:0.8rem; padding:6px 12px;" onclick="markStudyTopic(\'topic-1\', \'' + escapeHtml(s.id) + '\', \'' + escapeHtml(s.topic) + '\', ' + (!studied1) + ', function(){ renderTopic1(); })">' + (studied1 ? '✅ Studied' : '✓ Mark as Studied') + '</button>';
        html += '  </div>';

        // Interactive Concept Mind Map for this Shloka (click an arm to view its content)
        var selectedArmKey = (state.selectedConceptArm && state.selectedConceptArm[s.id]) || 'shloka';
        var armOptions = [
          { key: 'shloka', title: '📜 Original Shloka', sub: 'Sanskrit verse' },
          { key: 'pronunciation', title: '🔊 Pronunciation', sub: 'Listen and practice' },
          { key: 'meaning', title: '📖 Meaning', sub: 'English translation' },
          { key: 'words', title: '🔤 Vocabulary', sub: s.words.length + ' Sanskrit terms' },
          { key: 'terms', title: '🏷️ Terminology', sub: (s.terminology ? s.terminology.length : 0) + ' key concepts' },
          { key: 'cue', title: '🧠 Recall Cue', sub: 'BAMS memory formula' },

        ];
        html += '  <div class="shloka-arm-mindmap">';
        html += '    <div class="shloka-arm-hub"><span class="shloka-arm-hub-pill">🪷 ' + escapeHtml(s.ref) + ' — Click an arm to explore</span></div>';
        html += '    <div class="shloka-arm-grid">';
        armOptions.forEach(function (opt) {
          var isArmActive = selectedArmKey === opt.key;
          html += '      <button type="button" data-arm="' + opt.key + '" class="shloka-arm-btn' + (isArmActive ? ' active' : '') + '" aria-pressed="' + isArmActive + '" onclick="selectShlokaConceptArm(\'' + escapeHtml(s.id) + '\', \'' + opt.key + '\')">';
          html += '        <span class="shloka-arm-btn-title">' + opt.title + '</span>';
          html += '        <span class="shloka-arm-btn-sub">' + opt.sub + '</span>';
          html += '      </button>';
        });
        html += '    </div>';
        html += '    <div class="shloka-arm-content-panel">';
        html += buildShlokaArmContentHtml(s, selectedArmKey);
        html += '    </div>';
        html += '  </div>';

        html += '</div>';
      });

      container.innerHTML = html;
      updatePlayPauseButtons();
    }

    function selectGarbhaMindmapArm(slokaId) {
      stopSpeech();
      state.selectedGarbhaArmId = (state.selectedGarbhaArmId === slokaId) ? null : slokaId;
      renderTopic1();
      if (state.selectedGarbhaArmId) {
        var panel = document.getElementById('garbhaArmPanel');
        if (panel && panel.scrollIntoView) {
          panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }
    }

    function selectShlokaConceptArm(slokaId, armKey) {
      if (!state.selectedConceptArm) state.selectedConceptArm = {};
      stopSpeech();
      state.selectedConceptArm[slokaId] = armKey;
      var s = TOPICS_DATA.find(t => t.id === 'topic-1').slokas.find(t => t.id === slokaId);
      var card = document.getElementById('card-' + slokaId);
      if (!s || !card) return;
      card.querySelectorAll('[data-arm]').forEach(btn => {
        var active = btn.dataset.arm === armKey;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      card.querySelector('.shloka-arm-content-panel').innerHTML = buildShlokaArmContentHtml(s, armKey);
    }

    function buildShlokaPronunciationHtml(s) {
      var translit = (s.transliteration && s.transliteration.length)
        ? s.transliteration.join(' ')
        : devanagariToPhonetic((s.lines || []).join(' '));
      var phonetic = (s.phoneticLines && s.phoneticLines.length)
        ? s.phoneticLines.join(' ')
        : devanagariToPhonetic((s.lines || []).join(' '));
      var html = '<div class="shloka-pronunciation-guide"><p>Browser-generated pronunciation is approximate and requires faculty verification.</p>';
      html += '<div class="shloka-pronunciation-label">Pronunciation &amp; Transliteration</div>';
      html += '<div style="font-style:italic; color:var(--ink-primary);">' + escapeHtml(translit) + '</div>';
      if (phonetic && phonetic !== translit) {
        html += '<div style="font-size:0.8rem; color:var(--ink-muted); margin-top:3px;"><b>Phonetic:</b> ' + escapeHtml(phonetic) + '</div>';
      }
      html += '</div>';
      return html;
    }

    function buildShlokaArmContentHtml(s, armKey) {
      var html = '';
      if (armKey === 'shloka') return '<div class="sloka-box">' + formatShlokaLinesWithSpans(s.lines,s.id) + '<p>' + escapeHtml(s.ref) + '</p></div>';
      if (armKey === 'pronunciation') return '<div class="sloka-box">' + formatShlokaLinesWithSpans(s.lines,s.id) + buildShlokaPronunciationHtml(s) + recitationControls(s.id) + '</div>';
      if (armKey === 'meaning' || armKey === 'all') {
        html += '  <div style="margin-bottom:' + (armKey === 'all' ? '14px' : '0') + '; font-size:0.94rem; line-height:1.65; color:var(--ink-primary);">';
        html += '    <b>English Translation:</b> ' + escapeHtml(s.connectedMeaning);
        html += '  </div>';
      }
      if (armKey === 'words' || armKey === 'all') {
        html += '  <div style="margin-bottom:' + (armKey === 'all' ? '14px' : '0') + ';">';
        html += '    <div style="font-weight:700; color:var(--maroon); font-size:0.88rem; margin-bottom:6px;">📖 Word-by-Word Sanskrit Vocabulary (' + s.words.length + ' terms)</div>';
        html += '    <table class="ayur-table">';
        html += '      <thead><tr><th>Sanskrit Term</th><th>Pronunciation</th><th>English Meaning</th></tr></thead>';
        html += '      <tbody>';
        s.words.forEach(function (w) {
          html += '        <tr><td class="sa" style="font-weight:700; color:var(--maroon);">' + escapeHtml(w.sa) + '</td><td style="font-style:italic; color:var(--ink-secondary);">' + escapeHtml(devanagariToPhonetic(w.sa)) + '</td><td>' + escapeHtml(w.en) + '</td></tr>';
        });
        html += '      </tbody>';
        html += '    </table>';
        html += '  </div>';
      }
      if (armKey === 'terms' || armKey === 'all') {
        if (s.terminology && s.terminology.length) {
          html += '  <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:10px; margin-bottom:' + (armKey === 'all' ? '14px' : '0') + ';">';
          s.terminology.forEach(function (tm) {
            html += '    <div style="background:rgba(251,245,230,0.65); border:1px solid var(--gold-border); border-radius:var(--radius-sm); padding:10px;">';
            html += '      <div style="font-weight:700; color:var(--maroon); font-size:0.88rem;">' + escapeHtml(tm.term) + '</div>';
            html += '      <div style="font-size:0.82rem; color:var(--ink-secondary); margin-top:2px;">' + escapeHtml(tm.desc) + '</div>';
            html += '    </div>';
          });
          html += '  </div>';
        }
      }
      if (armKey === 'cue' || armKey === 'all') {
        html += '  <div class="cue-box" style="margin-top:' + (armKey === 'all' ? '8px' : '0') + ';">';
        html += '    <div class="cue-label">BAMS Memory Recall Cue</div>';
        html += '    <div class="cue-formula">' + escapeHtml(s.recallCue) + '</div>';
        html += '  </div>';
      }
      return html;
    }

