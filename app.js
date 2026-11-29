(() => {
  const STORAGE_KEY = "academia_4eso_state_v2";

  const AVATARS = ["🦊", "🎧", "⚡", "🪐", "🎮", "🔥", "🌙", "🧠"];
  const THEMES = [
    { id: "cyber", name: "Cyber Studio (Defecto)", cssClass: "", priceEur: 0, desc: "Oscuro azul-neón con acentos cian y violeta." },
    { id: "solar", name: "Sunset Forge", cssClass: "theme-solar", priceEur: 6, desc: "Tonos ámbar, coral y dorado cálido." },
    { id: "emerald", name: "Bio Grid", cssClass: "theme-emerald", priceEur: 6, desc: "Verde esmeralda y cian de alto contraste." },
    { id: "crimson", name: "Neon Crimson", cssClass: "theme-crimson", priceEur: 8, desc: "Rosa carmesí y púrpura de estilo nocturno." }
  ];

  const DEFAULT_VOUCHERS = [
    { id: "v1", title: "Elegir peli o serie de la noche", costEur: 8, desc: "Vale pactable para elegir plan de pantalla en casa." },
    { id: "v2", title: "Tarde sin tareas extra", costEur: 12, desc: "Canjeable cuando no haya entregas pendientes." },
    { id: "v3", title: "Capricho dulce o merienda especial", costEur: 10, desc: "Vale de recompensa por constancia en el estudio." }
  ];

  const DEFAULT_VIDEOS = [
    {
      title: "Ecuaciones y funciones en 4.º ESO (Repaso rápido)",
      subject: "Matemáticas",
      url: "https://www.youtube.com/results?search_query=ecuaciones+funciones+4+eso",
      note: "Búsqueda rápida de videotutoriales visuales de 4.º ESO."
    },
    {
      title: "Pronoms febles i ortografia en valencià",
      subject: "Valencià",
      url: "https://www.youtube.com/results?search_query=pronoms+febles+valencia+eso",
      note: "Repaso audiovisual de pronombres débiles y normativa."
    },
    {
      title: "Genética mendeliana y ADN explicado claro",
      subject: "Biología",
      url: "https://www.youtube.com/results?search_query=genetica+mendeliana+adn+4+eso",
      note: "Esquemas de cuadros de Punnett, alelos y ADN."
    }
  ];

  function defaultState() {
    return {
      studentName: "Estudiante 4.º ESO",
      avatar: "⚡",
      themeId: "cyber",
      unlockedThemes: ["cyber"],
      euros: 10,
      xp: 0,
      streak: 1,
      lastActiveDay: new Date().toISOString().slice(0, 10),
      completedQuestions: 0,
      correctQuestions: 0,
      cityTiles: window.CityBuilder.createEmptyTiles(),
      cityCredits: 2,
      vouchers: DEFAULT_VOUCHERS,
      videos: DEFAULT_VIDEOS,
      subjectProgress: {}
    };
  }

  let state = loadState();
  let currentView = "dashboard";
  let currentSubjectId = "matematicas";
  let currentTopicIndex = 0;
  let currentMode = "study";
  let allHidden = false;

  let activeQuestion = null;
  let answeredCurrent = false;
  let hintVisible = false;

  let examQuestions = [];
  let examIndex = 0;
  let examScore = 0;
  let examFinished = false;

  let selectedTileIndex = 0;
  let selectedBlueprintId = window.CityBuilder.BUILDINGS[0].id;
  let cityChallengeQuestion = null;
  let cityChallengeAnswered = false;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        ...defaultState(),
        ...parsed,
        cityTiles: Array.isArray(parsed.cityTiles) && parsed.cityTiles.length === window.CityBuilder.GRID_SIZE
          ? parsed.cityTiles
          : window.CityBuilder.createEmptyTiles()
      };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("No se pudo guardar en localStorage:", e);
    }
    renderHUD();
  }

  function toast(msg) {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }

  function getLevelInfo(xp) {
    const level = Math.floor(xp / 120) + 1;
    const currentInLevel = xp % 120;
    const pct = Math.round((currentInLevel / 120) * 100);
    return { level, currentInLevel, pct };
  }

  function applyTheme() {
    const themeObj = THEMES.find(t => t.id === state.themeId) || THEMES[0];
    document.body.className = themeObj.cssClass || "";
  }

  function renderHUD() {
    applyTheme();
    const lvl = getLevelInfo(state.xp);
    const nameEl = document.getElementById("hudStudentName");
    const avatarEl = document.getElementById("hudAvatar");
    const eurosEl = document.getElementById("hudEuros");
    const xpEl = document.getElementById("hudXp");
    const streakEl = document.getElementById("hudStreak");

    if (nameEl) nameEl.textContent = state.studentName;
    if (avatarEl) avatarEl.textContent = state.avatar;
    if (eurosEl) eurosEl.textContent = `${Number(state.euros || 0).toFixed(2).replace(".", ",")} €`;
    if (xpEl) xpEl.textContent = `Nv.${lvl.level} · ${state.xp} XP`;
    if (streakEl) streakEl.textContent = `${state.streak}d racha`;
  }

  function getAllSubjects() {
    const dict = window.SUBJECTS_DATA || {};
    const order = ["matematicas", "lengua", "valenciano", "ingles", "ingles_oral", "biologia", "historia", "fopp"];
    return order.map(id => dict[id]).filter(Boolean);
  }

  function getSubject(id) {
    return (window.SUBJECTS_DATA || {})[id] || getAllSubjects()[0];
  }

  function getSubjectMastery(subj) {
    const prog = state.subjectProgress[subj.id] || { answered: 0, correct: 0 };
    const target = Math.max(6, (subj.topics || []).length * 3);
    const pct = Math.min(100, Math.round((prog.correct / target) * 100));
    return { ...prog, pct };
  }

  function switchView(viewName) {
    currentView = viewName;
    document.querySelectorAll(".view-section").forEach(sec => {
      sec.classList.toggle("active", sec.id === `view-${viewName}`);
    });
    document.querySelectorAll(".nav-tab").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });

    if (viewName === "dashboard") renderDashboard();
    if (viewName === "subject") renderSubjectWorkspace();
    if (viewName === "city") renderCityBuilder();
    if (viewName === "shop") renderShop();
    if (viewName === "videos") renderVideos();
  }

  function renderDashboard() {
    const grid = document.getElementById("subjectsGrid");
    if (!grid) return;
    const subjects = getAllSubjects();
    grid.innerHTML = subjects.map(subj => {
      const m = getSubjectMastery(subj);
      return `
        <div class="card subject-card" style="--subj-color:${subj.color}" data-action="open-subject" data-subj="${subj.id}">
          <div>
            <div class="subj-header">
              <div class="subj-icon">${subj.icon}</div>
              <span class="subj-tag">${subj.shortTag}</span>
            </div>
            <h3 class="subj-title">${subj.name}</h3>
            <p class="subj-desc mt-2">${subj.description}</p>
          </div>
          <div>
            <div class="flex-between mb-2" style="font-size:0.78rem;">
              <span class="muted">${(subj.topics || []).length} temas</span>
              <span style="font-weight:700; color:${subj.color};">${m.pct}% dominio</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${m.pct}%;"></div>
            </div>
          </div>
        </div>
      `;
    }).join("");

    const cityStats = window.CityBuilder.computeCityStats(state.cityTiles);
    const acc = state.completedQuestions > 0
      ? Math.round((state.correctQuestions / state.completedQuestions) * 100)
      : 0;

    const sumBox = document.getElementById("quickSummaryStats");
    if (sumBox) {
      sumBox.innerHTML = `
        <div class="card-elevated">
          <div class="muted" style="font-size:0.78rem;">PREGUNTAS RESUELTAS</div>
          <div style="font-size:1.35rem; font-weight:800; font-family:var(--font-mono); margin-top:4px;">${state.completedQuestions}</div>
          <div class="muted" style="font-size:0.78rem;">Acierto global: ${acc}%</div>
        </div>
        <div class="card-elevated">
          <div class="muted" style="font-size:0.78rem;">DISTRITO URBANO 4ESO</div>
          <div style="font-size:1.35rem; font-weight:800; font-family:var(--font-mono); margin-top:4px; color:var(--accent-primary);">${cityStats.builtCount} / ${window.CityBuilder.GRID_SIZE} parcelas</div>
          <div class="muted" style="font-size:0.78rem;">Población: ${cityStats.population} hab · Prestigio ${cityStats.prestige}</div>
        </div>
        <div class="card-elevated">
          <div class="muted" style="font-size:0.78rem;">PLANOS DE CONSTRUCCIÓN</div>
          <div style="font-size:1.35rem; font-weight:800; font-family:var(--font-mono); margin-top:4px; color:#6ee7b7;">${state.cityCredits} planos</div>
          <div class="muted" style="font-size:0.78rem;">Gana planos acertando preguntas</div>
        </div>
      `;
    }
  }

  function openSubject(subjId) {
    currentSubjectId = subjId;
    currentTopicIndex = 0;
    currentMode = "study";
    allHidden = false;
    activeQuestion = null;
    examQuestions = [];
    switchView("subject");
  }

  function pickQuestionForTopic(topic, forceGenerator = false) {
    if (!topic) return null;
    if ((forceGenerator || Math.random() < 0.5) && typeof topic.generator === "function") {
      return topic.generator();
    }
    const qs = topic.questions || [];
    if (!qs.length && typeof topic.generator === "function") {
      return topic.generator();
    }
    if (!qs.length) return null;
    const base = qs[Math.floor(Math.random() * qs.length)];
    return { ...base };
  }

  function renderSubjectWorkspace() {
    const subj = getSubject(currentSubjectId);
    if (!subj) return;
    const topics = subj.topics || [];
    if (!topics[currentTopicIndex]) currentTopicIndex = 0;
    const topic = topics[currentTopicIndex];

    const headerEl = document.getElementById("workspaceHeader");
    if (headerEl) {
      headerEl.innerHTML = `
        <div class="flex-gap">
          <button type="button" class="btn btn-outline btn-sm" data-action="switch-view" data-view="dashboard">← Asignaturas</button>
          <span style="font-size:1.5rem;">${subj.icon}</span>
          <div>
            <h2 style="font-size:1.25rem; font-weight:800;">${subj.name}</h2>
            <div class="muted" style="font-size:0.82rem;">${subj.shortTag}</div>
          </div>
        </div>
        <div class="flex-gap">
          <button type="button" class="btn btn-success btn-sm" data-action="go-city" data-subj="${subj.id}">🏙️ Construir Ciudad con este tema</button>
        </div>
      `;
    }

    const pillsEl = document.getElementById("topicPills");
    if (pillsEl) {
      pillsEl.innerHTML = topics.map((t, idx) => `
        <button type="button" class="topic-pill ${idx === currentTopicIndex ? "active" : ""}" data-action="select-topic" data-index="${idx}">
          ${t.title}
        </button>
      `).join("");
    }

    const modeBar = document.getElementById("modeBar");
    if (modeBar) {
      modeBar.innerHTML = `
        <button type="button" class="btn ${currentMode === "study" ? "btn-primary" : "btn-outline"}" data-action="set-mode" data-mode="study">👁️ Modo Estudio (Ocultar / Ver)</button>
        <button type="button" class="btn ${currentMode === "practice" ? "btn-primary" : "btn-outline"}" data-action="set-mode" data-mode="practice">⚡ Práctica Infinita (+€ & Planos)</button>
        <button type="button" class="btn ${currentMode === "exam" ? "btn-primary" : "btn-outline"}" data-action="set-mode" data-mode="exam">📝 Simulacro del Tema (5 preg.)</button>
      `;
    }

    const bodyEl = document.getElementById("workspaceBody");
    if (!bodyEl || !topic) return;

    if (currentMode === "study") {
      renderStudyMode(bodyEl, subj, topic);
    } else if (currentMode === "practice") {
      if (!activeQuestion) {
        activeQuestion = pickQuestionForTopic(topic, false);
        answeredCurrent = false;
        hintVisible = false;
      }
      renderPracticeMode(bodyEl, subj, topic);
    } else if (currentMode === "exam") {
      renderExamMode(bodyEl, subj, topic);
    }
  }

  function renderStudyMode(container, subj, topic) {
    const cards = topic.flashcards || [];
    const isEnglish = subj.id === "ingles_oral" || subj.id === "ingles";
    const speakLang = isEnglish ? "en-GB" : "es-ES";
    const speakLabel = isEnglish ? "🔊 Escuchar resumen (EN)" : "🔊 Escuchar resumen";

    let speakingBlock = "";
    if (Array.isArray(topic.speakingPrompts) && topic.speakingPrompts.length) {
      speakingBlock = `
        <div class="card mt-4">
          <h4 style="font-weight:700; color:var(--accent-tertiary);">🎙️ Tarjetas de Speaking / Oral</h4>
          <div class="grid-2 mt-3">
            ${topic.speakingPrompts.map((sp, spIdx) => `
              <div class="card-elevated">
                <div style="font-weight:700; font-size:0.92rem;">${sp.title}</div>
                <p class="mt-2" style="font-style:italic; font-size:0.88rem;">"${sp.text}"</p>
                <div class="muted mt-2" style="font-size:0.78rem;">💡 ${sp.tip}</div>
                <div class="flex-gap mt-3">
                  <button type="button" class="btn btn-sm btn-primary" data-action="speak-prompt" data-prompt="${spIdx}" data-rate="0.95">▶ Audio normal</button>
                  <button type="button" class="btn btn-sm btn-outline" data-action="speak-prompt" data-prompt="${spIdx}" data-rate="0.72">🐢 Lento</button>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="card mb-3">
        <div class="flex-between">
          <div>
            <h3 style="font-size:1.08rem; font-weight:700;">${topic.title}</h3>
            <p class="muted mt-2" style="font-size:0.9rem;">${topic.summary}</p>
          </div>
          <div class="flex-gap">
            <button type="button" class="btn btn-sm btn-outline" data-action="speak-summary" data-lang="${speakLang}">${speakLabel}</button>
            <button type="button" class="btn btn-sm btn-outline" data-action="toggle-all-secrets">
              ${allHidden ? "👁️ Mostrar todas" : "🙈 Ocultar todas"}
            </button>
          </div>
        </div>
      </div>

      <div>
        ${cards.map((fc, idx) => `
          <div class="hide-reveal-item">
            <div class="hide-reveal-head">
              <span class="hide-reveal-concept">${idx + 1}. ${fc.concept}</span>
              <button type="button" class="btn btn-sm btn-outline" data-action="toggle-secret" data-index="${idx}">Alternar</button>
            </div>
            <div id="secret-box-${idx}" class="secret-box ${allHidden ? "masked" : ""}" data-action="toggle-secret" data-index="${idx}">
              <div class="secret-content">${fc.detail}</div>
            </div>
          </div>
        `).join("")}
      </div>

      ${speakingBlock}
    `;
  }

  function speakText(text, lang = "es-ES", rate = 1.0) {
    if (!("speechSynthesis" in window)) {
      toast("La síntesis de voz no está disponible en este navegador.");
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.rate = rate;
    window.speechSynthesis.speak(utter);
  }

  function toggleSingleSecret(idx) {
    const box = document.getElementById(`secret-box-${idx}`);
    if (box) box.classList.toggle("masked");
  }

  function toggleAllSecretCards() {
    allHidden = !allHidden;
    document.querySelectorAll(".secret-box").forEach(box => {
      box.classList.toggle("masked", allHidden);
    });
    renderSubjectWorkspace();
  }

  function rewardCorrectAnswer(subjId, eurGain = 0.5, xpGain = 15, planoGain = 1) {
    state.completedQuestions += 1;
    state.correctQuestions += 1;
    state.euros = +(state.euros + eurGain).toFixed(2);
    state.xp += xpGain;
    state.cityCredits += planoGain;

    if (!state.subjectProgress[subjId]) {
      state.subjectProgress[subjId] = { answered: 0, correct: 0 };
    }
    state.subjectProgress[subjId].answered += 1;
    state.subjectProgress[subjId].correct += 1;
    saveState();
  }

  function recordWrongAnswer(subjId) {
    state.completedQuestions += 1;
    if (!state.subjectProgress[subjId]) {
      state.subjectProgress[subjId] = { answered: 0, correct: 0 };
    }
    state.subjectProgress[subjId].answered += 1;
    saveState();
  }

  function renderPracticeMode(container, subj, topic) {
    const q = activeQuestion;
    if (!q) {
      container.innerHTML = `<div class="card"><p class="muted">No hay preguntas disponibles en este tema.</p></div>`;
      return;
    }

    container.innerHTML = `
      <div class="card">
        <div class="flex-between mb-2">
          <span class="badge-pill">⚡ Práctica · ${topic.title}</span>
          <span class="muted" style="font-size:0.82rem;">Acierto: +0,50 € · +15 XP · +1 Plano Ciudad</span>
        </div>
        <h3 style="font-size:1.1rem; font-weight:700; margin-top:8px;">${q.q}</h3>

        <div class="option-list">
          ${q.options.map((opt, idx) => {
            let cls = "option-btn";
            if (answeredCurrent) {
              if (idx === q.answer) cls += " correct";
              else if (idx === q.selectedIdx && idx !== q.answer) cls += " wrong";
            }
            return `<button type="button" class="${cls}" ${answeredCurrent ? "disabled" : ""} data-action="answer-practice" data-index="${idx}">${opt}</button>`;
          }).join("")}
        </div>

        <div class="flex-gap mt-4">
          ${q.hint && !answeredCurrent ? `<button type="button" class="btn btn-sm btn-outline" data-action="show-hint">💡 Ver pista</button>` : ""}
          ${answeredCurrent ? `<button type="button" class="btn btn-primary" data-action="next-practice">Siguiente pregunta →</button>` : ""}
        </div>

        ${hintVisible && !answeredCurrent ? `<div class="feedback-panel" style="border-left-color:var(--accent-warn);"><strong>Pista:</strong> ${q.hint}</div>` : ""}

        ${answeredCurrent ? `
          <div class="feedback-panel" style="border-left-color:${q.selectedIdx === q.answer ? "#10b981" : "#ef4444"};">
            <strong>${q.selectedIdx === q.answer ? "¡Correcto! Recompensa sumada." : "Respuesta revisada:"}</strong>
            <p class="mt-2">${q.explain || ""}</p>
          </div>
        ` : ""}
      </div>
    `;
  }

  function answerPractice(idx) {
    if (answeredCurrent || !activeQuestion) return;
    answeredCurrent = true;
    activeQuestion.selectedIdx = idx;
    const subj = getSubject(currentSubjectId);
    if (idx === activeQuestion.answer) {
      rewardCorrectAnswer(subj.id, 0.5, 15, 1);
      toast("¡Acierto! +0,50 € · +15 XP · +1 Plano de Ciudad");
    } else {
      recordWrongAnswer(subj.id);
      toast("Revisa la explicación y sigue sumando.");
    }
    renderSubjectWorkspace();
  }

  function nextPracticeQuestion() {
    const subj = getSubject(currentSubjectId);
    const topic = subj?.topics?.[currentTopicIndex];
    activeQuestion = pickQuestionForTopic(topic, true);
    answeredCurrent = false;
    hintVisible = false;
    renderSubjectWorkspace();
  }

  function startTopicExam() {
    const subj = getSubject(currentSubjectId);
    const topic = subj?.topics?.[currentTopicIndex];
    const pool = [];
    for (let i = 0; i < 5; i++) {
      const item = pickQuestionForTopic(topic, i % 2 === 1);
      if (item) pool.push(item);
    }
    examQuestions = pool;
    examIndex = 0;
    examScore = 0;
    examFinished = false;
  }

  function renderExamMode(container, subj, topic) {
    if (!examQuestions.length) startTopicExam();

    if (examFinished) {
      const total = examQuestions.length || 1;
      const nota10 = ((examScore / total) * 10).toFixed(1);
      container.innerHTML = `
        <div class="card">
          <span class="badge-pill">📝 Resultado del Simulacro</span>
          <h3 style="font-size:1.35rem; font-weight:800; margin-top:10px;">Has acertado ${examScore} de ${total} preguntas</h3>
          <p class="mt-2" style="font-size:1.05rem; color:var(--accent-primary); font-weight:700;">Calificación estimada: ${nota10} / 10</p>
          <div class="flex-gap mt-4">
            <button type="button" class="btn btn-primary" data-action="restart-exam">Repetir simulacro</button>
            <button type="button" class="btn btn-outline" data-action="set-mode" data-mode="study">Volver a estudiar</button>
          </div>
        </div>
      `;
      return;
    }

    const q = examQuestions[examIndex];
    container.innerHTML = `
      <div class="card">
        <div class="flex-between mb-2">
          <span class="badge-pill">Pregunta ${examIndex + 1} de ${examQuestions.length} · ${topic.title}</span>
          <span class="muted" style="font-size:0.84rem;">Aciertos: ${examScore}</span>
        </div>
        <h3 style="font-size:1.08rem; font-weight:700; margin-top:8px;">${q.q}</h3>
        <div class="option-list">
          ${q.options.map((opt, idx) => `<button type="button" class="option-btn" data-action="answer-exam" data-index="${idx}">${opt}</button>`).join("")}
        </div>
      </div>
    `;
  }

  function answerExam(idx) {
    const q = examQuestions[examIndex];
    const subj = getSubject(currentSubjectId);
    if (!q) return;
    if (idx === q.answer) {
      examScore += 1;
      rewardCorrectAnswer(subj.id, 0.5, 20, 1);
    } else {
      recordWrongAnswer(subj.id);
    }
    examIndex += 1;
    if (examIndex >= examQuestions.length) {
      examFinished = true;
      toast(`Simulacro completado: ${examScore}/${examQuestions.length}`);
    }
    renderSubjectWorkspace();
  }

  function setMode(mode) {
    currentMode = mode;
    if (mode === "practice") {
      const subj = getSubject(currentSubjectId);
      const topic = subj?.topics?.[currentTopicIndex];
      activeQuestion = pickQuestionForTopic(topic, false);
      answeredCurrent = false;
      hintVisible = false;
    } else if (mode === "exam") {
      startTopicExam();
    }
    renderSubjectWorkspace();
  }

  function selectTopic(idx) {
    currentTopicIndex = idx;
    activeQuestion = null;
    examQuestions = [];
    renderSubjectWorkspace();
  }

  // --- CITY BUILDER ---
  function goCityWithSubject(subjId) {
    currentSubjectId = subjId;
    cityChallengeQuestion = null;
    switchView("city");
  }

  function pickCityChallengeQuestion() {
    const subj = getSubject(currentSubjectId);
    const topics = subj?.topics || [];
    const topic = topics[Math.floor(Math.random() * topics.length)];
    cityChallengeQuestion = pickQuestionForTopic(topic, true);
    cityChallengeAnswered = false;
  }

  function renderCityBuilder() {
    const stats = window.CityBuilder.computeCityStats(state.cityTiles);
    const metricsEl = document.getElementById("cityMetrics");
    if (metricsEl) {
      metricsEl.innerHTML = `
        <div class="city-stat">
          <div class="city-stat-label">Población</div>
          <div class="city-stat-val">${stats.population}</div>
        </div>
        <div class="city-stat">
          <div class="city-stat-label">Prestigio</div>
          <div class="city-stat-val" style="color:var(--accent-primary);">${stats.prestige}</div>
        </div>
        <div class="city-stat">
          <div class="city-stat-label">Planos Disp.</div>
          <div class="city-stat-val" style="color:#6ee7b7;">${state.cityCredits}</div>
        </div>
        <div class="city-stat">
          <div class="city-stat-label">Bonus XP / Ciclo</div>
          <div class="city-stat-val" style="color:#d8b4fe;">+${stats.bonusXp}</div>
        </div>
      `;
    }

    const gridEl = document.getElementById("cityGrid");
    if (gridEl) {
      gridEl.innerHTML = state.cityTiles.map(tile => {
        const b = tile.buildingId ? window.CityBuilder.getBuilding(tile.buildingId) : null;
        const selCls = tile.index === selectedTileIndex ? "selected" : "";
        const builtCls = b ? "built" : "";
        return `
          <div class="city-tile ${selCls} ${builtCls}" data-action="select-tile" data-index="${tile.index}">
            ${b ? `<span class="city-tile-lvl">Nv.${tile.level}</span>` : ""}
            <span class="city-tile-emoji">${b ? b.emoji : "＋"}</span>
            <span class="city-tile-name">${b ? b.name : `P-${tile.index + 1}`}</span>
          </div>
        `;
      }).join("");
    }

    const bpEl = document.getElementById("cityBlueprints");
    if (bpEl) {
      bpEl.innerHTML = window.CityBuilder.BUILDINGS.map(b => `
        <button type="button" class="blueprint-btn ${b.id === selectedBlueprintId ? "active" : ""}" data-action="select-blueprint" data-bp="${b.id}">
          <div style="font-weight:700;">${b.emoji} ${b.name}</div>
          <div class="muted" style="font-size:0.72rem;">1 Plano · ${b.costEur} € · +${b.popGain} hab</div>
        </button>
      `).join("");
    }

    const tile = state.cityTiles[selectedTileIndex];
    const currentB = tile?.buildingId ? window.CityBuilder.getBuilding(tile.buildingId) : null;
    const selInfoEl = document.getElementById("selectedTileInfo");
    if (selInfoEl) {
      if (currentB) {
        selInfoEl.innerHTML = `
          <div class="flex-between">
            <div>
              <strong>${currentB.emoji} ${currentB.name} (Nivel ${tile.level})</strong>
              <p class="muted" style="font-size:0.8rem;">${currentB.desc}</p>
            </div>
            <div class="flex-gap">
              <button type="button" class="btn btn-sm btn-primary" data-action="upgrade-tile">⬆ Mejorar (1 Plano)</button>
              <button type="button" class="btn btn-sm btn-outline" data-action="demolish-tile">Demoler</button>
            </div>
          </div>
        `;
      } else {
        const bp = window.CityBuilder.getBuilding(selectedBlueprintId);
        selInfoEl.innerHTML = `
          <div class="flex-between">
            <div>
              <strong>Parcela #${selectedTileIndex + 1} libre</strong>
              <p class="muted" style="font-size:0.8rem;">Listo para levantar: ${bp.emoji} ${bp.name} (${bp.costEur} € + 1 Plano).</p>
            </div>
            <button type="button" class="btn btn-sm btn-primary" data-action="build-tile">🏗️ Construir aquí</button>
          </div>
        `;
      }
    }

    const subjSelect = document.getElementById("citySubjectSelect");
    const subjects = getAllSubjects();
    if (subjSelect) {
      subjSelect.innerHTML = subjects.map(s => `<option value="${s.id}" ${s.id === currentSubjectId ? "selected" : ""}>${s.icon} ${s.name}</option>`).join("");
    }

    if (!cityChallengeQuestion) pickCityChallengeQuestion();
    const qBox = document.getElementById("cityQuestionBox");
    if (qBox && cityChallengeQuestion) {
      const cq = cityChallengeQuestion;
      qBox.innerHTML = `
        <p style="font-weight:700; font-size:0.92rem;">${cq.q}</p>
        <div class="option-list">
          ${cq.options.map((opt, i) => {
            let cls = "option-btn";
            if (cityChallengeAnswered) {
              if (i === cq.answer) cls += " correct";
              else if (i === cq.selectedIdx && i !== cq.answer) cls += " wrong";
            }
            return `<button type="button" class="${cls}" ${cityChallengeAnswered ? "disabled" : ""} data-action="answer-city" data-index="${i}">${opt}</button>`;
          }).join("")}
        </div>
        ${cityChallengeAnswered ? `
          <div class="feedback-panel mt-3">
            <div>${cq.explain || ""}</div>
            <button type="button" class="btn btn-sm btn-primary mt-3" data-action="next-city-challenge">Siguiente reto de obra →</button>
          </div>
        ` : ""}
      `;
    }
  }

  function buildOnSelectedTile() {
    const tile = state.cityTiles[selectedTileIndex];
    if (!tile || tile.buildingId) return;
    const bp = window.CityBuilder.getBuilding(selectedBlueprintId);
    if (!bp) return;
    if (state.cityCredits < 1) {
      toast("Necesitas al menos 1 Plano. ¡Responde bien al reto de la derecha!");
      return;
    }
    if (state.euros < bp.costEur) {
      toast(`Te faltan euros (${bp.costEur} € requeridos).`);
      return;
    }
    state.cityCredits -= 1;
    state.euros = +(state.euros - bp.costEur).toFixed(2);
    tile.buildingId = bp.id;
    tile.level = 1;
    state.xp += 25;
    saveState();
    toast(`¡${bp.name} construido en la parcela #${selectedTileIndex + 1}! +25 XP`);
    renderCityBuilder();
  }

  function upgradeSelectedTile() {
    const tile = state.cityTiles[selectedTileIndex];
    if (!tile || !tile.buildingId) return;
    if (state.cityCredits < 1) {
      toast("Necesitas 1 Plano para mejorar este edificio.");
      return;
    }
    state.cityCredits -= 1;
    tile.level += 1;
    state.xp += 20;
    saveState();
    toast(`¡Edificio subido a Nivel ${tile.level}! +20 XP`);
    renderCityBuilder();
  }

  function demolishSelectedTile() {
    const tile = state.cityTiles[selectedTileIndex];
    if (!tile || !tile.buildingId) return;
    tile.buildingId = null;
    tile.level = 0;
    saveState();
    toast("Parcela despejada.");
    renderCityBuilder();
  }

  function answerCityChallenge(idx) {
    if (cityChallengeAnswered || !cityChallengeQuestion) return;
    cityChallengeAnswered = true;
    cityChallengeQuestion.selectedIdx = idx;
    if (idx === cityChallengeQuestion.answer) {
      rewardCorrectAnswer(currentSubjectId, 0.5, 15, 1);
      toast("¡Obra aprobada! +1 Plano de Ciudad · +0,50 € · +15 XP");
    } else {
      recordWrongAnswer(currentSubjectId);
      toast("No ha sumado plano esta vez. ¡Revisa y prueba otra!");
    }
    renderCityBuilder();
  }

  // --- SHOP & REWARDS ---
  function renderShop() {
    const themesBox = document.getElementById("shopThemesGrid");
    if (themesBox) {
      themesBox.innerHTML = THEMES.map(th => {
        const owned = state.unlockedThemes.includes(th.id);
        const active = state.themeId === th.id;
        return `
          <div class="card-elevated">
            <div style="font-weight:700;">${th.name}</div>
            <p class="muted mt-2" style="font-size:0.8rem;">${th.desc}</p>
            <div class="flex-between mt-3">
              <span style="font-family:var(--font-mono); font-weight:700; color:#6ee7b7;">${th.priceEur === 0 ? "Gratis" : `${th.priceEur} €`}</span>
              ${active
                ? `<span class="badge-pill">Activo</span>`
                : owned
                  ? `<button type="button" class="btn btn-sm btn-primary" data-action="equip-theme" data-theme="${th.id}">Activar</button>`
                  : `<button type="button" class="btn btn-sm btn-success" data-action="buy-theme" data-theme="${th.id}" data-cost="${th.priceEur}">Comprar</button>`
              }
            </div>
          </div>
        `;
      }).join("");
    }

    const vouchersBox = document.getElementById("shopVouchersGrid");
    if (vouchersBox) {
      vouchersBox.innerHTML = state.vouchers.map(v => `
        <div class="card-elevated">
          <div style="font-weight:700;">🎟️ ${v.title}</div>
          <p class="muted mt-2" style="font-size:0.8rem;">${v.desc}</p>
          <div class="flex-between mt-3">
            <span style="font-family:var(--font-mono); font-weight:700; color:#6ee7b7;">${v.costEur} €</span>
            <button type="button" class="btn btn-sm btn-primary" data-action="redeem-voucher" data-id="${v.id}">Canjear vale</button>
          </div>
        </div>
      `).join("");
    }
  }

  function buyTheme(themeId, cost) {
    if (state.euros < cost) {
      toast("No tienes suficientes euros todavía.");
      return;
    }
    state.euros = +(state.euros - cost).toFixed(2);
    if (!state.unlockedThemes.includes(themeId)) state.unlockedThemes.push(themeId);
    state.themeId = themeId;
    saveState();
    toast("¡Tema desbloqueado y activado!");
    renderShop();
  }

  function equipTheme(themeId) {
    if (!state.unlockedThemes.includes(themeId)) return;
    state.themeId = themeId;
    saveState();
    toast("Tema visual actualizado.");
    renderShop();
  }

  function addCustomVoucher() {
    const titleInput = document.getElementById("newVoucherTitle");
    const costInput = document.getElementById("newVoucherCost");
    const title = (titleInput?.value || "").trim();
    const cost = Math.max(1, Number(costInput?.value || 5));
    if (!title) {
      toast("Escribe el nombre del vale.");
      return;
    }
    state.vouchers.push({
      id: "v_" + Date.now(),
      title,
      costEur: cost,
      desc: "Vale personalizado añadido en casa."
    });
    titleInput.value = "";
    saveState();
    toast("Vale añadido a la tienda.");
    renderShop();
  }

  function redeemVoucher(id) {
    const v = state.vouchers.find(item => item.id === id);
    if (!v) return;
    if (state.euros < v.costEur) {
      toast(`Necesitas ${v.costEur} € para canjear este vale.`);
      return;
    }
    state.euros = +(state.euros - v.costEur).toFixed(2);
    saveState();
    toast(`¡Vale canjeado: "${v.title}"! Enseñadlo en casa.`);
  }

  // --- VIDEOS & RESOURCES ---
  function renderVideos() {
    const list = document.getElementById("videosGrid");
    if (!list) return;
    list.innerHTML = state.videos.map((vid, idx) => `
      <div class="card-elevated">
        <div class="flex-between">
          <span class="badge-pill">${vid.subject || "4.º ESO"}</span>
          <button type="button" class="btn btn-sm btn-outline" data-action="remove-video" data-index="${idx}">✕</button>
        </div>
        <h4 style="font-weight:700; margin-top:10px;">${vid.title}</h4>
        <p class="muted mt-2" style="font-size:0.82rem;">${vid.note || ""}</p>
        <a class="btn btn-sm btn-primary mt-3" href="${vid.url}" target="_blank" rel="noopener noreferrer">Abrir recurso ↗</a>
      </div>
    `).join("");
  }

  function addVideoResource() {
    const titleEl = document.getElementById("vidTitleInput");
    const subjEl = document.getElementById("vidSubjInput");
    const urlEl = document.getElementById("vidUrlInput");
    const noteEl = document.getElementById("vidNoteInput");

    const title = (titleEl?.value || "").trim();
    const url = (urlEl?.value || "").trim();
    if (!title || !url) {
      toast("Indica al menos un título y un enlace.");
      return;
    }
    state.videos.unshift({
      title,
      subject: (subjEl?.value || "4.º ESO").trim(),
      url,
      note: (noteEl?.value || "").trim()
    });
    titleEl.value = "";
    urlEl.value = "";
    noteEl.value = "";
    saveState();
    toast("Recurso añadido.");
    renderVideos();
  }

  // --- PROFILE & EXPORT/IMPORT ---
  function openProfileModal() {
    const modal = document.getElementById("profileModal");
    if (!modal) return;
    document.getElementById("profileNameInput").value = state.studentName;
    const avPicker = document.getElementById("avatarPicker");
    if (avPicker) {
      avPicker.innerHTML = AVATARS.map(av => `
        <button type="button" class="btn btn-sm ${state.avatar === av ? "btn-primary" : "btn-outline"}" data-action="pick-avatar" data-avatar="${av}">${av}</button>
      `).join("");
    }
    modal.classList.add("open");
  }

  function closeProfileModal() {
    document.getElementById("profileModal")?.classList.remove("open");
  }

  function saveProfileModal() {
    const val = (document.getElementById("profileNameInput")?.value || "").trim();
    if (val) state.studentName = val;
    saveState();
    closeProfileModal();
    toast("Perfil actualizado.");
  }

  function exportProgress() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "academia-4eso-progreso.json";
    a.click();
    URL.revokeObjectURL(url);
    toast("Progreso exportado en JSON.");
  }

  function importProgress(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        state = { ...defaultState(), ...parsed };
        saveState();
        renderDashboard();
        renderCityBuilder();
        toast("Progreso importado correctamente.");
      } catch {
        toast("El archivo JSON no es válido.");
      }
    };
    reader.readAsText(file);
  }

  function resetAllProgress() {
    state = defaultState();
    saveState();
    renderDashboard();
    renderCityBuilder();
    toast("Progreso reiniciado.");
  }

  // Central click delegation so every button/tile works reliably
  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-action]");
    if (!target) return;

    const action = target.dataset.action;

    if (action === "switch-view") {
      switchView(target.dataset.view);
    } else if (action === "open-profile") {
      openProfileModal();
    } else if (action === "close-profile") {
      closeProfileModal();
    } else if (action === "pick-avatar") {
      state.avatar = target.dataset.avatar;
      openProfileModal();
    } else if (action === "save-profile") {
      saveProfileModal();
    } else if (action === "export-progress") {
      exportProgress();
    } else if (action === "reset-progress") {
      resetAllProgress();
    } else if (action === "open-subject") {
      openSubject(target.dataset.subj);
    } else if (action === "go-city") {
      goCityWithSubject(target.dataset.subj);
    } else if (action === "select-topic") {
      selectTopic(Number(target.dataset.index));
    } else if (action === "set-mode") {
      setMode(target.dataset.mode);
    } else if (action === "speak-summary") {
      const subj = getSubject(currentSubjectId);
      const topic = subj?.topics?.[currentTopicIndex];
      if (topic) speakText(topic.summary, target.dataset.lang || "es-ES", 1.0);
    } else if (action === "speak-prompt") {
      const subj = getSubject(currentSubjectId);
      const topic = subj?.topics?.[currentTopicIndex];
      const sp = topic?.speakingPrompts?.[Number(target.dataset.prompt)];
      if (sp) speakText(sp.text, "en-GB", Number(target.dataset.rate || 0.95));
    } else if (action === "toggle-all-secrets") {
      toggleAllSecretCards();
    } else if (action === "toggle-secret") {
      toggleSingleSecret(Number(target.dataset.index));
    } else if (action === "answer-practice") {
      answerPractice(Number(target.dataset.index));
    } else if (action === "show-hint") {
      hintVisible = true;
      renderSubjectWorkspace();
    } else if (action === "next-practice") {
      nextPracticeQuestion();
    } else if (action === "answer-exam") {
      answerExam(Number(target.dataset.index));
    } else if (action === "restart-exam") {
      startTopicExam();
      renderSubjectWorkspace();
    } else if (action === "select-tile") {
      selectedTileIndex = Number(target.dataset.index);
      renderCityBuilder();
    } else if (action === "select-blueprint") {
      selectedBlueprintId = target.dataset.bp;
      renderCityBuilder();
    } else if (action === "build-tile") {
      buildOnSelectedTile();
    } else if (action === "upgrade-tile") {
      upgradeSelectedTile();
    } else if (action === "demolish-tile") {
      demolishSelectedTile();
    } else if (action === "answer-city") {
      answerCityChallenge(Number(target.dataset.index));
    } else if (action === "next-city-challenge") {
      pickCityChallengeQuestion();
      renderCityBuilder();
    } else if (action === "buy-theme") {
      buyTheme(target.dataset.theme, Number(target.dataset.cost));
    } else if (action === "equip-theme") {
      equipTheme(target.dataset.theme);
    } else if (action === "add-voucher") {
      addCustomVoucher();
    } else if (action === "redeem-voucher") {
      redeemVoucher(target.dataset.id);
    } else if (action === "add-video") {
      addVideoResource();
    } else if (action === "remove-video") {
      state.videos.splice(Number(target.dataset.index), 1);
      saveState();
      renderVideos();
    }
  });

  document.addEventListener("change", (event) => {
    if (event.target && event.target.id === "citySubjectSelect") {
      currentSubjectId = event.target.value;
      pickCityChallengeQuestion();
      renderCityBuilder();
    } else if (event.target && event.target.id === "importJsonInput") {
      importProgress(event);
    }
  });

  function init() {
    renderHUD();
    renderDashboard();
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  }

  window.addEventListener("DOMContentLoaded", init);
})();
