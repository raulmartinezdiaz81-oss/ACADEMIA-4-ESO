(() => {
  const TOWER_SLOTS = [
    {
      id: "residencial",
      name: "Torre Residencial",
      emoji: "🏢",
      badge: "Hogar & Comunidad",
      baseColor: "#22c55e",
      trimColor: "#86efac",
      accentHex: "#4ade80"
    },
    {
      id: "tech_hq",
      name: "Torre Tech & Lab",
      emoji: "🔬",
      badge: "Ciencia & Lógica",
      baseColor: "#06b6d4",
      trimColor: "#67e8f9",
      accentHex: "#22d3ee"
    },
    {
      id: "media_hub",
      name: "Torre Sound & Media",
      emoji: "🎛️",
      badge: "Idiomas & Expresión",
      baseColor: "#a855f7",
      trimColor: "#d8b4fe",
      accentHex: "#c084fc"
    },
    {
      id: "sky_campus",
      name: "Sky Campus Central",
      emoji: "🌌",
      badge: "Horizonte & Maestría",
      baseColor: "#f59e0b",
      trimColor: "#fde68a",
      accentHex: "#fbbf24"
    }
  ];

  const BLOCK_PALETTE = [
    { fill: "#65a30d", roof: "#bef264", door: "#15803d", windowLit: "#fef08a" },
    { fill: "#dc2626", roof: "#fca5a5", door: "#991b1b", windowLit: "#fde68a" },
    { fill: "#0284c7", roof: "#7dd3fc", door: "#075985", windowLit: "#fef9c3" },
    { fill: "#7c3aed", roof: "#c4b5fd", door: "#5b21b6", windowLit: "#fae8ff" },
    { fill: "#d97706", roof: "#fcd34d", door: "#92400e", windowLit: "#fef08a" }
  ];

  const MILESTONE_BADGES = [
    { id: "first_floor", label: "Primera Piedra", icon: "🧱", desc: "Construye tu primera planta en la ciudad." },
    { id: "perfect_streak", label: "Precisión Quirúrgica", icon: "🎯", desc: "Encadena un combo perfecto de x3 o superior." },
    { id: "skyline_5", label: "Rascacielos Nivel 5", icon: "🏙️", desc: "Alcanza 5 o más plantas en una misma torre." },
    { id: "skyline_10", label: "Torre Legendaria", icon: "👑", desc: "Alcanza 10 o más plantas en una misma torre." },
    { id: "city_100", label: "Barrio en Marcha", icon: "👥", desc: "Reúne 100 o más vecinos en la ciudad." },
    { id: "city_300", label: "Metrópolis ESO", icon: "🌆", desc: "Reúne 300 o más vecinos en la ciudad." },
    { id: "multi_tower", label: "Urbanista Integral", icon: "🗺️", desc: "Construye al menos 1 planta en las 4 torres." }
  ];

  let towers = [];
  let activeTowerIndex = 0;
  let blocksAvailable = 0;
  let onDropResult = null;
  let rafId = null;

  let swingAngle = 0;
  let swingTime = 0;
  let fallingBlock = null;
  let parachutists = [];
  let particles = [];
  let floatingTexts = [];
  let cameraY = 0;
  let stars = [];

  function ensureStars(w, h) {
    if (stars.length > 0) return;
    for (let i = 0; i < 36; i++) {
      stars.push({
        x: ((i * 97) % Math.max(200, w)) + 10,
        y: ((i * 53) % Math.max(120, Math.floor(h * 0.55))) + 14,
        r: (i % 3 === 0) ? 1.8 : 1.1,
        phase: i * 0.65
      });
    }
  }

  function createInitialTowers() {
    return TOWER_SLOTS.map(slot => ({
      ...slot,
      floors: [],
      residents: 0,
      perfectDrops: 0,
      bestCombo: 0,
      combo: 0
    }));
  }

  function evaluateMilestones(towerList) {
    const stats = computeCityStats(towerList);
    const activeTowersCount = (towerList || []).filter(t => (t.floors || []).length > 0).length;

    const unlockedIds = [];
    if (stats.totalFloors >= 1) unlockedIds.push("first_floor");
    if (stats.bestCombo >= 3) unlockedIds.push("perfect_streak");
    if (stats.maxFloors >= 5) unlockedIds.push("skyline_5");
    if (stats.maxFloors >= 10) unlockedIds.push("skyline_10");
    if (stats.population >= 100) unlockedIds.push("city_100");
    if (stats.population >= 300) unlockedIds.push("city_300");
    if (activeTowersCount >= TOWER_SLOTS.length) unlockedIds.push("multi_tower");

    return MILESTONE_BADGES.map(badge => ({
      ...badge,
      unlocked: unlockedIds.includes(badge.id)
    }));
  }

  function computeCityStats(towerList) {
    let population = 0;
    let totalFloors = 0;
    let maxFloors = 0;
    let bestCombo = 0;
    let currentCombo = 0;
    let perfectDrops = 0;

    (towerList || []).forEach(t => {
      population += t.residents || 0;
      const count = (t.floors || []).length;
      totalFloors += count;
      if (count > maxFloors) maxFloors = count;
      if ((t.bestCombo || 0) > bestCombo) bestCombo = t.bestCombo;
      if ((t.combo || 0) > currentCombo) currentCombo = t.combo;
      perfectDrops += t.perfectDrops || 0;
    });

    return {
      population,
      totalFloors,
      maxFloors,
      bestCombo,
      currentCombo,
      perfectDrops
    };
  }

  function syncState(cfg) {
    const incomingTowers = cfg.towers || createInitialTowers();
    towers = incomingTowers.map((t, idx) => {
      const slot = TOWER_SLOTS[idx] || TOWER_SLOTS[0];
      return {
        ...slot,
        ...t,
        floors: t.floors || [],
        residents: t.residents || 0,
        perfectDrops: t.perfectDrops || 0,
        bestCombo: t.bestCombo || 0,
        combo: t.combo || 0
      };
    });
    activeTowerIndex = Math.max(0, Math.min(towers.length - 1, cfg.activeTowerIndex || 0));
    blocksAvailable = Math.max(0, cfg.blocksAvailable || 0);
    onDropResult = cfg.onDropResult || null;
  }

  function spawnParachutists(x, targetY, count) {
    const chuteColors = ["#4ade80", "#f87171", "#c084fc", "#facc15", "#38bdf8"];
    for (let i = 0; i < count; i++) {
      parachutists.push({
        x: x + (Math.random() - 0.5) * 140,
        y: targetY - 130 - i * 24,
        targetY,
        vx: (Math.random() - 0.5) * 0.6,
        vy: 1.35 + Math.random() * 0.4,
        color: chuteColors[i % chuteColors.length],
        alpha: 1
      });
    }
  }

  function spawnSparkles(x, y, color, count = 14) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const speed = 1.6 + Math.random() * 2.8;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        size: 2.5 + Math.random() * 2.5,
        color,
        life: 36 + Math.floor(Math.random() * 14),
        maxLife: 50
      });
    }
  }

  function addFloatingText(x, y, text, color = "#6ee7b7") {
    floatingTexts.push({ x, y, text, color, life: 72 });
  }

  function dropCurrentBlock() {
    if (fallingBlock) return;
    const canvas = document.getElementById("stackCityCanvas");
    if (!canvas) return;
    if (blocksAvailable <= 0) {
      if (onDropResult) {
        onDropResult({
          consumedBlock: false,
          success: false,
          message: "No tienes bloques de grúa. ¡Acierta una pregunta del reto para ganar uno!"
        });
      }
      return;
    }

    const tower = towers[activeTowerIndex];
    const palette = BLOCK_PALETTE[tower.floors.length % BLOCK_PALETTE.length];
    const centerX = canvas.width / 2;
    const hookX = centerX + Math.sin(swingAngle) * 115;

    fallingBlock = {
      x: hookX,
      y: 96,
      vy: 4.6,
      width: 112,
      height: 54,
      palette,
      failed: false,
      vx: 0,
      rot: 0
    };
  }

  function updatePhysics(canvas) {
    const tower = towers[activeTowerIndex];
    if (!tower) return;

    const speed = 0.036 + Math.min(0.026, tower.floors.length * 0.0018);
    swingTime += speed;
    swingAngle = Math.sin(swingTime) * 0.72;

    const desiredCam = Math.max(0, (tower.floors.length - 3) * 54);
    cameraY += (desiredCam - cameraY) * 0.1;

    const groundY = canvas.height - 52 + cameraY;
    const topFloorY = groundY - 10 - tower.floors.length * 54;
    const lastFloor = tower.floors[tower.floors.length - 1];
    const targetCenterX = lastFloor ? lastFloor.x : canvas.width / 2;

    if (fallingBlock) {
      fallingBlock.vy += 0.48;
      fallingBlock.y += fallingBlock.vy;
      fallingBlock.x += fallingBlock.vx;
      fallingBlock.rot += fallingBlock.failed ? 0.06 : 0;

      if (!fallingBlock.failed && fallingBlock.y + fallingBlock.height >= topFloorY) {
        const diff = fallingBlock.x - targetCenterX;
        const absDiff = Math.abs(diff);

        if (absDiff <= 56) {
          const isPerfect = absDiff <= 11;
          const placedX = isPerfect ? targetCenterX : fallingBlock.x;
          tower.floors.push({
            x: placedX,
            palette: fallingBlock.palette,
            perfect: isPerfect
          });

          if (isPerfect) {
            tower.combo = (tower.combo || 0) + 1;
            tower.perfectDrops = (tower.perfectDrops || 0) + 1;
            if (tower.combo > (tower.bestCombo || 0)) tower.bestCombo = tower.combo;
          } else {
            tower.combo = 0;
          }

          const newResidents = isPerfect ? 12 + tower.combo * 3 : 6;
          tower.residents = (tower.residents || 0) + newResidents;
          const xpBonus = isPerfect ? 25 + tower.combo * 5 : 12;
          const bonusBlockEarned = (isPerfect && tower.combo > 0 && tower.combo % 3 === 0) ? 1 : 0;

          spawnParachutists(placedX, topFloorY - 26, isPerfect ? 4 : 2);
          spawnSparkles(placedX, topFloorY + 24, isPerfect ? "#fde047" : "#6ee7b7", isPerfect ? 18 : 8);

          const labelText = bonusBlockEarned > 0
            ? `¡COMBO x${tower.combo}! +${newResidents} vec · +${xpBonus} XP · +1 BLOQUE`
            : (isPerfect
              ? `¡PERFECTO x${tower.combo}! +${newResidents} vec · +${xpBonus} XP`
              : `+${newResidents} vecinos · +${xpBonus} XP`);

          addFloatingText(
            placedX,
            topFloorY - 64,
            labelText,
            isPerfect ? "#fde047" : "#6ee7b7"
          );

          fallingBlock = null;
          if (onDropResult) {
            onDropResult({
              consumedBlock: true,
              success: true,
              isPerfect,
              combo: tower.combo,
              xpBonus,
              bonusBlockEarned,
              message: bonusBlockEarned > 0
                ? `¡Racha perfecta x${tower.combo}! Has ganado +1 bloque extra y +${xpBonus} XP.`
                : (isPerfect
                  ? `¡Bloque PERFECTO! Combo x${tower.combo} · +${newResidents} vecinos · +${xpBonus} XP`
                  : `Planta colocada (+${newResidents} vecinos · +${xpBonus} XP).`)
            });
          }
        } else {
          fallingBlock.failed = true;
          fallingBlock.vx = diff > 0 ? 3.5 : -3.5;
          fallingBlock.vy = -2.5;
          tower.combo = 0;
          spawnSparkles(fallingBlock.x, topFloorY, "#f87171", 10);
          addFloatingText(fallingBlock.x, topFloorY - 30, "¡Desalineado! Bloque perdido", "#f87171");
        }
      } else if (fallingBlock.y - cameraY > canvas.height + 90) {
        fallingBlock = null;
        if (onDropResult) {
          onDropResult({
            consumedBlock: true,
            success: false,
            message: "El módulo cayó fuera de la torre. ¡Acierta otra pregunta para conseguir otro bloque!"
          });
        }
      }
    }

    parachutists.forEach(p => {
      p.y += p.vy;
      p.x += Math.sin(p.y * 0.06) * 0.5 + p.vx;
      if (p.y >= p.targetY) p.alpha -= 0.05;
    });
    parachutists = parachutists.filter(p => p.alpha > 0);

    particles.forEach(pt => {
      pt.x += pt.vx;
      pt.y += pt.vy;
      pt.vy += 0.08;
      pt.life -= 1;
    });
    particles = particles.filter(pt => pt.life > 0);

    floatingTexts.forEach(ft => {
      ft.y -= 0.85;
      ft.life -= 1;
    });
    floatingTexts = floatingTexts.filter(ft => ft.life > 0);
  }

  function drawModule(ctx, centerX, topY, w, h, palette, isPerfect, floorIndex) {
    const x = centerX - w / 2;

    ctx.fillStyle = palette.fill;
    ctx.beginPath();
    ctx.roundRect(x, topY, w, h, 5);
    ctx.fill();

    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(x - 3, topY, w + 6, 7);
    ctx.fillRect(x - 3, topY + h - 7, w + 6, 7);

    const doorW = 38;
    const doorH = 30;
    const doorX = centerX - doorW / 2;
    const doorY = topY + 13;
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(doorX - 3, doorY - 3, doorW + 6, doorH + 3);
    ctx.fillStyle = palette.door;
    ctx.fillRect(doorX, doorY, doorW / 2 - 1, doorH);
    ctx.fillRect(doorX + doorW / 2 + 1, doorY, doorW / 2 - 1, doorH);

    const litSide = (floorIndex || 0) % 2 === 0;
    ctx.fillStyle = litSide ? palette.windowLit : "#334155";
    ctx.beginPath();
    ctx.arc(doorX - 11, doorY + 10, 4.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = !litSide ? palette.windowLit : "#334155";
    ctx.beginPath();
    ctx.arc(doorX + doorW + 11, doorY + 10, 4.2, 0, Math.PI * 2);
    ctx.fill();

    if (isPerfect) {
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 2;
      ctx.strokeRect(x - 2, topY, w + 4, h);
    }
  }

  function drawRooftopCrown(ctx, centerX, topMostY, tower) {
    const floorCount = (tower.floors || []).length;
    if (floorCount < 5) return;

    ctx.strokeStyle = tower.trimColor || "#fde68a";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(centerX, topMostY);
    ctx.lineTo(centerX, topMostY - 22);
    ctx.stroke();

    ctx.fillStyle = tower.accentHex || "#fbbf24";
    ctx.beginPath();
    ctx.arc(centerX, topMostY - 25, 4.5, 0, Math.PI * 2);
    ctx.fill();

    if (floorCount >= 10) {
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(centerX, topMostY - 25, 9 + Math.sin(swingTime * 2) * 2.5, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  function renderFrame() {
    const canvas = document.getElementById("stackCityCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    updatePhysics(canvas);

    const w = canvas.width;
    const h = canvas.height;
    ensureStars(w, h);
    const tower = towers[activeTowerIndex];

    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#071938");
    sky.addColorStop(0.65, "#0d3b7a");
    sky.addColorStop(1, "#164e96");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    stars.forEach(st => {
      const twinkle = 0.35 + 0.45 * Math.sin(swingTime * 0.8 + st.phase);
      ctx.fillStyle = `rgba(226, 232, 240, ${twinkle.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = "rgba(8, 22, 48, 0.55)";
    const bgBuildings = [
      [25, 190, 52], [88, 240, 46], [148, 165, 58],
      [w - 205, 180, 56], [w - 138, 250, 48], [w - 78, 195, 52]
    ];
    bgBuildings.forEach(([bx, bh, bw]) => {
      ctx.fillRect(bx, h - bh, bw, bh);
    });

    const groundY = h - 52 + cameraY;

    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, groundY, w, 90);
    ctx.fillStyle = tower && tower.baseColor ? tower.baseColor : "#334155";
    ctx.fillRect(w / 2 - 74, groundY - 10, 148, 12);

    if (tower) {
      tower.floors.forEach((fl, idx) => {
        const fy = groundY - 10 - (idx + 1) * 54;
        drawModule(ctx, fl.x, fy, 112, 54, fl.palette, fl.perfect, idx);
      });
      if (tower.floors.length >= 5) {
        const lastFl = tower.floors[tower.floors.length - 1];
        const highestTopY = groundY - 10 - tower.floors.length * 54;
        drawRooftopCrown(ctx, lastFl.x, highestTopY, tower);
      }
    }

    const pivotX = w / 2;
    const hookX = pivotX + Math.sin(swingAngle) * 115;
    const hookY = 46;

    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(pivotX - 28, 0);
    ctx.lineTo(hookX - 28, hookY);
    ctx.moveTo(pivotX + 28, 0);
    ctx.lineTo(hookX + 28, hookY);
    ctx.stroke();

    ctx.fillStyle = "#cbd5e1";
    ctx.fillRect(hookX - 34, hookY - 4, 12, 12);
    ctx.fillRect(hookX + 22, hookY - 4, 12, 12);

    if (!fallingBlock && blocksAvailable > 0 && tower) {
      const nextPalette = BLOCK_PALETTE[tower.floors.length % BLOCK_PALETTE.length];
      drawModule(ctx, hookX, hookY + 8, 112, 54, nextPalette, false, tower.floors.length);
    } else if (!fallingBlock && blocksAvailable <= 0) {
      ctx.fillStyle = "rgba(9, 13, 22, 0.78)";
      ctx.beginPath();
      ctx.roundRect(w / 2 - 165, 110, 330, 56, 12);
      ctx.fill();
      ctx.strokeStyle = "rgba(34, 211, 238, 0.45)";
      ctx.stroke();
      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 13px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("🔒 Sin bloques en la grúa", w / 2, 133);
      ctx.fillStyle = "#6ee7b7";
      ctx.font = "12px Inter, sans-serif";
      ctx.fillText("Acierta una pregunta a la derecha para ganar +1 bloque", w / 2, 152);
    }

    if (fallingBlock) {
      ctx.save();
      ctx.translate(fallingBlock.x, fallingBlock.y + fallingBlock.height / 2);
      ctx.rotate(fallingBlock.rot);
      drawModule(ctx, 0, -fallingBlock.height / 2, fallingBlock.width, fallingBlock.height, fallingBlock.palette, false, tower ? tower.floors.length : 0);
      ctx.restore();
    }

    parachutists.forEach(p => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y - 14, 12, Math.PI, 0);
      ctx.fill();
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(p.x - 10, p.y - 14);
      ctx.lineTo(p.x, p.y);
      ctx.moveTo(p.x + 10, p.y - 14);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      ctx.fillStyle = "#fde68a";
      ctx.fillRect(p.x - 4, p.y, 8, 10);
      ctx.restore();
    });

    particles.forEach(pt => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    floatingTexts.forEach(ft => {
      ctx.save();
      ctx.globalAlpha = Math.min(1, ft.life / 25);
      ctx.font = "bold 13px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    });

    ctx.fillStyle = "rgba(9, 13, 22, 0.72)";
    ctx.beginPath();
    ctx.roundRect(12, 12, 232, 50, 10);
    ctx.fill();
    ctx.fillStyle = "#f1f5f9";
    ctx.font = "bold 13px Inter, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(`${tower ? tower.name : "Torre"} · Piso ${tower ? tower.floors.length : 0}`, 22, 32);
    ctx.fillStyle = blocksAvailable > 0 ? "#6ee7b7" : "#fca5a5";
    ctx.font = "bold 12px monospace";
    const comboStr = tower && tower.combo > 1 ? ` · Combo x${tower.combo}` : "";
    ctx.fillText(`Bloques: ${blocksAvailable}${comboStr}`, 22, 50);

    rafId = requestAnimationFrame(renderFrame);
  }

  function startLoop() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(renderFrame);
  }

  function stopLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  window.CityBuilder = {
    TOWER_SLOTS,
    MILESTONE_BADGES,
    createInitialTowers,
    computeCityStats,
    evaluateMilestones,
    syncState,
    dropCurrentBlock,
    startLoop,
    stopLoop
  };
})();
