    var synth = window.speechSynthesis;
    var availableVoices = [];
    window.activeScheduleTimers = [];

    function initSpeechEngine() {
      if (!synth) return;
      function loadVoices() {
        availableVoices = synth.getVoices();
        populateVoiceDropdown();
      }
      loadVoices();
      if (synth.onvoiceschanged !== undefined) synth.onvoiceschanged = loadVoices;
    }

    function findVoiceForGender(gender, preferIndian, langMode) {
      var names = gender === 'female'
        ? ['kalpana', 'heera', 'swara', 'neerja', 'lekha', 'veena', 'female', 'zira', 'hazel', 'susan', 'samantha', 'victoria', 'karen', 'moira', 'tessa', 'fiona', 'aria', 'jenny', 'michelle', 'ana', 'kendra', 'joanna', 'amy', 'emma', 'salli', 'kimberly', 'google हिन्दी']
        : ['hemant', 'madhur', 'ravi', 'prabhat', 'rishi', 'male', 'david', 'mark', 'george', 'daniel', 'alex', 'fred', 'oliver', 'thomas', 'arthur', 'guy', 'ryan', 'christopher', 'eric', 'brian', 'matthew', 'joey', 'justin'];
      var oppositeNames = gender === 'female'
        ? ['hemant', 'madhur', 'ravi', 'prabhat', 'rishi', 'male', 'david', 'mark', 'george', 'daniel', 'alex', 'guy', 'ryan', 'brian', 'matthew']
        : ['kalpana', 'heera', 'swara', 'neerja', 'lekha', 'veena', 'female', 'zira', 'hazel', 'susan', 'samantha', 'aria', 'jenny', 'amy', 'emma'];

      var candidates = availableVoices.filter(function (voice) {
        var lang = (voice.lang || '').toLowerCase();
        if (preferIndian && !/^(hi|sa|en-in|ta-in)/i.test(lang)) return false;
        if (langMode === 'devanagari') return lang.startsWith('hi') || lang.startsWith('sa');
        if (langMode === 'en') return lang.startsWith('en');
        return true;
      });

      var matched = candidates.find(function (voice) {
        var name = (voice.name || '').toLowerCase();
        if (oppositeNames.some(function (opp) { return name.indexOf(opp) !== -1; }) &&
            !names.some(function (cand) { return name.indexOf(cand) !== -1; })) {
          return false;
        }
        return names.some(function (candidate) { return name.indexOf(candidate) !== -1; });
      });
      return matched || null;
    }

    function getEffectiveVoiceForGender(gender) {
      if (synth) availableVoices = synth.getVoices() || [];
      var voices = availableVoices.filter(v => /^(sa|hi)(-|_|$)/i.test(v.lang));
      var voice = voices.find(v => /^sa/i.test(v.lang)) || voices.find(v => state.activeVoice && v.name === state.activeVoice.name) || voices[0] || null;
      return {voice:voice,usePhonetic:false,exactGenderMatch:false};
    }

    function updateVoiceGenderButtons() {
      document.querySelectorAll('[data-voice-gender]').forEach(function (button) {
        var selected = button.getAttribute('data-voice-gender') === state.voiceGender;
        button.classList.toggle('active', selected);
        button.setAttribute('aria-pressed', String(selected));
      });
    }

    function populateVoiceDropdown() {
      var drop = document.getElementById('voiceDropdown');
      var badge = document.getElementById('voiceNameBadge');
      var badgeM1 = document.getElementById('liveVoiceNameM1');

      var indianVoices = availableVoices.filter(function (v) {
        return (v.lang && (v.lang.startsWith('hi') || v.lang.startsWith('sa') || v.lang.includes('IN')));
      });

      var preferred = findVoiceForGender(state.voiceGender, true) || indianVoices.find(function (v) {
        return v.lang && (v.lang.startsWith('hi') || v.lang.startsWith('sa'));
      }) || indianVoices[0] || availableVoices[0] || null;

      if (!state.activeVoice && preferred) {
        state.activeVoice = preferred;
      }

      if (drop) {
        var list = indianVoices.length ? indianVoices : availableVoices;
        drop.textContent = '';
        list.forEach(function (v) {
          var sel = state.activeVoice ? (v.name === state.activeVoice.name) : (v === preferred);
          var opt = document.createElement('option');
          opt.value = v.name;
          opt.selected = sel;
          opt.textContent = v.name + ' (' + v.lang + ')';
          drop.appendChild(opt);
          if (sel) state.activeVoice = v;
        });
      }
      var voiceLabel = state.activeVoice ? ('Voice: ' + state.activeVoice.name.split(' ')[0] + ' (' + state.activeVoice.lang + ')') : 'Browser Default';
      if (badge) badge.textContent = voiceLabel;
      if (badgeM1) badgeM1.textContent = voiceLabel;
      if (typeof savePersistedState === 'function') savePersistedState();
      updateVoiceGenderButtons();
    }

    function onVoiceDropdownSelect(voiceName) {
      var v = availableVoices.find(function (item) { return item.name === voiceName; });
      if (v) {
        state.activeVoice = v;
        var voiceLabel = 'Voice: ' + v.name.split(' ')[0] + ' (' + v.lang + ')';
        var badge = document.getElementById('voiceNameBadge');
        var badgeM1 = document.getElementById('liveVoiceNameM1');
        if (badge) badge.textContent = voiceLabel;
        if (badgeM1) badgeM1.textContent = voiceLabel;
      }
    }

    function selectVoiceGender(gender) {
      if (gender !== 'male' && gender !== 'female') return;
      if (!availableVoices.length && synth) availableVoices = synth.getVoices() || [];

      var resolved = getEffectiveVoiceForGender(gender);
      var voice = resolved.exactGenderMatch ? resolved.voice : null;
      var resumePlaying = activeRecitation.state === 'playing';
      var containerSelector = activeRecitation.containerSelector;
      var recitationId = activeRecitation.id;
      var currentWordIndex = activeRecitation.currentWordIndex;
      state.voiceGender = gender;
      if (voice) {
        state.activeVoice = voice;
        onVoiceDropdownSelect(voice.name);
      } else {
        showToast('Using ' + gender + ' pitch profile (' + (gender === 'male' ? 'deeper' : 'softer') + ' tone).');
      }
      updateVoiceGenderButtons();

      if (resumePlaying && containerSelector) {
        executeDualSyncRecitation(containerSelector, '', state.speechRate, recitationId, currentWordIndex);
      }
    }

    function selectVoiceTone(tone) {
      var btnS = document.getElementById('btnToneSoft');
      var btnC = document.getElementById('btnToneChant');
      var btnSM1 = document.getElementById('btnToneSoftM1');
      var btnCM1 = document.getElementById('btnToneChantM1');
      if (btnS) btnS.classList.toggle('active', tone === 'soft');
      if (btnC) btnC.classList.toggle('active', tone === 'male');
      if (btnSM1) btnSM1.classList.toggle('active', tone === 'soft');
      if (btnCM1) btnCM1.classList.toggle('active', tone === 'male');

      var match = availableVoices.find(function (v) {
        var name = v.name.toLowerCase();
        if (tone === 'soft') return name.includes('kalpana') || name.includes('swara') || name.includes('female') || name.includes('zira') || name.includes('heera');
        return name.includes('hemant') || name.includes('male') || name.includes('david') || name.includes('ravi');
      });

      if (match) {
        state.activeVoice = match;
        var drop = document.getElementById('voiceDropdown');
        if (drop) drop.value = match.name;
        onVoiceDropdownSelect(match.name);
      }
    }

    function adjustSpeed(delta) {
      var newRate = Math.max(0.5, Math.min(1.5, (state.speechRate || 1.0) + delta));
      setSpeed(newRate);
    }

    function setSpeed(rate) {
      state.speechRate = parseFloat(Number(rate).toFixed(2));
      document.querySelectorAll('.btn-speed-pill').forEach(function (btn) {
        var btnSpeed = parseFloat(btn.getAttribute('data-speed'));
        btn.classList.toggle('active', Math.abs(state.speechRate - btnSpeed) < 0.05);
      });
      if (typeof savePersistedState === 'function') savePersistedState();

      if (activeRecitation.state === 'playing' && activeRecitation.containerSelector) {
        executeDualSyncRecitation(
          activeRecitation.containerSelector,
          '',
          state.speechRate,
          activeRecitation.id,
          activeRecitation.currentWordIndex
        );
      }
    }

    function onSpeedSliderInput(val) {
      setSpeed(parseFloat(val));
    }

    var recitationCounter = 0;
    var activeRecitation = {
      id: null,
      containerSelector: null,
      words: [],
      wordSpans: [],
      currentWordIndex: 0,
      state: 'idle',
      schedule: [],
      boundaryUsed: false
    };

    function clearScheduleTimers() {
      if (window.activeScheduleTimers) {
        window.activeScheduleTimers.forEach(clearTimeout);
        window.activeScheduleTimers = [];
      }
    }

    function updatePlayPauseButtons() {
      document.querySelectorAll('[data-play-id]').forEach(function (btn) {
        var id = btn.getAttribute('data-play-id');
        if (activeRecitation.id === id && activeRecitation.state === 'playing') {
          btn.textContent = '⏸️ Pause';
          btn.classList.add('is-playing');
          btn.classList.remove('is-paused');
        } else if (activeRecitation.id === id && activeRecitation.state === 'paused') {
          btn.textContent = '▶️ Resume';
          btn.classList.remove('is-playing');
          btn.classList.add('is-paused');
        } else {
          btn.textContent = '▶️ Play';
          btn.classList.remove('is-playing', 'is-paused');
        }
      });
    }

    function pauseRecitation() {
      if (activeRecitation.state !== 'playing') return;
      recitationCounter++;
      clearScheduleTimers();
      if (synth) synth.cancel();
      activeRecitation.state = 'paused';
      if (activeRecitation.wordSpans && activeRecitation.wordSpans[activeRecitation.currentWordIndex]) {
        highlightWordSpan(activeRecitation.wordSpans[activeRecitation.currentWordIndex]);
      }
      updatePlayPauseButtons();
    }

    function resumeRecitation() {
      if (activeRecitation.state !== 'paused' || !activeRecitation.containerSelector) return;
      executeDualSyncRecitation(
        activeRecitation.containerSelector,
        '',
        state.speechRate || 1.0,
        activeRecitation.id,
        activeRecitation.currentWordIndex
      );
    }

    function togglePlayPauseSloka(slokaId, containerSelector) {
      if (activeRecitation.id === slokaId && activeRecitation.state === 'playing') {
        pauseRecitation();
      } else if (activeRecitation.id === slokaId && activeRecitation.state === 'paused') {
        resumeRecitation();
      } else {
        reciteSloka(slokaId, containerSelector);
      }
    }

    function stopSpeech() {
      recitationCounter++;
      if (synth) {
        if (synth.paused) synth.resume();
        if (synth.speaking || synth.pending) synth.cancel();
      }
      window._activeUtterance = null;
      clearScheduleTimers();
      activeRecitation = {
        id: null,
        containerSelector: null,
        words: [],
        wordSpans: [],
        currentWordIndex: 0,
        state: 'idle',
        schedule: [],
        boundaryUsed: false
      };
      document.querySelectorAll('.shloka-word').forEach(function (w) {
        w.classList.remove('speaking-active');
      });
      updatePlayPauseButtons();
    }

    function highlightWordSpan(span) {
      document.querySelectorAll('.shloka-word').forEach(function (w) {
        w.classList.remove('speaking-active');
      });
      if (span) {
        span.classList.add('speaking-active');
        if (span.scrollIntoViewIfNeeded) {
          span.scrollIntoViewIfNeeded({ behavior: 'smooth', block: 'nearest' });
        }
      }
    }

    function getSanskritWordWeight(word) {
      var clean = (word || '').replace(/[^ऀ-ॿ]/g, '');
      if (!clean.length) return 1;
      var matras = (clean.match(/[अआइईउऊऋॠऌॡएऐओऔािीुूृॄॢॣेैोौंः]/g) || []).length;
      var viramas = (clean.match(/्/g) || []).length;
      var consonants = (clean.match(/[क-ह]/g) || []).length;
      var syllables = Math.max(1, matras + Math.max(0, consonants - viramas - matras));
      return syllables;
    }

    function formatShlokaLinesWithSpans(lines, contextId) {
      var html = '';
      var safeCtx = escapeHtml(contextId);
      (lines || []).forEach(function (line) {
        var tokens = String(line).split(/([\s।,;।॥|!?\'"‘’“”\.]+|—)/).filter(Boolean);
        html += '<div class="shloka-line-text sa">';
        tokens.forEach(function (tok) {
          if (/^[\s।,;।॥|!?\'"‘’“”\.—]+$/.test(tok)) {
            html += escapeHtml(tok);
          } else {
            var cleanW = tok.replace(/^[\s।,;।॥|!?\'"‘’“”\.—]+|[\s।,;।॥|!?\'"‘’“”\.—]+$/g, '');
            html += '<span class="shloka-word" data-context="' + safeCtx + '" data-word="' + escapeHtml(cleanW) + '" onclick="reciteSingleWord(\'' + safeCtx + '\', this.getAttribute(\'data-word\'), this)" title="Click to hear">' + escapeHtml(tok) + '</span>';
          }
        });
        html += '</div>';
      });
      return html;
    }

    function hasDevanagariVoice() {
      if (!availableVoices.length && synth) {
        availableVoices = synth.getVoices() || [];
      }
      return availableVoices.some(function (v) {
        var l = (v.lang || '').toLowerCase();
        return l.startsWith('hi') || l.startsWith('sa');
      });
    }

    function devanagariToPhonetic(str) {
      if (!str) return '';
      var vowels = {
        'अ':'a','आ':'aa','इ':'i','ई':'ee','उ':'u','ऊ':'oo',
        'ऋ':'ri','ॠ':'ree','ऌ':'lri','ए':'e','ऐ':'ai','ओ':'o','औ':'au','ॐ':'om'
      };
      var matras = {
        'ा':'aa','ि':'i','ी':'ee','ु':'u','ू':'oo',
        'ृ':'ri','ॄ':'ree','ॢ':'lri','े':'e','ै':'ai','ो':'o','ौ':'au',
        'ॅ':'e','ॉ':'o'
      };
      var nasals = { 'ं':'m','ँ':'n' };
      var cons = {
        'क':'k','ख':'kh','ग':'g','घ':'gh','ङ':'ng',
        'च':'ch','छ':'chh','ज':'j','झ':'jh','ञ':'ny',
        'ट':'t','ठ':'th','ड':'d','ढ':'dh','ण':'n',
        'त':'t','थ':'th','द':'d','ध':'dh','न':'n',
        'प':'p','फ':'ph','ब':'b','भ':'bh','म':'m',
        'य':'y','र':'r','ल':'l','व':'v',
        'श':'sh','ष':'sh','स':'s','ह':'h','ळ':'l'
      };
      var conjuncts = [
        ['क्ष', 'ksh'],
        ['त्र', 'tr'],
        ['ज्ञ', 'gy'],
        ['श्र', 'shr']
      ];
      var s = String(str);
      var out = '';
      var lastVowel = 'a';
      var i = 0;
      while (i < s.length) {
        var matchedConjunct = null;
        for (var c = 0; c < conjuncts.length; c++) {
          if (s.indexOf(conjuncts[c][0], i) === i) {
            matchedConjunct = conjuncts[c];
            break;
          }
        }
        if (matchedConjunct) {
          var cLen = matchedConjunct[0].length;
          var afterConj = s[i + cLen] || '';
          if (afterConj === '्') {
            out += matchedConjunct[1];
            i += cLen + 1;
          } else if (matras[afterConj]) {
            out += matchedConjunct[1] + matras[afterConj];
            lastVowel = matras[afterConj];
            i += cLen + 1;
          } else {
            out += matchedConjunct[1] + 'a';
            lastVowel = 'a';
            i += cLen;
          }
          continue;
        }

        var ch = s[i];
        if (vowels[ch]) {
          out += vowels[ch];
          lastVowel = vowels[ch];
          i++;
          continue;
        }
        if (ch === 'ः') {
          var echo = lastVowel ? lastVowel.charAt(0) : 'a';
          out += 'h' + echo;
          i++;
          continue;
        }
        if (matras[ch]) {
          out += matras[ch];
          lastVowel = matras[ch];
          i++;
          continue;
        }
        if (nasals[ch]) {
          out += nasals[ch];
          i++;
          continue;
        }
        if (ch === '्' || ch === '़') { i++; continue; }
        if (ch === 'ऽ') { out += 'a'; lastVowel = 'a'; i++; continue; }
        if (ch === '।' || ch === '॥') { out += '. '; i++; continue; }
        if (cons[ch]) {
          var nxt = s[i + 1] || '';
          if (nxt === '्') {
            out += cons[ch];
            i += 2;
          } else if (matras[nxt]) {
            out += cons[ch] + matras[nxt];
            lastVowel = matras[nxt];
            i += 2;
          } else if (nasals[nxt]) {
            out += cons[ch] + 'a' + nasals[nxt];
            lastVowel = 'a';
            i += 2;
          } else {
            out += cons[ch] + 'a';
            lastVowel = 'a';
            i++;
          }
          continue;
        }
        out += ch;
        i++;
      }
      return out.replace(/\s+/g, ' ').trim();
    }

    function configureUtteranceVoice(utt, preferEnglishFallback) {
      var resolved = getEffectiveVoiceForGender(state.voiceGender);
      utt.pitch = resolved.exactGenderMatch
        ? (state.voiceGender === 'female' ? 1.06 : 0.94)
        : (state.voiceGender === 'female' ? 1.24 : 0.76);

      if (preferEnglishFallback && resolved.voice && !resolved.usePhonetic) {
        var enGenderVoice = findVoiceForGender(state.voiceGender, true, 'en')
          || findVoiceForGender(state.voiceGender, false, 'en')
          || availableVoices.find(function (v) { return v.lang && v.lang.toLowerCase() === 'en-in'; })
          || availableVoices.find(function (v) { return v.lang && v.lang.toLowerCase().startsWith('en'); })
          || availableVoices[0] || null;
        if (enGenderVoice) {
          utt.voice = enGenderVoice;
          utt.lang = enGenderVoice.lang;
        } else {
          utt.lang = 'en-US';
        }
        return;
      }

      if (resolved.voice) {
        utt.voice = resolved.voice;
        utt.lang = resolved.voice.lang || (resolved.usePhonetic ? 'en-US' : 'hi-IN');
      } else {
        utt.lang = preferEnglishFallback ? 'en-US' : 'hi-IN';
      }
    }

    function reciteSingleWord(contextId, wordText, spanEl) {
      var wasSpeaking = !!(synth && (synth.speaking || synth.pending || synth.paused));
      stopSpeech();
      if (!spanEl || !synth || !getEffectiveVoiceForGender(state.voiceGender).voice) { showToast("Sanskrit or Hindi voice unavailable."); return; }
      var myToken = ++recitationCounter;
      highlightWordSpan(spanEl);

      var resolved = getEffectiveVoiceForGender(state.voiceGender);
      var usePhonetic = resolved.usePhonetic;
      var speakText = usePhonetic ? devanagariToPhonetic(wordText) : wordText;
      var utt = new SpeechSynthesisUtterance(speakText);
      utt.rate = state.speechRate || 1.0;
      configureUtteranceVoice(utt, usePhonetic);
      window._activeUtterance = utt;

      utt.onend = function () {
        if (myToken !== recitationCounter) return;
        setTimeout(function () {
          if (myToken === recitationCounter) spanEl.classList.remove('speaking-active');
        }, 350);
      };
      utt.onerror = function () {
        if (myToken !== recitationCounter) return;
        spanEl.classList.remove('speaking-active');
      };

      if (wasSpeaking) {
        setTimeout(function () {
          if (myToken === recitationCounter) synth.speak(utt);
        }, 45);
      } else {
        synth.speak(utt);
      }
    }

    function recitationControls(id) {
      return `<div class="audio-action-row"><button class="btn-recite" data-play-id="${id}" onclick="togglePlayPauseSloka('${id}')">▶ Play</button><button class="btn-pause" onclick="stopSpeech()">Stop</button><button class="btn-pause" onclick="reciteSloka('${id}')">Restart</button><label>Speed <select onchange="stopSpeech();setSpeed(Number(this.value))">${[0.5,0.75,1,1.25].map(v=>`<option value="${v}" ${v===state.speechRate?'selected':''}>${v}×</option>`).join('')}</select></label><label><input type="checkbox" onchange="state.repeatRecitation=this.checked" ${state.repeatRecitation?'checked':''}> Repeat</label></div>`;
    }
    function executeDualSyncRecitation(selector, text, rate, id, startIndex) {
      stopSpeech();
      var voice = getEffectiveVoiceForGender(state.voiceGender).voice;
      if (!synth || !voice) { showToast('Sanskrit or Hindi speech voice unavailable. Install a supported voice.'); return; }
      var spans = Array.from(document.querySelectorAll(selector+' .shloka-word'));
      if (!spans.length) return;
      var token = ++recitationCounter;
      var groups = [];
      spans.slice(startIndex || 0).forEach(sp => {
        var key = state.recitationMode === 'word' ? sp : state.recitationMode === 'line' ? sp.closest('.shloka-line-text') : 'full';
        var last = groups[groups.length-1];
        if (!last || last.key !== key) groups.push({key:key,spans:[sp]}); else last.spans.push(sp);
      });
      activeRecitation = {id:id,containerSelector:selector,state:'playing',wordSpans:spans,currentWordIndex:startIndex||0};
      updatePlayPauseButtons();
      function play(i) {
        if(token!==recitationCounter) return;
        if(i>=groups.length) { if(state.repeatRecitation) play(0); else stopSpeech(); return; }
        var group=groups[i], offsets=[], spoken='';
        group.spans.forEach(sp=>{ if(spoken) spoken+=' '; offsets.push(spoken.length); spoken+=sp.dataset.word; });
        var u=new SpeechSynthesisUtterance(spoken); u.voice=voice; u.lang=voice.lang; u.rate=rate||1;
        window._activeUtterance=u;
        function mark(j){ activeRecitation.currentWordIndex=spans.indexOf(group.spans[j]); highlightWordSpan(group.spans[j]); }
        u.onstart=()=>{if(token===recitationCounter) mark(0);};
        u.onboundary=e=>{if(token!==recitationCounter)return; var j=offsets.findLastIndex(x=>x<=e.charIndex); if(j>=0)mark(j);};
        u.onend=()=>{if(token===recitationCounter)play(i+1);};
        u.onerror=()=>{if(token===recitationCounter){stopSpeech();showToast('Audio playback failed. Check your browser voice.');}};
        synth.speak(u);
      }
      play(0);
    }

    function reciteSloka(slokaId, containerSelector) {
      var t1 = TOPICS_DATA.find(function (t) { return t.id === 'topic-1'; });
      if (!t1) return;
      var s = t1.slokas.find(function (item) { return item.id === slokaId; });
      if (!s) return;

      var selector = containerSelector || ('#card-' + slokaId);
      var wordSpans = Array.from(document.querySelectorAll(selector + ' .shloka-word'));
      var wordsToSpeak = wordSpans.map(function (sp) { return sp.getAttribute('data-word') || sp.textContent.trim(); });
      var textToSpeak = (s.phoneticLines && s.phoneticLines.length) ? s.phoneticLines.join(' ') : devanagariToPhonetic(wordsToSpeak.join(' '));

      executeDualSyncRecitation(selector, textToSpeak, state.speechRate || 1.0, slokaId);
    }

    window.addEventListener('beforeunload', function () {
      if (typeof stopSpeech === 'function') stopSpeech();
    });
    window.addEventListener('pagehide', function () {
      if (typeof stopSpeech === 'function') stopSpeech();
    });
