
    (function () {
      var nav = performance.getEntriesByType && performance.getEntriesByType('navigation');
      var isReload = (nav && nav[0] && nav[0].type === 'reload') || (performance.navigation && performance.navigation.type === 1);
      if (isReload) {
        try { localStorage.removeItem('ayurlearn_state_v1'); sessionStorage.clear(); } catch (e) {}
        if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
          window.location.replace(window.location.origin + '/#login');
        }
      }
    })();

    var AYUR_STORAGE_KEY = 'ayurlearn_state_v1';
    function getBasePath() {
      return (window.AYUR_PAGE && typeof window.AYUR_PAGE.base === 'string') ? window.AYUR_PAGE.base : '';
    }
    function savePersistedState() {
      try {
        var payload = {
          user: state.user,
          role: state.role,
          voiceGender: state.voiceGender,
          speechRate: state.speechRate,
          recitationMode: state.recitationMode || 'full',
          repeatRecitation: !!state.repeatRecitation,
          selectedConceptArm: state.selectedConceptArm || {},
          progress: {}
        };
        TOPICS_DATA.forEach(function (t) {
          if (t.studyProgress) {
            payload.progress[t.id] = t.studyProgress.completed_items || [];
          }
        });
        localStorage.setItem(AYUR_STORAGE_KEY, JSON.stringify(payload));
      } catch (e) {}
    }
    function loadPersistedState() {
      try {
        var raw = localStorage.getItem(AYUR_STORAGE_KEY);
        if (!raw) return null;
        var data = JSON.parse(raw);
        if (data.voiceGender) state.voiceGender = data.voiceGender;
        if (data.speechRate) state.speechRate = data.speechRate;
        if (data.recitationMode) state.recitationMode = data.recitationMode;
        if (typeof data.repeatRecitation === 'boolean') state.repeatRecitation = data.repeatRecitation;
        if (data.selectedConceptArm) state.selectedConceptArm = data.selectedConceptArm;
        if (data.user) state.user = data.user;
        if (data.role) state.role = data.role;
        return data;
      } catch (e) { return null; }
    }


