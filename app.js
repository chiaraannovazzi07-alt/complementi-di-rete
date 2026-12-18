(function () {
  "use strict";

  const QUESTIONS = window.QUIZ_QUESTIONS || [];
  const CATEGORIES = window.QUIZ_CATEGORIES || [];
  const Q_BY_ID = new Map(QUESTIONS.map((q) => [q.id, q]));
  const CAT_BY_ID = new Map(CATEGORIES.map((c) => [c.id, c]));

  const STORAGE_KEYS = {
    stats: "complementi_reti_vf_v1_stats",
    active: "complementi_reti_vf_v1_active",
    theme: "complementi_reti_vf_v1_theme"
  };

  // ------------------------- State -------------------------
  let stats = loadStats();
  let activeSession = null;
  let lastResult = null;
  let timerInterval = null;

  let setupState = {
    selMode: "official", // official | simulation | custom | all | topic | smart
    customCount: 24,
    selectedTopics: new Set(CATEGORIES.map((c) => c.id)),
    topicLimit: 0,
    smartFilter: "wrong",
    feedbackMode: "study", // study | exam
    shuffleQ: true,
    includeSim: true,
    timerMin: 0,
    scoring: "moodle"
  };

  let archiveState = {
    search: "",
    status: "all",
    vf: "all",
    cat: "all",
    showAnswers: true,
    expanded: new Set()
  };

  let resultFilter = "all";

  // ------------------------- Helpers -------------------------
  function $(id) {
    return document.getElementById(id);
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function formatMMSS(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function defaultStats() {
    return {
      questionStats: {}, // { [id]: { attempts, correct, wrong, lastWrong } }
      bookmarks: [],
      sessions: [] // { date, mode, scoring, total, correct, wrong, blank, score, maxScore, accuracy, elapsedSec }
    };
  }

  function loadStats() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.stats);
      if (!raw) return defaultStats();
      const parsed = JSON.parse(raw);
      return {
        questionStats: parsed.questionStats || {},
        bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
        sessions: Array.isArray(parsed.sessions) ? parsed.sessions : []
      };
    } catch {
      return defaultStats();
    }
  }

  function saveStats() {
    try {
      localStorage.setItem(STORAGE_KEYS.stats, JSON.stringify(stats));
    } catch {
      // ignore storage quota errors
    }
  }

  function saveActiveSession() {
    try {
      if (activeSession) {
        localStorage.setItem(STORAGE_KEYS.active, JSON.stringify(activeSession));
      } else {
        localStorage.removeItem(STORAGE_KEYS.active);
      }
    } catch {
      // ignore
    }
  }

  function loadSavedActiveSession() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.active);
      if (!raw) return null;
      const s = JSON.parse(raw);
      if (!s || !Array.isArray(s.questionIds) || s.questionIds.length === 0) return null;
      return s;
    } catch {
      return null;
    }
  }

  function isBookmarked(id) {
    return stats.bookmarks.includes(id);
  }

  function toggleBookmark(id) {
    if (isBookmarked(id)) {
      stats.bookmarks = stats.bookmarks.filter((x) => x !== id);
    } else {
      stats.bookmarks.push(id);
    }
    saveStats();
  }

  function getQStatus(id) {
    const qs = stats.questionStats[id];
    if (!qs || qs.attempts === 0) return "unseen";
    if (qs.lastWrong) return "wrong";
    return "correct";
  }

  // ------------------------- Theme -------------------------
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    const isDark = saved === "dark";
    document.documentElement.classList.toggle("dark", isDark);
    $("theme-toggle").textContent = isDark ? "☀️ Chiaro" : "🌙 Scuro";
  }

  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem(STORAGE_KEYS.theme, isDark ? "dark" : "light");
    $("theme-toggle").textContent = isDark ? "☀️ Chiaro" : "🌙 Scuro";
  }

  // ------------------------- Navigation -------------------------
  function switchTab(tabName) {
    const views = ["setup", "quiz", "results", "archive", "cheatsheet", "stats"];
    views.forEach((v) => {
      $("view-" + v).classList.toggle("hidden", v !== tabName);
    });

    document.querySelectorAll(".nav-tabs .tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });

    if (tabName === "setup") {
      updateResumeBanner();
      updateSetupCounts();
    } else if (tabName === "archive") {
      renderArchive();
    } else if (tabName === "stats") {
      renderStats();
    }
  }

  // ------------------------- Setup Logic -------------------------
  function getBasePool() {
    if (setupState.selMode === "simulation") {
      return QUESTIONS.filter((q) => q.sim);
    }
    if (!setupState.includeSim) {
      return QUESTIONS.filter((q) => !q.sim);
    }
    return QUESTIONS.slice();
  }

  function buildSelectionPreview() {
    const base = getBasePool();
    if (setupState.selMode === "official") {
      let total = 0;
      CATEGORIES.forEach((c) => {
        if (c.examWeight > 0) {
          const avail = base.filter((q) => q.cat === c.id).length;
          total += Math.min(c.examWeight, avail);
        }
      });
      return { count: total, list: null };
    }
    if (setupState.selMode === "simulation") {
      const list = QUESTIONS.filter((q) => q.sim);
      return { count: list.length, list };
    }
    if (setupState.selMode === "custom") {
      const n = Math.max(1, Math.min(base.length, Number(setupState.customCount) || 1));
      return { count: n, list: null };
    }
    if (setupState.selMode === "all") {
      return { count: base.length, list: base };
    }
    if (setupState.selMode === "topic") {
      const filtered = base.filter((q) => setupState.selectedTopics.has(q.cat));
      const limit = Number(setupState.topicLimit) || 0;
      const cnt = limit > 0 ? Math.min(limit, filtered.length) : filtered.length;
      return { count: cnt, list: filtered };
    }
    if (setupState.selMode === "smart") {
      let list = [];
      if (setupState.smartFilter === "wrong") {
        list = base.filter((q) => {
          const qs = stats.questionStats[q.id];
          return qs && (qs.lastWrong || qs.wrong > 0);
        });
      } else if (setupState.smartFilter === "unseen") {
        list = base.filter((q) => !stats.questionStats[q.id] || stats.questionStats[q.id].attempts === 0);
      } else if (setupState.smartFilter === "bookmarked") {
        list = base.filter((q) => isBookmarked(q.id));
      }
      return { count: list.length, list };
    }
    return { count: 0, list: [] };
  }

  function generateQuestionList() {
    const base = getBasePool();
    let chosen = [];

    if (setupState.selMode === "official") {
      CATEGORIES.forEach((c) => {
        if (c.examWeight > 0) {
          const pool = shuffleArray(base.filter((q) => q.cat === c.id));
          chosen.push(...pool.slice(0, c.examWeight));
        }
      });
      if (setupState.shuffleQ) {
        chosen = shuffleArray(chosen);
      }
      return chosen;
    }

    if (setupState.selMode === "simulation") {
      chosen = QUESTIONS.filter((q) => q.sim);
      return setupState.shuffleQ ? shuffleArray(chosen) : chosen;
    }

    if (setupState.selMode === "custom") {
      const n = Math.max(1, Math.min(base.length, Number(setupState.customCount) || 1));
      chosen = shuffleArray(base).slice(0, n);
      return setupState.shuffleQ ? chosen : chosen.sort((a, b) => a.id - b.id);
    }

    if (setupState.selMode === "all") {
      chosen = base.slice();
      return setupState.shuffleQ ? shuffleArray(chosen) : chosen;
    }

    if (setupState.selMode === "topic") {
      let pool = base.filter((q) => setupState.selectedTopics.has(q.cat));
      if (setupState.shuffleQ) pool = shuffleArray(pool);
      const limit = Number(setupState.topicLimit) || 0;
      if (limit > 0) pool = pool.slice(0, limit);
      return pool;
    }

    if (setupState.selMode === "smart") {
      const { list } = buildSelectionPreview();
      chosen = list.slice();
      return setupState.shuffleQ ? shuffleArray(chosen) : chosen;
    }

    return chosen;
  }

  function updateSetupCounts() {
    const base = getBasePool();
    const wrongCnt = base.filter((q) => {
      const qs = stats.questionStats[q.id];
      return qs && (qs.lastWrong || qs.wrong > 0);
    }).length;
    const unseenCnt = base.filter((q) => !stats.questionStats[q.id] || stats.questionStats[q.id].attempts === 0).length;
    const bmCnt = base.filter((q) => isBookmarked(q.id)).length;

    $("cnt-smart-wrong").textContent = wrongCnt;
    $("cnt-smart-unseen").textContent = unseenCnt;
    $("cnt-smart-bookmarked").textContent = bmCnt;

    // Update topic counts
    CATEGORIES.forEach((c) => {
      const el = document.querySelector(`[data-topic-count="${c.id}"]`);
      if (el) {
        el.textContent = base.filter((q) => q.cat === c.id).length;
      }
    });

    const preview = buildSelectionPreview();
    $("setup-selected-badge").textContent = `${preview.count} ${preview.count === 1 ? "domanda selezionata" : "domande selezionate"}`;
    $("btn-start-quiz").disabled = preview.count === 0;
  }

  function updateResumeBanner() {
    const saved = loadSavedActiveSession();
    const banner = $("resume-banner");
    if (saved && !activeSession) {
      const answeredCount = Object.keys(saved.answers || {}).length;
      const modeLabel = saved.feedbackMode === "exam" ? "Modalità Esame" : "Modalità Studio";
      $("resume-info").textContent = ` · ${modeLabel} · ${answeredCount}/${saved.questionIds.length} risposte date`;
      banner.classList.remove("hidden");
    } else {
      banner.classList.add("hidden");
    }
  }

  function initSetupUI() {
    $("total-questions-badge").textContent = `${QUESTIONS.length} Domande V/F`;
    $("archive-heading").textContent = `Archivio Domande (${QUESTIONS.length})`;
    document.querySelector('[data-sel="all"]').textContent = `Tutte (${QUESTIONS.length})`;
    const simCount = QUESTIONS.filter((q) => q.sim).length;
    document.querySelector('[data-sel="simulation"]').textContent = `Simulazione PDF (${simCount})`;
    $("custom-count-input").max = QUESTIONS.length;
    $("topic-limit-input").max = QUESTIONS.length;

    // Render topic checkboxes
    const tc = $("topic-checkboxes");
    tc.innerHTML = "";
    CATEGORIES.forEach((c) => {
      const label = document.createElement("label");
      label.className = "check-row";
      label.innerHTML = `
        <input type="checkbox" value="${c.id}" checked />
        <span>${escapeHtml(c.name)} (<strong data-topic-count="${c.id}">0</strong>)</span>
      `;
      const input = label.querySelector("input");
      input.addEventListener("change", () => {
        if (input.checked) setupState.selectedTopics.add(c.id);
        else setupState.selectedTopics.delete(c.id);
        updateSetupCounts();
      });
      tc.appendChild(label);
    });

    // Selection mode pills
    const panels = {
      official: $("panel-sel-official"),
      simulation: $("panel-sel-simulation"),
      custom: $("panel-sel-custom"),
      all: $("panel-sel-all"),
      topic: $("panel-sel-topic"),
      smart: $("panel-sel-smart")
    };

    document.querySelectorAll("#sel-mode-pills .pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.sel;
        setupState.selMode = mode;
        document.querySelectorAll("#sel-mode-pills .pill").forEach((b) => b.classList.toggle("active", b === btn));
        Object.keys(panels).forEach((k) => panels[k].classList.toggle("hidden", k !== mode));
        updateSetupCounts();
      });
    });

    // Custom presets
    document.querySelectorAll(".preset-cnt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = Number(btn.dataset.cnt);
        setupState.customCount = val;
        $("custom-count-input").value = val;
        document.querySelectorAll(".preset-cnt").forEach((b) => b.classList.toggle("active", b === btn));
        updateSetupCounts();
      });
    });

    $("custom-count-input").addEventListener("input", (e) => {
      setupState.customCount = Number(e.target.value) || 1;
      document.querySelectorAll(".preset-cnt").forEach((b) => {
        b.classList.toggle("active", Number(b.dataset.cnt) === setupState.customCount);
      });
      updateSetupCounts();
    });

    $("btn-toggle-all-topics").addEventListener("click", () => {
      const allSelected = setupState.selectedTopics.size === CATEGORIES.length;
      if (allSelected) {
        setupState.selectedTopics.clear();
      } else {
        CATEGORIES.forEach((c) => setupState.selectedTopics.add(c.id));
      }
      tc.querySelectorAll("input[type=checkbox]").forEach((cb) => {
        cb.checked = setupState.selectedTopics.has(cb.value);
      });
      updateSetupCounts();
    });

    $("topic-limit-input").addEventListener("input", (e) => {
      setupState.topicLimit = Number(e.target.value) || 0;
      updateSetupCounts();
    });

    document.querySelectorAll('input[name="smart-filter"]').forEach((r) => {
      r.addEventListener("change", () => {
        if (r.checked) {
          setupState.smartFilter = r.value;
          updateSetupCounts();
        }
      });
    });

    // Feedback mode
    document.querySelectorAll("#feedback-mode-pills .pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        setupState.feedbackMode = btn.dataset.fmode;
        document.querySelectorAll("#feedback-mode-pills .pill").forEach((b) => b.classList.toggle("active", b === btn));
      });
    });

    $("opt-shuffle-q").addEventListener("change", (e) => {
      setupState.shuffleQ = e.target.checked;
    });
    $("opt-include-sim").addEventListener("change", (e) => {
      setupState.includeSim = e.target.checked;
      updateSetupCounts();
    });
    $("opt-timer").addEventListener("change", (e) => {
      setupState.timerMin = Number(e.target.value) || 0;
    });
    $("opt-scoring").addEventListener("change", (e) => {
      setupState.scoring = e.target.value;
    });

    $("btn-apply-official-preset").addEventListener("click", () => {
      setupState.feedbackMode = "exam";
      document.querySelectorAll("#feedback-mode-pills .pill").forEach((b) => {
        b.classList.toggle("active", b.dataset.fmode === "exam");
      });
      setupState.timerMin = 30;
      $("opt-timer").value = "30";
      setupState.scoring = "moodle";
      $("opt-scoring").value = "moodle";
      setupState.shuffleQ = true;
      $("opt-shuffle-q").checked = true;
      updateSetupCounts();
    });

    $("btn-start-quiz").addEventListener("click", () => {
      const list = generateQuestionList();
      if (list.length === 0) return;
      startQuizSession(list.map((q) => q.id));
    });

    $("btn-resume-session").addEventListener("click", () => {
      const saved = loadSavedActiveSession();
      if (!saved) return;
      activeSession = saved;
      $("tab-quiz-btn").classList.remove("hidden");
      startTimerLoop();
      switchTab("quiz");
      renderQuizQuestion();
    });

    $("btn-discard-session").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEYS.active);
      updateResumeBanner();
    });

    updateSetupCounts();
    updateResumeBanner();
  }

  // ------------------------- Active Quiz Logic -------------------------
  function startQuizSession(questionIds) {
    stopTimerLoop();
    const timerSec = setupState.timerMin > 0 ? setupState.timerMin * 60 : 0;
    activeSession = {
      questionIds,
      currentIndex: 0,
      answers: {}, // { [qId]: true | false }
      locked: {}, // { [qId]: true } (used in study mode)
      flagged: [], // [qId]
      feedbackMode: setupState.feedbackMode,
      scoring: setupState.scoring,
      timerTotalSec: timerSec,
      timerRemainingSec: timerSec,
      elapsedSec: 0,
      startedAt: Date.now()
    };
    saveActiveSession();
    $("tab-quiz-btn").classList.remove("hidden");
    startTimerLoop();
    switchTab("quiz");
    renderQuizQuestion();
  }

  function startTimerLoop() {
    stopTimerLoop();
    if (!activeSession) return;
    updateTimerBadge();
    timerInterval = setInterval(() => {
      if (!activeSession) {
        stopTimerLoop();
        return;
      }
      activeSession.elapsedSec += 1;
      if (activeSession.timerTotalSec > 0) {
        activeSession.timerRemainingSec = Math.max(0, activeSession.timerRemainingSec - 1);
        updateTimerBadge();
        if (activeSession.timerRemainingSec === 0) {
          saveActiveSession();
          finishQuiz(true);
          return;
        }
      }
      if (activeSession.elapsedSec % 5 === 0) {
        saveActiveSession();
      }
    }, 1000);
  }

  function stopTimerLoop() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function updateTimerBadge() {
    const badge = $("quiz-timer-badge");
    if (!activeSession || activeSession.timerTotalSec <= 0) {
      badge.classList.add("hidden");
      return;
    }
    badge.classList.remove("hidden");
    badge.textContent = `⏱ ${formatMMSS(activeSession.timerRemainingSec)}`;
    badge.classList.toggle("badge-danger", activeSession.timerRemainingSec <= 120);
  }

  function renderQuizQuestion() {
    if (!activeSession) return;
    const total = activeSession.questionIds.length;
    const idx = activeSession.currentIndex;
    const qId = activeSession.questionIds[idx];
    const q = Q_BY_ID.get(qId);
    if (!q) return;

    const cat = CAT_BY_ID.get(q.cat);
    const isStudy = activeSession.feedbackMode === "study";
    const hasAns = Object.prototype.hasOwnProperty.call(activeSession.answers, qId);
    const userVal = hasAns ? activeSession.answers[qId] : null;
    const isLocked = isStudy && !!activeSession.locked[qId];

    $("quiz-progress-label").textContent = `Domanda ${idx + 1} di ${total}`;
    $("quiz-mode-badge").textContent = isStudy ? "Studio" : "Esame";
    $("quiz-cat-badge").textContent = cat ? cat.name : q.cat;
    $("quiz-id-badge").textContent = `Domanda #${q.id}`;
    $("quiz-sim-badge").classList.toggle("hidden", !q.sim);
    $("quiz-progress-fill").style.width = `${((idx + 1) / total) * 100}%`;

    // Bookmark & Flag buttons
    const bm = isBookmarked(q.id);
    const bmBtn = $("btn-bookmark-q");
    bmBtn.textContent = bm ? "★ Segnalibro" : "☆ Segnalibro";
    bmBtn.classList.toggle("active", bm);

    const flagged = activeSession.flagged.includes(q.id);
    const flBtn = $("btn-flag-q");
    flBtn.textContent = flagged ? "⚑ Segnata" : "⚑ Revisione";
    flBtn.classList.toggle("active", flagged);

    $("q-title").textContent = `${q.id}. ${q.title}`;
    $("q-statement").innerHTML = q.statement;

    // Options V / F
    const btnV = $("btn-opt-v");
    const btnF = $("btn-opt-f");
    [btnV, btnF].forEach((btn) => {
      const val = btn.dataset.val === "true";
      btn.classList.remove("selected", "correct", "wrong");
      btn.disabled = isLocked;
      if (isLocked) {
        if (val === q.answer) btn.classList.add("correct");
        else if (hasAns && userVal === val && val !== q.answer) btn.classList.add("wrong");
      } else if (hasAns && userVal === val) {
        btn.classList.add("selected");
      }
    });

    // Explanation box (only in Study mode when locked)
    const expBox = $("q-explanation");
    if (isLocked) {
      const ok = userVal === q.answer;
      expBox.className = `explanation-box ${ok ? "ok" : "ko"}`;
      expBox.innerHTML = buildExplanationHTML(q, ok ? "ok" : "ko", userVal);
      expBox.classList.remove("hidden");
    } else {
      expBox.classList.add("hidden");
      expBox.innerHTML = "";
    }

    $("btn-prev-q").disabled = idx === 0;
    $("btn-next-q").disabled = idx === total - 1;

    renderNavigator();
  }

  function buildExplanationHTML(q, boxKind, userVal) {
    const statusLabel =
      boxKind === "ok"
        ? "✓ Risposta corretta"
        : boxKind === "ko"
        ? "✕ Risposta errata"
        : "Soluzione e Spiegazione";
    const ansLabel = q.answer ? "VERO" : "FALSO";
    const noteHtml = q.note ? `<div class="note-callout"><strong>Nota d'esame:</strong> ${q.note}</div>` : "";
    return `
      <div class="explanation-title">
        <span>${statusLabel}</span>
        <span class="soft">${escapeHtml(q.ref)}</span>
      </div>
      <p><strong>Risposta corretta: ${ansLabel}</strong></p>
      <p><strong>Spiegazione da zero:</strong> ${q.explanation}</p>
      ${noteHtml}
    `;
  }

  function renderNavigator() {
    if (!activeSession) return;
    const grid = $("nav-grid");
    grid.innerHTML = "";
    const isStudy = activeSession.feedbackMode === "study";
    const answeredCount = Object.keys(activeSession.answers).length;
    $("nav-answered-count").textContent = `${answeredCount} / ${activeSession.questionIds.length} risposte`;

    activeSession.questionIds.forEach((qId, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-cell";
      btn.textContent = i + 1;
      if (i === activeSession.currentIndex) btn.classList.add("current");
      if (activeSession.flagged.includes(qId)) btn.classList.add("flagged");

      const hasAns = Object.prototype.hasOwnProperty.call(activeSession.answers, qId);
      if (hasAns) {
        if (isStudy && activeSession.locked[qId]) {
          const q = Q_BY_ID.get(qId);
          btn.classList.add(activeSession.answers[qId] === q.answer ? "correct" : "wrong");
        } else {
          btn.classList.add("answered");
        }
      }

      btn.addEventListener("click", () => {
        activeSession.currentIndex = i;
        saveActiveSession();
        renderQuizQuestion();
      });
      grid.appendChild(btn);
    });
  }

  function handleAnswerSelection(val) {
    if (!activeSession) return;
    const qId = activeSession.questionIds[activeSession.currentIndex];
    const q = Q_BY_ID.get(qId);
    if (!q) return;

    const isStudy = activeSession.feedbackMode === "study";
    if (isStudy && activeSession.locked[qId]) return;

    if (isStudy) {
      activeSession.answers[qId] = val;
      activeSession.locked[qId] = true;
      recordQuestionAttempt(qId, val === q.answer);
    } else {
      // Exam mode: clicking the already selected answer deselects it (useful with penalties)
      if (Object.prototype.hasOwnProperty.call(activeSession.answers, qId) && activeSession.answers[qId] === val) {
        delete activeSession.answers[qId];
      } else {
        activeSession.answers[qId] = val;
      }
    }

    saveActiveSession();
    renderQuizQuestion();
  }

  function recordQuestionAttempt(qId, isCorrect) {
    if (!stats.questionStats[qId]) {
      stats.questionStats[qId] = { attempts: 0, correct: 0, wrong: 0, lastWrong: false };
    }
    const qs = stats.questionStats[qId];
    qs.attempts += 1;
    if (isCorrect) {
      qs.correct += 1;
      qs.lastWrong = false;
    } else {
      qs.wrong += 1;
      qs.lastWrong = true;
    }
    saveStats();
  }

  function computeScore(correct, wrong, blank, total, scoring) {
    if (scoring === "moodle") {
      const raw = correct * 0.5 - wrong * 0.1;
      return {
        score: Math.round(raw * 100) / 100,
        maxScore: Math.round(total * 0.5 * 100) / 100,
        threshold: Math.round(total * 0.5 * 0.6 * 100) / 100
      };
    }
    if (scoring === "plico") {
      const raw = correct * 0.5 - wrong * 0.25;
      return {
        score: Math.round(raw * 100) / 100,
        maxScore: Math.round(total * 0.5 * 100) / 100,
        threshold: Math.round(total * 0.5 * 0.6 * 100) / 100
      };
    }
    return {
      score: correct,
      maxScore: total,
      threshold: Math.round(total * 0.6 * 100) / 100
    };
  }

  function finishQuiz(autoExpired = false) {
    if (!activeSession) return;
    const total = activeSession.questionIds.length;
    const answeredCount = Object.keys(activeSession.answers).length;
    const unanswered = total - answeredCount;

    if (!autoExpired && unanswered > 0) {
      const msg =
        unanswered === 1
          ? "C'è ancora 1 domanda senza risposta. Vuoi consegnare comunque?"
          : `Ci sono ancora ${unanswered} domande senza risposta. Vuoi consegnare comunque?`;
      if (!window.confirm(msg)) return;
    }

    stopTimerLoop();

    let correct = 0;
    let wrong = 0;
    let blank = 0;
    const wrongIds = [];
    const perCat = {};

    activeSession.questionIds.forEach((qId) => {
      const q = Q_BY_ID.get(qId);
      if (!q) return;
      if (!perCat[q.cat]) perCat[q.cat] = { total: 0, correct: 0 };
      perCat[q.cat].total += 1;

      const hasAns = Object.prototype.hasOwnProperty.call(activeSession.answers, qId);
      if (!hasAns) {
        blank += 1;
      } else {
        const isCorrect = activeSession.answers[qId] === q.answer;
        if (isCorrect) {
          correct += 1;
          perCat[q.cat].correct += 1;
        } else {
          wrong += 1;
          wrongIds.push(qId);
        }
        // In exam mode, record stats upon submission (study mode already recorded on click)
        if (activeSession.feedbackMode === "exam") {
          recordQuestionAttempt(qId, isCorrect);
        }
      }
    });

    const { score, maxScore, threshold } = computeScore(correct, wrong, blank, total, activeSession.scoring);
    const accuracy = total > 0 ? Math.round((correct / total) * 1000) / 10 : 0;

    stats.sessions.unshift({
      date: new Date().toISOString(),
      mode: activeSession.feedbackMode,
      scoring: activeSession.scoring,
      total,
      correct,
      wrong,
      blank,
      score,
      maxScore,
      accuracy,
      elapsedSec: activeSession.elapsedSec
    });
    if (stats.sessions.length > 50) stats.sessions.length = 50;
    saveStats();

    lastResult = {
      session: activeSession,
      total,
      correct,
      wrong,
      blank,
      wrongIds,
      perCat,
      score,
      maxScore,
      threshold,
      accuracy,
      autoExpired
    };

    activeSession = null;
    saveActiveSession();
    $("tab-quiz-btn").classList.add("hidden");

    renderResults();
    switchTab("results");
  }

  function renderResults() {
    if (!lastResult) return;
    const r = lastResult;
    const modeLabel = r.session.feedbackMode === "exam" ? "Modalità Esame" : "Modalità Studio";
    const scoringLabel =
      r.session.scoring === "moodle"
        ? "Esame Moodle (+0.5/−0.1)"
        : r.session.scoring === "plico"
        ? "Esame Plico (+0.5/−0.25)"
        : "Standard (+1/0)";

    $("res-subtitle").textContent = `${modeLabel} · ${scoringLabel} · ${r.correct} esatte, ${r.wrong} errate, ${r.blank} non risposte${r.autoExpired ? " · Tempo scaduto" : ""}`;
    $("res-score").textContent = `${r.score} / ${r.maxScore}`;
    $("res-accuracy").textContent = `${r.accuracy}%`;
    $("res-time").textContent = formatMMSS(r.session.elapsedSec);

    const passed = r.score >= r.threshold;
    const outEl = $("res-outcome");
    if (r.session.scoring === "standard") {
      const grade30 = Math.round((r.correct / r.total) * 30);
      outEl.textContent = `${grade30} / 30`;
      outEl.style.color = grade30 >= 18 ? "var(--success)" : "var(--danger)";
      $("res-outcome-label").textContent = "Stima in trentesimi";
    } else {
      outEl.textContent = passed ? "AMMESSO ✓" : "NON AMMESSO ✕";
      outEl.style.color = passed ? "var(--success)" : "var(--danger)";
      $("res-outcome-label").textContent = `Soglia 60% (${r.threshold}/${r.maxScore})`;
    }

    const retryBtn = $("btn-retry-errors");
    if (r.wrongIds.length > 0) {
      retryBtn.textContent = `Ripeti solo gli errori (${r.wrongIds.length})`;
      retryBtn.classList.remove("hidden");
    } else {
      retryBtn.classList.add("hidden");
    }

    // Topic breakdown
    const topicsEl = $("res-topics");
    topicsEl.innerHTML = "";
    CATEGORIES.forEach((c) => {
      const info = r.perCat[c.id];
      if (!info) return;
      const pct = Math.round((info.correct / info.total) * 100);
      const row = document.createElement("div");
      row.className = "topic-bar-row";
      row.innerHTML = `
        <div class="row-between" style="font-size:0.88rem;margin-bottom:0.2rem;">
          <span>${escapeHtml(c.name)}</span>
          <strong>${info.correct}/${info.total} (${pct}%)</strong>
        </div>
        <div class="progress-track" style="margin:0;">
          <div class="progress-fill" style="width:${pct}%;background:${pct >= 60 ? "var(--success)" : "var(--danger)"};"></div>
        </div>
      `;
      topicsEl.appendChild(row);
    });

    resultFilter = "all";
    document.querySelectorAll("#res-filter-pills .pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.rfilter === "all");
    });
    renderResultReviewList();
  }

  function renderResultReviewList() {
    if (!lastResult) return;
    const container = $("res-review-list");
    container.innerHTML = "";
    const s = lastResult.session;

    let count = 0;
    s.questionIds.forEach((qId, idx) => {
      const q = Q_BY_ID.get(qId);
      if (!q) return;
      const hasAns = Object.prototype.hasOwnProperty.call(s.answers, qId);
      const userVal = hasAns ? s.answers[qId] : null;
      const isCorrect = hasAns && userVal === q.answer;
      const isFlagged = s.flagged.includes(qId);

      if (resultFilter === "wrong" && (isCorrect || !hasAns)) return;
      if (resultFilter === "unanswered" && hasAns) return;
      if (resultFilter === "flagged" && !isFlagged) return;

      count += 1;
      const statusBadge = !hasAns
        ? `<span class="badge">Non risposta</span>`
        : isCorrect
        ? `<span class="badge badge-success">✓ Esatta</span>`
        : `<span class="badge badge-danger">✕ Errata</span>`;

      const flagBadge = isFlagged ? `<span class="badge badge-warning">⚑ Segnalata</span>` : "";
      const userLabel = !hasAns ? "Nessuna risposta" : userVal ? "VERO" : "FALSO";
      const boxClass = !hasAns ? "neutral" : isCorrect ? "ok" : "ko";

      const div = document.createElement("div");
      div.className = "browse-item";
      div.innerHTML = `
        <div class="row-between" style="margin-bottom:0.45rem;">
          <strong>#${idx + 1} · Domanda #${q.id} — ${escapeHtml(q.title)}</strong>
          <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">${flagBadge}${statusBadge}</div>
        </div>
        <p style="margin:0.4rem 0;">${q.statement}</p>
        <p class="soft" style="margin:0.3rem 0;"><strong>Tua risposta:</strong> ${userLabel}</p>
        <div class="explanation-box ${boxClass}" style="margin-top:0.6rem;">
          ${buildExplanationHTML(q, !hasAns ? "neutral" : isCorrect ? "ok" : "ko", userVal)}
        </div>
      `;
      container.appendChild(div);
    });

    if (count === 0) {
      container.innerHTML = `<p class="soft" style="margin:0;">Nessuna domanda corrisponde al filtro selezionato.</p>`;
    }
  }

  // ------------------------- Archive Logic -------------------------
  function initArchiveUI() {
    const pills = $("archive-cat-pills");
    pills.innerHTML = `<button type="button" class="pill active" data-acat="all">Tutti gli argomenti</button>`;
    CATEGORIES.forEach((c) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "pill";
      b.dataset.acat = c.id;
      b.textContent = c.name;
      pills.appendChild(b);
    });

    pills.querySelectorAll(".pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        archiveState.cat = btn.dataset.acat;
        pills.querySelectorAll(".pill").forEach((b) => b.classList.toggle("active", b === btn));
        renderArchive();
      });
    });

    $("archive-search").addEventListener("input", (e) => {
      archiveState.search = e.target.value.trim().toLowerCase();
      renderArchive();
    });
    $("archive-status-filter").addEventListener("change", (e) => {
      archiveState.status = e.target.value;
      renderArchive();
    });
    $("archive-vf-filter").addEventListener("change", (e) => {
      archiveState.vf = e.target.value;
      renderArchive();
    });
    $("archive-show-answers").addEventListener("change", (e) => {
      archiveState.showAnswers = e.target.checked;
      renderArchive();
    });
  }

  function renderArchive() {
    const listEl = $("archive-list");
    listEl.innerHTML = "";

    const filtered = QUESTIONS.filter((q) => {
      if (archiveState.cat !== "all" && q.cat !== archiveState.cat) return false;
      if (archiveState.vf === "true" && !q.answer) return false;
      if (archiveState.vf === "false" && q.answer) return false;

      const st = getQStatus(q.id);
      if (archiveState.status === "wrong") {
        const qs = stats.questionStats[q.id];
        if (!qs || (!qs.lastWrong && qs.wrong === 0)) return false;
      } else if (archiveState.status === "unseen") {
        if (st !== "unseen") return false;
      } else if (archiveState.status === "bookmarked") {
        if (!isBookmarked(q.id)) return false;
      } else if (archiveState.status === "sim") {
        if (!q.sim) return false;
      }

      if (archiveState.search) {
        const hay = `${q.id} ${q.title} ${q.statement} ${q.explanation} ${q.ref}`.toLowerCase();
        if (!hay.includes(archiveState.search)) return false;
      }
      return true;
    });

    $("archive-count-label").textContent = `${filtered.length} di ${QUESTIONS.length} domande visualizzate`;

    filtered.forEach((q) => {
      const cat = CAT_BY_ID.get(q.cat);
      const st = getQStatus(q.id);
      const stBadge =
        st === "unseen"
          ? `<span class="badge">Mai vista</span>`
          : st === "wrong"
          ? `<span class="badge badge-danger">Errata</span>`
          : `<span class="badge badge-success">Corretta</span>`;

      const simBadge = q.sim ? `<span class="badge badge-warning">Simulazione</span>` : "";
      const ansBadge = archiveState.showAnswers
        ? q.answer
          ? `<span class="badge badge-success">VERO</span>`
          : `<span class="badge badge-danger">FALSO</span>`
        : "";
      const bm = isBookmarked(q.id);
      const isExp = archiveState.expanded.has(q.id);

      const item = document.createElement("div");
      item.className = "browse-item";
      item.innerHTML = `
        <div class="row-between" style="margin-bottom:0.4rem;">
          <div>
            <strong>${q.id}. ${escapeHtml(q.title)}</strong>
            <div class="soft">${cat ? escapeHtml(cat.name) : q.cat}</div>
          </div>
          <div style="display:flex;align-items:center;gap:0.35rem;flex-wrap:wrap;">
            ${simBadge}
            ${ansBadge}
            ${stBadge}
            <button type="button" class="icon-btn btn-sm ${bm ? "active" : ""}" data-bm="${q.id}" title="Segnalibro">${bm ? "★" : "☆"}</button>
          </div>
        </div>
        <p style="margin:0.55rem 0 0.7rem;">${q.statement}</p>
        <button type="button" class="btn btn-sm" data-exp="${q.id}">${isExp ? "Nascondi spiegazione" : "Mostra spiegazione completa"}</button>
        <div class="explanation-box neutral ${isExp ? "" : "hidden"}" style="margin-top:0.7rem;">
          ${buildExplanationHTML(q, "neutral", null)}
        </div>
      `;

      item.querySelector(`[data-bm="${q.id}"]`).addEventListener("click", () => {
        toggleBookmark(q.id);
        renderArchive();
      });

      item.querySelector(`[data-exp="${q.id}"]`).addEventListener("click", () => {
        if (archiveState.expanded.has(q.id)) archiveState.expanded.delete(q.id);
        else archiveState.expanded.add(q.id);
        renderArchive();
      });

      listEl.appendChild(item);
    });

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="card"><p class="soft" style="margin:0;">Nessuna domanda trovata con i filtri attuali.</p></div>`;
    }
  }

  // ------------------------- Stats Logic -------------------------
  function renderStats() {
    let seen = 0;
    let totAttempts = 0;
    let totCorrect = 0;

    QUESTIONS.forEach((q) => {
      const qs = stats.questionStats[q.id];
      if (qs && qs.attempts > 0) {
        seen += 1;
        totAttempts += qs.attempts;
        totCorrect += qs.correct;
      }
    });

    const globalAcc = totAttempts > 0 ? Math.round((totCorrect / totAttempts) * 100) : 0;
    $("st-seen").textContent = `${seen} / ${QUESTIONS.length}`;
    $("st-acc").textContent = `${globalAcc}%`;
    $("st-sessions").textContent = stats.sessions.length;

    if (stats.sessions.length > 0) {
      const avgAcc =
        Math.round(
          (stats.sessions.reduce((acc, s) => acc + s.accuracy, 0) / stats.sessions.length) * 10
        ) / 10;
      $("st-avg").textContent = `${avgAcc}%`;
    } else {
      $("st-avg").textContent = "—";
    }

    // Per category
    const stTopics = $("st-topics");
    stTopics.innerHTML = "";
    CATEGORIES.forEach((c) => {
      const catQs = QUESTIONS.filter((q) => q.cat === c.id);
      let catSeen = 0;
      let catAtt = 0;
      let catCorr = 0;
      catQs.forEach((q) => {
        const qs = stats.questionStats[q.id];
        if (qs && qs.attempts > 0) {
          catSeen += 1;
          catAtt += qs.attempts;
          catCorr += qs.correct;
        }
      });
      const pct = catAtt > 0 ? Math.round((catCorr / catAtt) * 100) : 0;
      const row = document.createElement("div");
      row.className = "topic-bar-row";
      row.innerHTML = `
        <div class="row-between" style="font-size:0.86rem;margin-bottom:0.2rem;">
          <span>${escapeHtml(c.name)}</span>
          <span class="soft">${catSeen}/${catQs.length} viste · <strong>${pct}%</strong></span>
        </div>
        <div class="progress-track" style="margin:0;">
          <div class="progress-fill" style="width:${pct}%;"></div>
        </div>
      `;
      stTopics.appendChild(row);
    });

    // Hardest questions
    const hardest = QUESTIONS.filter((q) => stats.questionStats[q.id] && stats.questionStats[q.id].wrong > 0)
      .sort((a, b) => stats.questionStats[b.id].wrong - stats.questionStats[a.id].wrong)
      .slice(0, 10);

    const hardestEl = $("st-hardest");
    const practiceBtn = $("btn-practice-hardest");
    if (hardest.length === 0) {
      hardestEl.innerHTML = `<p class="soft" style="margin:0;">Nessun errore registrato finora.</p>`;
      practiceBtn.classList.add("hidden");
    } else {
      practiceBtn.classList.remove("hidden");
      hardestEl.innerHTML = hardest
        .map((q) => {
          const qs = stats.questionStats[q.id];
          return `<div style="padding:0.45rem 0;border-bottom:1px solid var(--border);font-size:0.88rem;">
            <strong>#${q.id} · ${escapeHtml(q.title)}</strong>
            <span class="badge badge-danger" style="margin-left:0.35rem;">${qs.wrong} err. / ${qs.attempts} tent.</span>
          </div>`;
        })
        .join("");
    }

    // Session history
    const histEl = $("st-history");
    if (stats.sessions.length === 0) {
      histEl.innerHTML = `<p class="soft" style="margin:0;">Nessuna sessione completata.</p>`;
    } else {
      histEl.innerHTML = `
        <table>
          <thead>
            <tr>
              <th>Data</th>
              <th>Modalità</th>
              <th>Punteggio</th>
              <th>Esatte / Errate / Vuote</th>
              <th>Accuratezza</th>
              <th>Tempo</th>
            </tr>
          </thead>
          <tbody>
            ${stats.sessions
              .map((s) => {
                const d = new Date(s.date).toLocaleString("it-IT", {
                  day: "2-digit",
                  month: "2-digit",
                  hour: "2-digit",
                  minute: "2-digit"
                });
                const m = s.mode === "exam" ? "Esame" : "Studio";
                return `<tr>
                  <td>${d}</td>
                  <td>${m} (${escapeHtml(s.scoring)})</td>
                  <td><strong>${s.score} / ${s.maxScore}</strong></td>
                  <td>${s.correct} / ${s.wrong} / ${s.blank}</td>
                  <td>${s.accuracy}%</td>
                  <td>${formatMMSS(s.elapsedSec)}</td>
                </tr>`;
              })
              .join("")}
          </tbody>
        </table>
      `;
    }
  }

  // ------------------------- Event Wiring -------------------------
  function initGlobalEvents() {
    $("theme-toggle").addEventListener("click", toggleTheme);

    document.querySelectorAll(".nav-tabs .tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchTab(btn.dataset.tab);
      });
    });

    // Quiz buttons
    $("btn-opt-v").addEventListener("click", () => handleAnswerSelection(true));
    $("btn-opt-f").addEventListener("click", () => handleAnswerSelection(false));

    $("btn-prev-q").addEventListener("click", () => {
      if (!activeSession || activeSession.currentIndex <= 0) return;
      activeSession.currentIndex -= 1;
      saveActiveSession();
      renderQuizQuestion();
    });

    $("btn-next-q").addEventListener("click", () => {
      if (!activeSession || activeSession.currentIndex >= activeSession.questionIds.length - 1) return;
      activeSession.currentIndex += 1;
      saveActiveSession();
      renderQuizQuestion();
    });

    $("btn-bookmark-q").addEventListener("click", () => {
      if (!activeSession) return;
      const qId = activeSession.questionIds[activeSession.currentIndex];
      toggleBookmark(qId);
      renderQuizQuestion();
    });

    $("btn-flag-q").addEventListener("click", () => {
      if (!activeSession) return;
      const qId = activeSession.questionIds[activeSession.currentIndex];
      if (activeSession.flagged.includes(qId)) {
        activeSession.flagged = activeSession.flagged.filter((x) => x !== qId);
      } else {
        activeSession.flagged.push(qId);
      }
      saveActiveSession();
      renderQuizQuestion();
    });

    $("btn-finish-quiz").addEventListener("click", () => finishQuiz(false));

    // Results buttons
    $("btn-new-session").addEventListener("click", () => switchTab("setup"));
    $("btn-retry-errors").addEventListener("click", () => {
      if (!lastResult || lastResult.wrongIds.length === 0) return;
      const ids = setupState.shuffleQ ? shuffleArray(lastResult.wrongIds) : lastResult.wrongIds.slice();
      startQuizSession(ids);
    });

    document.querySelectorAll("#res-filter-pills .pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        resultFilter = btn.dataset.rfilter;
        document.querySelectorAll("#res-filter-pills .pill").forEach((b) => b.classList.toggle("active", b === btn));
        renderResultReviewList();
      });
    });

    // Stats buttons
    $("btn-export-stats").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(stats, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "statistiche-quiz-complementi-reti.json";
      a.click();
      URL.revokeObjectURL(url);
    });

    $("btn-import-stats").addEventListener("click", () => {
      $("import-stats-file").click();
    });

    $("import-stats-file").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed || typeof parsed !== "object") throw new Error("Invalid");
          stats = {
            questionStats: parsed.questionStats || {},
            bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
            sessions: Array.isArray(parsed.sessions) ? parsed.sessions : []
          };
          saveStats();
          renderStats();
          updateSetupCounts();
        } catch {
          window.alert("File JSON non valido.");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    $("btn-reset-stats").addEventListener("click", () => {
      if (!window.confirm("Sei sicuro di voler azzerare tutte le statistiche, i segnalibri e lo storico?")) return;
      stats = defaultStats();
      saveStats();
      renderStats();
      updateSetupCounts();
    });

    $("btn-practice-hardest").addEventListener("click", () => {
      const wrongIds = QUESTIONS.filter((q) => stats.questionStats[q.id] && stats.questionStats[q.id].wrong > 0).map(
        (q) => q.id
      );
      if (wrongIds.length === 0) return;
      startQuizSession(shuffleArray(wrongIds));
    });

    // Keyboard shortcuts during active quiz
    document.addEventListener("keydown", (e) => {
      const quizVisible = !$("view-quiz").classList.contains("hidden");
      if (!quizVisible || !activeSession) return;
      const tag = (e.target && e.target.tagName) || "";
      if (["INPUT", "TEXTAREA", "SELECT"].includes(tag)) return;

      const k = e.key.toLowerCase();
      if (k === "v" || k === "1") {
        e.preventDefault();
        handleAnswerSelection(true);
      } else if (k === "f" || k === "2") {
        e.preventDefault();
        handleAnswerSelection(false);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        $("btn-prev-q").click();
      } else if (e.key === "ArrowRight" || e.key === "Enter") {
        e.preventDefault();
        $("btn-next-q").click();
      } else if (k === "r") {
        e.preventDefault();
        $("btn-flag-q").click();
      } else if (k === "b") {
        e.preventDefault();
        $("btn-bookmark-q").click();
      }
    });
  }

  // ------------------------- Boot -------------------------
  initTheme();
  initSetupUI();
  initArchiveUI();
  initGlobalEvents();
  switchTab("setup");
})();
