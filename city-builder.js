(() => {
  const MAX_FLOORS = 24;

  const MODULES = [
    {
      id: "residencia_core",
      name: "Piso Loft",
      emoji: "🏢",
      role: "Habitación",
      costEur: 3,
      popGain: 25,
      eurPerCycle: 1.0,
      xpPerCycle: 6,
      stability: 8,
      desc: "Planta residencial con ventanas vivas, zona de estudio y terraza."
    },
    {
      id: "ciencia_lab",
      name: "Lab Ciencia",
      emoji: "🔬",
      role: "I+D",
      costEur: 5,
      popGain: 15,
      eurPerCycle: 2.0,
      xpPerCycle: 14,
      stability: 6,
      desc: "Laboratorio de física, química y biología que dispara la XP por ciclo."
    },
    {
      id: "media_estudio",
      name: "Media & Idiomas",
      emoji: "🎙️",
      role: "Comunicación",
      costEur: 5,
      popGain: 18,
      eurPerCycle: 2.5,
      xpPerCycle: 12,
      stability: 5,
      desc: "Cabina de audio, idiomas y redacción que potencia los ingresos en €."
    },
    {
      id: "solar_deck",
      name: "Planta Solar",
      emoji: "⚡",
      role: "Energía",
      costEur: 6,
      popGain: 10,
      eurPerCycle: 3.5,
      xpPerCycle: 10,
      stability: 12,
      desc: "Anillo energético y estructura reforzada con alta estabilidad."
    },
    {
      id: "terraza_zen",
      name: "Jardín Aéreo",
      emoji: "🌿",
      role: "Bienestar",
      costEur: 4,
      popGain: 20,
      eurPerCycle: 1.5,
      xpPerCycle: 9,
      stability: 10,
      desc: "Mirador verde en altura que equilibra el edificio y atrae aves."
    },
    {
      id: "sky_observatory",
      name: "Sky Observatorio",
      emoji: "🌌",
      role: "Cima / Estrategia",
      costEur: 8,
      popGain: 35,
      eurPerCycle: 4.0,
      xpPerCycle: 20,
      stability: 9,
      desc: "Módulo panorámico de alta cota con gran prestigio y bonus de XP."
    }
  ];

  function createEmptyFloors(count = MAX_FLOORS) {
    return Array.from({ length: count }, (_, idx) => ({
      floorNumber: idx + 1,
      moduleId: null,
      level: 0,
      reinforced: false
    }));
  }

  function getModule(id) {
    return MODULES.find(m => m.id === id) || null;
  }

  function getHighestBuiltIndex(floors) {
    for (let i = floors.length - 1; i >= 0; i--) {
      if (floors[i] && floors[i].moduleId) return i;
    }
    return -1;
  }

  function canPlaceAt(floors, targetIndex) {
    if (targetIndex < 0 || targetIndex >= floors.length) return false;
    if (floors[targetIndex].moduleId) return false;
    if (targetIndex === 0) return true;
    return Boolean(floors[targetIndex - 1] && floors[targetIndex - 1].moduleId);
  }

  function computeTowerStats(floors, spireLevel = 0) {
    let population = 0;
    let incomeEur = 0;
    let bonusXp = 0;
    let builtFloors = 0;
    let stabilitySum = 0;

    floors.forEach((f, idx) => {
      if (!f || !f.moduleId) return;
      const mod = getModule(f.moduleId);
      if (!mod) return;
      builtFloors += 1;
      const mult = 1 + (f.level - 1) * 0.45;
      population += Math.round(mod.popGain * mult);
      incomeEur += +(mod.eurPerCycle * mult).toFixed(1);
      bonusXp += Math.round(mod.xpPerCycle * mult);

      const heightPenalty = Math.max(0, idx - 6) * 1.1;
      const reinfBonus = f.reinforced ? 14 : 0;
      const levelBonus = (f.level - 1) * 3;
      stabilitySum += Math.max(25, Math.min(100, Math.round(78 + mod.stability + reinfBonus + levelBonus - heightPenalty)));
    });

    const spireBonusMeters = spireLevel * 42;
    const heightMeters = builtFloors * 14 + spireBonusMeters;
    const stability = builtFloors > 0 ? Math.min(100, Math.round(stabilitySum / builtFloors)) : 100;
    const prestige = Math.round(heightMeters * 2.5 + population * 1.5 + bonusXp * 4 + builtFloors * 85 + spireLevel * 450);

    return {
      builtFloors,
      maxFloors: floors.length,
      spireLevel,
      heightMeters,
      population,
      incomeEur: +incomeEur.toFixed(1),
      bonusXp,
      stability,
      prestige
    };
  }

  window.CityBuilder = {
    MAX_FLOORS,
    GRID_SIZE: MAX_FLOORS,
    BUILDINGS: MODULES,
    MODULES,
    createEmptyFloors,
    createEmptyTiles: createEmptyFloors,
    getModule,
    getBuilding: getModule,
    getHighestBuiltIndex,
    canPlaceAt,
    computeTowerStats,
    computeCityStats: computeTowerStats
  };
})();
