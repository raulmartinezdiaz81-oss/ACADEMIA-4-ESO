(() => {
  const GRID_SIZE = 36; // 6x6 architectural district
  const BUILDINGS = [
    {
      id: "loft_studio",
      name: "Loft Studio",
      emoji: "🏙️",
      costEur: 3,
      popGain: 25,
      eurPerCycle: 1,
      xpPerCycle: 5,
      desc: "Vivienda urbana moderna con zona de estudio y terraza."
    },
    {
      id: "maker_lab",
      name: "Tech & Maker Lab",
      emoji: "🔬",
      costEur: 5,
      popGain: 15,
      eurPerCycle: 2,
      xpPerCycle: 12,
      desc: "Laboratorio de ciencia, robótica y prototipado."
    },
    {
      id: "skate_park",
      name: "Skate & Urban Park",
      emoji: "🛹",
      costEur: 4,
      popGain: 20,
      eurPerCycle: 1,
      xpPerCycle: 8,
      desc: "Espacio abierto, rampas y áreas verdes para desconectar."
    },
    {
      id: "sound_hub",
      name: "Sound & Media Hub",
      emoji: "🎛️",
      costEur: 6,
      popGain: 18,
      eurPerCycle: 3,
      xpPerCycle: 10,
      desc: "Estudio de audio, idiomas y creación de contenido."
    },
    {
      id: "solar_tower",
      name: "Solar Grid Tower",
      emoji: "⚡",
      costEur: 7,
      popGain: 10,
      eurPerCycle: 4,
      xpPerCycle: 8,
      desc: "Torre energética limpia que potencia el rendimiento del distrito."
    },
    {
      id: "sky_library",
      name: "Sky Campus",
      emoji: "🌌",
      costEur: 8,
      popGain: 40,
      eurPerCycle: 3,
      xpPerCycle: 18,
      desc: "Centro avanzado de investigación, historia y estrategia."
    }
  ];

  function createEmptyTiles() {
    return Array.from({ length: GRID_SIZE }, (_, idx) => ({
      index: idx,
      buildingId: null,
      level: 0
    }));
  }

  function getBuilding(id) {
    return BUILDINGS.find(b => b.id === id) || null;
  }

  function computeCityStats(tiles) {
    let population = 0;
    let incomeEur = 0;
    let bonusXp = 0;
    let builtCount = 0;

    tiles.forEach(t => {
      if (!t.buildingId) return;
      const b = getBuilding(t.buildingId);
      if (!b) return;
      builtCount += 1;
      const mult = 1 + (t.level - 1) * 0.45;
      population += Math.round(b.popGain * mult);
      incomeEur += +(b.eurPerCycle * mult).toFixed(1);
      bonusXp += Math.round(b.xpPerCycle * mult);
    });

    const prestige = Math.round(population * 1.4 + builtCount * 65 + bonusXp * 3);
    return { population, incomeEur, bonusXp, builtCount, prestige };
  }

  window.CityBuilder = {
    GRID_SIZE,
    BUILDINGS,
    createEmptyTiles,
    getBuilding,
    computeCityStats
  };
})();