/* ==========================================================================
       STATIC PROTOTYPE DATA & SESSION STATE
       ========================================================================== */
    var TOPICS_DATA = [];
    var demoPracticeNotes = {};
    var demoQuizAttempts = [];
    var DEMO_MODULES = [
      {
        id: 'topic-1',
        code: 'GARBHA',
        title: 'Garbha Sharira',
        subtitle: 'Embryology & Definitions',
        category: 'Sharira Rachana',
        badge: 'Module 1',
        icon: '🌿',
        description: 'Study five cited Garbha definitions from Charaka, Dalhana, Sushruta, and Ashtanga Hridaya.',
        learningObjectives: ['Define Garbha using the cited Samhita verses', 'Review the five elements and embryo development'],
        taughtBy: ['AyurLearn Demo Faculty'],
        allocatedToStudents: true,
        studyProgress: { completed_items: [], completed_count: 0, total_items: 5, study_pct: 0, is_completed: false },
        slokas: [
          {
            id: 'charaka-garbha-4-5',
            ref: 'Ch Sha 4/5',
            acharya: 'Charaka',
            topic: 'Charaka Samhita - definition of Garbha',
            lines: ['शुक्र शोणित जीवसंयोगे तु खलु कुक्षिगते गर्भसञ्ज्ञा भवति||'],
            transliteration: ['Śukra śoṇita jīvasaṃyoge tu khalu kukṣigate garbhasañjñā bhavati ||'],
            phoneticLines: ['Shukra shonita jeeva-samyoge tu khalu kukshi-gate garbha-sanjnya bhavati'],
            connectedMeaning: 'When Shukra (sperm), Shonita (ovum) and Jiva (life principle) unite within the Kukshi (uterus), the resulting entity is called as Garbha (embryo).',
            recallCue: 'Shukra + Shonita + Jiva in Kukshi → Garbha',
            words: [
              { sa: 'शुक्र', en: 'Sperm' },
              { sa: 'शोणित', en: 'Ovum' },
              { sa: 'जीव', en: 'Life principle' },
              { sa: 'कुक्षि', en: 'Uterus' },
              { sa: 'गर्भसञ्ज्ञा', en: 'Called Garbha (embryo)' }
            ],
            terminology: [{ term: 'Garbha', desc: 'The embryo formed through the union described in this verse.' }]
          },
          {
            id: 'charaka-garbha-4-6',
            ref: 'Ch Sha 4/6',
            acharya: 'Charaka',
            topic: 'Charaka Samhita -  composition of Garbha',
            lines: ['गर्भस्तु खल्वन्तरिक्षवाय्वग्नितोयभूमिविकार श्चेतनाधिष्ठानभूतः|'],
            transliteration: ['Garbhastu khalvantarikṣavāyvagnitoyabhūmivikāra ścetanādhiṣṭhānabhūtaḥ |'],
            phoneticLines: ['Garbhastu khalvantariksha vaayvagni toya bhoomi vikaara shchetana adhishthaana bhootaha'],
            connectedMeaning: 'The Garbha (embryo) is the product of the modifications of Akasha (ether), Vayu (air), Agni (fire), Toya (water) and Bhumi (earth) and it serves as the abode of consciousness.',
            recallCue: 'Akasha · Vayu · Agni · Toya · Bhumi + consciousness',
            words: [
              { sa: 'अन्तरिक्ष', en: 'Ether (Akasha)' },
              { sa: 'वायु', en: 'Air' },
              { sa: 'अग्नि', en: 'Fire' },
              { sa: 'तोय', en: 'Water' },
              { sa: 'भूमि', en: 'Earth' },
              { sa: 'चेतना', en: 'Consciousness' }
            ],
            terminology: [{ term: 'Panchamahabhuta', desc: 'The five elements named in the verse: ether, air, fire, water, and earth.' }]
          },
          {
            id: 'dalhana-garbha-3-1',
            ref: 'Dal, Su Sha 3/1',
            acharya: 'Dalhana',
            topic: 'Dalhana - Explanation of Garbha',
            lines: ['अत्र हि शुक्रशोणितं गर्भाशयस्थमात्म प्रकृति विकार सम्मूर्च्छितं गर्भ इत्युच्यते |'],
            transliteration: ['Atra hi śukraśoṇitaṃ garbhāśayasthamātma prakṛti vikāra sammūrcchitaṃ garbha ityucyate |'],
            phoneticLines: ['Atra hi shukra-shonitam garbhaashayastham aatma prakriti vikaara sammoorcchitam garbha ityuchyate'],
            connectedMeaning: 'The union of Shukra (sperm) and Shonita (ovum), in the Garbhashaya (uterus) and combined with Atma (soul), Prakriti (primordial nature) and their modifications, is called Garbha (embryo).',
            recallCue: 'Shukra + Shonita in Garbhashaya + Atma + Prakriti and modifications',
            words: [
              { sa: 'शुक्रशोणितं', en: 'Sperm and ovum' },
              { sa: 'गर्भाशयस्थम्', en: 'Situated in the uterus' },
              { sa: 'आत्म', en: 'Soul' },
              { sa: 'प्रकृति', en: 'Primordial nature' },
              { sa: 'विकार', en: 'Modifications' }
            ],
            terminology: [{ term: 'Garbhashaya', desc: 'The uterus, named as the place of union in this verse.' }]
          },
          {
            id: 'sushruta-garbha-5-3',
            ref: 'Su Sha 5/3',
            acharya: 'Sushruta',
            topic: 'Sushruta Samhita - Development of Garbha',
            lines: [
              'शुक्रशोणितं गर्भाशयस्थमात्मप्रकृतिविकारसम्मूर्च्छितं ‘गर्भ’ इत्युच्यते |',
              'तं चेतनावस्थितं वायुर्विभजति, तेज एनं पचति, आपः क्लेदयन्ति, पृथिवी संहन्ति, आकाशं विवर्धयति;',
              'एवं विवर्धितः स यदा हस्तपादजिह्वाघ्राणकर्णनितम्बादिभिरङ्गैरुपेतस्तदा ‘शरीरं’ इति सञ्ज्ञां लभते |'
            ],
            transliteration: [
              'Śukraśoṇitaṃ garbhāśayasthamātmaprakṛtivikārasammūrcchitaṃ ‘garbha’ ityucyate |',
              'Taṃ cetanāvasthitaṃ vāyurvibhajati, teja enaṃ pacati, āpaḥ kledayanti, pṛthivī saṃhanti, ākāśaṃ vivardhayati;',
              'Evaṃ vivardhitaḥ sa yadā hastapādajihvāghrāṇakarṇanitambādibhiraṅgairupetastadā ‘śarīraṃ’ iti sañjñāṃ labhate |'
            ],
            phoneticLines: [
              'Shukra-shonitam garbhaashayastham aatma-prakriti-vikaara-sammoorcchitam garbha ityuchyate.',
              'Tam chetanaavasthitam vaayurvibhajati, teja enam pachati, aapaha kledayanti, prithivee samhanti, aakaasham vivardhayati.',
              'Evam vivardhitaha sa yadaa hasta-paada-jihvaa-ghraana-karna-nitambaadibhir angairupetas tadaa shareeram iti sanjnyaam labhate.'
            ],
            connectedMeaning: 'The union of Shukra (sperm) and Shonita (ovum), in the Garbhashaya (uterus) and combined with Atma (soul), Prakriti (primordial nature) and their modifications, is called Garbha (embryo). Vayu (air) divides and differentiates it; Tejas (fire) digests or transforms it; Aap (water) moistens it; Prithvi (earth) consolidates and gives it firmness; Akasha (ether) provides space for its growth and development. When it develops and is endowed with organs such as hands, feet, tongue, nose, ears, buttocks, and other body parts, it is designated Sharira (body).',
            recallCue: 'Vayu divides · Tejas transforms · Aap moistens · Prithvi consolidates · Akasha provides space',
            words: [
              { sa: 'वायु', en: 'Divides and differentiates' },
              { sa: 'तेज', en: 'Digests or transforms' },
              { sa: 'आपः', en: 'Moistens' },
              { sa: 'पृथिवी', en: 'Consolidates and gives firmness' },
              { sa: 'आकाश', en: 'Provides space for growth' },
              { sa: 'शरीरं', en: 'Body' }
            ],
            terminology: [{ term: 'Sharira', desc: 'The designation given when the developing embryo is endowed with the described body parts.' }]
          },
          {
            id: 'ashtanga-hridaya-garbha-1-1',
            ref: 'A. Hr. Sha 1/1',
            acharya: 'Ashtanga Hridaya',
            topic: 'Ashtanga Hridaya - Formation & arani analogy ',
            lines: ['शुक्रे शोणिते सत्त्वः स्वकर्मक्लेशचोदितः गर्भः सम्पद्यते युक्तिवशादग्निरिवारणौ।'],
            transliteration: ['Śukre śoṇite sattvaḥ svakarmakleśacoditaḥ garbhaḥ sampadyate yuktivaśādagnirivāraṇau |'],
            phoneticLines: ['Shukre shonite sattvaha svakarma-klesha-choditaha garbhaha sampadyate yukti-vashaad agnirivaaranau'],
            connectedMeaning: 'The Garbha (embryo) is formed when Sattva (mind/conscious principle), impelled by its own Karma (actions) and Klesha (afflictions), becomes associated with Shukra (sperm) and Shonita (ovum), just as fire is produced through the proper combination of two pieces of wood (Arani).',
            recallCue: 'Sattva + Karma + Klesha + Shukra + Shonita · fire from Arani',
            words: [
              { sa: 'शुक्रे', en: 'Sperm' },
              { sa: 'शोणिते', en: 'Ovum' },
              { sa: 'सत्त्वः', en: 'Mind or mental principle' },
              { sa: 'कर्म', en: 'Actions performed in previous lives' },
              { sa: 'क्लेश', en: 'Afflictions' },
              { sa: 'अरणि', en: 'Wood pieces traditionally used to generate fire by friction' }
            ],
            terminology: [{ term: 'Arani', desc: 'Two wooden pieces traditionally used to generate fire by friction.' }]
          }
        ]
      },
      {
        id: 'topic-2',
        code: 'ASTHI',
        title: 'Asthi Sankhya',
        subtitle: 'Classical perspectives on bones',
        category: 'Sharira Rachana',
        badge: 'Coming Soon',
        icon: '🦴',
        locked: true,
        description: 'Classical Ayurvedic osteology and enumeration of bones across Samhitas.'
      },
      {
        id: 'topic-3',
        code: 'MARMA',
        title: 'Marma Sharira',
        subtitle: 'Marma points and anatomy',
        category: 'Sharira Rachana',
        badge: 'Coming Soon',
        icon: '🎯',
        locked: true,
        description: 'Vital anatomical points (Marmas), classification, and clinical significance.'
      }
    ];
    var state = {
      user: null,
      role: 'student',
      csrfToken: '',
      currentTopicId: 'topic-1',
      focusedSlokaId: null,
      selectedGarbhaArmId: null,
      selectedConceptArm: {},
      speechRate: 1.0,
      voiceGender: 'male',
      activeVoice: null,
      zoomScale: 1.0,
      progress: {}
    };

    function escapeHtml(value) {
      if (value === null || value === undefined) return '';
      return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    }

    function demoRequest(endpoint, options) {
      options = options || {};
      var method = (options.method || 'GET').toUpperCase();
      var body = options.body || {};
      var route = endpoint.split('?')[0];

      if (route === 'auth/login') {
        if (method === 'GET') {
          return Promise.resolve({ authenticated: !!state.user, user: state.user, demo_mode: true });
        }
        return Promise.resolve({
          user: { id: 1, full_name: body.full_name || 'Demo Scholar', email: body.email || 'demo@example.com', role: 'student' },
          demo_mode: true
        });
      }
      if (route === 'auth/register') {
        return Promise.resolve({ success: true, message: 'Registration is not needed for this client demo. Use Student Demo to continue.' });
      }
      if (route === 'auth/logout') return Promise.resolve({ success: true });
      if (route === 'modules') return Promise.resolve({ modules: JSON.parse(JSON.stringify(DEMO_MODULES)), progress: {} });
      if (route === 'practice-notes') {
        if (method === 'GET') {
          return Promise.resolve({
            notes: Object.keys(demoPracticeNotes).map(function (contextKey) {
              return demoPracticeNotes[contextKey];
            })
          });
        }
        demoPracticeNotes[body.context_key] = {
          module_id: body.module_id,
          context_key: body.context_key,
          items: body.items || [],
          canvas_height: body.canvas_height || 240
        };
        return Promise.resolve({ success: true });
      }
      if (route === 'track-study') {
        var trackedModule = TOPICS_DATA.find(function (item) { return item.id === body.module_id; });
        if (!trackedModule) return Promise.reject(new Error('This demo study item is unavailable.'));
        var completedItems = trackedModule.studyProgress.completed_items;
        var itemIndex = completedItems.indexOf(body.item_key);
        if (body.completed !== false && itemIndex === -1) completedItems.push(body.item_key);
        if (body.completed === false && itemIndex !== -1) completedItems.splice(itemIndex, 1);
        trackedModule.studyProgress.completed_count = completedItems.length;
        trackedModule.studyProgress.study_pct = Math.round((completedItems.length / trackedModule.studyProgress.total_items) * 100);
        trackedModule.studyProgress.is_completed = completedItems.length >= trackedModule.studyProgress.total_items;
        return Promise.resolve(trackedModule.studyProgress);
      }
      if (route === 'progress') return Promise.resolve({ recent_attempts: demoQuizAttempts.slice() });
      return Promise.reject(new Error('This feature is not included in the static client prototype.'));
    }

    function refreshDemoSession(query) {
      return demoRequest('auth/login' + (query || ''), { method: 'GET' }).then(function (data) {
        state.csrfToken = data.csrf_token || '';
        state.demoMode = !!data.demo_mode;
        state.sessionMeta = data.session_meta || null;
        if (data.authenticated && data.user) {
          state.user = data.user;
          state.role = data.user.role || 'student';
        } else {
          state.user = null;
          state.role = 'student';
        }
        return state.user;
      });
    }

    function switchDemoRole(targetRole, stayOnRolesView) {
      state.user = { id: 1, full_name: 'Demo Scholar', email: 'demo@example.com', role: targetRole };
      state.role = targetRole;
      state.demoMode = true;
      return loadDemoData().then(function () {
        var user = state.user;
        if (!user) return;
        updateAuthUI();
        renderDashboard();
        if (stayOnRolesView || window.location.hash === '#roles') {
          switchRoleTab(state.role);
        } else {
          navigate('dashboard');
        }
        showToast('Switched to Demo ' + state.role.toUpperCase() + ' view');
      }).catch(function (err) {
        showToast(err.message || 'Unable to switch demo role.');
      });
    }

    function applyDemoProgress(progressMap) {
      state.progress = {};
      Object.keys(progressMap || {}).forEach(function (mid) {
        var p = progressMap[mid];
        state.progress[mid + '_score'] = p.best_score || 0;
        state.progress[mid + '_last'] = p.last_score || 0;
        state.progress[mid + '_done'] = !!p.is_completed;
      });
    }

    function loadDemoData() {
      return Promise.all([
        demoRequest('modules'),
        demoRequest('practice-notes')
      ]).then(function (results) {
        var modData = results[0];
        var notesData = results[1];

        TOPICS_DATA = modData.modules || [];
        var allowedIds = {};
        TOPICS_DATA.forEach(function (t) { allowedIds[t.id] = true; });
        var navT1 = document.getElementById('navLinkTopic1');
        var navT2 = document.getElementById('navLinkTopic2');
        var navT3 = document.getElementById('navLinkTopic3');
        if (navT1) navT1.style.display = (state.role === 'admin' || allowedIds['topic-1']) ? '' : 'none';
        if (navT2) navT2.style.display = '';
        if (navT3) navT3.style.display = '';

        applyDemoProgress(modData.progress || {});

        canvasContexts = {};
        (notesData.notes || []).forEach(function (n) {
          canvasContexts[n.context_key] = {
            items: Array.isArray(n.items) ? n.items : [],
            strokes: Array.isArray(n.items) ? n.items.length : 0,
            history: [{ items: Array.isArray(n.items) ? n.items : [], strokes: Array.isArray(n.items) ? n.items.length : 0 }],
            historyIndex: 0,
            tool: 'pen',
            color: '#1b3a2b',
            size: 4,
            canvasHeight: n.canvas_height || 240
          };
        });

      });
    }

    var canvasSaveTimers = {};
    function scheduleCanvasSave(id) {
      if (!state.user) return;
      var s = canvasState[id];
      if (!s || !s.contextKey) return;
      if (canvasSaveTimers[id]) clearTimeout(canvasSaveTimers[id]);
      canvasSaveTimers[id] = setTimeout(function () {
        var moduleId = 'topic-' + id;
        demoRequest('practice-notes', {
          method: 'POST',
          body: {
            module_id: moduleId,
            context_key: s.contextKey,
            items: s.items || [],
            canvas_height: s.canvasHeight || 240
          }
        }).catch(function () {});
      }, 650);
    }

    function showToast(msg) {
      var t = document.getElementById('toast');
      if (!t) return;
      t.textContent = msg;
      t.classList.add('show');
      setTimeout(function () { t.classList.remove('show'); }, 2600);
    }

    function showAuthFeedback(msg, kind) {
      var box = document.getElementById('authFeedback');
      if (!box) return;
      if (!msg) {
        box.style.display = 'none';
        box.textContent = '';
        return;
      }
      box.style.display = 'block';
      box.textContent = msg;
      if (kind === 'success') {
        box.style.background = 'rgba(22,163,74,0.1)';
        box.style.borderLeft = '3px solid #16a34a';
        box.style.color = '#166534';
      } else {
        box.style.background = 'rgba(220,38,38,0.08)';
        box.style.borderLeft = '3px solid #dc2626';
        box.style.color = '#991b1b';
      }
    }

    var isRegisterMode = false;
    function toggleAuthMode() {
      isRegisterMode = !isRegisterMode;
      var lForm = document.getElementById('loginForm');
      var rForm = document.getElementById('registerForm');
      var btn = document.getElementById('toggleAuthModeBtn');
      showAuthFeedback('');
      if (lForm) lForm.style.display = isRegisterMode ? 'none' : 'block';
      if (rForm) rForm.style.display = isRegisterMode ? 'block' : 'none';
      if (btn) btn.textContent = isRegisterMode ? 'Already have an account? Back to Login' : 'New BAMS Student? Create an Account';
    }

    function authPostWithCsrfRetry(endpoint, payload) {
      var ensureToken = state.csrfToken ? Promise.resolve() : refreshDemoSession();
      return ensureToken.then(function () {
        return demoRequest(endpoint, { method: 'POST', body: payload });
      }).catch(function (err) {
        if (err && /CSRF/i.test(err.message || '')) {
          return refreshDemoSession().then(function () {
            return demoRequest(endpoint, { method: 'POST', body: payload });
          });
        }
        throw err;
      });
    }

    function handleLogin(e) {
      if (e) e.preventDefault();
      var emailEl = document.getElementById('loginEmail');
      var passEl = document.getElementById('loginPassword');
      var email = emailEl ? emailEl.value.trim() : '';
      var password = passEl ? passEl.value : '';

      if (!email || !password) {
        showAuthFeedback('Please enter both email and password.', 'error');
        return false;
      }

      showAuthFeedback('');
      authPostWithCsrfRetry('auth/login', { email: email, password: password })
      .then(function (data) {
        state.user = data.user;
        state.role = (data.user && data.user.role) || 'student';
        state.sessionMeta = data.session_meta || null;
        state.csrfToken = data.csrf_token || state.csrfToken;
        return loadDemoData();
      }).then(function () {
        updateAuthUI();
        navigate(state.role === 'admin' ? 'admin-home' : 'dashboard');
        showToast('Namaste, ' + (state.user ? state.user.full_name : 'Scholar') + '!');
      }).catch(function (err) {
        showAuthFeedback(err.message || 'Login failed.', 'error');
      });
      return false;
    }

    function handleRegister(e) {
      if (e) e.preventDefault();
      var fullName = (document.getElementById('regFullName').value || '').trim();
      var email = (document.getElementById('regEmail').value || '').trim();
      var password = document.getElementById('regPassword').value || '';
      var confirm = document.getElementById('regConfirmPassword').value || '';

      if (password !== confirm) {
        showAuthFeedback('Passwords do not match.', 'error');
        return false;
      }

      authPostWithCsrfRetry('auth/register', { full_name: fullName, email: email, password: password })
      .then(function (data) {
        toggleAuthMode();
        document.getElementById('loginEmail').value = email;
        document.getElementById('loginPassword').value = '';
        showAuthFeedback(data.message || 'Account created. Please log in.', 'success');
      }).catch(function (err) {
        showAuthFeedback(err.message || 'Registration failed.', 'error');
      });
      return false;
    }

    function handleLogout() {
      demoRequest('auth/logout', { method: 'POST', body: {} })
        .catch(function () { return null; })
        .then(function () {
          state.user = null;
          state.role = 'student';
          state.progress = {};
          canvasContexts = {};
          return refreshDemoSession('?no_auto=1').catch(function () { return null; });
        })
        .then(function () {
          updateAuthUI();
          navigate('login');
          showToast('Signed out successfully');
        });
    }

    function demoLogin(role) {
      var targetRole = (role === 'teacher' || role === 'admin') ? role : 'student';
      showAuthFeedback('');
      state.user = { id: 1, full_name: 'Demo Scholar', email: 'demo@example.com', role: targetRole };
      state.role = targetRole;
      state.demoMode = true;
      return loadDemoData().then(function () {
        updateAuthUI();
        navigate(state.role === 'admin' ? 'admin-home' : 'dashboard');
        showToast('Namaste, ' + state.user.full_name + '!');
      }).catch(function (err) {
        state.user = null;
        showAuthFeedback(err.message || 'Unable to start the local demo.', 'error');
      });
    }

    function autoFillDemo(role) {
      return demoLogin(role);
    }

    function updateAuthUI() {
      var loggedIn = !!state.user;
      var headerEl = document.querySelector('header');
      var onLoginView = window.location.hash === '#login';
      if (headerEl) headerEl.style.display = (loggedIn && !onLoginView) ? '' : 'none';
      var nav = document.getElementById('webNavLinks');
      var pill = document.getElementById('headerUserPill');
      var nameEl = document.getElementById('headerUserName');
      var btnOut = document.getElementById('btnLogout');
      var roleBadge = document.getElementById('headerRoleBadge');
      var userPill = document.getElementById('userRolePill');
      var greeting = document.getElementById('userGreeting');
      var studioLink = document.getElementById('navLinkStudio');
      var isStaff = loggedIn && (state.role === 'teacher' || state.role === 'admin');

      if (nav) nav.style.display = loggedIn ? 'flex' : 'none';
      if (pill) pill.style.display = loggedIn ? 'inline-flex' : 'none';
      if (btnOut) btnOut.style.display = loggedIn ? 'inline-flex' : 'none';
      if (studioLink) studioLink.style.display = isStaff ? 'inline-flex' : 'none';
      var backAdminDash = document.getElementById('btnBackToAdminHomeDash');
      if (backAdminDash) backAdminDash.style.display = (loggedIn && state.role === 'admin') ? '' : 'none';
      var backRoles = document.getElementById('btnBackFromRoles');
      if (backRoles) backRoles.textContent = (state.role === 'admin') ? '← Back to Administrator Workspace' : '← Back to Dashboard';
      var demoSw = document.getElementById('demoRoleSwitcher');
      if (demoSw) {
        demoSw.style.display = (loggedIn && state.demoMode) ? 'inline-flex' : 'none';
        ['student', 'teacher', 'admin'].forEach(function (r) {
          var b = document.getElementById('demoBtn' + r.charAt(0).toUpperCase() + r.slice(1));
          if (b) {
            var active = state.role === r;
            b.style.background = active ? 'var(--maroon)' : 'transparent';
            b.style.color = active ? '#fff' : 'var(--ink-primary)';
          }
        });
      }
      if (nameEl) nameEl.textContent = loggedIn ? state.user.full_name : '';
      if (roleBadge) roleBadge.textContent = state.role.toUpperCase();
      if (userPill) userPill.textContent = state.role.toUpperCase() + ' PORTAL';
      if (greeting) greeting.textContent = loggedIn ? ('Namaste, ' + state.user.full_name) : 'Namaste';
    }


    var canvasState = {};
    var canvasContexts = {};
    var canvasClipboard = [];
    var canvasPasteCount = 0;

    function getCanvasContextKey(id) {
      if (id === '1') return '1:' + (state.focusedSlokaId || 'overview');
      if (id === '2') return '2:' + (state.currentAcharyaId || 'charaka');
      return id + ':default';
    }

    function syncCanvasContext(id) {
      var s = canvasState[id];
      if (!s) return;
      var newKey = getCanvasContextKey(id);
      if (s.contextKey === newKey) return;

      // Save current context before switching
      commitActiveTextEditor(id, false);
      s.drawing = false;
      s.snapshot = null;
      s.hasMoved = false;
      s.moveMoved = false;
      s.currentItem = null;
      s.selectedIndices = [];
      s.dragMode = null;
      s.marquee = null;
      if (s.contextKey) {
        canvasContexts[s.contextKey] = {
          items: s.items,
          strokes: s.strokes,
          history: s.history,
          historyIndex: s.historyIndex,
          tool: s.tool,
          color: s.color,
          size: s.size,
          canvasHeight: s.canvasHeight || 240
        };
      }

      // Load or initialize target context
      var ctxData = canvasContexts[newKey];
      if (!ctxData) {
        ctxData = {
          items: [],
          strokes: 0,
          history: [{ items: [], strokes: 0 }],
          historyIndex: 0,
          tool: 'pen',
          color: '#1b3a2b',
          size: 4,
          canvasHeight: 240
        };
        canvasContexts[newKey] = ctxData;
      }

      s.contextKey = newKey;
      s.items = ctxData.items;
      s.strokes = ctxData.strokes;
      s.history = ctxData.history;
      s.historyIndex = ctxData.historyIndex;
      s.tool = ctxData.tool;
      s.color = ctxData.color;
      s.size = ctxData.size;
      s.canvasHeight = ctxData.canvasHeight || 240;

      if (typeof s.resize === 'function') s.resize();

      // Sync UI controls for this canvas
      setCanvasTool(id, s.tool);
      var toolbar = document.getElementById('canvasToolbar-' + id);
      if (toolbar) {
        toolbar.querySelectorAll('.canvas-color-swatch').forEach(function(sw) {
          sw.classList.toggle('active', sw.getAttribute('data-color') === s.color);
        });
      }
      var slider = document.getElementById('canvasSize-' + id);
      if (slider) slider.value = s.size;
      setCanvasSize(id, s.size);
      var prev = document.getElementById('canvasSizePreview-' + id);
      if (prev) prev.style.background = s.color;
      var info = document.getElementById('canvasStrokes-' + id);
      if (info) info.textContent = s.strokes + (s.strokes === 1 ? ' stroke' : ' strokes');
      updateCanvasHeightUI(id);
      updateDeleteBtn(id);
      updateUndoRedoBtns(id);
      updateCopyPasteBtns(id);
      redrawCanvas(id);
      scheduleCanvasSave(id);
    }

    function initCanvas(id) {
      var canvas = document.getElementById('drawCanvas-' + id);
      if (!canvas || canvas._initialized) return;
      canvas._initialized = true;

      var ctx = canvas.getContext('2d');
      var wrap = canvas.parentElement;

      var initKey = getCanvasContextKey(id);
      if (!canvasContexts[initKey]) {
        canvasContexts[initKey] = {
          items: [],
          strokes: 0,
          history: [{ items: [], strokes: 0 }],
          historyIndex: 0,
          tool: 'pen',
          color: '#1b3a2b',
          size: 4,
          canvasHeight: 240
        };
      }
      var initialCtxData = canvasContexts[initKey];

      // HiDPI scaling
      function resize() {
        var w = wrap.offsetWidth || 800;
        var h = (canvasState[id] && canvasState[id].canvasHeight) || initialCtxData.canvasHeight || 240;
        var ratio = window.devicePixelRatio || 1;
        canvas.width = w * ratio;
        canvas.height = h * ratio;
        canvas.style.width = w + 'px';
        canvas.style.height = h + 'px';
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        // Fill white bg
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
      }

      canvasState[id] = {
        drawing: false, tool: initialCtxData.tool, color: initialCtxData.color,
        size: initialCtxData.size, strokes: initialCtxData.strokes, lastX: 0, lastY: 0,
        lastMidX: 0, lastMidY: 0,
        startX: 0, startY: 0, snapshot: null, hasMoved: false, moveMoved: false,
        items: initialCtxData.items, currentItem: null, selectedIndices: [],
        dragMode: null, marquee: null, activeTextEditor: null, editingIndex: -1,
        resizeHandle: null, resizeOrigItem: null, resizeOrigBounds: null,
        hintTimer: null,
        history: initialCtxData.history, historyIndex: initialCtxData.historyIndex,
        canvasHeight: initialCtxData.canvasHeight || 240,
        resize: resize,
        contextKey: initKey,
        canvas: canvas, ctx: ctx, wrap: wrap
      };

      resize();
      updateCanvasHeightUI(id);
      window.addEventListener('resize', function() {
        resize();
        redrawCanvas(id);
      });

      function getPos(e) {
        var rect = canvas.getBoundingClientRect();
        var src = (e.touches && e.touches.length) ? e.touches[0] : ((e.changedTouches && e.changedTouches.length) ? e.changedTouches[0] : e);
        return { x: src.clientX - rect.left, y: src.clientY - rect.top };
      }

      function updateStrokeInfo() {
        var s = canvasState[id];
        var info = document.getElementById('canvasStrokes-' + id);
        if (info && s) info.textContent = s.strokes + (s.strokes === 1 ? ' stroke' : ' strokes');
      }

      function startDraw(e) {
        if (e.button !== undefined && e.button !== 0) return;
        e.preventDefault();
        var s = canvasState[id];
        if (s.activeTextEditor) {
          commitActiveTextEditor(id, false);
          s.drawing = false;
          return;
        }
        var p = getPos(e);
        if (s.tool === 'text') {
          s.drawing = false;
          openCanvasTextEditor(id, p.x, p.y);
          return;
        }
        s.drawing = true;
        s.lastX = p.x; s.lastY = p.y;
        s.lastMidX = p.x; s.lastMidY = p.y;

        if (s.tool === 'select') {
          if (s.selectedIndices.length === 1 && s.items[s.selectedIndices[0]]) {
            var selItem = s.items[s.selectedIndices[0]];
            var hName = findResizeHandle(selItem, p.x, p.y);
            if (hName) {
              s.dragMode = 'resize';
              s.resizeHandle = hName;
              s.resizeOrigItem = cloneCanvasItems([selItem])[0];
              s.resizeOrigBounds = getItemBounds(selItem);
              s.startX = p.x; s.startY = p.y;
              s.moveMoved = false;
              updateCanvasCursor(id, (hName === 'nw' || hName === 'se') ? 'nwse' : 'nesw');
              return;
            }
          }
          var hitIdx = findTopHitItem(s.items, p.x, p.y);
          if (hitIdx !== -1) {
            if (e.shiftKey) {
              var posInSel = s.selectedIndices.indexOf(hitIdx);
              if (posInSel === -1) s.selectedIndices.push(hitIdx);
              else s.selectedIndices.splice(posInSel, 1);
            } else if (s.selectedIndices.indexOf(hitIdx) === -1) {
              s.selectedIndices = [hitIdx];
            }
            s.dragMode = s.selectedIndices.indexOf(hitIdx) !== -1 ? 'move' : null;
            s.moveMoved = false;
            updateDeleteBtn(id);
            updateCopyPasteBtns(id);
            updateCanvasCursor(id, s.dragMode === 'move' ? 'move' : false);
            redrawCanvas(id);
          } else {
            s.selectedIndices = [];
            s.dragMode = 'marquee';
            s.startX = p.x;
            s.startY = p.y;
            s.marquee = { x1: p.x, y1: p.y, x2: p.x, y2: p.y };
            updateDeleteBtn(id);
            updateCopyPasteBtns(id);
            updateCanvasCursor(id, false);
            redrawCanvas(id);
          }
          return;
        }

        if (isShapeTool(s.tool)) {
          s.startX = p.x;
          s.startY = p.y;
          s.hasMoved = false;
          s.snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
          return;
        }

        var strokeColor = s.tool === 'eraser' ? '#ffffff' : s.color;
        var strokeSize = s.tool === 'eraser' ? s.size * 3 : s.size;
        s.currentItem = {
          type: s.tool,
          color: strokeColor,
          size: strokeSize,
          points: [{ x: p.x, y: p.y }]
        };
        s.items.push(s.currentItem);
        ctx.beginPath();
        ctx.arc(p.x, p.y, strokeSize / 2, 0, Math.PI * 2);
        ctx.fillStyle = strokeColor;
        ctx.fill();
        s.strokes++;
        updateStrokeInfo();
      }

      function doDraw(e) {
        var s = canvasState[id];
        if (!s) return;
        var p = getPos(e);
        if (!s.drawing) {
          if (s.tool === 'select' && !e.touches) {
            if (s.selectedIndices.length === 1 && s.items[s.selectedIndices[0]]) {
              var hHover = findResizeHandle(s.items[s.selectedIndices[0]], p.x, p.y);
              if (hHover) {
                updateCanvasCursor(id, (hHover === 'nw' || hHover === 'se') ? 'nwse' : 'nesw');
                return;
              }
            }
            updateCanvasCursor(id, findTopHitItem(s.items, p.x, p.y) !== -1 ? 'move' : false);
          }
          return;
        }
        e.preventDefault();
        if (s.tool === 'select') {
          if (s.dragMode === 'resize' && s.selectedIndices.length === 1 && s.resizeOrigItem) {
            var rIdx = s.selectedIndices[0];
            var dxR = p.x - s.startX;
            var dyR = p.y - s.startY;
            if (dxR !== 0 || dyR !== 0) s.moveMoved = true;
            s.items[rIdx] = resizeCanvasItem(s.resizeOrigItem, s.resizeOrigBounds, s.resizeHandle, dxR, dyR, ctx);
            redrawCanvas(id);
          } else if (s.dragMode === 'move' && s.selectedIndices.length > 0) {
            var dx = p.x - s.lastX;
            var dy = p.y - s.lastY;
            if (dx !== 0 || dy !== 0) s.moveMoved = true;
            s.selectedIndices.forEach(function(idx) {
              if (s.items[idx]) moveCanvasItem(s.items[idx], dx, dy);
            });
            s.lastX = p.x; s.lastY = p.y;
            redrawCanvas(id);
          } else if (s.dragMode === 'marquee') {
            s.marquee = { x1: s.startX, y1: s.startY, x2: p.x, y2: p.y };
            var mRect = {
              minX: Math.min(s.startX, p.x),
              minY: Math.min(s.startY, p.y),
              maxX: Math.max(s.startX, p.x),
              maxY: Math.max(s.startY, p.y)
            };
            var matched = [];
            s.items.forEach(function(item, idx) {
              if (item.type === 'eraser') return;
              if (rectsIntersect(getItemBounds(item), mRect)) matched.push(idx);
            });
            s.selectedIndices = matched;
            updateDeleteBtn(id);
            updateCopyPasteBtns(id);
            redrawCanvas(id);
          }
          return;
        }
        if (isShapeTool(s.tool)) {
          if (s.snapshot) {
            ctx.putImageData(s.snapshot, 0, 0);
          }
          drawCanvasShape(ctx, s.tool, s.startX, s.startY, p.x, p.y, s.color, s.size);
          s.hasMoved = true;
          s.lastX = p.x; s.lastY = p.y;
          return;
        }
        var strokeColor = s.tool === 'eraser' ? '#ffffff' : s.color;
        var strokeSize = s.tool === 'eraser' ? s.size * 3 : s.size;
        if (s.currentItem) {
          s.currentItem.points.push({ x: p.x, y: p.y });
        }
        var midX = (s.lastX + p.x) / 2;
        var midY = (s.lastY + p.y) / 2;
        ctx.beginPath();
        ctx.moveTo(s.lastMidX, s.lastMidY);
        ctx.quadraticCurveTo(s.lastX, s.lastY, midX, midY);
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = strokeSize;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();
        s.lastX = p.x; s.lastY = p.y;
        s.lastMidX = midX; s.lastMidY = midY;
      }

      function endDraw() {
        var s = canvasState[id];
        if (!s || !s.drawing) return;
        s.drawing = false;
        if (s.tool === 'select') {
          s.dragMode = null;
          s.marquee = null;
          s.resizeHandle = null;
          s.resizeOrigItem = null;
          s.resizeOrigBounds = null;
          if (s.moveMoved) {
            s.moveMoved = false;
            pushCanvasHistory(id);
          }
          redrawCanvas(id);
          return;
        }
        if (isShapeTool(s.tool)) {
          if (s.hasMoved) {
            s.items.push({
              type: s.tool,
              color: s.color,
              size: s.size,
              x1: s.startX,
              y1: s.startY,
              x2: s.lastX,
              y2: s.lastY
            });
            s.strokes++;
            updateStrokeInfo();
            pushCanvasHistory(id);
          }
          s.snapshot = null;
          s.hasMoved = false;
        } else if (s.currentItem) {
          if (s.currentItem.points && s.currentItem.points.length > 1) {
            ctx.beginPath();
            ctx.moveTo(s.lastMidX, s.lastMidY);
            ctx.lineTo(s.lastX, s.lastY);
            ctx.strokeStyle = s.currentItem.color;
            ctx.lineWidth = s.currentItem.size;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.stroke();
          }
          pushCanvasHistory(id);
        }
        s.currentItem = null;
      }

      function handleDblClick(e) {
        var s = canvasState[id];
        if (!s) return;
        var p = getPos(e);
        var hitIdx = findTopHitItem(s.items, p.x, p.y);
        if (hitIdx !== -1 && s.items[hitIdx].type === 'text') {
          e.preventDefault();
          var tItem = s.items[hitIdx];
          openCanvasTextEditor(id, tItem.x, tItem.y + Math.round((tItem.fontSize || 17) * 0.625), tItem, hitIdx);
        }
      }

      canvas.addEventListener('mousedown', startDraw);
      canvas.addEventListener('mousemove', doDraw);
      canvas.addEventListener('dblclick', handleDblClick);
      window.addEventListener('mousemove', function(e) {
        var s = canvasState[id];
        if (s && s.drawing) doDraw(e);
      });
      window.addEventListener('mouseup', function() {
        var s = canvasState[id];
        if (s && s.drawing) endDraw();
      });
      canvas.addEventListener('touchstart', startDraw, { passive: false });
      canvas.addEventListener('touchmove', doDraw, { passive: false });
      canvas.addEventListener('touchend', endDraw);
      canvas.addEventListener('touchcancel', endDraw);
      updateDeleteBtn(id);
      updateUndoRedoBtns(id);
      updateCopyPasteBtns(id);
      setCanvasHint(id);
    }

    function isShapeTool(tool) {
      return tool === 'line' || tool === 'square' || tool === 'circle' || tool === 'rect';
    }

    function getSquareMetrics(x1, y1, x2, y2) {
      var dx = x2 - x1;
      var dy = y2 - y1;
      var side = Math.max(Math.abs(dx), Math.abs(dy));
      return {
        x: dx >= 0 ? x1 : x1 - side,
        y: dy >= 0 ? y1 : y1 - side,
        side: side
      };
    }

    function getCircleMetrics(x1, y1, x2, y2) {
      var dx = x2 - x1;
      var dy = y2 - y1;
      var diameter = Math.max(Math.abs(dx), Math.abs(dy));
      var r = diameter / 2;
      return {
        cx: dx >= 0 ? x1 + r : x1 - r,
        cy: dy >= 0 ? y1 + r : y1 - r,
        r: r
      };
    }

    function drawCanvasShape(ctx, tool, x1, y1, x2, y2, color, size) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = size;
      ctx.lineCap = 'round';
      ctx.lineJoin = (tool === 'square' || tool === 'rect') ? 'miter' : 'round';
      ctx.beginPath();
      if (tool === 'line') {
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      } else if (tool === 'rect') {
        ctx.strokeRect(
          Math.min(x1, x2),
          Math.min(y1, y2),
          Math.abs(x2 - x1),
          Math.abs(y2 - y1)
        );
      } else if (tool === 'square') {
        var sq = getSquareMetrics(x1, y1, x2, y2);
        ctx.strokeRect(sq.x, sq.y, sq.side, sq.side);
      } else if (tool === 'circle') {
        var c = getCircleMetrics(x1, y1, x2, y2);
        if (c.r > 0) {
          ctx.arc(c.cx, c.cy, c.r, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    function drawCanvasItem(ctx, item) {
      if (item.type === 'pen' || item.type === 'eraser') {
        if (!item.points || item.points.length === 0) return;
        ctx.save();
        var pts = item.points;
        if (pts.length === 1) {
          ctx.beginPath();
          ctx.arc(pts[0].x, pts[0].y, item.size / 2, 0, Math.PI * 2);
          ctx.fillStyle = item.color;
          ctx.fill();
        } else if (pts.length === 2 || !ctx.quadraticCurveTo) {
          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          for (var i = 1; i < pts.length; i++) {
            ctx.lineTo(pts[i].x, pts[i].y);
          }
          ctx.strokeStyle = item.color;
          ctx.lineWidth = item.size;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          for (var j = 1; j < pts.length - 1; j++) {
            var midX = (pts[j].x + pts[j + 1].x) / 2;
            var midY = (pts[j].y + pts[j + 1].y) / 2;
            ctx.quadraticCurveTo(pts[j].x, pts[j].y, midX, midY);
          }
          ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
          ctx.strokeStyle = item.color;
          ctx.lineWidth = item.size;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.stroke();
        }
        ctx.restore();
      } else if (isShapeTool(item.type)) {
        drawCanvasShape(ctx, item.type, item.x1, item.y1, item.x2, item.y2, item.color, item.size);
      } else if (item.type === 'text') {
        ctx.save();
        ctx.fillStyle = item.color;
        ctx.font = getCanvasTextFont(item.fontSize || 17);
        ctx.textBaseline = 'top';
        var lines = (item.text || '').split('\n');
        var lineH = Math.round((item.fontSize || 17) * 1.25);
        lines.forEach(function(ln, li) {
          ctx.fillText(ln, item.x, item.y + li * lineH);
        });
        ctx.restore();
      }
    }

    function distToSegment(px, py, x1, y1, x2, y2) {
      var dx = x2 - x1;
      var dy = y2 - y1;
      var lenSq = dx * dx + dy * dy;
      if (lenSq === 0) return Math.hypot(px - x1, py - y1);
      var t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lenSq));
      return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
    }

    function hitTestItem(item, x, y) {
      if (!item || item.type === 'eraser') return false;
      var pad = Math.max(8, (item.size || 4) / 2 + 5);
      if (item.type === 'pen') {
        var pts = item.points || [];
        if (pts.length === 0) return false;
        if (pts.length === 1) return Math.hypot(x - pts[0].x, y - pts[0].y) <= pad;
        for (var i = 0; i < pts.length - 1; i++) {
          if (distToSegment(x, y, pts[i].x, pts[i].y, pts[i + 1].x, pts[i + 1].y) <= pad) return true;
        }
        return false;
      }
      if (item.type === 'line') {
        return distToSegment(x, y, item.x1, item.y1, item.x2, item.y2) <= pad;
      }
      if (item.type === 'rect') {
        var rx = Math.min(item.x1, item.x2);
        var ry = Math.min(item.y1, item.y2);
        var rw = Math.abs(item.x2 - item.x1);
        var rh = Math.abs(item.y2 - item.y1);
        return x >= rx - pad && x <= rx + rw + pad && y >= ry - pad && y <= ry + rh + pad;
      }
      if (item.type === 'square') {
        var sq = getSquareMetrics(item.x1, item.y1, item.x2, item.y2);
        return x >= sq.x - pad && x <= sq.x + sq.side + pad && y >= sq.y - pad && y <= sq.y + sq.side + pad;
      }
      if (item.type === 'circle') {
        var c = getCircleMetrics(item.x1, item.y1, item.x2, item.y2);
        return Math.hypot(x - c.cx, y - c.cy) <= c.r + pad;
      }
      if (item.type === 'text') {
        var tb = getItemBounds(item);
        return x >= tb.minX - 6 && x <= tb.maxX + 6 && y >= tb.minY - 6 && y <= tb.maxY + 6;
      }
      return false;
    }

    function findTopHitItem(items, x, y) {
      for (var i = items.length - 1; i >= 0; i--) {
        if (hitTestItem(items[i], x, y)) return i;
      }
      return -1;
    }

    function getItemBounds(item) {
      var half = (item.size || 4) / 2;
      if (item.type === 'pen') {
        var pts = item.points || [];
        if (pts.length === 0) return { minX: 0, minY: 0, maxX: 0, maxY: 0 };
        var minX = pts[0].x, maxX = pts[0].x, minY = pts[0].y, maxY = pts[0].y;
        for (var i = 1; i < pts.length; i++) {
          if (pts[i].x < minX) minX = pts[i].x;
          if (pts[i].x > maxX) maxX = pts[i].x;
          if (pts[i].y < minY) minY = pts[i].y;
          if (pts[i].y > maxY) maxY = pts[i].y;
        }
        return { minX: minX - half, minY: minY - half, maxX: maxX + half, maxY: maxY + half };
      }
      if (item.type === 'line' || item.type === 'rect') {
        return {
          minX: Math.min(item.x1, item.x2) - half,
          minY: Math.min(item.y1, item.y2) - half,
          maxX: Math.max(item.x1, item.x2) + half,
          maxY: Math.max(item.y1, item.y2) + half
        };
      }
      if (item.type === 'square') {
        var sq = getSquareMetrics(item.x1, item.y1, item.x2, item.y2);
        return { minX: sq.x - half, minY: sq.y - half, maxX: sq.x + sq.side + half, maxY: sq.y + sq.side + half };
      }
      if (item.type === 'circle') {
        var c = getCircleMetrics(item.x1, item.y1, item.x2, item.y2);
        return { minX: c.cx - c.r - half, minY: c.cy - c.r - half, maxX: c.cx + c.r + half, maxY: c.cy + c.r + half };
      }
      if (item.type === 'text') {
        var fs = item.fontSize || 17;
        return {
          minX: item.x,
          minY: item.y,
          maxX: item.x + (item.width || 40),
          maxY: item.y + (item.height || Math.round(fs * 1.25))
        };
      }
      return { minX: 0, minY: 0, maxX: 0, maxY: 0 };
    }

    function rectsIntersect(a, b) {
      return a.minX <= b.maxX && a.maxX >= b.minX && a.minY <= b.maxY && a.maxY >= b.minY;
    }

    function moveCanvasItem(item, dx, dy) {
      if (item.type === 'pen' || item.type === 'eraser') {
        (item.points || []).forEach(function(pt) { pt.x += dx; pt.y += dy; });
      } else if (item.type === 'text') {
        item.x += dx;
        item.y += dy;
      } else {
        item.x1 += dx; item.y1 += dy;
        item.x2 += dx; item.y2 += dy;
      }
    }

    function findResizeHandle(item, x, y) {
      if (!item || item.type === 'eraser') return null;
      var b = getItemBounds(item);
      var pad = 4;
      var bx = b.minX - pad;
      var by = b.minY - pad;
      var bw = (b.maxX - b.minX) + pad * 2;
      var bh = (b.maxY - b.minY) + pad * 2;
      var handles = [
        { name: 'nw', hx: bx, hy: by },
        { name: 'ne', hx: bx + bw, hy: by },
        { name: 'sw', hx: bx, hy: by + bh },
        { name: 'se', hx: bx + bw, hy: by + bh }
      ];
      for (var i = 0; i < handles.length; i++) {
        if (Math.abs(x - handles[i].hx) <= 8 && Math.abs(y - handles[i].hy) <= 8) {
          return handles[i].name;
        }
      }
      return null;
    }

    function resizeCanvasItem(origItem, origBounds, handle, dx, dy, ctx) {
      var item = cloneCanvasItems([origItem])[0];
      var minSize = 14;
      var minX = origBounds.minX, minY = origBounds.minY;
      var maxX = origBounds.maxX, maxY = origBounds.maxY;

      if (handle.indexOf('w') !== -1) minX = Math.min(maxX - minSize, minX + dx);
      if (handle.indexOf('e') !== -1) maxX = Math.max(minX + minSize, maxX + dx);
      if (handle.indexOf('n') !== -1) minY = Math.min(maxY - minSize, minY + dy);
      if (handle.indexOf('s') !== -1) maxY = Math.max(minY + minSize, maxY + dy);

      var origW = Math.max(1, origBounds.maxX - origBounds.minX);
      var origH = Math.max(1, origBounds.maxY - origBounds.minY);
      var newW = Math.max(minSize, maxX - minX);
      var newH = Math.max(minSize, maxY - minY);

      if (item.type === 'square' || item.type === 'circle') {
        var half = (item.size || 4) / 2;
        var side = Math.max(minSize, Math.max(newW, newH) - half * 2);
        var ax = (handle.indexOf('w') !== -1) ? origBounds.maxX - half : origBounds.minX + half;
        var ay = (handle.indexOf('n') !== -1) ? origBounds.maxY - half : origBounds.minY + half;
        item.x1 = ax;
        item.y1 = ay;
        item.x2 = (handle.indexOf('w') !== -1) ? ax - side : ax + side;
        item.y2 = (handle.indexOf('n') !== -1) ? ay - side : ay + side;
        return item;
      }

      if (item.type === 'rect') {
        var rh = (item.size || 4) / 2;
        item.x1 = minX + rh;
        item.y1 = minY + rh;
        item.x2 = maxX - rh;
        item.y2 = maxY - rh;
        return item;
      }

      if (item.type === 'line') {
        var mapX = function(vx) { return minX + ((vx - origBounds.minX) / origW) * newW; };
        var mapY = function(vy) { return minY + ((vy - origBounds.minY) / origH) * newH; };
        item.x1 = mapX(origItem.x1);
        item.y1 = mapY(origItem.y1);
        item.x2 = mapX(origItem.x2);
        item.y2 = mapY(origItem.y2);
        return item;
      }

      if (item.type === 'pen') {
        item.points = (origItem.points || []).map(function(pt) {
          return {
            x: minX + ((pt.x - origBounds.minX) / origW) * newW,
            y: minY + ((pt.y - origBounds.minY) / origH) * newH
          };
        });
        return item;
      }

      if (item.type === 'text') {
        var scale = newH / origH;
        var nextFs = Math.max(12, Math.min(64, Math.round((origItem.fontSize || 17) * scale)));
        item.fontSize = nextFs;
        item.x = minX;
        item.y = minY;
        var dims = measureCanvasText(ctx, item.text, nextFs);
        item.width = dims.width;
        item.height = dims.height;
        return item;
      }
      return item;
    }

    function redrawCanvas(id, hideSelection) {
      var s = canvasState[id];
      if (!s || !s.canvas || !s.ctx) return;
      var ctx = s.ctx;
      var w = (s.wrap && s.wrap.offsetWidth) || 800;
      var h = s.canvasHeight || 240;
      ctx.save();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);
      s.items.forEach(function(item, idx) {
        if (s.editingIndex === idx) return;
        drawCanvasItem(ctx, item);
      });

      if (!hideSelection && s.selectedIndices && s.selectedIndices.length > 0) {
        var showHandles = s.selectedIndices.length === 1;
        s.selectedIndices.forEach(function(idx) {
          var item = s.items[idx];
          if (!item || s.editingIndex === idx) return;
          var b = getItemBounds(item);
          var pad = 4;
          var bx = b.minX - pad;
          var by = b.minY - pad;
          var bw = (b.maxX - b.minX) + pad * 2;
          var bh = (b.maxY - b.minY) + pad * 2;
          ctx.save();
          ctx.strokeStyle = '#000000';
          ctx.lineWidth = 1.25;
          ctx.setLineDash([4, 3]);
          ctx.strokeRect(bx, by, bw, bh);
          if (showHandles) {
            ctx.setLineDash([]);
            ctx.fillStyle = '#ffffff';
            ctx.strokeStyle = '#000000';
            ctx.lineWidth = 1.5;
            [[bx, by], [bx + bw, by], [bx, by + bh], [bx + bw, by + bh]].forEach(function(pt) {
              ctx.fillRect(pt[0] - 3.5, pt[1] - 3.5, 7, 7);
              ctx.strokeRect(pt[0] - 3.5, pt[1] - 3.5, 7, 7);
            });
          }
          ctx.restore();
        });
      }

      if (!hideSelection && s.marquee) {
        var mx = Math.min(s.marquee.x1, s.marquee.x2);
        var my = Math.min(s.marquee.y1, s.marquee.y2);
        var mw = Math.abs(s.marquee.x2 - s.marquee.x1);
        var mh = Math.abs(s.marquee.y2 - s.marquee.y1);
        ctx.save();
        ctx.fillStyle = 'rgba(0, 0, 0, 0.06)';
        ctx.fillRect(mx, my, mw, mh);
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 3]);
        ctx.strokeRect(mx, my, mw, mh);
        ctx.restore();
      }
      ctx.restore();
    }

    function getCanvasFontSize(size) {
      return Math.max(14, Math.min(48, Math.round(12 + (size || 4) * 1.2)));
    }

    function getCanvasTextFont(fontSize) {
      return '600 ' + fontSize + 'px "Plus Jakarta Sans", "Noto Sans Devanagari", system-ui, sans-serif';
    }

    function measureCanvasText(ctx, text, fontSize) {
      var lines = (text || '').split('\n');
      var maxW = 0;
      if (ctx && ctx.measureText) {
        ctx.save();
        ctx.font = getCanvasTextFont(fontSize);
        lines.forEach(function(ln) {
          var w = ctx.measureText(ln).width;
          if (w > maxW) maxW = w;
        });
        ctx.restore();
      } else {
        lines.forEach(function(ln) {
          var w = ln.length * fontSize * 0.6;
          if (w > maxW) maxW = w;
        });
      }
      var lineH = Math.round(fontSize * 1.25);
      return {
        width: Math.max(12, Math.ceil(maxW)),
        height: Math.max(lineH, lines.length * lineH)
      };
    }

    function commitActiveTextEditor(id, discard) {
      var s = canvasState[id];
      if (!s || !s.activeTextEditor) return false;
      var editor = s.activeTextEditor;
      var editIdx = typeof s.editingIndex === 'number' ? s.editingIndex : -1;
      s.activeTextEditor = null;
      s.editingIndex = -1;
      var val = (editor.value || '').replace(/\r\n/g, '\n').replace(/\s+$/, '');
      if (editor.parentNode) editor.parentNode.removeChild(editor);

      if (discard) {
        redrawCanvas(id);
        return false;
      }

      if (val.trim().length > 0) {
        var fontSize = parseInt(editor.getAttribute('data-font-size'), 10) || getCanvasFontSize(s.size);
        var tx = parseFloat(editor.getAttribute('data-x')) || 10;
        var ty = parseFloat(editor.getAttribute('data-y')) || 10;
        var color = editor.getAttribute('data-color') || s.color;
        var dims = measureCanvasText(s.ctx, val, fontSize);
        var textObj = {
          type: 'text',
          color: color,
          fontSize: fontSize,
          x: tx,
          y: ty,
          text: val,
          width: dims.width,
          height: dims.height
        };
        if (editIdx >= 0 && s.items[editIdx]) {
          s.items[editIdx] = textObj;
        } else {
          s.items.push(textObj);
          s.strokes++;
          var info = document.getElementById('canvasStrokes-' + id);
          if (info) info.textContent = s.strokes + (s.strokes === 1 ? ' stroke' : ' strokes');
        }
        pushCanvasHistory(id);
        redrawCanvas(id);
        return true;
      } else if (editIdx >= 0 && s.items[editIdx]) {
        s.items.splice(editIdx, 1);
        s.strokes = Math.max(0, s.strokes - 1);
        var infoEl = document.getElementById('canvasStrokes-' + id);
        if (infoEl) infoEl.textContent = s.strokes + (s.strokes === 1 ? ' stroke' : ' strokes');
        pushCanvasHistory(id);
        redrawCanvas(id);
        return true;
      }
      redrawCanvas(id);
      return false;
    }

    function openCanvasTextEditor(id, x, y, existingItem, editIdx) {
      var s = canvasState[id];
      if (!s || !s.wrap) return;
      commitActiveTextEditor(id, false);
      var wrapW = s.wrap.offsetWidth || 800;
      var wrapH = s.canvasHeight || 240;
      var fontSize = (existingItem && existingItem.fontSize) || getCanvasFontSize(s.size);
      var textColor = (existingItem && existingItem.color) || s.color;
      var lineH = Math.round(fontSize * 1.25);
      var tx = existingItem ? existingItem.x : Math.max(6, Math.min(x, Math.max(6, wrapW - 120)));
      var ty = existingItem ? existingItem.y : Math.max(6, Math.min(y - Math.round(lineH / 2), Math.max(6, wrapH - lineH - 10)));

      if (typeof editIdx === 'number' && editIdx >= 0) {
        s.editingIndex = editIdx;
        s.selectedIndices = [];
        updateDeleteBtn(id);
        redrawCanvas(id);
      } else {
        s.editingIndex = -1;
      }

      var ta = document.createElement('textarea');
      ta.className = 'canvas-text-editor';
      ta.rows = 1;
      ta.placeholder = 'Type here...';
      ta.value = existingItem ? existingItem.text : '';
      ta.style.left = tx + 'px';
      ta.style.top = ty + 'px';
      ta.style.color = textColor;
      ta.style.fontSize = fontSize + 'px';
      ta.style.maxWidth = Math.max(100, wrapW - tx - 8) + 'px';
      ta.setAttribute('data-x', String(tx));
      ta.setAttribute('data-y', String(ty));
      ta.setAttribute('data-color', textColor);
      ta.setAttribute('data-font-size', String(fontSize));

      function autoFit() {
        ta.style.height = 'auto';
        ta.style.height = Math.max(lineH + 6, ta.scrollHeight || (lineH + 6)) + 'px';
        ta.style.width = 'auto';
        var desiredW = Math.max(100, Math.min(wrapW - tx - 8, (ta.scrollWidth || 100) + 14));
        ta.style.width = desiredW + 'px';
      }

      ta.addEventListener('input', autoFit);
      ta.addEventListener('keydown', function(ev) {
        if (ev.key === 'Enter' && !ev.shiftKey) {
          ev.preventDefault();
          commitActiveTextEditor(id, false);
        } else if (ev.key === 'Escape') {
          ev.preventDefault();
          commitActiveTextEditor(id, true);
        }
      });
      ta.addEventListener('blur', function() {
        if (s.activeTextEditor === ta) {
          commitActiveTextEditor(id, false);
        }
      });

      s.activeTextEditor = ta;
      s.wrap.appendChild(ta);
      setTimeout(function() {
        if (s.activeTextEditor === ta && ta.focus) {
          ta.focus();
          autoFit();
          if (existingItem && ta.select) ta.select();
        }
      }, 0);
    }

    function setCanvasHint(id, customMsg, tempMs) {
      var s = canvasState[id];
      var hintEl = document.getElementById('canvasHint-' + id);
      if (!hintEl) return;
      if (s && s.hintTimer) {
        clearTimeout(s.hintTimer);
        s.hintTimer = null;
      }
      var toolHints = {
        pen: 'Drag to draw smoothly · Adjust Pen size or pick a colour · Double-click text to edit · Ctrl+Z to undo',
        eraser: 'Drag over strokes to erase · Use Undo (Ctrl+Z) anytime · Switch colour to draw again',
        text: 'Click anywhere on canvas to type · Enter to place, Shift+Enter for new line · Double-click text to edit',
        select: 'Click or drag box to select · Drag to move or drag corners to resize · Del / Ctrl+C / Ctrl+V / Ctrl+D',
        line: 'Click and drag to draw a straight line · Use Select to move, resize, or copy',
        square: 'Click and drag to draw a square · Use Select to move, resize, or copy',
        circle: 'Click and drag to draw a circle · Use Select to move, resize, or copy',
        rect: 'Click and drag to draw a rectangle · Use Select to move, resize, or copy'
      };
      var defaultMsg = (s && toolHints[s.tool]) || toolHints.pen;
      hintEl.textContent = customMsg || defaultMsg;
      if (customMsg && tempMs && s) {
        s.hintTimer = setTimeout(function() {
          s.hintTimer = null;
          hintEl.textContent = (canvasState[id] && toolHints[canvasState[id].tool]) || toolHints.pen;
        }, tempMs);
      }
    }

    function updateCanvasCursor(id, mode) {
      var s = canvasState[id];
      if (!s || !s.canvas) return;
      if (s.tool === 'text') {
        s.canvas.style.cursor = 'url("data:image/svg+xml,%3Csvg%20xmlns=\'http://www.w3.org/2000/svg\'%20width=\'24\'%20height=\'24\'%20viewBox=\'0%200%2024%2024\'%3E%3Cpath%20d=\'M9%204h6M9%2020h6M12%204v16\'%20stroke=\'%23000000\'%20stroke-width=\'2\'%20stroke-linecap=\'round\'/%3E%3C/svg%3E") 12 12, text';
        return;
      }
      if (s.tool === 'eraser') {
        var r = Math.max(4, Math.min(13, Math.round((s.size * 3) / 2)));
        var svgSize = Math.max(24, r * 2 + 4);
        var halfSvg = Math.round(svgSize / 2);
        s.canvas.style.cursor = 'url("data:image/svg+xml,%3Csvg%20xmlns=\'http://www.w3.org/2000/svg\'%20width=\'' + svgSize + '\'%20height=\'' + svgSize + '\'%20viewBox=\'0%200%20' + svgSize + '%20' + svgSize + '\'%3E%3Ccircle%20cx=\'' + halfSvg + '\'%20cy=\'' + halfSvg + '\'%20r=\'' + r + '\'%20fill=\'%23ffffff\'%20fill-opacity=\'0.7\'%20stroke=\'%23000000\'%20stroke-width=\'1.8\'/%3E%3C/svg%3E") ' + halfSvg + ' ' + halfSvg + ', crosshair';
        return;
      }
      if (s.tool !== 'select') {
        s.canvas.style.cursor = '';
        return;
      }
      if (mode === 'nwse') {
        s.canvas.style.cursor = 'nwse-resize';
      } else if (mode === 'nesw') {
        s.canvas.style.cursor = 'nesw-resize';
      } else if (mode === 'move' || mode === true) {
        s.canvas.style.cursor = 'url("data:image/svg+xml,%3Csvg%20xmlns=\'http://www.w3.org/2000/svg\'%20width=\'24\'%20height=\'24\'%20viewBox=\'0%200%2024%2024\'%3E%3Cpath%20d=\'M12%202v20M2%2012h20M12%202l-3%203M12%202l3%203M12%2022l-3-3M12%2022l3-3M2%2012l3-3M2%2012l3%203M22%2012l-3-3M22%2012l-3%203\'%20stroke=\'%23000000\'%20stroke-width=\'1.8\'%20stroke-linecap=\'round\'%20stroke-linejoin=\'round\'%20fill=\'none\'/%3E%3C/svg%3E") 12 12, move';
      } else {
        s.canvas.style.cursor = 'url("data:image/svg+xml,%3Csvg%20xmlns=\'http://www.w3.org/2000/svg\'%20width=\'24\'%20height=\'24\'%20viewBox=\'0%200%2024%2024\'%3E%3Cpath%20d=\'M4%203l6.5%2017%202.5-6.2L19.2%2011%204%203z\'%20fill=\'%23000000\'%20stroke=\'%23ffffff\'%20stroke-width=\'1.2\'%20stroke-linejoin=\'round\'/%3E%3C/svg%3E") 4 3, default';
      }
    }

    function cloneCanvasItems(items) {
      return (items || []).map(function(item) {
        if (item.type === 'pen' || item.type === 'eraser') {
          return {
            type: item.type,
            color: item.color,
            size: item.size,
            points: (item.points || []).map(function(pt) { return { x: pt.x, y: pt.y }; })
          };
        }
        if (item.type === 'text') {
          return {
            type: 'text',
            color: item.color,
            fontSize: item.fontSize,
            x: item.x, y: item.y,
            text: item.text,
            width: item.width, height: item.height
          };
        }
        return {
          type: item.type,
          color: item.color,
          size: item.size,
          x1: item.x1, y1: item.y1,
          x2: item.x2, y2: item.y2
        };
      });
    }

    function updateUndoRedoBtns(id) {
      var s = canvasState[id];
      var undoBtn = document.getElementById('canvasUndo-' + id);
      var redoBtn = document.getElementById('canvasRedo-' + id);
      if (undoBtn && s) undoBtn.disabled = s.historyIndex <= 0;
      if (redoBtn && s) redoBtn.disabled = s.historyIndex >= s.history.length - 1;
    }

    function pushCanvasHistory(id) {
      var s = canvasState[id];
      if (!s) return;
      s.history = s.history.slice(0, s.historyIndex + 1);
      s.history.push({ items: cloneCanvasItems(s.items), strokes: s.strokes });
      if (s.history.length > 100) s.history.shift();
      s.historyIndex = s.history.length - 1;
      updateUndoRedoBtns(id);
      updateCopyPasteBtns(id);
      scheduleCanvasSave(id);
    }

    function restoreCanvasHistory(id, index) {
      var s = canvasState[id];
      if (!s || index < 0 || index >= s.history.length) return;
      commitActiveTextEditor(id, true);
      s.historyIndex = index;
      var snap = s.history[index];
      s.items = cloneCanvasItems(snap.items);
      s.strokes = snap.strokes;
      s.selectedIndices = [];
      s.drawing = false;
      s.snapshot = null;
      s.hasMoved = false;
      s.moveMoved = false;
      s.currentItem = null;
      s.dragMode = null;
      s.marquee = null;
      var info = document.getElementById('canvasStrokes-' + id);
      if (info) info.textContent = s.strokes + (s.strokes === 1 ? ' stroke' : ' strokes');
      updateDeleteBtn(id);
      updateUndoRedoBtns(id);
      updateCopyPasteBtns(id);
      updateCanvasCursor(id, false);
      redrawCanvas(id);
      scheduleCanvasSave(id);
    }

    function undoCanvas(id) {
      var s = canvasState[id];
      if (!s || s.historyIndex <= 0) return;
      restoreCanvasHistory(id, s.historyIndex - 1);
    }

    function redoCanvas(id) {
      var s = canvasState[id];
      if (!s || s.historyIndex >= s.history.length - 1) return;
      restoreCanvasHistory(id, s.historyIndex + 1);
    }

    function updateCopyPasteBtns(id) {
      var s = canvasState[id];
      var copyBtn = document.getElementById('canvasCopy-' + id);
      var pasteBtn = document.getElementById('canvasPaste-' + id);
      if (copyBtn && s) {
        var hasSelection = s.selectedIndices && s.selectedIndices.length > 0;
        var hasContent = s.items && s.items.some(function(it) { return it.type !== 'eraser'; });
        copyBtn.disabled = !(hasSelection || hasContent);
      }
      if (pasteBtn) {
        pasteBtn.disabled = !(canvasClipboard && canvasClipboard.length > 0);
      }
    }

    function updateAllPasteBtns() {
      ['1', '2', '3'].forEach(function(id) {
        var pasteBtn = document.getElementById('canvasPaste-' + id);
        if (pasteBtn) pasteBtn.disabled = !(canvasClipboard && canvasClipboard.length > 0);
      });
    }

    function copyCanvasSelection(id) {
      var s = canvasState[id];
      if (!s) return false;
      commitActiveTextEditor(id, false);
      var sourceItems = [];
      if (s.selectedIndices && s.selectedIndices.length > 0) {
        var sortedIdx = s.selectedIndices.slice().sort(function(a, b) { return a - b; });
        sortedIdx.forEach(function(idx) {
          if (s.items[idx] && s.items[idx].type !== 'eraser') {
            sourceItems.push(s.items[idx]);
          }
        });
      } else {
        sourceItems = (s.items || []).filter(function(it) { return it.type !== 'eraser'; });
      }
      if (sourceItems.length === 0) return false;
      canvasClipboard = cloneCanvasItems(sourceItems);
      canvasPasteCount = 0;
      updateAllPasteBtns();
      setCanvasHint(id, 'Copied ' + sourceItems.length + (sourceItems.length === 1 ? ' item' : ' items') + ' — click Paste or press Ctrl+V', 2600);
      return true;
    }

    function pasteCanvasClipboard(id) {
      var s = canvasState[id];
      if (!s || !canvasClipboard || canvasClipboard.length === 0) return false;
      commitActiveTextEditor(id, false);
      canvasPasteCount++;
      var offset = 16 * ((canvasPasteCount - 1) % 5 + 1);
      var pasted = cloneCanvasItems(canvasClipboard);
      var wrapW = (s.wrap && s.wrap.offsetWidth) || 800;
      var wrapH = s.canvasHeight || 240;

      // Compute combined bounds so pasted items stay visible inside the canvas
      var minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      pasted.forEach(function(item) {
        var b = getItemBounds(item);
        if (b.minX < minX) minX = b.minX;
        if (b.minY < minY) minY = b.minY;
        if (b.maxX > maxX) maxX = b.maxX;
        if (b.maxY > maxY) maxY = b.maxY;
      });
      var dx = offset;
      var dy = offset;
      if (isFinite(maxX) && maxX + dx > wrapW - 8) {
        dx = Math.max(-minX + 8, wrapW - maxX - 8);
      }
      if (isFinite(maxY) && maxY + dy > wrapH - 8) {
        dy = Math.max(-minY + 8, wrapH - maxY - 8);
      }

      var newIndices = [];
      pasted.forEach(function(item) {
        moveCanvasItem(item, dx, dy);
        newIndices.push(s.items.length);
        s.items.push(item);
      });

      s.strokes += pasted.length;
      var info = document.getElementById('canvasStrokes-' + id);
      if (info) info.textContent = s.strokes + (s.strokes === 1 ? ' stroke' : ' strokes');

      setCanvasTool(id, 'select');
      s.selectedIndices = newIndices;
      updateDeleteBtn(id);
      pushCanvasHistory(id);
      redrawCanvas(id);
      setCanvasHint(id, 'Pasted! Drag to move or drag corners to resize', 2600);
      return true;
    }

    function updateDeleteBtn(id) {
      var s = canvasState[id];
      var delBtn = document.getElementById('canvasDelete-' + id);
      if (delBtn && s) {
        delBtn.disabled = !(s.selectedIndices && s.selectedIndices.length > 0);
      }
    }

    function deleteCanvasSelection(id) {
      var s = canvasState[id];
      if (!s || !s.selectedIndices || s.selectedIndices.length === 0) return;
      var selSet = new Set(s.selectedIndices);
      var removed = 0;
      s.items = s.items.filter(function(item, idx) {
        if (selSet.has(idx)) {
          removed++;
          return false;
        }
        return true;
      });
      if (!s.items.some(function(it) { return it.type !== 'eraser'; })) {
        s.items = [];
      }
      s.selectedIndices = [];
      s.strokes = Math.max(0, s.strokes - removed);
      var info = document.getElementById('canvasStrokes-' + id);
      if (info) info.textContent = s.strokes + (s.strokes === 1 ? ' stroke' : ' strokes');
      updateDeleteBtn(id);
      updateCanvasCursor(id, false);
      pushCanvasHistory(id);
      redrawCanvas(id);
      setCanvasHint(id, 'Deleted — click Undo (Ctrl+Z) to restore', 2400);
    }

    function setCanvasTool(id, tool) {
      if (!canvasState[id]) return;
      if (tool !== 'text') commitActiveTextEditor(id, false);
      canvasState[id].tool = tool;
      Object.keys(toolIds).forEach(function(key) {
        var btn = document.getElementById(toolIds[key] + id);
        if (btn) btn.classList.toggle('active', tool === key);
      });
    }

    function setCanvasColor(id, color, el) {
      if (!canvasState[id]) return;
      var s = canvasState[id];
      s.color = color;
      if (s.activeTextEditor) {
        s.activeTextEditor.style.color = color;
        s.activeTextEditor.setAttribute('data-color', color);
      }
      if (s.tool === 'eraser') {
        setCanvasTool(id, 'pen');
      } else if (s.tool === 'select' && s.selectedIndices && s.selectedIndices.length > 0) {
        var changed = false;
        s.selectedIndices.forEach(function(idx) {
          if (s.items[idx] && s.items[idx].type !== 'eraser' && s.items[idx].color !== color) {
            s.items[idx].color = color;
            changed = true;
          }
        });
        if (changed) {
          pushCanvasHistory(id);
          redrawCanvas(id);
        }
      }
      var toolbar = document.getElementById('canvasToolbar-' + id);
      if (toolbar) {
        toolbar.querySelectorAll('.canvas-color-swatch').forEach(function(sw) { sw.classList.remove('active'); });
      }
      if (el) el.classList.add('active');
      var prev = document.getElementById('canvasSizePreview-' + id);
      if (prev) prev.style.background = color;
    }

    function setCanvasSize(id, val) {
      if (!canvasState[id]) return;
      var s = canvasState[id];
      s.size = parseInt(val, 10);
      if (s.activeTextEditor) {
        var fs = getCanvasFontSize(s.size);
        s.activeTextEditor.style.fontSize = fs + 'px';
        s.activeTextEditor.setAttribute('data-font-size', String(fs));
      }
      var prev = document.getElementById('canvasSizePreview-' + id);
      var px = Math.min(40, Math.max(4, parseInt(val, 10) * 2));
      if (prev) { prev.style.width = px + 'px'; prev.style.height = px + 'px'; }
      var valLabel = document.getElementById('canvasSizeVal-' + id);
      if (valLabel) valLabel.textContent = s.size + 'px';
      if (s.tool === 'eraser') updateCanvasCursor(id, false);
    }

    function updateCanvasHeightUI(id) {
      var s = canvasState[id];
      var h = (s && s.canvasHeight) || 240;
      var valEl = document.getElementById('canvasHeightVal-' + id);
      var shrinkBtn = document.getElementById('canvasShrink-' + id);
      var expandBtn = document.getElementById('canvasExpand-' + id);
      if (valEl) valEl.textContent = h + 'px';
      if (shrinkBtn) shrinkBtn.disabled = h <= 120;
      if (expandBtn) expandBtn.disabled = h >= 600;
    }

    function adjustCanvasHeight(id, delta) {
      var s = canvasState[id];
      if (!s) return;
      var next = Math.max(120, Math.min(600, (s.canvasHeight || 240) + delta));
      if (next === s.canvasHeight) return;
      s.canvasHeight = next;
      if (typeof s.resize === 'function') s.resize();
      updateCanvasHeightUI(id);
      redrawCanvas(id);
      scheduleCanvasSave(id);
    }

    function clearCanvas(id) {
      commitActiveTextEditor(id, true);
      var canvas = document.getElementById('drawCanvas-' + id);
      if (!canvas) return;
      var ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (canvasState[id]) {
        var s = canvasState[id];
        var hadContent = s.items.length > 0 || s.strokes > 0;
        s.strokes = 0;
        s.drawing = false;
        s.snapshot = null;
        s.hasMoved = false;
        s.moveMoved = false;
        s.items = [];
        s.currentItem = null;
        s.selectedIndices = [];
        s.dragMode = null;
        s.marquee = null;
        if (hadContent) {
          pushCanvasHistory(id);
          setCanvasHint(id, 'Canvas cleared — click Undo (Ctrl+Z) to restore', 2800);
        }
      }
      updateDeleteBtn(id);
      var info = document.getElementById('canvasStrokes-' + id);
      if (info) info.textContent = '0 strokes';
    }

    function downloadCanvas(id) {
      commitActiveTextEditor(id, false);
      var canvas = document.getElementById('drawCanvas-' + id);
      if (!canvas) return;
      var s = canvasState[id];
      var hadSelection = s && s.selectedIndices && s.selectedIndices.length > 0;
      if (hadSelection) redrawCanvas(id, true);
      var link = document.createElement('a');
      link.download = 'ayurlearn-practice-module' + id + '.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
      if (hadSelection) redrawCanvas(id, false);
      setCanvasHint(id, 'Saved canvas image!', 2200);
    }

    function getActiveCanvasIds() {
      return Object.keys(canvasState).filter(function(id) {
        var sec = document.getElementById('practiceCanvas-topic-' + id);
        var parent = sec && sec.closest('.view');
        return (!parent || parent.classList.contains('active')) && (!sec || sec.style.display !== 'none');
      });
    }

    document.addEventListener('keydown', function(e) {
      var tag = document.activeElement && document.activeElement.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      var mod = e.ctrlKey || e.metaKey;
      if (mod && (e.key === 'z' || e.key === 'Z' || e.key === 'y' || e.key === 'Y')) {
        var isRedo = (e.key === 'y' || e.key === 'Y') || e.shiftKey;
        var activeIds = getActiveCanvasIds();
        var handled = false;
        activeIds.forEach(function(id) {
          var s = canvasState[id];
          if (!s) return;
          if (isRedo && s.historyIndex < s.history.length - 1) {
            redoCanvas(id);
            handled = true;
          } else if (!isRedo && s.historyIndex > 0) {
            undoCanvas(id);
            handled = true;
          }
        });
        if (handled) e.preventDefault();
        return;
      }
      if (mod && (e.key === 'c' || e.key === 'C')) {
        var selText = window.getSelection && window.getSelection().toString();
        if (selText) return;
        var copiedAny = false;
        getActiveCanvasIds().forEach(function(id) {
          if (copyCanvasSelection(id)) copiedAny = true;
        });
        if (copiedAny) e.preventDefault();
        return;
      }
      if (mod && (e.key === 'v' || e.key === 'V')) {
        if (!canvasClipboard || canvasClipboard.length === 0) return;
        var pastedAny = false;
        getActiveCanvasIds().forEach(function(id) {
          if (pasteCanvasClipboard(id)) pastedAny = true;
        });
        if (pastedAny) e.preventDefault();
        return;
      }
      if (mod && (e.key === 'd' || e.key === 'D')) {
        var dupedAny = false;
        getActiveCanvasIds().forEach(function(id) {
          if (copyCanvasSelection(id) && pasteCanvasClipboard(id)) dupedAny = true;
        });
        if (dupedAny) e.preventDefault();
        return;
      }
      if (e.key === 'Escape') {
        getActiveCanvasIds().forEach(function(id) {
          var s = canvasState[id];
          if (!s) return;
          if (s.drawing) {
            s.drawing = false;
            s.snapshot = null;
            s.marquee = null;
            s.dragMode = null;
            redrawCanvas(id);
          } else if (s.selectedIndices && s.selectedIndices.length > 0) {
            s.selectedIndices = [];
            updateDeleteBtn(id);
            updateCopyPasteBtns(id);
            redrawCanvas(id);
          }
        });
        return;
      }
      if (e.key !== 'Delete' && e.key !== 'Backspace') return;
      var deletedAny = false;
      getActiveCanvasIds().forEach(function(id) {
        var s = canvasState[id];
        if (s && s.selectedIndices && s.selectedIndices.length > 0) {
          deleteCanvasSelection(id);
          deletedAny = true;
        }
      });
      if (deletedAny) e.preventDefault();
    });

    // Auto-init and sync canvases when their section becomes visible
    var _origHandleRoute = handleRoute;
    handleRoute = function() {
      _origHandleRoute.apply(this, arguments);
      ['1','2','3'].forEach(function(id) {
        var sec = document.getElementById('practiceCanvas-topic-' + id);
        if (sec) {
          var parent = sec.closest('.view');
          if (parent && parent.classList.contains('active') && sec.style.display !== 'none') {
            if (canvasState[id]) syncCanvasContext(id);
            setTimeout(function() {
              initCanvas(id);
              syncCanvasContext(id);
            }, 60);
          }
        }
      });
    };

    /* ==========================================================================
       DASHBOARD RENDERER
       ========================================================================== */
    function renderDashboard() {
      var grid = document.getElementById('modulesGrid');
      if (!grid) return;

      if (!TOPICS_DATA.length) {
        var emptyTitle = state.role === 'teacher'
          ? 'No Topics Assigned Yet'
          : 'No Topics Currently Being Taught';
        var emptyDesc = state.role === 'teacher'
          ? 'An Administrator must assign one or more curriculum modules to your faculty account before they appear here.'
          : 'Your faculty has not allocated a topic for student study yet. Please check back once your teacher begins a module.';
        grid.innerHTML =
          '<div class="card" style="grid-column:1 / -1; text-align:center; padding:32px 24px;">' +
          '  <h3 style="color:var(--maroon); margin-bottom:8px;">' + escapeHtml(emptyTitle) + '</h3>' +
          '  <p style="color:var(--ink-secondary); max-width:56ch; margin:0 auto;">' + escapeHtml(emptyDesc) + '</p>' +
          '</div>';
        updateOverallProgress();
        return;
      }

      var html = '';
      TOPICS_DATA.forEach(function (t) {
        var badgeClass = (t.id === 'topic-1') ? 'badge-maroon' : (t.id === 'topic-2' ? 'badge-saffron' : 'badge-teal');
        var sp = t.studyProgress || { completed_items: [], completed_count: 0, total_items: 1, study_pct: 0, is_completed: false };
        var compStatus = sp.is_completed
          ? 'Completed (' + sp.completed_count + '/' + sp.total_items + ' Topics)'
          : (sp.completed_count > 0 ? sp.study_pct + '% (' + sp.completed_count + '/' + sp.total_items + ' Topics)' : 'Not Started (0/' + sp.total_items + ' Topics)');

        var roleNotice = '';
        if (state.role === 'student' && Array.isArray(t.taughtBy) && t.taughtBy.length) {
          roleNotice = '<div style="font-size:0.78rem; color:#0f766e; font-weight:600; margin-top:8px;">👨‍🏫 Taught by: ' + escapeHtml(t.taughtBy.join(', ')) + '</div>';
        } else if (state.role === 'teacher') {
          roleNotice = t.allocatedToStudents
            ? '<div style="font-size:0.78rem; color:#0f766e; font-weight:600; margin-top:8px;">📢 Allocated to all students</div>'
            : '<div style="font-size:0.78rem; color:#a35d00; font-weight:600; margin-top:8px;">🔒 Assigned to you (not yet allocated to students)</div>';
        }

        var isClickable = (t.id === 'topic-1');
        html += '<div class="module-card mod-' + escapeHtml(t.id) + '"' + (isClickable ? ' onclick="navigate(\'' + escapeHtml(t.id) + '\')"' : ' aria-disabled="true" style="cursor:default;"') + '>';
        html += '  <div>';
        html += '    <div class="module-card-header">';
        html += '      <span class="module-code">' + escapeHtml(t.code.toUpperCase()) + '</span>';
        html += '    </div>';
        html += '    <div style="display:flex; align-items:center; gap:12px; margin:14px 0 8px;">';
        html += '      <span style="width:46px; height:46px; border-radius:12px; display:inline-flex; align-items:center; justify-content:center; font-size:1.7rem; background:rgba(200,159,88,0.16); border:1px solid var(--gold-border); flex:none;">' + escapeHtml(t.icon) + '</span>';
        html += '      <h3 class="module-title" style="margin:0;">' + escapeHtml(t.title) + '</h3>';
        html += '    </div>';
        html += isClickable ? roleNotice : '<p>🔒 Coming Soon</p><p>' + escapeHtml(t.subtitle) + '</p>';
        html += '  </div>';
        html += '</div>';
      });

      grid.innerHTML = html;
      updateOverallProgress();
    }

    function updateOverallProgress() {
      var totalItems = 0;
      var doneItems = 0;
      TOPICS_DATA.forEach(function (t) {
        if (t.locked) return;
        var sp = t.studyProgress || { completed_count: 0, total_items: 1 };
        totalItems += Number(sp.total_items || 1);
        doneItems += Number(sp.completed_count || 0);
      });
      var pct = totalItems > 0 ? Math.min(100, Math.round((doneItems / totalItems) * 100)) : 0;
      var pFill = document.getElementById('overallProgressBar');
      var pText = document.getElementById('overallProgressText');
      if (pFill) pFill.style.width = pct + '%';
      if (pText) pText.textContent = pct + '% Complete (' + doneItems + '/' + totalItems + ' Topics Studied)';
    }

    function isStudyItemCompleted(moduleId, itemKey) {
      var mod = TOPICS_DATA.find(function (t) { return t.id === moduleId; });
      if (!mod || !mod.studyProgress || !Array.isArray(mod.studyProgress.completed_items)) return false;
      return mod.studyProgress.completed_items.indexOf(itemKey) !== -1;
    }

    function markStudyTopic(moduleId, itemKey, itemLabel, completed, onDone) {
      if (!state.user) return;
      demoRequest('track-study', {
        method: 'POST',
        body: {
          module_id: moduleId,
          item_key: itemKey,
          item_label: itemLabel || itemKey,
          completed: completed !== false
        }
      }).then(function (res) {
        var mod = TOPICS_DATA.find(function (t) { return t.id === moduleId; });
        if (mod) {
          mod.studyProgress = {
            completed_items: res.completed_items || [],
            completed_count: Number(res.completed_count || 0),
            total_items: Number(res.total_items || 1),
            study_pct: Number(res.study_pct || 0),
            is_completed: !!res.is_completed
          };
        }
        savePersistedState();
        renderDashboard();
        if (typeof onDone === 'function') onDone(res);
      }).catch(function () {
        // Ignore silent tracking failures when viewing unauthorized/unloaded state
      });
    }


    /* ==========================================================================
       MODULE 2 RENDERER (ASTHI SANKHYA - FLOATING MIND MAP & IMAGE 5 DETAIL)
       ========================================================================== */
    function switchRoleTab(role) {
      if (state.demoMode && state.user && state.role !== role) {
        switchDemoRole(role, true);
        return;
      }
      var tabS = document.getElementById('tabRoleStudent');
      var tabT = document.getElementById('tabRoleTeacher');
      var tabA = document.getElementById('tabRoleAdmin');
      if (tabS) {
        tabS.classList.toggle('active', role === 'student');
        tabS.style.display = (role === 'admin' || role === 'teacher' || state.role === 'admin' || state.role === 'teacher') ? 'none' : '';
      }
      if (tabT) tabT.classList.toggle('active', role === 'teacher');
      if (tabA) tabA.classList.toggle('active', role === 'admin');

      var container = document.getElementById('roleTabContent');
      if (!container) return;
      container.textContent = '';

      if (role === 'student') {
        var wrap = document.createElement('div');
        var h3 = document.createElement('h3');
        h3.style.color = 'var(--maroon)';
        h3.style.marginBottom = '6px';
        h3.textContent = '🎓 Student Role & My Progress';
        wrap.appendChild(h3);

        var p = document.createElement('p');
        p.style.cssText = 'font-size:0.9rem; color:var(--ink-secondary); margin-bottom:14px;';
        p.textContent = 'Explore the student experience and locally simulated study progress.';
        wrap.appendChild(p);

        var tbl = document.createElement('table');
        tbl.className = 'ayur-table';
        tbl.innerHTML = '<thead><tr><th>Capability</th><th>Authorization Status</th><th>Enforcement</th></tr></thead><tbody>' +
          '<tr><td>Access the Garbha Sharira demo module</td><td><span class="badge badge-teal">Available</span></td><td>Static prototype content</td></tr>' +
          '<tr><td>Review study notes and use the practice canvas</td><td><span class="badge badge-teal">Available</span></td><td>Runs in this browser</td></tr>' +
          '<tr><td>Create or edit educational content</td><td><span class="badge badge-maroon">Not included</span></td><td>Client demo only</td></tr>' +
          '</tbody>';
        wrap.appendChild(tbl);

        var attemptsDiv = document.createElement('div');
        attemptsDiv.style.marginTop = '18px';
        attemptsDiv.textContent = 'Loading your recent quiz attempts...';
        wrap.appendChild(attemptsDiv);
        container.appendChild(wrap);

        demoRequest('progress').then(function (data) {
          attemptsDiv.textContent = '';
          var h4 = document.createElement('h4');
          h4.style.marginBottom = '8px';
          h4.textContent = 'Recent Assessment Attempts';
          attemptsDiv.appendChild(h4);
          var list = data.recent_attempts || [];
          if (!list.length) {
            var empty = document.createElement('p');
            empty.style.cssText = 'font-size:0.86rem; color:var(--ink-secondary);';
            empty.textContent = 'No completed quiz attempts recorded yet.';
            attemptsDiv.appendChild(empty);
            return;
          }
          var aTbl = document.createElement('table');
          aTbl.className = 'ayur-table';
          var thead = document.createElement('thead');
          thead.innerHTML = '<tr><th>Assessment</th><th>Score</th><th>Status</th><th>Date (UTC)</th></tr>';
          aTbl.appendChild(thead);
          var tbody = document.createElement('tbody');
          list.forEach(function (a) {
            var tr = document.createElement('tr');
            var td1 = document.createElement('td'); td1.textContent = a.title || a.quiz_key;
            var td2 = document.createElement('td'); td2.textContent = a.score + '/' + a.total + ' (' + a.percentage + '%)';
            var td3 = document.createElement('td');
            var bdg = document.createElement('span');
            bdg.className = 'badge ' + (Number(a.passed) === 1 ? 'badge-teal' : 'badge-maroon');
            bdg.textContent = Number(a.passed) === 1 ? 'Passed' : 'Review';
            td3.appendChild(bdg);
            var td4 = document.createElement('td'); td4.textContent = a.attempted_at || '';
            tr.appendChild(td1); tr.appendChild(td2); tr.appendChild(td3); tr.appendChild(td4);
            tbody.appendChild(tr);
          });
          aTbl.appendChild(tbody);
          attemptsDiv.appendChild(aTbl);
        }).catch(function (err) {
          attemptsDiv.textContent = err.message || 'Unable to load attempts.';
        });
      } else if (role === 'teacher') {
        if (!state.user || (state.role !== 'teacher' && state.role !== 'admin')) {
          var denied = document.createElement('div');
          denied.style.cssText = 'padding:16px; border:1px solid var(--maroon); border-radius:var(--radius-sm); background:rgba(110,21,21,0.06);';
          denied.textContent = 'Teacher and administrator tools are not included in this student prototype.';
          container.appendChild(denied);
          return;
        }
        var tWrap = document.createElement('div');
        var tH3 = document.createElement('h3');
        tH3.style.color = 'var(--maroon)';
        tH3.style.marginBottom = '6px';
        tH3.textContent = '👨‍🏫 Teacher Dashboard — Assigned Topics & Cohort Progress';
        tWrap.appendChild(tH3);

        var tSub = document.createElement('p');
        tSub.style.cssText = 'font-size:0.88rem; color:var(--ink-secondary); margin-bottom:14px;';
        tSub.textContent = 'You can access only the topics assigned to you by the Administrator. Toggle "Allocate to All Students" to display a topic on the Student Dashboard.';
        tWrap.appendChild(tSub);

        var assignedBox = document.createElement('div');
        assignedBox.style.cssText = 'margin-bottom:20px; padding:14px; border:1px solid var(--gold-border); border-radius:var(--radius-sm); background:rgba(255,255,255,0.85);';
        assignedBox.textContent = 'Loading your assigned topics...';
        tWrap.appendChild(assignedBox);

        var tBody = document.createElement('div');
        tBody.textContent = 'Live cohort analytics are not included in this static prototype.';
        tWrap.appendChild(tBody);
        container.appendChild(tWrap);

        demoRequest('admin/topic-assignments').then(function (taData) {
          assignedBox.textContent = '';
          var aTitle = document.createElement('h4');
          aTitle.style.cssText = 'margin-bottom:10px; color:var(--maroon);';
          aTitle.textContent = '📚 My Assigned Topics (Teach & Allocate to Students)';
          assignedBox.appendChild(aTitle);

          var list = taData.assignments || [];
          if (!list.length) {
            var noT = document.createElement('p');
            noT.style.cssText = 'font-size:0.88rem; color:var(--ink-secondary); margin:0;';
            noT.textContent = 'No topics are currently assigned to your account. Contact an Administrator to assign a topic.';
            assignedBox.appendChild(noT);
          } else {
            var aTbl = document.createElement('table');
            aTbl.className = 'ayur-table';
            aTbl.innerHTML = '<thead><tr><th>Topic</th><th>Student Visibility</th><th>Actions</th></tr></thead>';
            var aBody = document.createElement('tbody');
            list.forEach(function (item) {
              var tr = document.createElement('tr');
              var tdTopic = document.createElement('td');
              tdTopic.textContent = (item.module_code || '') + ' — ' + (item.module_title || item.module_id);
              var tdVis = document.createElement('td');
              var visBdg = document.createElement('span');
              var isAlloc = Number(item.allocated_to_students) === 1;
              visBdg.className = 'badge ' + (isAlloc ? 'badge-teal' : 'badge-saffron');
              visBdg.textContent = isAlloc ? 'Allocated to all students' : 'Teacher only (hidden from students)';
              tdVis.appendChild(visBdg);

              var tdAct = document.createElement('td');
              tdAct.style.cssText = 'display:flex; gap:8px; flex-wrap:wrap;';
              var toggleBtn = document.createElement('button');
              toggleBtn.className = 'btn ' + (isAlloc ? 'btn-secondary' : 'btn-primary');
              toggleBtn.style.cssText = 'font-size:0.8rem; padding:5px 10px;';
              toggleBtn.textContent = isAlloc ? 'Hide from Students' : 'Teach / Allocate to All Students';
              toggleBtn.onclick = function () {
                demoRequest('admin/topic-assignments', {
                  method: 'POST',
                  body: {
                    action: isAlloc ? 'unallocate_students' : 'allocate_students',
                    module_id: item.module_id
                  }
                }).then(function (res) {
                  showToast(res.message || 'Updated student visibility.');
                  return loadDemoData();
                }).then(function () {
                  renderDashboard();
                  switchRoleTab('teacher');
                }).catch(function (err) {
                  showToast(err.message || 'Unable to update topic allocation.');
                });
              };

              var openBtn = document.createElement('button');
              openBtn.className = 'btn btn-secondary';
              openBtn.style.cssText = 'font-size:0.8rem; padding:5px 10px;';
              openBtn.textContent = 'Open Topic →';
              openBtn.onclick = function () { navigate(item.module_id); };

              tdAct.appendChild(toggleBtn);
              tdAct.appendChild(openBtn);
              tr.appendChild(tdTopic);
              tr.appendChild(tdVis);
              tr.appendChild(tdAct);
              aBody.appendChild(tr);
            });
            aTbl.appendChild(aBody);
            assignedBox.appendChild(aTbl);
          }
        }).catch(function (err) {
          assignedBox.textContent = err.message || 'Unable to load assigned topics.';
        });

        demoRequest('admin/cohort-progress').then(function (data) {
          tBody.textContent = '';
          var sum = data.summary || {};
          var grid = document.createElement('div');
          grid.style.cssText = 'display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:14px; margin-bottom:18px;';

          var c1 = document.createElement('div');
          c1.style.cssText = 'background:rgba(255,255,255,0.8); border:1px solid var(--gold-border); border-radius:var(--radius-sm); padding:14px;';
          c1.innerHTML = '<b>Enrolled Students:</b> <span id="cohEnrolled"></span><br><b>Quiz Attempts:</b> <span id="cohAttempts"></span><br><b>Average Score:</b> <span id="cohAvg"></span>';
          grid.appendChild(c1);

          var c2 = document.createElement('div');
          c2.style.cssText = 'background:rgba(255,255,255,0.8); border:1px solid var(--gold-border); border-radius:var(--radius-sm); padding:14px;';
          var c2Title = document.createElement('b');
          c2Title.textContent = 'Module Completion:';
          c2.appendChild(c2Title);
          (data.modules || []).forEach(function (m) {
            var line = document.createElement('div');
            line.style.fontSize = '0.86rem';
            line.textContent = '• ' + m.title + ': ' + m.completion_pct + '% completed (Avg ' + m.avg_best_score + '%)';
            c2.appendChild(line);
          });
          grid.appendChild(c2);
          tBody.appendChild(grid);

          document.getElementById('cohEnrolled').textContent = String(sum.enrolled_students || 0) + ' Active';
          document.getElementById('cohAttempts').textContent = String(sum.total_attempts || 0);
          document.getElementById('cohAvg').textContent = String(sum.average_quiz_score || 0) + '%';

          var actionsRow = document.createElement('div');
          actionsRow.style.cssText = 'display:flex; gap:10px; flex-wrap:wrap; margin-bottom:16px;';
          var draftBtn = document.createElement('button');
          draftBtn.className = 'btn btn-secondary';
          draftBtn.textContent = '➕ Draft New Assessment Question';
          draftBtn.onclick = function () { openDraftQuestionModal(); };
          actionsRow.appendChild(draftBtn);
          tBody.appendChild(actionsRow);

          var students = data.students || [];
          renderTopicProgressTracker(tBody, data, false);
        }).catch(function (err) {
          tBody.textContent = err.message || 'Unable to load cohort progress.';
        });
      } else if (role === 'admin') {
        if (!state.user || state.role !== 'admin') {
          var aDenied = document.createElement('div');
          aDenied.style.cssText = 'padding:16px; border:1px solid var(--maroon); border-radius:var(--radius-sm); background:rgba(110,21,21,0.06);';
          aDenied.textContent = 'Administrator login required.';
          container.appendChild(aDenied);
          return;
        }
        renderAdminPanel(container);
      }
      updatePlayPauseButtons();
    }

    var activeAdminPanelView = 'menu';
    function openAdminSection(section) {
      activeAdminPanelView = section || 'menu';
      var container = document.getElementById('roleTabContent');
      if (container) {
        container.textContent = '';
        renderAdminPanel(container);
      }
    }

    function renderAdminPanel(container) {
      var aWrap = document.createElement('div');

      var topBar = document.createElement('div');
      topBar.style.cssText = 'display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:12px; margin-bottom:18px; padding-bottom:12px; border-bottom:1px solid var(--gold-border);';
      var topLeft = document.createElement('div');
      var aH3 = document.createElement('h3');
      aH3.style.cssText = 'color:var(--maroon); margin:0;';
      aH3.textContent = '🛡️ Administrator Panel';
      topLeft.appendChild(aH3);

      var topRight = document.createElement('div');
      topRight.style.cssText = 'display:flex; flex-wrap:wrap; align-items:center; gap:10px;';
      if (activeAdminPanelView !== 'menu') {
        var backBtn = document.createElement('button');
        backBtn.className = 'btn btn-secondary';
        backBtn.style.cssText = 'font-size:0.82rem; padding:6px 12px;';
        backBtn.textContent = '← Back to Admin Panel';
        backBtn.onclick = function () { openAdminSection('menu'); };
        topRight.appendChild(backBtn);
      }
      var sessPill = document.createElement('span');
      sessPill.id = 'adminSessionTimer';
      sessPill.className = 'badge badge-saffron';
      sessPill.style.cssText = 'font-size:0.82rem; padding:6px 12px;';
      sessPill.textContent = '⏱️ Session: 00:00:00';
      topRight.appendChild(sessPill);
      topBar.appendChild(topLeft);
      topBar.appendChild(topRight);
      aWrap.appendChild(topBar);
      container.appendChild(aWrap);
      startAdminSessionTimer();

      if (activeAdminPanelView === 'menu') {
        var iconGrid = document.createElement('div');
        iconGrid.style.cssText = 'display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:16px; margin-top:8px;';
        var tiles = [
          { id: 'users', icon: '👤➕', title: 'Add User', sub: 'Create & manage students or teachers' },
          { id: 'shlokas', icon: '📜✏️', title: 'Edit Shloka', sub: 'Edit Sanskrit verses, phonetics & meaning' },
          { id: 'assign', icon: '🎯📚', title: 'Assign Topics', sub: 'Assign & allocate topics to teachers' },
          { id: 'students', icon: '🎓⏱️', title: 'View Student Details', sub: 'Login duration & study progress of all students' },
          { id: 'teachers', icon: '👨‍🏫📊', title: 'View Teachers Details', sub: 'Topics assigned & taught by each teacher' }
        ];
        tiles.forEach(function (t) {
          var card = document.createElement('button');
          card.type = 'button';
          card.className = 'card';
          card.style.cssText = 'text-align:center; padding:24px 18px; cursor:pointer; background:rgba(255,254,250,0.96); border:1px solid var(--gold-border); border-radius:14px; transition:transform 0.15s ease, box-shadow 0.15s ease;';
          card.onmouseenter = function () { card.style.transform = 'translateY(-3px)'; card.style.boxShadow = '0 8px 20px rgba(110,21,21,0.12)'; };
          card.onmouseleave = function () { card.style.transform = ''; card.style.boxShadow = ''; };
          card.onclick = function () { openAdminSection(t.id); };

          var ic = document.createElement('div');
          ic.style.cssText = 'width:62px; height:62px; margin:0 auto 12px; border-radius:16px; display:flex; align-items:center; justify-content:center; font-size:1.8rem; background:rgba(200,159,88,0.16); border:1px solid var(--gold-border);';
          ic.textContent = t.icon;
          var ttl = document.createElement('div');
          ttl.style.cssText = 'font-family:"Cormorant Garamond",Georgia,serif; font-size:1.25rem; font-weight:700; color:var(--maroon); margin-bottom:4px;';
          ttl.textContent = t.title;
          var sub = document.createElement('div');
          sub.style.cssText = 'font-size:0.8rem; color:var(--ink-secondary);';
          sub.textContent = t.sub;

          card.appendChild(ic);
          card.appendChild(ttl);
          card.appendChild(sub);
          iconGrid.appendChild(card);
        });
        aWrap.appendChild(iconGrid);
        return;
      }

      var bodyBox = document.createElement('div');
      bodyBox.style.cssText = 'padding:16px; border:1px solid var(--gold-border); border-radius:var(--radius-sm); background:rgba(255,255,255,0.9);';
      bodyBox.textContent = 'Loading...';
      aWrap.appendChild(bodyBox);

      if (activeAdminPanelView === 'users') {
        demoRequest('admin/manage-users').then(function (uData) {
          bodyBox.textContent = '';
          var uHead = document.createElement('div');
          uHead.style.cssText = 'display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-bottom:14px;';
          var uTitle = document.createElement('h4');
          uTitle.style.cssText = 'margin:0; color:var(--maroon);';
          uTitle.textContent = '👤➕ Add & Manage Users (Students, Teachers, Admins)';
          var addBtn = document.createElement('button');
          addBtn.className = 'btn btn-primary';
          addBtn.textContent = '➕ Add New User';
          addBtn.onclick = function () { openCreateUserModal(); };
          uHead.appendChild(uTitle);
          uHead.appendChild(addBtn);
          bodyBox.appendChild(uHead);

          var userGrid = document.createElement('div');
          userGrid.style.cssText = 'display:grid; grid-template-columns:repeat(auto-fit, minmax(230px, 1fr)); gap:12px;';
          var buckets = { admin: [], teacher: [], student: [] };
          (uData.users || []).forEach(function (u) {
            if (buckets[u.role]) buckets[u.role].push(u);
          });
          [
            { key: 'admin', label: 'Admin', badge: 'badge-maroon' },
            { key: 'teacher', label: 'Teacher (Faculty)', badge: 'badge-saffron' },
            { key: 'student', label: 'Student', badge: 'badge-teal' }
          ].forEach(function (col) {
            var card = document.createElement('div');
            card.style.cssText = 'border:1px solid rgba(200,159,88,0.6); border-radius:8px; padding:12px; background:#fffdf7;';
            var hdr = document.createElement('div');
            hdr.style.cssText = 'display:flex; justify-content:space-between; align-items:center; padding-bottom:8px; margin-bottom:8px; border-bottom:1px solid rgba(200,159,88,0.4);';
            var hLbl = document.createElement('b'); hLbl.style.color = 'var(--maroon)'; hLbl.textContent = col.label;
            var hCnt = document.createElement('span'); hCnt.className = 'badge ' + col.badge; hCnt.textContent = String(buckets[col.key].length);
            hdr.appendChild(hLbl); hdr.appendChild(hCnt); card.appendChild(hdr);

            if (!buckets[col.key].length) {
              var emp = document.createElement('div');
              emp.style.cssText = 'font-size:0.82rem; color:var(--ink-secondary);';
              emp.textContent = 'No ' + col.key + ' accounts.';
              card.appendChild(emp);
            } else {
              buckets[col.key].forEach(function (u) {
                var row = document.createElement('div');
                row.style.cssText = 'display:flex; justify-content:space-between; align-items:center; gap:8px; padding:6px 0; border-bottom:1px dashed rgba(200,159,88,0.3);';
                var info = document.createElement('div'); info.style.minWidth = '0';
                var nm = document.createElement('div'); nm.style.cssText = 'font-size:0.85rem; font-weight:600; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;'; nm.textContent = u.full_name;
                var em = document.createElement('div'); em.style.cssText = 'font-size:0.76rem; color:var(--ink-secondary); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;'; em.textContent = u.email;
                info.appendChild(nm); info.appendChild(em);
                var delBtn = document.createElement('button');
                delBtn.className = 'btn btn-secondary';
                delBtn.style.cssText = 'font-size:0.74rem; padding:3px 8px; flex:none;';
                if (Number(u.id) === Number(state.user.id)) {
                  delBtn.disabled = true; delBtn.textContent = 'You';
                } else {
                  delBtn.textContent = 'Delete';
                  delBtn.onclick = function () {
                    if (!confirm('Delete user ' + u.full_name + '?')) return;
                    demoRequest('admin/manage-users', { method: 'POST', body: { action: 'delete', id: Number(u.id) } })
                      .then(function (res) { showToast(res.message || 'User deleted.'); openAdminSection('users'); })
                      .catch(function (err) { showToast(err.message || 'Unable to delete user.'); });
                  };
                }
                row.appendChild(info); row.appendChild(delBtn); card.appendChild(row);
              });
            }
            userGrid.appendChild(card);
          });
          bodyBox.appendChild(userGrid);
        }).catch(function (err) { bodyBox.textContent = err.message || 'Unable to load users.'; });
      } else if (activeAdminPanelView === 'shlokas') {
        demoRequest('admin/manage-shlokas').then(function (sData) {
          bodyBox.textContent = '';
          var sTitle = document.createElement('h4');
          sTitle.style.cssText = 'margin:0 0 12px; color:var(--maroon);';
          sTitle.textContent = '📜✏️ Edit Shlokas';
          bodyBox.appendChild(sTitle);

          var list = sData.shlokas || [];
          if (!list.length) {
            bodyBox.appendChild(document.createTextNode('No shlokas found.'));
            return;
          }
          var tbl = document.createElement('table');
          tbl.className = 'ayur-table';
          tbl.innerHTML = '<thead><tr><th>Module</th><th>Reference</th><th>Topic</th><th>Sanskrit Text</th><th>Action</th></tr></thead>';
          var tb = document.createElement('tbody');
          list.forEach(function (sh) {
            var tr = document.createElement('tr');
            var td1 = document.createElement('td'); td1.textContent = sh.module_code + ' — ' + sh.module_title;
            var td2 = document.createElement('td'); td2.textContent = sh.ref;
            var td3 = document.createElement('td'); td3.textContent = sh.topic;
            var td4 = document.createElement('td'); td4.className = 'sa'; td4.textContent = (sh.lines || []).join(' ');
            var td5 = document.createElement('td');
            var edBtn = document.createElement('button');
            edBtn.className = 'btn btn-primary';
            edBtn.style.cssText = 'font-size:0.78rem; padding:4px 10px;';
            edBtn.textContent = '✏️ Edit';
            edBtn.onclick = function () { openEditShlokaModal(sh); };
            td5.appendChild(edBtn);
            tr.appendChild(td1); tr.appendChild(td2); tr.appendChild(td3); tr.appendChild(td4); tr.appendChild(td5);
            tb.appendChild(tr);
          });
          tbl.appendChild(tb);
          bodyBox.appendChild(tbl);
        }).catch(function (err) { bodyBox.textContent = err.message || 'Unable to load shlokas.'; });
      } else if (activeAdminPanelView === 'assign') {
        demoRequest('admin/topic-assignments').then(function (taData) {
          bodyBox.textContent = '';
          var aTitle = document.createElement('h4');
          aTitle.style.cssText = 'margin:0 0 10px; color:var(--maroon);';
          aTitle.textContent = '🎯📚 Assign & Deallocate Topics to Teachers';
          bodyBox.appendChild(aTitle);

          var formRow = document.createElement('div');
          formRow.style.cssText = 'display:flex; flex-wrap:wrap; gap:10px; align-items:end; margin-bottom:14px;';
          var tCol = document.createElement('div'); tCol.style.cssText = 'flex:1; min-width:190px;';
          var tLbl = document.createElement('label'); tLbl.style.cssText = 'display:block; font-size:0.78rem; font-weight:700; margin-bottom:4px;'; tLbl.textContent = 'Teacher';
          var tSel = document.createElement('select'); tSel.style.cssText = 'width:100%; padding:8px; border:1px solid var(--gold-border); border-radius:6px; background:#fff;';
          (taData.teachers || []).forEach(function (t) {
            var opt = document.createElement('option'); opt.value = String(t.id); opt.textContent = t.full_name + ' (' + t.email + ')'; tSel.appendChild(opt);
          });
          tCol.appendChild(tLbl); tCol.appendChild(tSel);

          var mCol = document.createElement('div'); mCol.style.cssText = 'flex:1; min-width:190px;';
          var mLbl = document.createElement('label'); mLbl.style.cssText = 'display:block; font-size:0.78rem; font-weight:700; margin-bottom:4px;'; mLbl.textContent = 'Topic / Module';
          var mSel = document.createElement('select'); mSel.style.cssText = 'width:100%; padding:8px; border:1px solid var(--gold-border); border-radius:6px; background:#fff;';
          (taData.modules || []).forEach(function (m) {
            var opt = document.createElement('option'); opt.value = m.id; opt.textContent = m.code + ': ' + m.title; mSel.appendChild(opt);
          });
          mCol.appendChild(mLbl); mCol.appendChild(mSel);

          var chkWrap = document.createElement('label'); chkWrap.style.cssText = 'display:inline-flex; align-items:center; gap:6px; font-size:0.84rem; padding:8px 4px; cursor:pointer;';
          var chk = document.createElement('input'); chk.type = 'checkbox'; chk.checked = true;
          chkWrap.appendChild(chk); chkWrap.appendChild(document.createTextNode('Allocate to all students'));

          var btnAssign = document.createElement('button');
          btnAssign.className = 'btn btn-primary'; btnAssign.style.cssText = 'font-size:0.84rem; padding:8px 14px;'; btnAssign.textContent = 'Assign Topic';
          btnAssign.onclick = function () {
            if (!tSel.value || !mSel.value) return;
            demoRequest('admin/topic-assignments', {
              method: 'POST',
              body: { action: 'assign', teacher_id: Number(tSel.value), module_id: mSel.value, allocated_to_students: chk.checked }
            }).then(function (res) { showToast(res.message || 'Topic assigned.'); openAdminSection('assign'); })
              .catch(function (err) { showToast(err.message || 'Unable to assign topic.'); });
          };

          var btnDeassign = document.createElement('button');
          btnDeassign.className = 'btn btn-secondary'; btnDeassign.style.cssText = 'font-size:0.84rem; padding:8px 14px;'; btnDeassign.textContent = 'Deallocate';
          btnDeassign.onclick = function () {
            if (!tSel.value || !mSel.value) return;
            demoRequest('admin/topic-assignments', {
              method: 'POST',
              body: { action: 'deallocate', teacher_id: Number(tSel.value), module_id: mSel.value }
            }).then(function (res) { showToast(res.message || 'Topic deallocated.'); openAdminSection('assign'); })
              .catch(function (err) { showToast(err.message || 'Unable to deallocate topic.'); });
          };

          formRow.appendChild(tCol); formRow.appendChild(mCol); formRow.appendChild(chkWrap); formRow.appendChild(btnAssign); formRow.appendChild(btnDeassign);
          bodyBox.appendChild(formRow);

          var assignments = taData.assignments || [];
          if (assignments.length) {
            var curTbl = document.createElement('table');
            curTbl.className = 'ayur-table';
            curTbl.style.marginBottom = '18px';
            curTbl.innerHTML = '<thead><tr><th>Teacher</th><th>Assigned Topic</th><th>Student Access</th><th>Actions</th></tr></thead>';
            var curBody = document.createElement('tbody');
            assignments.forEach(function (a) {
              var tr = document.createElement('tr');
              var td1 = document.createElement('td'); td1.textContent = a.teacher_name;
              var td2 = document.createElement('td'); td2.textContent = a.module_code + ' — ' + a.module_title;
              var td3 = document.createElement('td');
              var isAlloc = Number(a.allocated_to_students) === 1;
              var bdg = document.createElement('span'); bdg.className = 'badge ' + (isAlloc ? 'badge-teal' : 'badge-saffron'); bdg.textContent = isAlloc ? 'Allocated to all students' : 'Teacher only';
              td3.appendChild(bdg);
              var td4 = document.createElement('td'); td4.style.cssText = 'display:flex; gap:6px; flex-wrap:wrap;';
              var tog = document.createElement('button'); tog.className = 'btn btn-secondary'; tog.style.cssText = 'font-size:0.76rem; padding:4px 9px;';
              tog.textContent = isAlloc ? 'Hide from Students' : 'Allocate to Students';
              tog.onclick = function () {
                demoRequest('admin/topic-assignments', {
                  method: 'POST',
                  body: { action: isAlloc ? 'unallocate_students' : 'allocate_students', teacher_id: Number(a.teacher_id), module_id: a.module_id }
                }).then(function (res) { showToast(res.message || 'Updated.'); openAdminSection('assign'); })
                  .catch(function (err) { showToast(err.message || 'Update failed.'); });
              };
              var deBtn = document.createElement('button'); deBtn.className = 'btn btn-secondary'; deBtn.style.cssText = 'font-size:0.76rem; padding:4px 9px; color:#991b1b;';
              deBtn.textContent = 'Deallocate';
              deBtn.onclick = function () {
                demoRequest('admin/topic-assignments', {
                  method: 'POST',
                  body: { action: 'deallocate', teacher_id: Number(a.teacher_id), module_id: a.module_id }
                }).then(function (res) { showToast(res.message || 'Deallocated.'); openAdminSection('assign'); })
                  .catch(function (err) { showToast(err.message || 'Deallocate failed.'); });
              };
              td4.appendChild(tog); td4.appendChild(deBtn);
              tr.appendChild(td1); tr.appendChild(td2); tr.appendChild(td3); tr.appendChild(td4);
              curBody.appendChild(tr);
            });
            curTbl.appendChild(curBody);
            bodyBox.appendChild(curTbl);
          }

          var logs = taData.action_logs || [];
          if (logs.length) {
            var lTitle = document.createElement('h4'); lTitle.style.cssText = 'margin:0 0 8px; color:var(--maroon);'; lTitle.textContent = '📋 Allocation Log';
            bodyBox.appendChild(lTitle);
            var alTbl = document.createElement('table'); alTbl.className = 'ayur-table';
            alTbl.innerHTML = '<thead><tr><th>Date</th><th>Teacher</th><th>Topic</th><th>Action</th></tr></thead>';
            var alBody = document.createElement('tbody');
            logs.forEach(function (l) {
              var tr = document.createElement('tr');
              var tdD = document.createElement('td'); tdD.textContent = l.date || '';
              var tdT = document.createElement('td'); tdT.textContent = l.teacher_name || '-';
              var tdM = document.createElement('td'); tdM.textContent = l.topic_label || '-';
              var tdA = document.createElement('td'); tdA.textContent = l.action_label || l.action || '-';
              tr.appendChild(tdD); tr.appendChild(tdT); tr.appendChild(tdM); tr.appendChild(tdA);
              alBody.appendChild(tr);
            });
            alTbl.appendChild(alBody);
            bodyBox.appendChild(alTbl);
          }
        }).catch(function (err) { bodyBox.textContent = err.message || 'Unable to load topic assignments.'; });
      } else if (activeAdminPanelView === 'students') {
        demoRequest('admin/cohort-progress').then(function (pData) {
          bodyBox.textContent = '';
          var sHead = document.createElement('h4');
          sHead.style.cssText = 'margin:0 0 10px; color:var(--maroon);';
          sHead.textContent = '🎓⏱️ Student Details — Login Duration & Study Progress';
          bodyBox.appendChild(sHead);

          var sdList = pData.student_details || [];
          if (!sdList.length) {
            bodyBox.appendChild(document.createTextNode('No active students found.'));
          } else {
            var sdTbl = document.createElement('table');
            sdTbl.className = 'ayur-table';
            sdTbl.style.marginBottom = '20px';
            sdTbl.innerHTML = '<thead><tr><th>Student</th><th>Last Login (UTC)</th><th>Logged-In Duration</th><th>Topics Studied</th><th>Overall Progress</th><th>Last Activity</th></tr></thead>';
            var sdBody = document.createElement('tbody');
            sdList.forEach(function (st) {
              var tr = document.createElement('tr');
              var tdN = document.createElement('td'); tdN.textContent = st.full_name + ' (' + st.email + ')';
              var tdL = document.createElement('td'); tdL.textContent = st.last_login_at || 'Never';
              var tdD = document.createElement('td');
              var dBdg = document.createElement('span'); dBdg.className = 'badge badge-saffron'; dBdg.textContent = st.logged_in_duration || '-';
              tdD.appendChild(dBdg);
              var tdT = document.createElement('td'); tdT.textContent = String(st.done_items || 0) + '/' + String(st.total_items || 17);
              var tdP = document.createElement('td');
              var pBdg = document.createElement('span'); pBdg.className = 'badge badge-teal'; pBdg.textContent = String(st.overall_study_pct || 0) + '%';
              tdP.appendChild(pBdg);
              var tdA = document.createElement('td'); tdA.textContent = st.last_activity_at || '-';
              tr.appendChild(tdN); tr.appendChild(tdL); tr.appendChild(tdD); tr.appendChild(tdT); tr.appendChild(tdP); tr.appendChild(tdA);
              sdBody.appendChild(tr);
            });
            sdTbl.appendChild(sdBody);
            bodyBox.appendChild(sdTbl);
          }

          renderTopicProgressTracker(bodyBox, pData, true);
        }).catch(function (err) { bodyBox.textContent = err.message || 'Unable to load student details.'; });
      } else if (activeAdminPanelView === 'teachers') {
        demoRequest('admin/cohort-progress').then(function (pData) {
          bodyBox.textContent = '';
          var tHead = document.createElement('h4');
          tHead.style.cssText = 'margin:0 0 10px; color:var(--maroon);';
          tHead.textContent = '👨‍🏫📊 Teachers Details — Topics Assigned & Taught';
          bodyBox.appendChild(tHead);

          var tdList = pData.teacher_details || [];
          if (!tdList.length) {
            bodyBox.appendChild(document.createTextNode('No teachers found.'));
          } else {
            var tTbl = document.createElement('table');
            tTbl.className = 'ayur-table';
            tTbl.style.marginBottom = '20px';
            tTbl.innerHTML = '<thead><tr><th>Teacher</th><th>Topics Assigned</th><th>Topics Taught (To Students)</th><th>Topics List</th><th>Avg Student Progress</th><th>Last Login</th></tr></thead>';
            var tBody = document.createElement('tbody');
            tdList.forEach(function (tc) {
              var tr = document.createElement('tr');
              var tdN = document.createElement('td'); tdN.textContent = tc.full_name + ' (' + tc.email + ')';
              var tdAs = document.createElement('td'); tdAs.textContent = String(tc.assigned_topics_count || 0);
              var tdTa = document.createElement('td');
              var bdg = document.createElement('span'); bdg.className = 'badge badge-teal'; bdg.textContent = String(tc.teaching_topics_count || 0) + ' Taught';
              tdTa.appendChild(bdg);
              var tdLi = document.createElement('td'); tdLi.textContent = (tc.topics_summary && tc.topics_summary.length) ? tc.topics_summary.join(' | ') : 'None assigned';
              var tdAv = document.createElement('td'); tdAv.textContent = String(tc.avg_student_study_pct || 0) + '%';
              var tdLg = document.createElement('td'); tdLg.textContent = tc.last_login_at || 'Never';
              tr.appendChild(tdN); tr.appendChild(tdAs); tr.appendChild(tdTa); tr.appendChild(tdLi); tr.appendChild(tdAv); tr.appendChild(tdLg);
              tBody.appendChild(tr);
            });
            tTbl.appendChild(tBody);
            bodyBox.appendChild(tTbl);
          }

          renderTopicProgressTracker(bodyBox, pData, true);
        }).catch(function (err) { bodyBox.textContent = err.message || 'Unable to load teacher details.'; });
      }
    }

    function openEditShlokaModal(sh) {
      var m = document.getElementById('appModal');
      var t = document.getElementById('modalTitle');
      var b = document.getElementById('modalBody');
      if (!m || !t || !b) return;
      t.textContent = 'Edit Shloka — ' + (sh.module_code || '');
      b.textContent = '';

      var form = document.createElement('form');
      form.innerHTML =
        '<div style="margin-bottom:8px;"><label style="font-weight:700;font-size:0.82rem;">Topic *</label>' +
        '<input id="esTopic" required style="width:100%;padding:7px;border:1px solid var(--gold-border);border-radius:6px;"></div>' +
        '<div style="margin-bottom:8px;"><label style="font-weight:700;font-size:0.82rem;">Reference *</label>' +
        '<input id="esRef" required style="width:100%;padding:7px;border:1px solid var(--gold-border);border-radius:6px;"></div>' +
        '<div style="margin-bottom:8px;"><label style="font-weight:700;font-size:0.82rem;">Acharya</label>' +
        '<input id="esAcharya" style="width:100%;padding:7px;border:1px solid var(--gold-border);border-radius:6px;"></div>' +
        '<div style="margin-bottom:8px;"><label style="font-weight:700;font-size:0.82rem;">Sanskrit Shloka Lines (one per line) *</label>' +
        '<textarea id="esLines" required rows="3" style="width:100%;padding:7px;border:1px solid var(--gold-border);border-radius:6px;"></textarea></div>' +
        '<div style="margin-bottom:8px;"><label style="font-weight:700;font-size:0.82rem;">Phonetic Lines (one per line)</label>' +
        '<textarea id="esPhonetic" rows="2" style="width:100%;padding:7px;border:1px solid var(--gold-border);border-radius:6px;"></textarea></div>' +
        '<div style="margin-bottom:8px;"><label style="font-weight:700;font-size:0.82rem;">English Meaning</label>' +
        '<textarea id="esMeaning" rows="3" style="width:100%;padding:7px;border:1px solid var(--gold-border);border-radius:6px;"></textarea></div>' +
        '<div style="margin-bottom:12px;"><label style="font-weight:700;font-size:0.82rem;">Recall Cue</label>' +
        '<input id="esCue" style="width:100%;padding:7px;border:1px solid var(--gold-border);border-radius:6px;"></div>' +
        '<button type="submit" class="btn btn-primary" style="width:100%;">Save Shloka Changes</button>';

      b.appendChild(form);
      document.getElementById('esTopic').value = sh.topic || '';
      document.getElementById('esRef').value = sh.ref || '';
      document.getElementById('esAcharya').value = sh.acharya || '';
      document.getElementById('esLines').value = (sh.lines || []).join('\n');
      document.getElementById('esPhonetic').value = (sh.phonetic_lines || []).join('\n');
      document.getElementById('esMeaning').value = sh.connected_meaning || '';
      document.getElementById('esCue').value = sh.recall_cue || '';

      form.onsubmit = function (ev) {
        ev.preventDefault();
        demoRequest('admin/manage-shlokas', {
          method: 'POST',
          body: {
            id: Number(sh.id),
            topic: document.getElementById('esTopic').value.trim(),
            ref: document.getElementById('esRef').value.trim(),
            acharya: document.getElementById('esAcharya').value.trim(),
            lines: document.getElementById('esLines').value,
            phonetic_lines: document.getElementById('esPhonetic').value,
            connected_meaning: document.getElementById('esMeaning').value.trim(),
            recall_cue: document.getElementById('esCue').value.trim()
          }
        }).then(function (res) {
          closeModal();
          showToast(res.message || 'Shloka updated.');
          loadDemoData();
          openAdminSection('shlokas');
        }).catch(function (err) {
          showToast(err.message || 'Unable to save shloka.');
        });
      };
      m.classList.add('active');
    }

    function renderTopicProgressTracker(containerEl, data, isAdminView) {
      if (!containerEl) return;

      var tpTitle = document.createElement('h4');
      tpTitle.style.cssText = 'margin:0 0 8px; color:var(--maroon);';
      tpTitle.textContent = isAdminView
        ? '📊 Faculty Teaching Progress (Assigned Topics)'
        : '📊 My Teaching Progress (Assigned Topics)';
      containerEl.appendChild(tpTitle);

      var teachingList = data.teaching_progress || [];
      if (!teachingList.length) {
        var noTp = document.createElement('p');
        noTp.style.cssText = 'font-size:0.84rem; color:var(--ink-secondary); margin:0 0 16px;';
        noTp.textContent = 'No active teacher-topic assignments found yet.';
        containerEl.appendChild(noTp);
      } else {
        var tpTbl = document.createElement('table');
        tpTbl.className = 'ayur-table';
        tpTbl.style.marginBottom = '18px';
        tpTbl.innerHTML = '<thead><tr>' +
          (isAdminView ? '<th>Faculty / Teacher</th>' : '') +
          '<th>Topic</th><th>Teaching Status</th><th>Started</th><th>Completed</th><th>Avg Study %</th><th>Notes Saved</th></tr></thead>';
        var tpBody = document.createElement('tbody');
        teachingList.forEach(function (tp) {
          var tr = document.createElement('tr');
          if (isAdminView) {
            var tdTeach = document.createElement('td');
            tdTeach.textContent = tp.teacher_name || '-';
            tr.appendChild(tdTeach);
          }
          var tdMod = document.createElement('td');
          tdMod.textContent = (tp.module_code || '') + ' — ' + (tp.module_title || tp.module_id);
          var tdStatus = document.createElement('td');
          var stBdg = document.createElement('span');
          stBdg.className = 'badge ' + (tp.allocated_to_students ? 'badge-teal' : 'badge-saffron');
          stBdg.textContent = tp.allocated_to_students ? 'Teaching (Allocated)' : 'Assigned Only';
          tdStatus.appendChild(stBdg);

          var tdStarted = document.createElement('td');
          tdStarted.textContent = String(tp.students_started || 0) + '/' + String(tp.total_students || 0);
          var tdComp = document.createElement('td');
          tdComp.textContent = String(tp.students_completed || 0) + '/' + String(tp.total_students || 0) + ' (' + String(tp.completion_pct || 0) + '%)';
          var tdAvg = document.createElement('td');
          tdAvg.textContent = String(tp.avg_study_pct || 0) + '%';
          var tdNotes = document.createElement('td');
          tdNotes.textContent = String(tp.notes_saved || 0);

          tr.appendChild(tdMod);
          tr.appendChild(tdStatus);
          tr.appendChild(tdStarted);
          tr.appendChild(tdComp);
          tr.appendChild(tdAvg);
          tr.appendChild(tdNotes);
          tpBody.appendChild(tr);
        });
        tpTbl.appendChild(tpBody);
        containerEl.appendChild(tpTbl);
      }

      var stHead = document.createElement('div');
      stHead.style.cssText = 'display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin:6px 0 10px;';
      var stTitle = document.createElement('h4');
      stTitle.style.cssText = 'margin:0; color:var(--maroon);';
      stTitle.textContent = '🎓 Student Study Progress by Topic';

      var filtersWrap = document.createElement('div');
      filtersWrap.style.cssText = 'display:flex; gap:8px; flex-wrap:wrap;';

      var modFilter = document.createElement('select');
      modFilter.style.cssText = 'padding:5px 10px; border:1px solid var(--gold-border); border-radius:6px; background:#fff; font-size:0.82rem;';
      var optAllM = document.createElement('option');
      optAllM.value = '';
      optAllM.textContent = 'All Topics';
      modFilter.appendChild(optAllM);

      var stpRows = data.student_topic_progress || [];
      var seenMods = {};
      stpRows.forEach(function (r) {
        if (!seenMods[r.module_id]) {
          seenMods[r.module_id] = true;
          var om = document.createElement('option');
          om.value = r.module_id;
          om.textContent = (r.module_code || '') + ': ' + (r.module_title || r.module_id);
          modFilter.appendChild(om);
        }
      });

      var statusFilter = document.createElement('select');
      statusFilter.style.cssText = 'padding:5px 10px; border:1px solid var(--gold-border); border-radius:6px; background:#fff; font-size:0.82rem;';
      ['', 'Completed', 'In Progress', 'Not Started'].forEach(function (sv) {
        var os = document.createElement('option');
        os.value = sv;
        os.textContent = sv ? sv : 'All Statuses';
        statusFilter.appendChild(os);
      });

      filtersWrap.appendChild(modFilter);
      filtersWrap.appendChild(statusFilter);
      stHead.appendChild(stTitle);
      stHead.appendChild(filtersWrap);
      containerEl.appendChild(stHead);

      var stTblWrap = document.createElement('div');
      containerEl.appendChild(stTblWrap);

      function drawStudentTopicTable() {
        stTblWrap.textContent = '';
        var mVal = modFilter.value;
        var sVal = statusFilter.value;
        var filtered = stpRows.filter(function (r) {
          if (mVal && r.module_id !== mVal) return false;
          if (sVal && r.status !== sVal) return false;
          return true;
        });

        if (!filtered.length) {
          var emp = document.createElement('p');
          emp.style.cssText = 'font-size:0.84rem; color:var(--ink-secondary); margin:0;';
          emp.textContent = 'No student topic progress records match the selected filter.';
          stTblWrap.appendChild(emp);
          return;
        }

        var tbl = document.createElement('table');
        tbl.className = 'ayur-table';
        tbl.innerHTML = '<thead><tr><th>Student</th><th>Topic</th><th>Taught By</th><th>Status</th><th>Topics Studied</th><th>Progress %</th><th>Notes</th><th>Last Activity</th></tr></thead>';
        var tb = document.createElement('tbody');
        filtered.forEach(function (r) {
          var tr = document.createElement('tr');
          var tdStu = document.createElement('td');
          tdStu.textContent = r.student_name + ' (' + r.student_email + ')';
          var tdTop = document.createElement('td');
          tdTop.textContent = (r.module_code || '') + ' — ' + (r.module_title || r.module_id);
          var tdBy = document.createElement('td');
          tdBy.textContent = (r.taught_by && r.taught_by.length) ? r.taught_by.join(', ') : 'Not allocated';
          var tdSt = document.createElement('td');
          var sb = document.createElement('span');
          sb.className = 'badge ' + (r.status === 'Completed' ? 'badge-teal' : (r.status === 'In Progress' ? 'badge-saffron' : 'badge-maroon'));
          sb.textContent = r.status;
          tdSt.appendChild(sb);
          var tdStudied = document.createElement('td');
          tdStudied.textContent = String(r.study_done_items || 0) + '/' + String(r.study_total_items || 1);
          var tdPct = document.createElement('td');
          tdPct.textContent = String(r.study_pct || 0) + '%';
          var tdNot = document.createElement('td');
          tdNot.textContent = String(r.notes_count || 0);
          var tdAct = document.createElement('td');
          tdAct.textContent = r.last_activity_at || '-';

          tr.appendChild(tdStu);
          tr.appendChild(tdTop);
          tr.appendChild(tdBy);
          tr.appendChild(tdSt);
          tr.appendChild(tdStudied);
          tr.appendChild(tdPct);
          tr.appendChild(tdNot);
          tr.appendChild(tdAct);
          tb.appendChild(tr);
        });
        tbl.appendChild(tb);
        stTblWrap.appendChild(tbl);
      }

      modFilter.onchange = drawStudentTopicTable;
      statusFilter.onchange = drawStudentTopicTable;
      drawStudentTopicTable();
    }

    var adminTimerInterval = null;
    function startAdminSessionTimer() {
      if (adminTimerInterval) clearInterval(adminTimerInterval);
      function tick() {
        var el = document.getElementById('adminSessionTimer');
        if (!el) {
          clearInterval(adminTimerInterval);
          adminTimerInterval = null;
          return;
        }
        var started = (state.sessionMeta && state.sessionMeta.started_at) ? Number(state.sessionMeta.started_at) : Math.floor(Date.now() / 1000);
        var elapsed = Math.max(0, Math.floor(Date.now() / 1000) - started);
        var hrs = String(Math.floor(elapsed / 3600)).padStart(2, '0');
        var mins = String(Math.floor((elapsed % 3600) / 60)).padStart(2, '0');
        var secs = String(elapsed % 60).padStart(2, '0');
        el.textContent = '⏱️ Session Time: ' + hrs + ':' + mins + ':' + secs;
      }
      tick();
      adminTimerInterval = setInterval(tick, 1000);
    }

    function openCreateUserModal() {
      var m = document.getElementById('appModal');
      var t = document.getElementById('modalTitle');
      var b = document.getElementById('modalBody');
      if (!m || !t || !b) return;
      t.textContent = 'Add New User (Admin / Teacher / Student)';
      b.textContent = '';

      var form = document.createElement('form');
      form.innerHTML =
        '<div style="margin-bottom:10px;"><label style="font-weight:700;font-size:0.84rem;">Role *</label>' +
        '<select id="cuRole" style="width:100%;padding:8px;border:1px solid var(--gold-border);border-radius:6px;">' +
        '<option value="teacher">Teacher (Faculty)</option>' +
        '<option value="student">Student</option>' +
        '<option value="admin">Administrator</option></select></div>' +
        '<div style="margin-bottom:10px;"><label style="font-weight:700;font-size:0.84rem;">Full Name *</label>' +
        '<input id="cuName" required placeholder="e.g. Dr. Sushruta Acharya" style="width:100%;padding:8px;border:1px solid var(--gold-border);border-radius:6px;"></div>' +
        '<div style="margin-bottom:10px;"><label style="font-weight:700;font-size:0.84rem;">Email *</label>' +
        '<input id="cuEmail" type="email" required placeholder="user@ayurlearn.edu" style="width:100%;padding:8px;border:1px solid var(--gold-border);border-radius:6px;"></div>' +
        '<div style="margin-bottom:14px;"><label style="font-weight:700;font-size:0.84rem;">Password (min 8 chars) *</label>' +
        '<input id="cuPass" type="password" required minlength="8" placeholder="Minimum 8 characters" style="width:100%;padding:8px;border:1px solid var(--gold-border);border-radius:6px;"></div>' +
        '<button type="submit" class="btn btn-primary" style="width:100%;">Create User Account</button>';

      form.onsubmit = function (ev) {
        ev.preventDefault();
        demoRequest('admin/manage-users', {
          method: 'POST',
          body: {
            action: 'create',
            role: document.getElementById('cuRole').value,
            full_name: document.getElementById('cuName').value.trim(),
            email: document.getElementById('cuEmail').value.trim(),
            password: document.getElementById('cuPass').value
          }
        }).then(function (res) {
          closeModal();
          showToast(res.message || 'User created.');
          switchRoleTab('admin');
        }).catch(function (err) {
          showToast(err.message || 'Unable to create user.');
        });
      };
      b.appendChild(form);
      m.classList.add('active');
    }

    function openAppTourModal() {
      var m = document.getElementById('appModal');
      var t = document.getElementById('modalTitle');
      var b = document.getElementById('modalBody');
      if (!m || !t || !b) return;
      t.textContent = '📖 App Tour — Admin & Teaching Workflow Guide';
      b.innerHTML =
        '<div style="font-size:0.9rem; line-height:1.6;">' +
        '  <p><b>1. User Directory (Admin | Teacher | Student):</b> Create new Faculty (Teacher), Student, or Admin accounts with <b>Add New User</b>, or remove accounts with <b>Delete</b>.</p>' +
        '  <p><b>2. Access-Based Topic Assignment:</b> Select a Teacher and Topic, then click <b>Assign Topic</b>. That Teacher will see and access <i>only</i> the topic(s) assigned to them. Use <b>Deallocate</b> to revoke access.</p>' +
        '  <p><b>3. Student Topic Allocation:</b> Either the Admin (via checkbox/toggle) or the assigned Teacher (on the Teacher Dashboard) marks a topic as <b>Allocated to all students</b>. Students see <i>only</i> topics currently being taught.</p>' +
        '  <p><b>4. Allocation &amp; Action Log:</b> Every Assign, Deallocate, and Allocate-to-Students event is recorded in the <b>Date | Teacher | Topic | Action</b> table.</p>' +
        '</div>';
      m.classList.add('active');
    }

    function openDraftQuestionModal() {
      var m = document.getElementById('appModal');
      var t = document.getElementById('modalTitle');
      var b = document.getElementById('modalBody');
      if (!m || !t || !b) return;
      t.textContent = 'Draft New Assessment Question';
      b.textContent = '';

      var form = document.createElement('form');
      form.innerHTML =
        '<div style="margin-bottom:10px;"><label style="font-weight:700;font-size:0.84rem;">Module</label>' +
        '<select id="dqModule" style="width:100%;padding:8px;border:1px solid var(--gold-border);border-radius:6px;">' +
        '<option value="topic-1">Module 1: Garbha Sharira</option>' +
        '</select></div>' +
        '<div style="margin-bottom:10px;"><label style="font-weight:700;font-size:0.84rem;">Question Text *</label>' +
        '<textarea id="dqText" required rows="2" style="width:100%;padding:8px;border:1px solid var(--gold-border);border-radius:6px;"></textarea></div>' +
        '<div style="margin-bottom:8px;"><label style="font-weight:700;font-size:0.84rem;">Options (A-D) *</label>' +
        '<input id="dqOpt0" required placeholder="Option A" style="width:100%;padding:6px 8px;margin-bottom:4px;border:1px solid var(--gold-border);border-radius:6px;">' +
        '<input id="dqOpt1" required placeholder="Option B" style="width:100%;padding:6px 8px;margin-bottom:4px;border:1px solid var(--gold-border);border-radius:6px;">' +
        '<input id="dqOpt2" required placeholder="Option C" style="width:100%;padding:6px 8px;margin-bottom:4px;border:1px solid var(--gold-border);border-radius:6px;">' +
        '<input id="dqOpt3" required placeholder="Option D" style="width:100%;padding:6px 8px;margin-bottom:4px;border:1px solid var(--gold-border);border-radius:6px;"></div>' +
        '<div style="margin-bottom:10px;"><label style="font-weight:700;font-size:0.84rem;">Correct Option</label>' +
        '<select id="dqAns" style="width:100%;padding:8px;border:1px solid var(--gold-border);border-radius:6px;">' +
        '<option value="0">Option A</option><option value="1">Option B</option><option value="2">Option C</option><option value="3">Option D</option></select></div>' +
        '<div style="margin-bottom:12px;"><label style="font-weight:700;font-size:0.84rem;">Academic Rationale</label>' +
        '<textarea id="dqRat" rows="2" style="width:100%;padding:8px;border:1px solid var(--gold-border);border-radius:6px;"></textarea></div>' +
        '<button type="submit" class="btn btn-primary" style="width:100%;">Save Question to Database</button>';

      form.onsubmit = function (ev) {
        ev.preventDefault();
        demoRequest('admin/manage-quiz', {
          method: 'POST',
          body: {
            action: 'create',
            quiz_key: document.getElementById('dqModule').value,
            question_text: document.getElementById('dqText').value,
            options: [
              document.getElementById('dqOpt0').value,
              document.getElementById('dqOpt1').value,
              document.getElementById('dqOpt2').value,
              document.getElementById('dqOpt3').value
            ],
            correct_index: Number(document.getElementById('dqAns').value),
            rationale: document.getElementById('dqRat').value
          }
        }).then(function () {
          closeModal();
          showToast('This static prototype does not save edited quiz questions.');
        }).catch(function (err) {
          showToast(err.message || 'Unable to save question');
        });
      };
      b.appendChild(form);
      m.classList.add('active');
    }


    function openModal(title, body) {
      var m = document.getElementById('appModal');
      var t = document.getElementById('modalTitle');
      var b = document.getElementById('modalBody');
      if (t) t.textContent = title;
      if (b) b.textContent = body;
      if (m) m.classList.add('active');
    }

    function closeModal() {
      var m = document.getElementById('appModal');
      if (m) m.classList.remove('active');
    }

    function closeModalOnBackdrop(e) {
      if (e.target.id === 'appModal') closeModal();
    }

    var imgFsZoom = 1;
    function openImageFullscreen(imgEl, title) {
      var overlay = document.getElementById('imgFullscreenOverlay');
      var fsImg = document.getElementById('imgFsImg');
      var fsTitle = document.getElementById('imgFsTitle');
      if (!overlay || !fsImg || !imgEl) return;
      fsImg.src = imgEl.src;
      fsImg.alt = title || imgEl.alt || 'Full screen image';
      if (fsTitle) fsTitle.textContent = title || imgEl.alt || 'Visual Summary';
      imgFsZoom = 1;
      applyImageFullscreenZoom();
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeImageFullscreen() {
      var overlay = document.getElementById('imgFullscreenOverlay');
      if (overlay) overlay.classList.remove('active');
      document.body.style.overflow = '';
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(function () {});
      }
    }

    function applyImageFullscreenZoom() {
      var fsImg = document.getElementById('imgFsImg');
      var label = document.getElementById('imgFsZoomLabel');
      if (fsImg) {
        fsImg.style.transform = 'scale(' + imgFsZoom + ')';
        fsImg.style.cursor = imgFsZoom > 1.05 ? 'zoom-out' : 'zoom-in';
      }
      if (label) label.textContent = Math.round(imgFsZoom * 100) + '%';
    }

    function adjustImageFullscreenZoom(deltaOrReset) {
      if (deltaOrReset === 0) {
        imgFsZoom = 1;
      } else {
        imgFsZoom = Math.max(0.75, Math.min(3.0, Number((imgFsZoom + deltaOrReset).toFixed(2))));
      }
      applyImageFullscreenZoom();
    }

    function toggleNativeImageFullscreen() {
      var overlay = document.getElementById('imgFullscreenOverlay');
      if (!overlay) return;
      if (!document.fullscreenElement) {
        if (overlay.requestFullscreen) {
          overlay.requestFullscreen().catch(function () {});
        } else if (overlay.webkitRequestFullscreen) {
          overlay.webkitRequestFullscreen();
        }
      } else if (document.exitFullscreen) {
        document.exitFullscreen().catch(function () {});
      }
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        var overlay = document.getElementById('imgFullscreenOverlay');
        if (overlay && overlay.classList.contains('active')) {
          closeImageFullscreen();
        }
      }
    });



    document.addEventListener('DOMContentLoaded', function () {
      initSpeechEngine();
      initNavbarScrollBehavior();
      var saved = loadPersistedState();
      var pageCfg = window.AYUR_PAGE || { base: '', view: 'dashboard', slokaId: null };
      var isSubPage = pageCfg.view && pageCfg.view !== 'login' && pageCfg.view !== 'dashboard' && pageCfg.view !== 'roles' && pageCfg.view !== 'admin-home';

      if (saved && saved.user) {
        state.user = saved.user;
        state.role = saved.role || 'student';
        loadDemoData().then(function () {
          updateAuthUI();
          if (isSubPage) {
            handleSubPageInit(pageCfg);
          } else {
            if (!window.location.hash || window.location.hash === '#login') {
              window.location.hash = (state.role === 'admin') ? 'admin-home' : 'dashboard';
            }
            handleRoute();
          }
        });
      } else if (isSubPage) {
        demoRequest('auth/login?role=student', { method: 'GET' }).then(function (data) {
          state.user = data.user;
          state.role = data.role;
          return loadDemoData();
        }).then(function () {
          updateAuthUI();
          savePersistedState();
          handleSubPageInit(pageCfg);
        });
      } else {
        refreshDemoSession().then(function () {
          return loadDemoData();
        }).then(function () {
          updateAuthUI();
          if (!window.location.hash || window.location.hash === '#login') {
            window.location.hash = (state.role === 'admin') ? 'admin-home' : 'dashboard';
          }
          handleRoute();
        }).catch(function () {
          updateAuthUI();
          handleRoute();
        });
      }
    });
