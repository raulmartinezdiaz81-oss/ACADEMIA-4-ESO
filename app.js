(() => {
  const STORAGE_KEY = "academia_4eso_state_v5";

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

  const WINDOW_PEOPLE = ["🧑", "👩", "🧔", "👧", "🧒", "🧑‍🔬", "🎧"];
  const BIRD_ICONS = ["🕊️", "🦅", "🐦", "🦉"];
  const TIME_PHASES = [
    { id: "dawn", label: "Amanecer", icon: "🌅", windowLitProb: 0.45, skyTint: "dawn" },
    { id: "day", label: "Día despejado", icon: "☀️", windowLitProb: 0.28, skyTint: "day" },
    { id: "sunset", label: "Atardecer dorado", icon: "🌇", windowLitProb: 0.65, skyTint: "sunset" },
    { id: "night", label: "Noche estrellada", icon: "🌙", windowLitProb: 0.88, skyTint: "night" }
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
      towerFloors: window.CityBuilder.createEmptyFloors(),
      spireLevel: 0,
      cityCredits: 2,
      vouchers: DEFAULT_VOUCHERS,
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

  let selectedFloorIndex = 0;
  let selectedModuleId = window.CityBuilder.MODULES[0].id;
  let towerYaw = -22;
  let towerPitch = 10;
  let towerChallengeQuestion = null;
  let towerChallengeAnswered = false;

  let simMinutes = 7 * 60 + 30;
  let autoCycleEnabled = true;
  let lifeTickCounter = 0;
  let activeWindowPeepers = {};
  let skyBirds = [
    { id: 1, icon: "🕊️", x: 12, y: 18, speed: 1.4, dir: 1 },
    { id: 2, icon: "🐦", x: 68, y: 34, speed: 1.9, dir: -1 },
    { id: 3, icon: "🦅", x: 38, y: 12, speed: 1.1, dir: 1 }
  ];

  function normalizeFloors(rawFloors) {
    const base = window.CityBuilder.createEmptyFloors();
    if (!Array.isArray(rawFloors)) return base;
    return base.map((emptyFloor, idx) => {
      const item = rawFloors[idx];
      if (!item || !item.moduleId) return emptyFloor;
      const validMod = window.CityBuilder.getModule(item.moduleId);
      if (!validMod) return emptyFloor;
      return {
        floorNumber: idx + 1,
        moduleId: item.moduleId,
        level: Math.max(1, Number(item.level || 1)),
        reinforced: Boolean(item.reinforced)
      };
    });
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        ...defaultState(),
        ...parsed,
        spireLevel: Math.max(0, Number(parsed.spireLevel || 0)),
        towerFloors: normalizeFloors(parsed.towerFloors || parsed.cityTiles)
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

  function getTimePhaseInfo() {
    const h = Math.floor((simMinutes % 1440) / 60);
    const m = Math.floor(simMinutes % 60);
    const hhmm = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;

    let phase = TIME_PHASES[1];
    if (h >= 5 && h < 8) phase = TIME_PHASES[0];
    else if (h >= 8 && h < 18) phase = TIME_PHASES[1];
    else if (h >= 18 && h < 21) phase = TIME_PHASES[2];
    else phase = TIME_PHASES[3];

    return { h, m, hhmm, phase };
  }

  function updateAmbientLife() {
    if (autoCycleEnabled) {
      simMinutes = (simMinutes + 18) % 1440;
    }
    lifeTickCounter += 1;

    const { phase } = getTimePhaseInfo();
    const nextPeepers = {};
    state.towerFloors.forEach((fl, idx) => {
      if (!fl.moduleId) return;
      const chance = phase.id === "night" ? 0.36 : 0.24;
      if (Math.random() < chance) {
        nextPeepers[idx] = {
          person: WINDOW_PEOPLE[Math.floor(Math.random() * WINDOW_PEOPLE.length)],
          side: Math.random() < 0.5 ? "left" : "right"
        };
      }
    });
    activeWindowPeepers = nextPeepers;

    const hasGarden = state.towerFloors.some(f => f.moduleId === "terraza_zen");
    const targetBirdCount = hasGarden ? 5 : 3;
    while (skyBirds.length < targetBirdCount) {
      skyBirds.push({
        id: Date.now() + Math.random(),
        icon: phase.id === "night" ? "🦉" : BIRD_ICONS[Math.floor(Math.random() * BIRD_ICONS.length)],
        x: Math.random() * 85,
        y: 8 + Math.random() * 45,
        speed: 1.1 + Math.random() * 1.4,
        dir: Math.random() < 0.5 ? 1 : -1
      });
    }

    skyBirds = skyBirds.map(b => {
      let nx = b.x + b.speed * b.dir * 2.4;
      let ndir = b.dir;
      if (nx > 90) { nx = 90; ndir = -1; }
      if (nx < 4) { nx = 4; ndir = 1; }
      const ny = Math.max(6, Math.min(62, b.y + Math.sin(lifeTickCounter + b.id) * 3.5));
      const icon = phase.id === "night" ? "🦉" : (b.icon === "🦉" ? BIRD_ICONS[b.id % BIRD_ICONS.length] : b.icon);
      return { ...b, x: nx, y: ny, dir: ndir, icon };
    });

    if (currentView === "city") {
      renderTowerBuilder();
    }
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
    if (viewName === "city") renderTowerBuilder();
    if (viewName === "shop") renderShop();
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

    const towerStats = window.CityBuilder.computeTowerStats(state.towerFloors, state.spireLevel);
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
          <div class="muted" style="font-size:0.78rem;">RASCACIELOS 3D INFINITO</div>
          <div style="font-size:1.35rem; font-weight:800; font-family:var(--font-mono); margin-top:4px; color:var(--accent-primary);">${towerStats.heightMeters} m · Aguja Nv.${towerStats.spireLevel}</div>
          <div class="muted" style="font-size:0.78rem;">${towerStats.builtFloors}/${towerStats.maxFloors} plantas · Prestigio ${towerStats.prestige}</div>
        </div>
        <div class="card-elevated">
          <div class="muted" style="font-size:0.78rem;">PLANOS DE OBRA</div>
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
          <button type="button" class="btn btn-success btn-sm" data-action="go-city" data-subj="${subj.id}">🏙️ Subir Torre 3D con este tema</button>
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
    const towerBonus = window.CityBuilder.computeTowerStats(state.towerFloors, state.spireLevel);
    const totalXp = xpGain + Math.round(towerBonus.bonusXp * 0.15);
    const totalEur = +(eurGain + towerBonus.incomeEur * 0.05).toFixed(2);

    state.completedQuestions += 1;
    state.correctQuestions += 1;
    state.euros = +(state.euros + totalEur).toFixed(2);
    state.xp += totalXp;
    state.cityCredits += planoGain;

    if (!state.subjectProgress[subjId]) {
      state.subjectProgress[subjId] = { answered: 0, correct: 0 };
    }
    state.subjectProgress[subjId].answered += 1;
    state.subjectProgress[subjId].correct += 1;
    saveState();
    return { totalEur, totalXp, planoGain };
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
          <span class="muted" style="font-size:0.82rem;">Acierto: +0,50 € · +15 XP · +1 Plano Torre</span>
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
      const r = rewardCorrectAnswer(subj.id, 0.5, 15, 1);
      toast(`¡Acierto! +${r.totalEur.toFixed(2).replace(".", ",")} € · +${r.totalXp} XP · +1 Plano`);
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

  function goTowerWithSubject(subjId) {
    currentSubjectId = subjId;
    towerChallengeQuestion = null;
    switchView("city");
  }

  function pickTowerChallengeQuestion() {
    const subj = getSubject(currentSubjectId);
    const topics = subj?.topics || [];
    const topic = topics[Math.floor(Math.random() * topics.length)];
    towerChallengeQuestion = pickQuestionForTopic(topic, true);
    towerChallengeAnswered = false;
  }

  function renderTowerBuilder() {
    const stats = window.CityBuilder.computeTowerStats(state.towerFloors, state.spireLevel);
    const highestBuilt = window.CityBuilder.getHighestBuiltIndex(state.towerFloors);
    const nextBuildableIdx = Math.min(state.towerFloors.length - 1, highestBuilt + 1);
    const { hhmm, phase } = getTimePhaseInfo();

    if (selectedFloorIndex < 0 || selectedFloorIndex >= state.towerFloors.length) {
      selectedFloorIndex = nextBuildableIdx;
    }

    const metricsEl = document.getElementById("cityMetrics");
    if (metricsEl) {
      metricsEl.innerHTML = `
        <div class="city-stat">
          <div class="city-stat-label">Altura Total</div>
          <div class="city-stat-val">${stats.heightMeters} m <span style="font-size:0.75rem; color:var(--text-muted);">(${stats.builtFloors}/${stats.maxFloors}p · Aguja ${stats.spireLevel})</span></div>
        </div>
        <div class="city-stat">
          <div class="city-stat-label">Estabilidad</div>
          <div class="city-stat-val" style="color:${stats.stability >= 70 ? "#6ee7b7" : "#fcd34d"};">${stats.stability}%</div>
        </div>
        <div class="city-stat">
          <div class="city-stat-label">Planos Disp.</div>
          <div class="city-stat-val" style="color:var(--accent-primary);">${state.cityCredits}</div>
        </div>
        <div class="city-stat">
          <div class="city-stat-label">Hora & Cielo</div>
          <div class="city-stat-val" style="color:#fde68a;">${phase.icon} ${hhmm} · ${phase.label}</div>
        </div>
      `;
    }

    const viewportEl = document.getElementById("towerViewport");
    if (viewportEl) {
      viewportEl.dataset.sky = phase.id;
    }

    const birdsLayerEl = document.getElementById("towerBirdsLayer");
    if (birdsLayerEl) {
      birdsLayerEl.innerHTML = skyBirds.map(b => `
        <span class="sky-bird ${b.dir < 0 ? "flip" : ""}" style="left:${b.x}%; top:${b.y}%;">${b.icon}</span>
      `).join("");
    }

    const cycleBtn = document.getElementById("toggleCycleBtn");
    if (cycleBtn) {
      cycleBtn.textContent = autoCycleEnabled ? "⏸ Ciclo Auto: ON" : "▶ Ciclo Auto: OFF";
    }

    const towerStackEl = document.getElementById("tower3DStack");
    if (towerStackEl) {
      towerStackEl.style.transform = `rotateX(${towerPitch}deg) rotateY(${towerYaw}deg)`;

      const spireHtml = stats.spireLevel > 0 ? `
        <div class="tower-spire-3d">
          <span>🗼 AGUJA INFINITA Nv.${stats.spireLevel} (+${stats.spireLevel * 42}m)</span>
        </div>
      ` : "";

      const orderedFloors = [...state.towerFloors].reverse();
      const floorsHtml = orderedFloors.map(fl => {
        const idx = fl.floorNumber - 1;
        const mod = fl.moduleId ? window.CityBuilder.getModule(fl.moduleId) : null;
        const buildable = window.CityBuilder.canPlaceAt(state.towerFloors, idx);
        const isSelected = idx === selectedFloorIndex;
        const peeper = activeWindowPeepers[idx];

        const winSeed = (fl.floorNumber * 7 + lifeTickCounter) % 100;
        const isLit = mod ? (winSeed / 100) < phase.windowLitProb : false;

        const classes = [
          "tower-floor-3d",
          mod ? "built" : buildable ? "next-slot" : "locked-slot",
          isSelected ? "selected" : "",
          fl.reinforced ? "reinforced" : "",
          isLit ? "lit" : ""
        ].filter(Boolean).join(" ");

        const label = mod
          ? `${mod.emoji} P${fl.floorNumber} · ${mod.name} (Nv.${fl.level})${peeper ? ` · ${peeper.person} asomado` : ""}`
          : buildable
            ? `＋ Planta ${fl.floorNumber} (Siguiente nivel)`
            : `🔒 Planta ${fl.floorNumber}`;

        const leftWinHtml = mod ? `<span class="win-pane ${isLit ? "on" : ""}">${peeper && peeper.side === "left" ? peeper.person : "🪟"}</span>` : "";
        const rightWinHtml = mod ? `<span class="win-pane ${isLit ? "on" : ""}">${peeper && peeper.side === "right" ? peeper.person : "🪟"}</span>` : "";

        return `
          <div class="${classes}" data-action="select-floor" data-index="${idx}" title="${label}">
            <span class="floor-badge">P${fl.floorNumber}</span>
            <span class="floor-main">${leftWinHtml} ${mod ? `${mod.emoji} ${mod.name}` : buildable ? "＋ Construir" : "—"} ${rightWinHtml}</span>
            <span class="floor-meta">${mod ? `Nv.${fl.level}${fl.reinforced ? "·🛡️" : ""}` : buildable ? "Libre" : ""}</span>
          </div>
        `;
      }).join("");

      towerStackEl.innerHTML = spireHtml + floorsHtml;
    }

    const modListEl = document.getElementById("cityBlueprints");
    if (modListEl) {
      modListEl.innerHTML = window.CityBuilder.MODULES.map(m => `
        <button type="button" class="blueprint-btn ${m.id === selectedModuleId ? "active" : ""}" data-action="select-blueprint" data-bp="${m.id}">
          <div style="font-weight:700;">${m.emoji} ${m.name}</div>
          <div class="muted" style="font-size:0.72rem;">1 Plano · ${m.costEur} € · +${m.popGain} hab</div>
        </button>
      `).join("");
    }

    const floorObj = state.towerFloors[selectedFloorIndex];
    const currentMod = floorObj?.moduleId ? window.CityBuilder.getModule(floorObj.moduleId) : null;
    const buildable = window.CityBuilder.canPlaceAt(state.towerFloors, selectedFloorIndex);
    const selInfoEl = document.getElementById("selectedTileInfo");

    const allBuilt = highestBuilt === state.towerFloors.length - 1;
    const spireActionHtml = allBuilt ? `
      <div class="card-elevated mt-3" style="border-color:rgba(168,85,247,0.45);">
        <div class="flex-between">
          <div>
            <strong>🗼 Expansión Infinita: Aguja Orbital (Nivel actual: ${state.spireLevel})</strong>
            <p class="muted" style="font-size:0.8rem;">Añade +42 m de altura y prestigio infinito cada vez que subas la aguja.</p>
          </div>
          <button type="button" class="btn btn-sm btn-primary" data-action="upgrade-spire">🚀 Subir Aguja (2 Planos + 5 €)</button>
        </div>
      </div>
    ` : "";

    if (selInfoEl && floorObj) {
      const peeper = activeWindowPeepers[selectedFloorIndex];
      const peeperText = peeper ? ` · En la ventana: ${peeper.person} mirando fuera.` : "";

      if (currentMod) {
        selInfoEl.innerHTML = `
          <div class="flex-between">
            <div>
              <strong>Planta ${floorObj.floorNumber} (${floorObj.floorNumber * 14} m): ${currentMod.emoji} ${currentMod.name} · Nivel ${floorObj.level}</strong>
              <p class="muted" style="font-size:0.8rem;">${currentMod.desc}${floorObj.reinforced ? " · Reforzada (+14% estabilidad)." : ""}${peeperText}</p>
            </div>
            <div class="flex-gap">
              <button type="button" class="btn btn-sm btn-primary" data-action="upgrade-floor">⬆ Subir Nv (1 Plano)</button>
              <button type="button" class="btn btn-sm btn-success" data-action="reinforce-floor" ${floorObj.reinforced ? "disabled" : ""}>🛡️ Reforzar (2 €)</button>
              <button type="button" class="btn btn-sm btn-outline" data-action="demolish-floor">Demoler</button>
            </div>
          </div>
          ${spireActionHtml}
        `;
      } else if (buildable) {
        const bp = window.CityBuilder.getModule(selectedModuleId);
        selInfoEl.innerHTML = `
          <div class="flex-between">
            <div>
              <strong>Planta ${floorObj.floorNumber} lista para levantar (${floorObj.floorNumber * 14} m)</strong>
              <p class="muted" style="font-size:0.8rem;">Módulo elegido: ${bp.emoji} ${bp.name} (${bp.costEur} € + 1 Plano).</p>
            </div>
            <button type="button" class="btn btn-sm btn-primary" data-action="build-floor">🏗️ Levantar planta</button>
          </div>
          ${spireActionHtml}
        `;
      } else {
        selInfoEl.innerHTML = `
          <div class="flex-between">
            <div>
              <strong>Planta ${floorObj.floorNumber} bloqueada por altura</strong>
              <p class="muted" style="font-size:0.8rem;">Primero completa las plantas inferiores en orden (siguiente libre: Planta ${nextBuildableIdx + 1}).</p>
            </div>
            <button type="button" class="btn btn-sm btn-outline" data-action="select-floor" data-index="${nextBuildableIdx}">Ir a Planta ${nextBuildableIdx + 1}</button>
          </div>
          ${spireActionHtml}
        `;
      }
    }

    const subjSelect = document.getElementById("citySubjectSelect");
    const subjects = getAllSubjects();
    if (subjSelect) {
      subjSelect.innerHTML = subjects.map(s => `<option value="${s.id}" ${s.id === currentSubjectId ? "selected" : ""}>${s.icon} ${s.name}</option>`).join("");
    }

    if (!towerChallengeQuestion) pickTowerChallengeQuestion();
    const qBox = document.getElementById("cityQuestionBox");
    if (qBox && towerChallengeQuestion) {
      const cq = towerChallengeQuestion;
      qBox.innerHTML = `
        <p style="font-weight:700; font-size:0.92rem;">${cq.q}</p>
        <div class="option-list">
          ${cq.options.map((opt, i) => {
            let cls = "option-btn";
            if (towerChallengeAnswered) {
              if (i === cq.answer) cls += " correct";
              else if (i === cq.selectedIdx && i !== cq.answer) cls += " wrong";
            }
            return `<button type="button" class="${cls}" ${towerChallengeAnswered ? "disabled" : ""} data-action="answer-city" data-index="${i}">${opt}</button>`;
          }).join("")}
        </div>
        ${towerChallengeAnswered ? `
          <div class="feedback-panel mt-3">
            <div>${cq.explain || ""}</div>
            <button type="button" class="btn btn-sm btn-primary mt-3" data-action="next-city-challenge">Siguiente reto de obra →</button>
          </div>
        ` : ""}
      `;
    }
  }

  function upgradeSpire() {
    if (state.cityCredits < 2) {
      toast("Necesitas 2 Planos para ampliar la Aguja Infinita.");
      return;
    }
    if (state.euros < 5) {
      toast("Necesitas 5,00 € para ampliar la Aguja Infinita.");
      return;
    }
    state.cityCredits -= 2;
    state.euros = +(state.euros - 5).toFixed(2);
    state.spireLevel += 1;
    state.xp += 60;
    saveState();
    toast(`¡Aguja Infinita subida a Nivel ${state.spireLevel}! +42 m y +60 XP`);
    renderTowerBuilder();
  }

  function buildOnSelectedFloor() {
    const idx = selectedFloorIndex;
    const floor = state.towerFloors[idx];
    if (!floor || floor.moduleId) return;
    if (!window.CityBuilder.canPlaceAt(state.towerFloors, idx)) {
      toast("Debes levantar primero las plantas anteriores.");
      return;
    }
    const bp = window.CityBuilder.getModule(selectedModuleId);
    if (!bp) return;
    if (state.cityCredits < 1) {
      toast("Necesitas al menos 1 Plano. ¡Responde bien al reto!");
      return;
    }
    if (state.euros < bp.costEur) {
      toast(`Te faltan euros (${bp.costEur} € requeridos).`);
      return;
    }
    state.cityCredits -= 1;
    state.euros = +(state.euros - bp.costEur).toFixed(2);
    floor.moduleId = bp.id;
    floor.level = 1;
    state.xp += 30;
    if (idx + 1 < state.towerFloors.length) {
      selectedFloorIndex = idx + 1;
    }
    saveState();
    toast(`¡Planta ${floor.floorNumber} (${bp.name}) levantada! +30 XP`);
    renderTowerBuilder();
  }

  function upgradeSelectedFloor() {
    const floor = state.towerFloors[selectedFloorIndex];
    if (!floor || !floor.moduleId) return;
    if (state.cityCredits < 1) {
      toast("Necesitas 1 Plano para subir el nivel de esta planta.");
      return;
    }
    state.cityCredits -= 1;
    floor.level += 1;
    state.xp += 22;
    saveState();
    toast(`¡Planta ${floor.floorNumber} subida a Nivel ${floor.level}! +22 XP`);
    renderTowerBuilder();
  }

  function reinforceSelectedFloor() {
    const floor = state.towerFloors[selectedFloorIndex];
    if (!floor || !floor.moduleId || floor.reinforced) return;
    if (state.euros < 2) {
      toast("Necesitas 2,00 € para reforzar la estructura.");
      return;
    }
    state.euros = +(state.euros - 2).toFixed(2);
    floor.reinforced = true;
    state.xp += 15;
    saveState();
    toast(`¡Planta ${floor.floorNumber} reforzada! Mayor estabilidad.`);
    renderTowerBuilder();
  }

  function demolishSelectedFloor() {
    const floor = state.towerFloors[selectedFloorIndex];
    if (!floor || !floor.moduleId) return;
    const highest = window.CityBuilder.getHighestBuiltIndex(state.towerFloors);
    if (selectedFloorIndex !== highest) {
      toast("Solo puedes demoler la planta más alta actual para no dejar huecos.");
      return;
    }
    floor.moduleId = null;
    floor.level = 0;
    floor.reinforced = false;
    saveState();
    toast(`Planta ${floor.floorNumber} desmontada.`);
    renderTowerBuilder();
  }

  function answerTowerChallenge(idx) {
    if (towerChallengeAnswered || !towerChallengeQuestion) return;
    towerChallengeAnswered = true;
    towerChallengeQuestion.selectedIdx = idx;
    if (idx === towerChallengeQuestion.answer) {
      const r = rewardCorrectAnswer(currentSubjectId, 0.5, 15, 1);
      toast(`¡Aprobado! +1 Plano · +${r.totalEur.toFixed(2).replace(".", ",")} € · +${r.totalXp} XP`);
    } else {
      recordWrongAnswer(currentSubjectId);
      toast("No ha sumado plano esta vez. ¡Revisa y prueba otra!");
    }
    renderTowerBuilder();
  }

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
        state = {
          ...defaultState(),
          ...parsed,
          spireLevel: Math.max(0, Number(parsed.spireLevel || 0)),
          towerFloors: normalizeFloors(parsed.towerFloors || parsed.cityTiles)
        };
        saveState();
        renderDashboard();
        renderTowerBuilder();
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
    renderTowerBuilder();
    toast("Progreso reiniciado.");
  }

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
      goTowerWithSubject(target.dataset.subj);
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
    } else if (action === "select-floor") {
      selectedFloorIndex = Number(target.dataset.index);
      renderTowerBuilder();
    } else if (action === "rotate-tower") {
      const dir = target.dataset.dir;
      if (dir === "left") towerYaw -= 14;
      if (dir === "right") towerYaw += 14;
      if (dir === "up") towerPitch = Math.min(24, towerPitch + 5);
      if (dir === "down") towerPitch = Math.max(0, towerPitch - 5);
      if (dir === "reset") { towerYaw = -22; towerPitch = 10; }
      renderTowerBuilder();
    } else if (action === "step-time") {
      simMinutes = (simMinutes + 180) % 1440;
      updateAmbientLife();
      renderTowerBuilder();
    } else if (action === "toggle-auto-cycle") {
      autoCycleEnabled = !autoCycleEnabled;
      renderTowerBuilder();
    } else if (action === "select-blueprint") {
      selectedModuleId = target.dataset.bp;
      renderTowerBuilder();
    } else if (action === "build-floor") {
      buildOnSelectedFloor();
    } else if (action === "upgrade-floor") {
      upgradeSelectedFloor();
    } else if (action === "reinforce-floor") {
      reinforceSelectedFloor();
    } else if (action === "demolish-floor") {
      demolishSelectedFloor();
    } else if (action === "upgrade-spire") {
      upgradeSpire();
    } else if (action === "answer-city") {
      answerTowerChallenge(Number(target.dataset.index));
    } else if (action === "next-city-challenge") {
      pickTowerChallengeQuestion();
      renderTowerBuilder();
    } else if (action === "buy-theme") {
      buyTheme(target.dataset.theme, Number(target.dataset.cost));
    } else if (action === "equip-theme") {
      equipTheme(target.dataset.theme);
    } else if (action === "add-voucher") {
      addCustomVoucher();
    } else if (action === "redeem-voucher") {
      redeemVoucher(target.dataset.id);
    }
  });

  document.addEventListener("change", (event) => {
    if (event.target && event.target.id === "citySubjectSelect") {
      currentSubjectId = event.target.value;
      pickTowerChallengeQuestion();
      renderTowerBuilder();
    } else if (event.target && event.target.id === "importJsonInput") {
      importProgress(event);
    }
  });

  function init() {
    renderHUD();
    renderDashboard();
    updateAmbientLife();
    setInterval(updateAmbientLife, 2600);
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  }

  window.addEventListener("DOMContentLoaded", init);
})();
