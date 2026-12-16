(() => {
  "use strict";

  /* =========================================================
     1. CONFIGURACIÓN DE RECETAS, EDIFICIOS, MEJORAS Y LOGROS
     ========================================================= */
  const STORAGE_KEY = "tortilla_espanola_clicker_save_v1";

  const EVOLUTIONS = [
    {
      level: 1,
      minTotal: 0,
      nextTotal: 500,
      name: "Tortilla Española Clásica",
      desc: "Huevo campero batido y patata dorada a fuego lento.",
      multiplier: 1,
      layers: []
    },
    {
      level: 2,
      minTotal: 500,
      nextTotal: 5000,
      name: "Tortilla con Cebolla",
      desc: "Cebolla pochada caramelizada con aroma y brillo jugoso.",
      multiplier: 1.5,
      layers: ["onion"]
    },
    {
      level: 3,
      minTotal: 5000,
      nextTotal: 50000,
      name: "Tortilla de Queso Fundido",
      desc: "Bordes dorados con queso cremoso derritiéndose por encima.",
      multiplier: 2,
      layers: ["onion", "cheese"]
    },
    {
      level: 4,
      minTotal: 50000,
      nextTotal: null,
      name: "Tortilla Suprema de Queso y Chorizo",
      desc: "Chorizo ibérico curado, queso gratinado y corona culinaria.",
      multiplier: 3,
      layers: ["onion", "cheese", "chorizo"]
    }
  ];

  const BUILDINGS_DATA = [
    {
      id: "sarten",
      name: "Sartén Antiadherente",
      icon: "🍳",
      desc: "Cuaja tortillas sin que se peguen ni una pizca.",
      baseCost: 15,
      baseTps: 0.5
    },
    {
      id: "gallina",
      name: "Gallina Ponedora",
      icon: "🐔",
      desc: "Huevos frescos de corral recién puestos cada mañana.",
      baseCost: 100,
      baseTps: 2
    },
    {
      id: "huerto",
      name: "Huerto de Patatas Gallegas",
      icon: "🥔",
      desc: "Cosecha continua de patata gallega de primera calidad.",
      baseCost: 550,
      baseTps: 8
    },
    {
      id: "abuela",
      name: "Abuela Cocinera",
      icon: "👵",
      desc: "Voltea tortillas de 3 kilos a pulso con maestría.",
      baseCost: 3000,
      baseTps: 25
    },
    {
      id: "restaurante",
      name: "Restaurante de Tapas",
      icon: "🍷",
      desc: "Barra llena pidiendo pinchos de tortilla sin parar.",
      baseCost: 15000,
      baseTps: 100
    },
    {
      id: "fabrica",
      name: "Fábrica Industrial de Pinxos",
      icon: "🏭",
      desc: "Línea automatizada de producción gastronómica masiva.",
      baseCost: 80000,
      baseTps: 500
    }
  ];

  const UPGRADES_DATA = [
    {
      id: "espatula",
      name: "Espátula de Madera",
      icon: "🥄",
      desc: "Duplica las tortillas obtenidas por cada clic (x2 TPC).",
      cost: 75
    },
    {
      id: "aceite",
      name: "Aceite de Oliva Virgen Extra",
      icon: "🫒",
      desc: "Oro líquido: +25% a toda la producción (TPC y TPS).",
      cost: 350
    },
    {
      id: "huevos",
      name: "Huevos Camperos XL",
      icon: "🥚",
      desc: "Duplica la producción de las Gallinas Ponedoras.",
      cost: 1200
    },
    {
      id: "patata",
      name: "Patata Kennebec Seleccionada",
      icon: "🧺",
      desc: "Duplica la producción del Huerto de Patatas Gallegas.",
      cost: 5500
    },
    {
      id: "queso",
      name: "Queso de Tetilla / Manchego",
      icon: "🧀",
      desc: "Desbloquea bonificación de queso (+50% TPS).",
      cost: 18000
    },
    {
      id: "chorizo",
      name: "Chorizo Ibérico Curado",
      icon: "🌶️",
      desc: "Desbloquea bonificación de chorizo (+100% TPC y TPS).",
      cost: 75000
    }
  ];

  const ACHIEVEMENTS_DATA = [
    {
      id: "primer_pincho",
      title: "Primer Pincho",
      desc: "Haz tu primer clic en la tortilla.",
      icon: "🍴",
      check: (s) => s.totalClicks >= 1
    },
    {
      id: "pinche_cocina",
      title: "Pinche de Cocina",
      desc: "Acumula 100 tortillas en total.",
      icon: "👨‍🍳",
      check: (s) => s.totalEarned >= 100
    },
    {
      id: "cebolla_maestra",
      title: "El Debate de la Cebolla",
      desc: "Alcanza el Nivel 2: Tortilla con Cebolla.",
      icon: "🧅",
      check: (s) => s.totalEarned >= 500
    },
    {
      id: "mil_tortillas",
      title: "1.000 Tortillas",
      desc: "Acumula 1.000 tortillas en total.",
      icon: "🏅",
      check: (s) => s.totalEarned >= 1000
    },
    {
      id: "abuela_orgullosa",
      title: "Sazón de la Abuela",
      desc: "Contrata al menos 5 Abuelas Cocineras.",
      icon: "❤️",
      check: (s) => (s.buildings.abuela || 0) >= 5
    },
    {
      id: "fiebre_queso",
      title: "Corazón Fundido",
      desc: "Alcanza el Nivel 3: Tortilla de Queso Fundido.",
      icon: "🧀",
      check: (s) => s.totalEarned >= 5000
    },
    {
      id: "cazador_pinchos",
      title: "Cazador de Tapas",
      desc: "Atrapa un Pincho Dorado o Tapa Gratis.",
      icon: "✨",
      check: (s) => s.goldenClicked >= 1
    },
    {
      id: "maestro_tortillero",
      title: "Maestro Tortillero",
      desc: "Alcanza una producción de 100 TPS.",
      icon: "🔥",
      check: (_, tps) => tps >= 100
    },
    {
      id: "receta_suprema",
      title: "Receta de Queso y Chorizo",
      desc: "Alcanza el Nivel 4: Tortilla Suprema de Queso y Chorizo.",
      icon: "👑",
      check: (s) => s.totalEarned >= 50000
    },
    {
      id: "imperio_pinxo",
      title: "Imperio del Pinxo",
      desc: "Acumula 250.000 tortillas en total.",
      icon: "🏆",
      check: (s) => s.totalEarned >= 250000
    }
  ];

  /* =========================================================
     2. MOTOR DE SONIDO SINTETIZADO (WEB AUDIO API)
     ========================================================= */
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.muted = false;
    }

    init() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume();
      }
    }

    playTone(freq, type, duration, gainVal = 0.12, delay = 0) {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    playClick() {
      const pitchShift = 260 + Math.random() * 55;
      this.playTone(pitchShift, "triangle", 0.09, 0.14);
      this.playTone(pitchShift * 1.5, "sine", 0.06, 0.06, 0.01);
    }

    playBuy() {
      this.playTone(523.25, "sine", 0.12, 0.12, 0);
      this.playTone(659.25, "sine", 0.16, 0.12, 0.07);
    }

    playAchievement() {
      this.playTone(523.25, "triangle", 0.18, 0.13, 0);
      this.playTone(659.25, "triangle", 0.18, 0.13, 0.09);
      this.playTone(783.99, "triangle", 0.2, 0.13, 0.18);
      this.playTone(1046.5, "triangle", 0.35, 0.15, 0.27);
    }

    playGolden() {
      this.playTone(783.99, "sine", 0.15, 0.14, 0);
      this.playTone(987.77, "sine", 0.15, 0.14, 0.07);
      this.playTone(1174.66, "sine", 0.18, 0.14, 0.14);
      this.playTone(1567.98, "sine", 0.35, 0.16, 0.21);
    }
  }

  const sound = new SoundEngine();

  /* =========================================================
     3. ESTADO DEL JUEGO Y FORMATEO NUMÉRICO
     ========================================================= */
  function createDefaultState() {
    const buildings = {};
    BUILDINGS_DATA.forEach((b) => {
      buildings[b.id] = 0;
    });

    const upgrades = {};
    UPGRADES_DATA.forEach((u) => {
      upgrades[u.id] = false;
    });

    return {
      tortillas: 0,
      totalEarned: 0,
      totalClicks: 0,
      goldenClicked: 0,
      buildings,
      upgrades,
      achievements: {},
      muted: false
    };
  }

  let state = createDefaultState();
  let frenzyEndTime = 0;
  let lastTick = performance.now();
  let currentEvoLevel = 1;

  function formatNumber(num, decimalsIfSmall = false) {
    if (!Number.isFinite(num)) return "0";
    if (num < 1000) {
      if (decimalsIfSmall && num % 1 !== 0) {
        return num.toLocaleString("es-ES", {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        });
      }
      return Math.floor(num).toLocaleString("es-ES");
    }

    const units = [
      { value: 1e12, symbol: "T" },
      { value: 1e9, symbol: "B" },
      { value: 1e6, symbol: "M" },
      { value: 1e3, symbol: "K" }
    ];

    for (const unit of units) {
      if (num >= unit.value) {
        const formatted = (num / unit.value).toLocaleString("es-ES", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        });
        return `${formatted} ${unit.symbol}`;
      }
    }
    return Math.floor(num).toLocaleString("es-ES");
  }

  /* =========================================================
     4. CÁLCULOS DE PRODUCCIÓN, EVOLUCIÓN Y COSTES
     ========================================================= */
  function getCurrentEvolution() {
    let active = EVOLUTIONS[0];
    for (const evo of EVOLUTIONS) {
      if (state.totalEarned >= evo.minTotal) {
        active = evo;
      }
    }
    return active;
  }

  function isFrenzyActive() {
    return performance.now() < frenzyEndTime;
  }

  function getBuildingCost(building) {
    const owned = state.buildings[building.id] || 0;
    return Math.floor(building.baseCost * Math.pow(1.15, owned));
  }

  function getBuildingUnitTps(building) {
    let tps = building.baseTps;
    if (building.id === "gallina" && state.upgrades.huevos) {
      tps *= 2;
    }
    if (building.id === "huerto" && state.upgrades.patata) {
      tps *= 2;
    }
    return tps;
  }

  function getGlobalTpsMultiplier() {
    const evo = getCurrentEvolution();
    let mult = evo.multiplier;
    if (state.upgrades.aceite) mult *= 1.25;
    if (state.upgrades.queso) mult *= 1.5;
    if (state.upgrades.chorizo) mult *= 2;
    if (isFrenzyActive()) mult *= 5;
    return mult;
  }

  function getTotalTps() {
    let baseSum = 0;
    for (const b of BUILDINGS_DATA) {
      const owned = state.buildings[b.id] || 0;
      baseSum += owned * getBuildingUnitTps(b);
    }
    return baseSum * getGlobalTpsMultiplier();
  }

  function getTpc() {
    const evo = getCurrentEvolution();
    let tpc = 1;
    if (state.upgrades.espatula) tpc *= 2;
    tpc *= evo.multiplier;
    if (state.upgrades.aceite) tpc *= 1.25;
    if (state.upgrades.chorizo) tpc *= 2;
    if (isFrenzyActive()) tpc *= 5;
    return tpc;
  }

  /* =========================================================
     5. REFERENCIAS DOM Y RENDERIZADO DE INTERFAZ
     ========================================================= */
  const dom = {
    tortillaCount: document.getElementById("tortilla-count"),
    tpsDisplay: document.getElementById("tps-display"),
    tpcDisplay: document.getElementById("tpc-display"),
    multiplierBadge: document.getElementById("multiplier-badge"),
    evoLevelBadge: document.getElementById("evo-level-badge"),
    evoTitle: document.getElementById("evo-title"),
    evoMultTag: document.getElementById("evo-mult-tag"),
    evoDesc: document.getElementById("evo-desc"),
    evoProgressFill: document.getElementById("evo-progress-fill"),
    evoProgressText: document.getElementById("evo-progress-text"),
    aromaSteam: document.getElementById("aroma-steam"),
    layerOnion: document.getElementById("layer-onion"),
    layerCheese: document.getElementById("layer-cheese"),
    layerChorizo: document.getElementById("layer-chorizo"),
    tortillaBtn: document.getElementById("tortilla-btn"),
    fxLayer: document.getElementById("fx-layer"),
    totalEarnedDisplay: document.getElementById("total-earned-display"),
    totalClicksDisplay: document.getElementById("total-clicks-display"),
    autosaveStatus: document.getElementById("autosave-status"),
    buildingsList: document.getElementById("buildings-list"),
    upgradesList: document.getElementById("upgrades-list"),
    achievementsList: document.getElementById("achievements-list"),
    upgradesBadge: document.getElementById("upgrades-badge"),
    achievementsBadge: document.getElementById("achievements-badge"),
    frenzyBanner: document.getElementById("frenzy-banner"),
    frenzyTimer: document.getElementById("frenzy-timer"),
    frenzyBarFill: document.getElementById("frenzy-bar-fill"),
    goldenEventLayer: document.getElementById("golden-event-layer"),
    toastContainer: document.getElementById("toast-container"),
    btnSound: document.getElementById("btn-sound"),
    btnSave: document.getElementById("btn-save"),
    btnExport: document.getElementById("btn-export"),
    btnImport: document.getElementById("btn-import"),
    btnReset: document.getElementById("btn-reset"),
    modal: document.getElementById("io-modal"),
    modalTitle: document.getElementById("modal-title"),
    modalDesc: document.getElementById("modal-desc"),
    modalTextarea: document.getElementById("modal-textarea"),
    modalActionBtn: document.getElementById("modal-action-btn"),
    modalCancelBtn: document.getElementById("modal-cancel-btn"),
    modalClose: document.getElementById("modal-close")
  };

  function showToast(title, body) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `
      <div class="toast-title">${title}</div>
      <div class="toast-body">${body}</div>
    `;
    dom.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(30px)";
      toast.style.transition = "all 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 3600);
  }

  function renderBuildingsShop() {
    dom.buildingsList.innerHTML = "";
    for (const b of BUILDINGS_DATA) {
      const owned = state.buildings[b.id] || 0;
      const cost = getBuildingCost(b);
      const unitTps = getBuildingUnitTps(b) * getGlobalTpsMultiplier();

      const card = document.createElement("div");
      card.className = "shop-item";
      card.dataset.buildingId = b.id;
      card.innerHTML = `
        <div class="item-left">
          <div class="item-icon">${b.icon}</div>
          <div class="item-info">
            <div class="item-title-row">
              <span class="item-name">${b.name}</span>
              <span class="item-count" id="count-${b.id}">${owned}</span>
            </div>
            <p class="item-desc">${b.desc}</p>
            <div class="item-production" id="prod-${b.id}">+${formatNumber(unitTps, true)} TPS c/u</div>
          </div>
        </div>
        <button class="btn-buy" id="buy-b-${b.id}" type="button">
          ${formatNumber(cost)} 🍳
        </button>
      `;

      card.querySelector(`#buy-b-${b.id}`).addEventListener("click", () => buyBuilding(b.id));
      dom.buildingsList.appendChild(card);
    }
  }

  function renderUpgradesShop() {
    dom.upgradesList.innerHTML = "";
    for (const u of UPGRADES_DATA) {
      const purchased = Boolean(state.upgrades[u.id]);
      const card = document.createElement("div");
      card.className = `shop-item ${purchased ? "purchased" : ""}`;
      card.dataset.upgradeId = u.id;

      card.innerHTML = `
        <div class="item-left">
          <div class="item-icon">${u.icon}</div>
          <div class="item-info">
            <div class="item-title-row">
              <span class="item-name">${u.name}</span>
            </div>
            <p class="item-desc">${u.desc}</p>
          </div>
        </div>
        <button class="btn-buy ${purchased ? "owned-tag" : ""}" id="buy-u-${u.id}" type="button" ${purchased ? "disabled" : ""}>
          ${purchased ? "Comprada ✓" : `${formatNumber(u.cost)} 🍳`}
        </button>
      `;

      if (!purchased) {
        card.querySelector(`#buy-u-${u.id}`).addEventListener("click", () => buyUpgrade(u.id));
      }
      dom.upgradesList.appendChild(card);
    }
  }

  function renderAchievements() {
    dom.achievementsList.innerHTML = "";
    let unlockedCount = 0;

    for (const ach of ACHIEVEMENTS_DATA) {
      const unlocked = Boolean(state.achievements[ach.id]);
      if (unlocked) unlockedCount++;

      const item = document.createElement("div");
      item.className = `achievement-item ${unlocked ? "unlocked" : ""}`;
      item.innerHTML = `
        <div class="ach-icon">${unlocked ? ach.icon : "🔒"}</div>
        <div>
          <div class="ach-title">${ach.title}</div>
          <div class="ach-desc">${ach.desc}</div>
        </div>
      `;
      dom.achievementsList.appendChild(item);
    }

    dom.achievementsBadge.textContent = `${unlockedCount}/${ACHIEVEMENTS_DATA.length}`;
  }

  function updateEvolutionVisuals() {
    const evo = getCurrentEvolution();

    // Notificar si sube de nivel de receta
    if (evo.level > currentEvoLevel) {
      currentEvoLevel = evo.level;
      sound.playAchievement();
      showToast(`¡Nueva Receta: Nivel ${evo.level}!`, `Has desbloqueado ${evo.name} (x${evo.multiplier}).`);
    } else {
      currentEvoLevel = evo.level;
    }

    dom.evoLevelBadge.textContent = `Nivel ${evo.level}`;
    dom.evoTitle.textContent = evo.name;
    dom.evoMultTag.textContent = `Receta x${evo.multiplier}`;
    dom.evoDesc.textContent = evo.desc;

    // Mostrar capas SVG correspondientes
    dom.layerOnion.classList.toggle("hidden", !evo.layers.includes("onion"));
    dom.aromaSteam.classList.toggle("hidden", !evo.layers.includes("onion"));
    dom.layerCheese.classList.toggle("hidden", !evo.layers.includes("cheese"));
    dom.layerChorizo.classList.toggle("hidden", !evo.layers.includes("chorizo"));

    // Barra de progreso hacia la siguiente evolución
    if (evo.nextTotal) {
      const span = evo.nextTotal - evo.minTotal;
      const currentInTier = Math.max(0, state.totalEarned - evo.minTotal);
      const pct = Math.min(100, (currentInTier / span) * 100);
      dom.evoProgressFill.style.width = `${pct.toFixed(1)}%`;
      dom.evoProgressText.textContent = `Progreso: ${formatNumber(state.totalEarned)} / ${formatNumber(evo.nextTotal)} tortillas`;
    } else {
      dom.evoProgressFill.style.width = "100%";
      dom.evoProgressText.textContent = "¡Receta Suprema de la Taberna alcanzada!";
    }
  }

  function updateUI() {
    const tps = getTotalTps();
    const tpc = getTpc();
    const evo = getCurrentEvolution();

    dom.tortillaCount.textContent = formatNumber(state.tortillas);
    dom.tpsDisplay.textContent = formatNumber(tps, true);
    dom.tpcDisplay.textContent = formatNumber(tpc, true);
    dom.multiplierBadge.textContent = `x${evo.multiplier}`;
    dom.totalEarnedDisplay.textContent = formatNumber(state.totalEarned);
    dom.totalClicksDisplay.textContent = formatNumber(state.totalClicks);

    updateEvolutionVisuals();

    // Actualizar estado de compra de edificios sin recrear el DOM
    for (const b of BUILDINGS_DATA) {
      const owned = state.buildings[b.id] || 0;
      const cost = getBuildingCost(b);
      const unitTps = getBuildingUnitTps(b) * getGlobalTpsMultiplier();
      const canAfford = state.tortillas >= cost;

      const countEl = document.getElementById(`count-${b.id}`);
      const prodEl = document.getElementById(`prod-${b.id}`);
      const btnEl = document.getElementById(`buy-b-${b.id}`);
      const cardEl = dom.buildingsList.querySelector(`[data-building-id="${b.id}"]`);

      if (countEl) countEl.textContent = owned;
      if (prodEl) prodEl.textContent = `+${formatNumber(unitTps, true)} TPS c/u`;
      if (btnEl) {
        btnEl.textContent = `${formatNumber(cost)} 🍳`;
        btnEl.disabled = !canAfford;
      }
      if (cardEl) {
        cardEl.classList.toggle("affordable", canAfford);
        cardEl.classList.toggle("locked", !canAfford);
      }
    }

    // Actualizar disponibilidad de mejoras
    let availableUpgrades = 0;
    for (const u of UPGRADES_DATA) {
      const purchased = Boolean(state.upgrades[u.id]);
      if (purchased) continue;

      const canAfford = state.tortillas >= u.cost;
      if (canAfford) availableUpgrades++;

      const btnEl = document.getElementById(`buy-u-${u.id}`);
      const cardEl = dom.upgradesList.querySelector(`[data-upgrade-id="${u.id}"]`);
      if (btnEl) btnEl.disabled = !canAfford;
      if (cardEl) {
        cardEl.classList.toggle("affordable", canAfford);
        cardEl.classList.toggle("locked", !canAfford);
      }
    }
    dom.upgradesBadge.textContent = availableUpgrades;

    // Actualizar banner de frenesí
    if (isFrenzyActive()) {
      const remaining = Math.max(0, (frenzyEndTime - performance.now()) / 1000);
      dom.frenzyBanner.classList.remove("hidden");
      dom.frenzyTimer.textContent = remaining.toFixed(1);
      dom.frenzyBarFill.style.width = `${(remaining / 10) * 100}%`;
    } else {
      dom.frenzyBanner.classList.add("hidden");
    }
  }

  /* =========================================================
     6. INTERACCIÓN PRINCIPAL: CLICS, PARTÍCULAS Y COMPRAS
     ========================================================= */
  function spawnClickEffects(clientX, clientY, amount) {
    const rect = dom.fxLayer.getBoundingClientRect();
    const x = clientX ? clientX - rect.left : rect.width / 2;
    const y = clientY ? clientY - rect.top : rect.height / 2;

    // Número flotante (+1, +5, etc.)
    const numEl = document.createElement("div");
    numEl.className = "floating-number";
    numEl.textContent = `+${formatNumber(amount, true)}`;
    numEl.style.left = `${x}px`;
    numEl.style.top = `${y}px`;
    dom.fxLayer.appendChild(numEl);
    setTimeout(() => numEl.remove(), 950);

    // Partículas de migas de patata y gotas de aceite de oliva
    const colors = ["#ffd15c", "#f4b41a", "#c84b31", "#9ab847"];
    for (let i = 0; i < 8; i++) {
      const particle = document.createElement("span");
      particle.className = "particle";
      const size = 5 + Math.random() * 6;
      const angle = (Math.PI * 2 * i) / 8 + (Math.random() - 0.5) * 0.5;
      const distance = 45 + Math.random() * 55;

      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      particle.style.backgroundColor = colors[i % colors.length];
      particle.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
      particle.style.setProperty("--dy", `${Math.sin(angle) * distance - 15}px`);

      dom.fxLayer.appendChild(particle);
      setTimeout(() => particle.remove(), 760);
    }
  }

  function handleTortillaClick(event) {
    const gain = getTpc();
    state.tortillas += gain;
    state.totalEarned += gain;
    state.totalClicks += 1;

    sound.playClick();

    // Reiniciar animación de rebote
    dom.tortillaBtn.classList.remove("clicked");
    void dom.tortillaBtn.offsetWidth;
    dom.tortillaBtn.classList.add("clicked");

    spawnClickEffects(event.clientX, event.clientY, gain);
    checkAchievements();
    updateUI();
  }

  function buyBuilding(buildingId) {
    const building = BUILDINGS_DATA.find((b) => b.id === buildingId);
    if (!building) return;

    const cost = getBuildingCost(building);
    if (state.tortillas < cost) return;

    state.tortillas -= cost;
    state.buildings[buildingId] = (state.buildings[buildingId] || 0) + 1;

    sound.playBuy();
    checkAchievements();
    updateUI();
  }

  function buyUpgrade(upgradeId) {
    const upgrade = UPGRADES_DATA.find((u) => u.id === upgradeId);
    if (!upgrade || state.upgrades[upgradeId]) return;
    if (state.tortillas < upgrade.cost) return;

    state.tortillas -= upgrade.cost;
    state.upgrades[upgradeId] = true;

    sound.playBuy();
    showToast("¡Mejora Desbloqueada!", `${upgrade.icon} ${upgrade.name}`);
    renderUpgradesShop();
    checkAchievements();
    updateUI();
  }

  function checkAchievements() {
    const currentTps = getTotalTps();
    let unlockedNew = false;

    for (const ach of ACHIEVEMENTS_DATA) {
      if (!state.achievements[ach.id] && ach.check(state, currentTps)) {
        state.achievements[ach.id] = true;
        unlockedNew = true;
        sound.playAchievement();
        showToast(`🏆 Logro: ${ach.title}`, ach.desc);
      }
    }

    if (unlockedNew) {
      renderAchievements();
    }
  }

  /* =========================================================
     7. EVENTOS ALEATORIOS: PINCHO DORADO / TAPA GRATIS
     ========================================================= */
  function spawnGoldenEvent() {
    if (dom.goldenEventLayer.children.length > 0) return;

    const isFrenzyType = Math.random() < 0.55;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "golden-pincho";
    btn.innerHTML = isFrenzyType
      ? "✨ ¡Pincho Dorado! (x5)"
      : "🎁 ¡Tapa Gratis!";

    // Posición aleatoria segura dentro de la ventana
    const maxX = Math.max(120, window.innerWidth - 230);
    const maxY = Math.max(140, window.innerHeight - 120);
    const posX = 40 + Math.random() * (maxX - 40);
    const posY = 90 + Math.random() * (maxY - 90);

    btn.style.left = `${posX}px`;
    btn.style.top = `${posY}px`;

    const autoRemoveTimer = setTimeout(() => {
      if (btn.parentNode) btn.remove();
    }, 9000);

    btn.addEventListener("click", () => {
      clearTimeout(autoRemoveTimer);
      btn.remove();

      state.goldenClicked += 1;
      sound.playGolden();

      if (isFrenzyType) {
        frenzyEndTime = performance.now() + 10000;
        showToast("🔥 ¡Frenesí de Tapas x5!", "Toda tu producción se multiplica por 5 durante 10 segundos.");
      } else {
        const bonus = Math.max(50, Math.floor(getTotalTps() * 15 + getTpc() * 25));
        state.tortillas += bonus;
        state.totalEarned += bonus;
        showToast("🎁 ¡Tapa Gratis de la Casa!", `Has recibido +${formatNumber(bonus)} tortillas al instante.`);
      }

      checkAchievements();
      updateUI();
    });

    dom.goldenEventLayer.appendChild(btn);
  }

  function scheduleNextGoldenEvent() {
    const delayMs = 28000 + Math.random() * 25000;
    setTimeout(() => {
      spawnGoldenEvent();
      scheduleNextGoldenEvent();
    }, delayMs);
  }

  /* =========================================================
     8. GUARDADO AUTOMÁTICO, EXPORTAR, IMPORTAR Y REINICIAR
     ========================================================= */
  function saveGame(manual = false) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      const nowStr = new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
      dom.autosaveStatus.textContent = `Guardado (${nowStr})`;
      if (manual) {
        showToast("💾 Partida Guardada", "Tu progreso se ha almacenado correctamente.");
      }
    } catch (err) {
      console.error("Error al guardar en localStorage:", err);
    }
  }

  function loadGame() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;

      const parsed = JSON.parse(raw);
      const fresh = createDefaultState();

      state = {
        ...fresh,
        ...parsed,
        buildings: { ...fresh.buildings, ...(parsed.buildings || {}) },
        upgrades: { ...fresh.upgrades, ...(parsed.upgrades || {}) },
        achievements: { ...(parsed.achievements || {}) }
      };

      sound.muted = Boolean(state.muted);
      currentEvoLevel = getCurrentEvolution().level;
    } catch (err) {
      console.error("Error al cargar partida guardada:", err);
    }
  }

  function openExportModal() {
    const code = btoa(encodeURIComponent(JSON.stringify(state)));
    dom.modalTitle.textContent = "📤 Exportar Partida";
    dom.modalDesc.textContent = "Copia este código y guárdalo en un lugar seguro:";
    dom.modalTextarea.value = code;
    dom.modalTextarea.readOnly = true;
    dom.modalActionBtn.textContent = "Copiar código";
    dom.modalActionBtn.onclick = () => {
      dom.modalTextarea.select();
      navigator.clipboard?.writeText(code);
      showToast("📋 Código Copiado", "El código de tu partida está en el portapapeles.");
      closeModal();
    };
    dom.modal.classList.remove("hidden");
  }

  function openImportModal() {
    dom.modalTitle.textContent = "📥 Importar Partida";
    dom.modalDesc.textContent = "Pega aquí tu código de partida exportado anteriormente:";
    dom.modalTextarea.value = "";
    dom.modalTextarea.readOnly = false;
    dom.modalActionBtn.textContent = "Cargar partida";
    dom.modalActionBtn.onclick = () => {
      try {
        const rawCode = dom.modalTextarea.value.trim();
        if (!rawCode) return;
        const decoded = JSON.parse(decodeURIComponent(atob(rawCode)));
        const fresh = createDefaultState();

        state = {
          ...fresh,
          ...decoded,
          buildings: { ...fresh.buildings, ...(decoded.buildings || {}) },
          upgrades: { ...fresh.upgrades, ...(decoded.upgrades || {}) },
          achievements: { ...(decoded.achievements || {}) }
        };

        currentEvoLevel = getCurrentEvolution().level;
        saveGame(false);
        renderBuildingsShop();
        renderUpgradesShop();
        renderAchievements();
        updateUI();
        closeModal();
        showToast("✅ Partida Importada", "Tu cocina ha sido restaurada con éxito.");
      } catch (e) {
        showToast("⚠️ Código Inválido", "No se pudo leer el código de partida introducido.");
      }
    };
    dom.modal.classList.remove("hidden");
  }

  function closeModal() {
    dom.modal.classList.add("hidden");
  }

  function resetGame() {
    const confirmed = window.confirm("¿Seguro que quieres reiniciar todo tu progreso y empezar desde cero?");
    if (!confirmed) return;

    localStorage.removeItem(STORAGE_KEY);
    state = createDefaultState();
    frenzyEndTime = 0;
    currentEvoLevel = 1;

    renderBuildingsShop();
    renderUpgradesShop();
    renderAchievements();
    updateUI();
    showToast("🔄 Cocina Reiniciada", "Has vuelto a empezar con una sartén limpia.");
  }

  /* =========================================================
     9. INICIALIZACIÓN Y BUCLE DE PRODUCCIÓN (100ms)
     ========================================================= */
  function setupEvents() {
    dom.tortillaBtn.addEventListener("click", handleTortillaClick);

    // Navegación entre pestañas del panel derecho
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        document.querySelectorAll(".tab-content").forEach((c) => c.classList.remove("active"));

        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        const target = document.getElementById(`tab-${btn.dataset.tab}`);
        if (target) target.classList.add("active");
      });
    });

    // Botones de cabecera
    dom.btnSound.addEventListener("click", () => {
      state.muted = !state.muted;
      sound.muted = state.muted;
      dom.btnSound.textContent = state.muted ? "🔇 Silencio" : "🔊 Sonido";
      if (!state.muted) sound.playClick();
    });

    dom.btnSave.addEventListener("click", () => saveGame(true));
    dom.btnExport.addEventListener("click", openExportModal);
    dom.btnImport.addEventListener("click", openImportModal);
    dom.btnReset.addEventListener("click", resetGame);

    dom.modalClose.addEventListener("click", closeModal);
    dom.modalCancelBtn.addEventListener("click", closeModal);
  }

  function gameLoop(now) {
    const dt = (now - lastTick) / 1000;
    lastTick = now;

    const tps = getTotalTps();
    if (tps > 0 && dt > 0) {
      const produced = tps * dt;
      state.tortillas += produced;
      state.totalEarned += produced;
      checkAchievements();
    }

    updateUI();
  }

  function init() {
    loadGame();
    dom.btnSound.textContent = state.muted ? "🔇 Silencio" : "🔊 Sonido";

    renderBuildingsShop();
    renderUpgradesShop();
    renderAchievements();
    setupEvents();
    updateUI();

    // Bucle principal cada 100ms
    lastTick = performance.now();
    setInterval(() => gameLoop(performance.now()), 100);

    // Autoguardado cada 10 segundos
    setInterval(() => saveGame(false), 10000);

    // Primer evento aleatorio a los 18s y luego intervalos periódicos
    setTimeout(() => {
      spawnGoldenEvent();
      scheduleNextGoldenEvent();
    }, 18000);
  }

  init();
})();