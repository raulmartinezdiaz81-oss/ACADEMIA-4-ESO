(() => {
  const TOWER_SLOTS = [
    { id: "residencial", name: "Torre Residencial", emoji: "🏢", baseColor: "#22c55e", trimColor: "#86efac" },
    { id: "tech_hq", name: "Torre Tech & Lab", emoji: "🔬", baseColor: "#06b6d4", trimColor: "#67e8f9" },
    { id: "media_hub", name: "Torre Sound & Media", emoji: "🎛️", baseColor: "#a855f7", trimColor: "#d8b4fe" },
    { id: "sky_campus", name: "Sky Campus Central", emoji: "🌌", baseColor: "#f59e0b", trimColor: "#fde68a" }
  ];

  const BLOCK_PALETTE = [
    { fill: "#65a30d", roof: "#bef264", door: "#15803d" },
    { fill: "#dc2626", roof: "#fca5a5", door: "#991b1b" },
    { fill: "#0284c7", roof: "#7dd3fc", door: "#075985" },
    { fill: "#7c3aed", roof: "#c4b5fd", door: "#5b21b6" },
    { fill: "#d97706", roof: "#fcd34d", door: "#92400e" }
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
  let floatingTexts = [];
  let cameraY = 0;

  function createInitialTowers() {
    return TOWER_SLOTS.map(slot => ({
      ...slot,
      floors: [],
      residents: 0,
      bestCombo: 0,
      combo: 0
    }));
  }

  function computeCityStats(towerList) {
    let population = 0;
    let totalFloors = 0;
    let maxFloors = 0;
    let bestCombo = 0;

    (towerList || []).forEach(t => {
      population += t.residents || 0;
      const count = (t.floors || []).length;
      totalFloors += count;
      if (count > maxFloors) maxFloors = count;
      if ((t.bestCombo || 0) > bestCombo) bestCombo = t.bestCombo;
    });

    return { population, totalFloors, maxFloors, bestCombo };
  }

  function syncState(cfg) {
    towers = cfg.towers || createInitialTowers();
    activeTowerIndex = cfg.activeTowerIndex || 0;
    blocksAvailable = cfg.blocksAvailable || 0;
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

  function addFloatingText(x, y, text, color = "#6ee7b7") {
    floatingTexts.push({ x, y, text, color, life: 65 });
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
      vy: 4.5,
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

    const speed = 0.036 + Math.min(0.025, tower.floors.length * 0.0018);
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
            if (tower.combo > (tower.bestCombo || 0)) tower.bestCombo = tower.combo;
          } else {
            tower.combo = 0;
          }

          const newResidents = isPerfect ? 12 + tower.combo * 3 : 6;
          tower.residents = (tower.residents || 0) + newResidents;
          const eurBonus = isPerfect ? 0.25 : 0;
          const xpBonus = isPerfect ? 25 : 12;

          spawnParachutists(placedX, topFloorY - 26, isPerfect ? 4 : 2);
          addFloatingText(
            placedX,
            topFloorY - 64,
            isPerfect ? `¡PERFECTO x${tower.combo}! +${newResidents} vec · +0,25 €` : `+${newResidents} vecinos`,
            isPerfect ? "#fde047" : "#6ee7b7"
          );

          fallingBlock = null;
          if (onDropResult) {
            onDropResult({
              consumedBlock: true,
              success: true,
              eurBonus,
              xpBonus,
              message: isPerfect
                ? `¡Bloque PERFECTO! Combo x${tower.combo} · +${newResidents} vecinos · +0,25 €`
                : `Planta colocada (+${newResidents} vecinos).`
            });
          }
        } else {
          fallingBlock.failed = true;
          fallingBlock.vx = diff > 0 ? 3.5 : -3.5;
          fallingBlock.vy = -2.5;
          tower.combo = 0;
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

    floatingTexts.forEach(ft => {
      ft.y -= 0.8;
      ft.life -= 1;
    });
    floatingTexts = floatingTexts.filter(ft => ft.life > 0);
  }

  function drawModule(ctx, centerX, topY, w, h, palette, isPerfect) {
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

    ctx.fillStyle = "#facc15";
    ctx.beginPath();
    ctx.arc(doorX - 11, doorY + 10, 4, 0, Math.PI * 2);
    ctx.arc(doorX + doorW + 11, doorY + 10, 4, 0, Math.PI * 2);
    ctx.fill();

    if (isPerfect) {
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 2;
      ctx.strokeRect(x - 2, topY, w + 4, h);
    }
  }

  function renderFrame() {
    const canvas = document.getElementById("stackCityCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    updatePhysics(canvas);

    const w = canvas.width;
    const h = canvas.height;
    const tower = towers[activeTowerIndex];

    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#071938");
    sky.addColorStop(0.65, "#0d3b7a");
    sky.addColorStop(1, "#164e96");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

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
    ctx.fillStyle = "#334155";
    ctx.fillRect(w / 2 - 74, groundY - 10, 148, 12);

    if (tower) {
      tower.floors.forEach((fl, idx) => {
        const fy = groundY - 10 - (idx + 1) * 54;
        drawModule(ctx, fl.x, fy, 112, 54, fl.palette, fl.perfect);
      });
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
      drawModule(ctx, hookX, hookY + 8, 112, 54, nextPalette, false);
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
      drawModule(ctx, 0, -fallingBlock.height / 2, fallingBlock.width, fallingBlock.height, fallingBlock.palette, false);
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

    floatingTexts.forEach(ft => {
      ctx.save();
      ctx.globalAlpha = Math.min(1, ft.life / 25);
      ctx.font = "bold 14px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    });

    ctx.fillStyle = "rgba(9, 13, 22, 0.72)";
    ctx.beginPath();
    ctx.roundRect(12, 12, 205, 48, 10);
    ctx.fill();
    ctx.fillStyle = "#f1f5f9";
    ctx.font = "bold 13px Inter, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(`${tower ? tower.name : "Torre"} · Piso ${tower ? tower.floors.length : 0}`, 22, 32);
    ctx.fillStyle = blocksAvailable > 0 ? "#6ee7b7" : "#fca5a5";
    ctx.font = "bold 12px monospace";
    ctx.fillText(`Bloques listos: ${blocksAvailable}`, 22, 50);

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
    createInitialTowers,
    computeCityStats,
    syncState,
    dropCurrentBlock,
    startLoop,
    stopLoop
  };
})();
