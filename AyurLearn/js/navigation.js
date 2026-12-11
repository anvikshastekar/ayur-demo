
    var SLOKA_PAGE_MAP = {
      'charaka-garbha-4-5': 'garbha/definition.html',
      'charaka-garbha-4-6': 'garbha/composition.html',
      'dalhana-garbha-3-1': 'garbha/dalhana.html',
      'sushruta-garbha-5-3': 'garbha/development.html',
      'ashtanga-hridaya-garbha-1-1': 'garbha/formation.html'
    };

    function toggleModulesDropdown(event) {
      if (event) event.stopPropagation();
      var dd = document.getElementById('modulesDropdown');
      var btn = document.getElementById('navModulesBtn');
      if (!dd) return;
      var willOpen = !dd.classList.contains('open');
      dd.classList.toggle('open', willOpen);
      if (btn) btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    }

    function closeModulesDropdown() {
      var dd = document.getElementById('modulesDropdown');
      var btn = document.getElementById('navModulesBtn');
      if (dd) dd.classList.remove('open');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }

    function selectModuleFromNav(route) {
      closeModulesDropdown();
      navigate(route);
    }

    document.addEventListener('click', function (event) {
      var dd = document.getElementById('modulesDropdown');
      if (dd && dd.classList.contains('open') && !dd.contains(event.target)) {
        closeModulesDropdown();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeModulesDropdown();
    });

    function navigate(route) {
      closeModulesDropdown();
      if (typeof stopSpeech === 'function') stopSpeech();
      if (typeof savePersistedState === 'function') savePersistedState();

      var base = getBasePath();
      var pageCfg = window.AYUR_PAGE || { base: '', view: 'dashboard', slokaId: null };

      if (route === 'topic-2') {
        showToast('Module 2: Asthi Sankhya is currently Coming Soon.');
        return;
      }
      if (route === 'topic-3') {
        showToast('Module 3: Marma Sharira is currently Coming Soon.');
        return;
      }
      if (route === 'topic-1') {
        if (pageCfg.view === 'topic-1-quiz' || pageCfg.view === 'topic-1-puzzle') {
          goBackToTopic1();
          return;
        }
        if (pageCfg.view === 'topic-1' && !pageCfg.slokaId) return;
        window.location.href = base + 'garbha/index.html';
        return;
      }
      if (route === 'topic-1-quiz') {
        if (pageCfg.view === 'topic-1-quiz') return;
        window.location.href = base + 'garbha/quiz.html';
        return;
      }
      if (route === 'topic-1-puzzle') {
        if (pageCfg.view === 'topic-1-puzzle') return;
        window.location.href = base + 'garbha/puzzle.html';
        return;
      }
      if (route && route.indexOf('topic-1/') === 0) {
        var slokaId = route.split('/')[1] || '';
        var dest = SLOKA_PAGE_MAP[slokaId];
        if (dest) {
          window.location.href = base + dest;
          return;
        }
      }
      if (route === 'dashboard' || route === 'roles' || route === 'admin-home' || route === 'login') {
        if (pageCfg.base !== '') {
          if (route === 'dashboard') {
            try {
              var retDash = sessionStorage.getItem('ayur_return_dashboard');
              if (retDash) {
                window.location.href = retDash;
                return;
              }
            } catch (e) {}
          }
          window.location.href = base + 'index.html#' + route;
          return;
        }
        window.location.hash = route;
      }
    }

    function goBackToTopic1() {
      var base = typeof getBasePath === 'function' ? getBasePath() : '../';
      try {
        var ret = sessionStorage.getItem('ayur_return_topic1');
        if (ret) {
          window.location.href = ret;
          return;
        }
      } catch (e) {}
      window.location.href = base + 'index.html#topic-1';
    }

    function handleSubPageInit(pageCfg) {
      var hdrEl = document.querySelector('header');
      if (hdrEl) hdrEl.style.display = state.user ? '' : 'none';

      var navEl = document.getElementById('navLinkTopic1');
      var navModulesBtn = document.getElementById('navModulesBtn');
      var navModulesLabel = document.getElementById('navModulesLabel');

      if (pageCfg.view === 'topic-1') {
        state.currentTopicId = 'topic-1';
        state.focusedSlokaId = pageCfg.slokaId || null;
        if (navEl) navEl.classList.add('active');
        if (navModulesBtn) navModulesBtn.classList.add('active');
        if (navModulesLabel) navModulesLabel.textContent = '🌿 Module 1: Garbha';
        renderTopic1();
        if (!pageCfg.slokaId) {
          initCanvas('1');
          syncCanvasContext('1');
        }
      } else if (pageCfg.view === 'topic-1-quiz' || pageCfg.view === 'topic-1-puzzle') {
        state.currentTopicId = 'topic-1';
        state.focusedSlokaId = null;
        if (navEl) navEl.classList.add('active');
        if (navModulesBtn) navModulesBtn.classList.add('active');
        if (navModulesLabel) navModulesLabel.textContent = '🌿 Module 1: Garbha';
        if (pageCfg.view === 'topic-1-quiz' && typeof initGarbhaQuiz === 'function') {
          initGarbhaQuiz();
        }
        if (pageCfg.view === 'topic-1-puzzle' && typeof initGarbhaPuzzle === 'function') {
          initGarbhaPuzzle();
        }
      } else if (pageCfg.view === 'topic-2') {
        if (navModulesBtn) navModulesBtn.classList.add('active');
        if (navModulesLabel) navModulesLabel.textContent = '🦴 Module 2: Asthi';
      } else if (pageCfg.view === 'topic-3') {
        if (navModulesBtn) navModulesBtn.classList.add('active');
        if (navModulesLabel) navModulesLabel.textContent = '🎯 Module 3: Marma';
      }
      if (typeof showNavbar === 'function') showNavbar();
    }

    function handleRoute() {
      var hash = (window.location.hash || '#login').replace('#', '');
      var viewName = hash;

      if (hash === 'topic-1' || hash.indexOf('topic-1/') === 0) {
        navigate(hash);
        return;
      }
      if (hash === 'topic-2' || hash === 'topic-3') {
        showToast('This module is currently Coming Soon and locked.');
        window.location.hash = 'dashboard';
        return;
      }
      if (!state.user && viewName !== 'login') {
        viewName = 'login';
      }
      if (state.user && viewName === 'login') {
        viewName = (state.role === 'admin') ? 'admin-home' : 'dashboard';
      }

      if (typeof stopSpeech === 'function' && activeRecitation && activeRecitation.state !== 'idle') {
        stopSpeech();
      }

      document.querySelectorAll('.view').forEach(function (v) { v.classList.remove('active'); });
      var target = document.getElementById('view-' + viewName);
      if (!target) {
        target = document.getElementById('view-dashboard') || document.getElementById('view-login');
        viewName = target ? target.id.replace('view-', '') : 'login';
      }
      if (target) target.classList.add('active');

      var hdrEl = document.querySelector('header');
      if (hdrEl) hdrEl.style.display = (viewName === 'login' || !state.user) ? 'none' : '';

      document.querySelectorAll('.web-nav-item').forEach(function (b) { b.classList.remove('active'); });
      var navModulesBtn = document.getElementById('navModulesBtn');
      var navModulesLabel = document.getElementById('navModulesLabel');
      if (navModulesBtn) navModulesBtn.classList.remove('active');
      if (navModulesLabel) navModulesLabel.textContent = '📚 Modules';

      if (viewName === 'dashboard') {
        var el = document.getElementById('navLinkDashboard'); if (el) el.classList.add('active');
        renderDashboard();
      } else if (viewName === 'roles') {
        var el = document.getElementById('navLinkRoles'); if (el) el.classList.add('active');
        switchRoleTab(state.role || 'student');
      }
      updateAuthUI();
      if (typeof showNavbar === 'function') showNavbar();
    }

    window.addEventListener('hashchange', function () {
      var pageCfg = window.AYUR_PAGE || { base: '', view: 'dashboard' };
      if (pageCfg.base === '') handleRoute();
    });

    var lastNavbarScrollY = 0;
    var navbarScrollTicking = false;

    function showNavbar() {
      var headerEl = document.querySelector('header');
      var currentY = Math.max(0, window.scrollY || window.pageYOffset || 0);
      if (headerEl) {
        headerEl.classList.remove('nav-hidden');
        headerEl.classList.toggle('nav-scrolled', currentY > 24);
      }
      lastNavbarScrollY = currentY;
    }

    function initNavbarScrollBehavior() {
      var headerEl = document.querySelector('header');
      if (!headerEl) return;
      lastNavbarScrollY = Math.max(0, window.scrollY || window.pageYOffset || 0);

      window.addEventListener('scroll', function () {
        if (navbarScrollTicking) return;
        navbarScrollTicking = true;
        window.requestAnimationFrame(function () {
          var currentY = Math.max(0, window.scrollY || window.pageYOffset || 0);
          var delta = currentY - lastNavbarScrollY;

          headerEl.classList.toggle('nav-scrolled', currentY > 24);

          if (currentY <= 48) {
            headerEl.classList.remove('nav-hidden');
            lastNavbarScrollY = currentY;
          } else if (delta > 8) {
            headerEl.classList.add('nav-hidden');
            closeModulesDropdown();
            lastNavbarScrollY = currentY;
          } else if (delta < -6) {
            headerEl.classList.remove('nav-hidden');
            lastNavbarScrollY = currentY;
          }
          navbarScrollTicking = false;
        });
      }, { passive: true });
    }
