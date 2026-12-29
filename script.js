(() => {
  'use strict';

  // =========================================================================
  // INLINE FALLBACK DATABASE (used only if opened offline via file://)
  // On Vercel / HTTP, quotes.json is loaded dynamically.
  // =========================================================================
  const FALLBACK_DB = {
  "signs": {
    "aquarius": {
      "nameFr": "Verseau",
      "nameEn": "Aquarius",
      "symbol": "♒",
      "element": "air",
      "dateRange": "20 Jan - 18 Fev",
      "accent": "#38bdf8",
      "nebula": "#123c69",
      "nodes": [
        [0.22, 0.24], [0.30, 0.29], [0.35, 0.21], [0.43, 0.25], [0.38, 0.35],
        [0.48, 0.42], [0.55, 0.38], [0.62, 0.48], [0.56, 0.58], [0.69, 0.63]
      ],
      "edges": [[0,1],[1,2],[2,3],[1,4],[4,5],[5,6],[6,7],[5,8],[8,9],[7,9]],
      "challengeQuotes": [
        "Votre esprit visionnaire du Verseau transformera 2027 en une annee d'innovations et d'abondance fulgurante.",
        "Sous l'etoile Sadalmelik, vos idees les plus audacieuses trouveront un echo financier et humain exceptionnel en 2027."
      ],
      "mysteryQuotes": [
        "Une percee creative inattendue des le printemps 2027 propulsera vos projets vers de nouveaux sommets.",
        "Le Verseau vous offre une liberte nouvelle : osez le grand saut, les etoiles assurent votre envol."
      ],
      "wishes": [
        "Que 2027 libere votre genie creatif et attire des opportunites aussi vastes que le ciel d'hiver.",
        "Que chaque connexion nouvelle en 2027 devienne un tremplin vers votre reussite."
      ]
    },
    "pisces": {
      "nameFr": "Poissons",
      "nameEn": "Pisces",
      "symbol": "♓",
      "element": "water",
      "dateRange": "19 Fev - 20 Mar",
      "accent": "#2dd4bf",
      "nebula": "#0f3d4c",
      "nodes": [
        [0.24, 0.28], [0.31, 0.34], [0.27, 0.41], [0.38, 0.45],
        [0.48, 0.52], [0.58, 0.47], [0.66, 0.39], [0.72, 0.45], [0.65, 0.53]
      ],
      "edges": [[0,1],[1,2],[2,0],[1,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,5]],
      "challengeQuotes": [
        "Votre intuition legendaire des Poissons sera votre boussole d'or tout au long de 2027.",
        "Comme les deux courants des Poissons, harmonie interieure et prosperite s'unissent pour vous en 2027."
      ],
      "mysteryQuotes": [
        "Un reve que vous gardiez secret depuis longtemps prendra forme concrete avant l'ete 2027.",
        "Faites confiance a votre sixieme sens : il vous guidera vers une rencontre ou une offre en or."
      ],
      "wishes": [
        "Que 2027 berce vos journees de serenite, d'inspiration artistique et de douceur partagee.",
        "Que l'ocean des possibles vous apporte abondance et paix profonde en 2027."
      ]
    },
    "aries": {
      "nameFr": "Belier",
      "nameEn": "Aries",
      "symbol": "♈",
      "element": "fire",
      "dateRange": "21 Mar - 19 Avr",
      "accent": "#fb7185",
      "nebula": "#4c1428",
      "nodes": [
        [0.28, 0.32], [0.42, 0.36], [0.56, 0.43], [0.66, 0.51]
      ],
      "edges": [[0,1],[1,2],[2,3]],
      "challengeQuotes": [
        "Votre flamme de Belier embrase 2027 : premier a oser, premier a recolter les victoires !",
        "Sous l'impulsion d'Hamal, votre energie conquerante attire succes rapides et recompenses meritees."
      ],
      "mysteryQuotes": [
        "Un defi audacieux en debut d'annee vous placera directement sous les projecteurs.",
        "Votre courage naturel ouvrira une porte que tout le monde croyait fermee."
      ],
      "wishes": [
        "Que 2027 nourrisse votre feu sacre d'aventures palpitantes et de triomphes eclatants.",
        "Que chaque obstacle se transforme en tremplin sous vos pas de Belier en 2027."
      ]
    },
    "taurus": {
      "nameFr": "Taureau",
      "nameEn": "Taurus",
      "symbol": "♉",
      "element": "earth",
      "dateRange": "20 Avr - 20 Mai",
      "accent": "#34d399",
      "nebula": "#0c3b2e",
      "nodes": [
        [0.25, 0.28], [0.38, 0.36], [0.46, 0.43], [0.54, 0.49],
        [0.44, 0.53], [0.64, 0.38], [0.72, 0.32]
      ],
      "edges": [[0,1],[1,2],[2,3],[2,4],[4,3],[3,5],[5,6]],
      "challengeQuotes": [
        "Votre constance de Taureau batit en 2027 un empire solide de prosperite et de confort.",
        "Sous l'eclat d'Aldebaran, vos investissements patients portent enfin leurs fruits les plus precieux."
      ],
      "mysteryQuotes": [
        "Une stabilite financiere nouvelle s'installe durablement dans votre vie en 2027.",
        "Prenez le temps de savourer : 2027 vous reserve des plaisirs raffines et des reussites durables."
      ],
      "wishes": [
        "Que 2027 ancre votre vie dans l'abondance, la beaute et la tranquillite d'esprit.",
        "Que chaque graine semee avec patience fleurisse genereusement en 2027."
      ]
    },
    "gemini": {
      "nameFr": "Gemeaux",
      "nameEn": "Gemini",
      "symbol": "♊",
      "element": "air",
      "dateRange": "21 Mai - 20 Juin",
      "accent": "#fde047",
      "nebula": "#1d3557",
      "nodes": [
        [0.32, 0.22], [0.35, 0.35], [0.31, 0.52], [0.29, 0.65],
        [0.54, 0.24], [0.56, 0.39], [0.59, 0.55], [0.62, 0.67]
      ],
      "edges": [[0,1],[1,2],[2,3],[4,5],[5,6],[6,7],[1,5]],
      "challengeQuotes": [
        "Votre vivacite d'esprit des Gemeaux double vos chances : 2027 est l'annee des echanges gagnants !",
        "Castor et Pollux eclairent vos projets multiples : chaque conversation peut devenir une opportunite."
      ],
      "mysteryQuotes": [
        "Un message ou un appel inattendu en 2027 changera le cours de votre semestre.",
        "Votre curiosite vous menera vers un apprentissage ultra-lucratif cette annee."
      ],
      "wishes": [
        "Que 2027 multiplie les rires, les voyages inspirants et les idees brillantes.",
        "Que votre agilite legendaire vous ouvre toutes les scenes en 2027."
      ]
    },
    "cancer": {
      "nameFr": "Cancer",
      "nameEn": "Cancer",
      "symbol": "♋",
      "element": "water",
      "dateRange": "21 Juin - 22 Juil",
      "accent": "#93c5fd",
      "nebula": "#172554",
      "nodes": [
        [0.38, 0.24], [0.46, 0.38], [0.48, 0.48], [0.34, 0.62], [0.62, 0.61]
      ],
      "edges": [[0,1],[1,2],[2,3],[2,4]],
      "challengeQuotes": [
        "Votre coeur genereux de Cancer attire en 2027 protection, chaleur familiale et prosperite.",
        "La Lune veille sur votre foyer : 2027 scelle votre securite et votre epanouissement affectif."
      ],
      "mysteryQuotes": [
        "Un projet lie a votre foyer ou a vos proches connaitra un succes inespere en 2027.",
        "Votre loyaute sera recompensee au centuple par quelqu'un qui compte enormement."
      ],
      "wishes": [
        "Que 2027 enveloppe ceux que vous aimez de lumiere, de sante et de tendresse.",
        "Que votre refuge interieur rayonne de joie et d'abondance toute l'annee."
      ]
    },
    "leo": {
      "nameFr": "Lion",
      "nameEn": "Leo",
      "symbol": "♌",
      "element": "fire",
      "dateRange": "23 Juil - 22 Aou",
      "accent": "#fbbf24",
      "nebula": "#451a03",
      "nodes": [
        [0.30, 0.25], [0.24, 0.34], [0.29, 0.44], [0.40, 0.42],
        [0.43, 0.56], [0.62, 0.52], [0.72, 0.46], [0.66, 0.62]
      ],
      "edges": [[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6],[6,7],[7,4]],
      "challengeQuotes": [
        "Votre aura solaire de Lion domine 2027 : charisme, reconnaissance et triomphes royaux !",
        "Sous l'eclat de Regulus, votre leadership naturel attire fortune et admiration."
      ],
      "mysteryQuotes": [
        "Une distinction ou une promotion majeure vous attend sous le soleil de 2027.",
        "Brillez sans retenue : cette annee recompense votre generosite et votre panache."
      ],
      "wishes": [
        "Que 2027 soit votre scene d'or, remplie de gloire, d'amour passionne et de fierte.",
        "Que votre lumiere inspire le monde et vous revienne en mille benedictions."
      ]
    },
    "virgo": {
      "nameFr": "Vierge",
      "nameEn": "Virgo",
      "symbol": "♍",
      "element": "earth",
      "dateRange": "23 Aou - 22 Sep",
      "accent": "#a7f3d0",
      "nebula": "#064e3b",
      "nodes": [
        [0.24, 0.30], [0.36, 0.36], [0.46, 0.44], [0.58, 0.42],
        [0.68, 0.36], [0.52, 0.58], [0.64, 0.64]
      ],
      "edges": [[0,1],[1,2],[2,3],[3,4],[2,5],[5,6]],
      "challengeQuotes": [
        "Votre precision d'orfevre de la Vierge transforme chaque detail de 2027 en reussite parfaite.",
        "Sous l'etoile Spica, votre rigueur et votre intelligence ouvrent les portes de l'excellence."
      ],
      "mysteryQuotes": [
        "Une organisation nouvelle que vous mettez en place liberera temps et revenus bonus.",
        "Votre sens du discernement vous evitera un piege et vous menera au meilleur choix."
      ],
      "wishes": [
        "Que 2027 vous offre clarte d'esprit, sante impeccable et satisfaction du devoir accompli.",
        "Que l'harmonie regne dans vos projets comme dans votre coeur toute l'annee."
      ]
    },
    "libra": {
      "nameFr": "Balance",
      "nameEn": "Libra",
      "symbol": "♎",
      "element": "air",
      "dateRange": "23 Sep - 22 Oct",
      "accent": "#f472b6",
      "nebula": "#3b1747",
      "nodes": [
        [0.32, 0.34], [0.48, 0.24], [0.64, 0.36], [0.54, 0.56], [0.38, 0.54]
      ],
      "edges": [[0,1],[1,2],[2,3],[3,4],[4,0],[0,2]],
      "challengeQuotes": [
        "Votre elegance de Balance equilibre parfaitement ambition et bonheur en 2027.",
        "Des alliances prestigieuses et des accords gagnants marquent votre constellation cette annee."
      ],
      "mysteryQuotes": [
        "Un partenariat financier ou creatif scelle en 2027 depassera toutes vos attentes.",
        "L'harmonie revient la ou vous l'attendiez le moins, avec une touche de magie."
      ],
      "wishes": [
        "Que 2027 soit placee sous le signe de la beaute, de la justice et des rencontres inspirantes.",
        "Que chaque plateau de votre Balance penche vers la joie et la prosperite."
      ]
    },
    "scorpio": {
      "nameFr": "Scorpion",
      "nameEn": "Scorpio",
      "symbol": "♏",
      "element": "water",
      "dateRange": "23 Oct - 21 Nov",
      "accent": "#c084fc",
      "nebula": "#2e1065",
      "nodes": [
        [0.24, 0.24], [0.28, 0.34], [0.36, 0.38], [0.46, 0.44],
        [0.54, 0.54], [0.62, 0.62], [0.70, 0.58], [0.69, 0.48]
      ],
      "edges": [[0,2],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7]],
      "challengeQuotes": [
        "Votre magnetisme de Scorpion fait de 2027 une annee de metamorphose et de puissance.",
        "Sous l'oeil rouge d'Antares, votre determination sans faille decroche les plus grands trophees."
      ],
      "mysteryQuotes": [
        "Un secret revele ou une intuition fulgurante vous donnera une longueur d'avance decisive.",
        "Votre capacite a renaitre plus fort(e) fait de 2027 votre plus belle revanche."
      ],
      "wishes": [
        "Que 2027 honore votre intensite par des passions vraies et des victoires profondes.",
        "Que votre pouvoir interieur attire l'abondance et la loyaute absolue."
      ]
    },
    "sagittarius": {
      "nameFr": "Sagittaire",
      "nameEn": "Sagittarius",
      "symbol": "♐",
      "element": "fire",
      "dateRange": "22 Nov - 21 Dec",
      "accent": "#f97316",
      "nebula": "#431407",
      "nodes": [
        [0.28, 0.36], [0.40, 0.28], [0.52, 0.34], [0.54, 0.48],
        [0.42, 0.54], [0.66, 0.40], [0.62, 0.60]
      ],
      "edges": [[0,1],[1,2],[2,3],[3,4],[4,0],[2,5],[3,6]],
      "challengeQuotes": [
        "Votre fleche de Sagittaire vise droit vers les etoiles : 2027 promet voyages et expansion !",
        "L'optimisme legendaire de votre signe attire chance, liberte et horizons nouveaux."
      ],
      "mysteryQuotes": [
        "Une destination lointaine ou un projet international illuminera votre calendrier 2027.",
        "Visez plus haut que d'habitude : l'univers ajuste votre trajectoire vers le succes."
      ],
      "wishes": [
        "Que 2027 elargisse vos horizons avec des decouvertes inoubliables et une joie contagieuse.",
        "Que l'aventure vous sourie a chaque carrefour de cette nouvelle annee."
      ]
    },
    "capricorn": {
      "nameFr": "Capricorne",
      "nameEn": "Capricorn",
      "symbol": "♑",
      "element": "earth",
      "dateRange": "22 Dec - 19 Jan",
      "accent": "#60a5fa",
      "nebula": "#0f172a",
      "nodes": [
        [0.26, 0.32], [0.44, 0.28], [0.66, 0.30], [0.56, 0.52], [0.42, 0.56]
      ],
      "edges": [[0,1],[1,2],[2,3],[3,4],[4,0]],
      "challengeQuotes": [
        "Votre ascension de Capricorne atteint un sommet historique en 2027 : discipline recompensee !",
        "Chaque effort passe devient une fondation en or pour votre reussite de cette annee."
      ],
      "mysteryQuotes": [
        "Une responsabilite prestigieuse ou un gain majeur couronnera votre perseverance.",
        "Le sommet est a portee de main : continuez avec votre calme olympien."
      ],
      "wishes": [
        "Que 2027 consolide vos ambitions et vous offre le temps de celebrer chaque victoire.",
        "Que la sagesse et la prosperite marchent a vos cotes toute l'annee."
      ]
    }
  },
  "wheelPredictions": [
    { "label": "JACKPOT 2027", "color": "#0284c7", "text": "Une rentree d'argent majeure marquera votre annee sous le signe du succes !" },
    { "label": "VOYAGE ETOILE", "color": "#4f46e5", "text": "De grands horizons s'ouvrent : preparez-vous a un voyage inoubliable." },
    { "label": "AMOUR COSMIQUE", "color": "#0369a1", "text": "Des liens profonds et lumineux rechaufferont votre coeur toute l'annee." },
    { "label": "SUCCES PRO", "color": "#3730a3", "text": "Vos talents seront reconnus et recompenses au plus haut niveau." },
    { "label": "SERENITE", "color": "#0e7490", "text": "Une paix interieure inebranlable guidera chacun de vos pas en 2027." },
    { "label": "COUP DE CHANCE", "color": "#6d28d9", "text": "Les synchronicites joueront en votre faveur au moment parfait !" }
  ]
};

  let quotesDB = FALLBACK_DB;

  // =========================================================================
  // STATE
  // =========================================================================
  const state = {
    playerName: 'Voyageur',
    zodiacKey: 'aquarius',
    soundEnabled: true,
    activeView: 'welcome',
    wishCount: 2027,
    challenge: {
      running: false,
      finished: false,
      duration: 15.0,
      timeLeft: 15.0,
      score: 0,
      taps: 0,
      combo: 1,
      lastTapTime: 0,
      timerId: null,
      goalScore: 25000,
    },
    wheel: {
      spinning: false,
      angle: 0,
    },
    selectedWishTheme: 'prosperity',
  };

  // =========================================================================
  // DOM REFERENCES
  // =========================================================================
  const views = {
    welcome: document.getElementById('view-welcome'),
    challenge: document.getElementById('view-challenge'),
    mystery: document.getElementById('view-mystery'),
    wheel: document.getElementById('view-wheel'),
    wishes: document.getElementById('view-wishes'),
  };

  const navItems = document.querySelectorAll('.nav-item');
  const brandHome = document.getElementById('brand-home');
  const soundToggle = document.getElementById('sound-toggle');
  const soundIcon = document.getElementById('sound-icon');
  const wishCountEl = document.getElementById('wish-count');
  const constellationBadgeText = document.getElementById('constellation-badge-text');

  const welcomeForm = document.getElementById('welcome-form');
  const playerNameInput = document.getElementById('player-name-input');
  const birthDayInput = document.getElementById('birth-day');
  const birthMonthSelect = document.getElementById('birth-month');
  const zodiacSelect = document.getElementById('zodiac-select');
  const detectedSignPill = document.getElementById('detected-sign-pill');
  const hudPlayerName = document.getElementById('hud-player-name');

  const tapArena = document.getElementById('tap-arena');
  const startChallengeBtn = document.getElementById('start-challenge-btn');
  const gameTimerEl = document.getElementById('game-timer');
  const gameScoreEl = document.getElementById('game-score');
  const piggyRingFill = document.getElementById('piggy-ring-fill');
  const piggyFillRing = document.querySelector('.piggy-fill-ring');
  const piggyLiquid = document.getElementById('piggy-liquid');
  const piggyPercent = document.getElementById('piggy-percent');
  const comboBadge = document.getElementById('combo-badge');
  const moneyRainLayer = document.getElementById('money-rain-layer');

  const greetingOverlay = document.getElementById('greeting-overlay');
  const greetingRecipient = document.getElementById('greeting-recipient');
  const greetingFortuneTag = document.getElementById('greeting-fortune-tag');
  const greetingMessage = document.getElementById('greeting-message');
  const greetingSignature = document.getElementById('greeting-signature');
  const closeGreetingBtn = document.getElementById('close-greeting-btn');
  const replayChallengeBtn = document.getElementById('replay-challenge-btn');
  const downloadCardBtn = document.getElementById('download-card-btn');

  // =========================================================================
  // ZODIAC DETECTION & THEME ADAPTATION
  // =========================================================================
  function getZodiacFromDate(day, month) {
    if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'aquarius';
    if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) return 'pisces';
    if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'aries';
    if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'taurus';
    if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'gemini';
    if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'cancer';
    if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'leo';
    if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'virgo';
    if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'libra';
    if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'scorpio';
    if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'sagittarius';
    return 'capricorn';
  }

  function getActiveSignData() {
    return quotesDB.signs[state.zodiacKey] || quotesDB.signs.aquarius || FALLBACK_DB.signs.aquarius;
  }

  function applyZodiacTheme(signKey) {
    state.zodiacKey = quotesDB.signs[signKey] ? signKey : 'aquarius';
    const sign = getActiveSignData();

    zodiacSelect.value = state.zodiacKey;
    detectedSignPill.innerHTML = `✦ Constellation active : <strong>${sign.symbol} ${sign.nameFr}</strong>`;
    constellationBadgeText.textContent = `${sign.symbol} ${sign.nameFr.toUpperCase()} · ${sign.nameEn.toUpperCase()}`;
    greetingSignature.textContent = `— Constellation ${sign.nameFr} ${sign.symbol} · 2027`;

    document.documentElement.style.setProperty('--cyan-glow', sign.accent);
    document.documentElement.style.setProperty('--bg-nebula-2', sign.nebula);
  }

  function handleBirthDateChange() {
    const day = parseInt(birthDayInput.value, 10);
    const month = parseInt(birthMonthSelect.value, 10);
    if (day >= 1 && day <= 31 && month >= 1 && month <= 12) {
      const key = getZodiacFromDate(day, month);
      applyZodiacTheme(key);
    }
  }

  birthDayInput.addEventListener('input', handleBirthDateChange);
  birthMonthSelect.addEventListener('change', handleBirthDateChange);
  zodiacSelect.addEventListener('change', () => {
    applyZodiacTheme(zodiacSelect.value);
  });

  // Load quotes.json from server (Vercel / HTTP)
  fetch('quotes.json')
    .then((res) => {
      if (!res.ok) throw new Error('Network response was not ok');
      return res.json();
    })
    .then((data) => {
      if (data && data.signs) {
        quotesDB = data;
        applyZodiacTheme(state.zodiacKey);
        drawWheel(state.wheel.angle);
      }
    })
    .catch(() => {
      // Fallback remains active if opened directly via file://
    });

  // =========================================================================
  // WEB AUDIO API SOUND EFFECTS
  // =========================================================================
  const SoundFX = (() => {
    let ctx = null;

    function getCtx() {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) ctx = new AudioCtx();
      }
      if (ctx && ctx.state === 'suspended') ctx.resume();
      return ctx;
    }

    function coin(combo = 1) {
      if (!state.soundEnabled) return;
      const ac = getCtx();
      if (!ac) return;
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'sine';
      const baseFreq = 880 + Math.min(combo, 6) * 95;
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.45, now + 0.08);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.15);
    }

    function sparkleChime() {
      if (!state.soundEnabled) return;
      const ac = getCtx();
      if (!ac) return;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const now = ac.currentTime + idx * 0.07;
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start(now);
        osc.stop(now + 0.36);
      });
    }

    return { coin, sparkleChime };
  })();

  soundToggle.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    soundIcon.textContent = state.soundEnabled ? '🔊' : '🔇';
  });

  // =========================================================================
  // LETTER-BY-LETTER DECODING ANIMATION & ACCENT NORMALIZER
  // =========================================================================
  const CIPHER_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789✦✧⋆*';

  function stripAccents(str) {
    return String(str)
      .replace(/œ/g, 'oe')
      .replace(/Œ/g, 'OE')
      .replace(/æ/g, 'ae')
      .replace(/Æ/g, 'AE')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function decodeText(element, rawText, speedMs = 40) {
    if (!element) return;
    if (element._decodeTimer) clearInterval(element._decodeTimer);

    const finalText = stripAccents(rawText);
    let index = 0;
    let scrambleStep = 0;
    const scrambleFrames = 2;

    element.textContent = '';

    element._decodeTimer = setInterval(() => {
      if (index >= finalText.length) {
        clearInterval(element._decodeTimer);
        element.textContent = finalText;
        return;
      }

      const ch = finalText[index];
      if (ch === ' ' || ch === '\n') {
        index += 1;
        scrambleStep = 0;
        element.textContent = finalText.slice(0, index);
        return;
      }

      if (scrambleStep < scrambleFrames) {
        const cipher = CIPHER_CHARS[Math.floor(Math.random() * CIPHER_CHARS.length)];
        element.textContent = finalText.slice(0, index) + cipher;
        scrambleStep += 1;
      } else {
        index += 1;
        scrambleStep = 0;
        element.textContent = finalText.slice(0, index);
      }
    }, speedMs);
  }

  document.querySelectorAll('.decode-target').forEach((el) => {
    decodeText(el, el.dataset.text || el.textContent, 40);
  });

  // =========================================================================
  // COSMIC CANVAS: STARFIELD + DYNAMIC ZODIAC CONSTELLATION + 4-POINT SPARKLES
  // =========================================================================
  const canvas = document.getElementById('cosmos-canvas');
  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let mouseOffsetX = 0;
  let mouseOffsetY = 0;

  const stars = [];
  const sparkles = [];

  function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    stars.length = 0;
    const count = Math.min(240, Math.floor((width * height) / 6200));
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.7 + 0.4,
        alpha: Math.random() * 0.7 + 0.25,
        twinkleSpeed: Math.random() * 0.025 + 0.008,
        phase: Math.random() * Math.PI * 2,
        depth: Math.random() * 0.6 + 0.2,
      });
    }
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  window.addEventListener('mousemove', (e) => {
    mouseOffsetX = (e.clientX / width - 0.5) * 18;
    mouseOffsetY = (e.clientY / height - 0.5) * 18;
  });

  function spawnSparkle(x, y, maxRadius = 26, color = '#fef08a') {
    sparkles.push({
      x,
      y,
      progress: 0,
      speed: 0.032 + Math.random() * 0.02,
      maxRadius,
      color,
      rotation: Math.random() * Math.PI,
    });
  }

  function drawFourPointStar(cx, cy, outerR, innerR, rot, color, alpha) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 14;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = (i * Math.PI) / 4;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawSparkles() {
    for (let i = sparkles.length - 1; i >= 0; i--) {
      const s = sparkles[i];
      s.progress += s.speed;
      if (s.progress >= 1) {
        sparkles.splice(i, 1);
        continue;
      }

      const p = s.progress;
      if (p < 0.6) {
        const scale = Math.sin((p / 0.6) * Math.PI * 0.5);
        const r = s.maxRadius * scale;
        drawFourPointStar(s.x, s.y, r, r * 0.22, s.rotation + p * 1.4, s.color, 1 - p * 0.25);
      } else {
        const burstP = (p - 0.6) / 0.4;
        const alpha = 1 - burstP;
        drawFourPointStar(s.x, s.y, s.maxRadius * (1 - burstP) * 0.55, 2, s.rotation + 1.2, s.color, alpha);

        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.rotation);
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 2;
        for (let k = 0; k < 8; k++) {
          const ang = (k * Math.PI) / 4;
          const rStart = s.maxRadius * (0.35 + burstP * 0.75);
          const rEnd = rStart + s.maxRadius * 0.42 * (1 - burstP * 0.5);
          ctx.beginPath();
          ctx.moveTo(Math.cos(ang) * rStart, Math.sin(ang) * rStart);
          ctx.lineTo(Math.cos(ang) * rEnd, Math.sin(ang) * rEnd);
          ctx.stroke();
        }
        ctx.restore();
      }
    }
  }

  function drawActiveConstellation(time) {
    const sign = getActiveSignData();
    const pts = sign.nodes.map(([nx, ny]) => ({
      x: nx * width + mouseOffsetX * 0.45,
      y: ny * height + mouseOffsetY * 0.45,
    }));

    ctx.save();
    ctx.strokeStyle = sign.accent;
    ctx.globalAlpha = 0.36;
    ctx.lineWidth = 1.7;
    ctx.shadowColor = sign.accent;
    ctx.shadowBlur = 12;
    sign.edges.forEach(([a, b]) => {
      if (!pts[a] || !pts[b]) return;
      ctx.beginPath();
      ctx.moveTo(pts[a].x, pts[a].y);
      ctx.lineTo(pts[b].x, pts[b].y);
      ctx.stroke();
    });
    ctx.restore();

    pts.forEach((pt, idx) => {
      const pulse = 3.2 + Math.sin(time * 0.0022 + idx) * 1.1;
      ctx.save();
      ctx.fillStyle = '#f0f9ff';
      ctx.shadowColor = sign.accent;
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  let lastAmbientSparkle = 0;
  function animateCosmos(time) {
    ctx.clearRect(0, 0, width, height);

    stars.forEach((st) => {
      st.phase += st.twinkleSpeed;
      const alpha = st.alpha * (0.65 + 0.35 * Math.sin(st.phase));
      const sx = st.x + mouseOffsetX * st.depth;
      const sy = st.y + mouseOffsetY * st.depth;
      ctx.fillStyle = `rgba(224, 242, 254, ${alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, st.r, 0, Math.PI * 2);
      ctx.fill();
    });

    drawActiveConstellation(time);

    if (time - lastAmbientSparkle > 650) {
      lastAmbientSparkle = time;
      const sign = getActiveSignData();
      spawnSparkle(
        Math.random() * width,
        Math.random() * height,
        14 + Math.random() * 16,
        Math.random() > 0.45 ? '#fef08a' : sign.accent
      );
    }

    drawSparkles();
    requestAnimationFrame(animateCosmos);
  }
  requestAnimationFrame(animateCosmos);

  // =========================================================================
  // 3D FALLING COINS, BANKNOTES & BUNDLES ENGINE
  // =========================================================================
  function spawnMoney3D(originX = null, originY = null, count = 3) {
    const types = ['coin', 'coin', 'bill', 'bundle'];
    for (let i = 0; i < count; i++) {
      const type = types[Math.floor(Math.random() * types.length)];
      const el = document.createElement('div');
      el.className = 'money-item';

      const inner = document.createElement('div');
      if (type === 'coin') {
        inner.className = 'coin-3d';
        inner.textContent = Math.random() > 0.5 ? '€' : '$';
      } else if (type === 'bill') {
        inner.className = 'bill-3d';
        inner.textContent = '100 €';
      } else {
        inner.className = 'bundle-3d';
        inner.innerHTML = '<span>2027</span>';
      }
      el.appendChild(inner);
      moneyRainLayer.appendChild(el);

      let x = originX !== null ? originX + (Math.random() - 0.5) * 140 : Math.random() * window.innerWidth;
      let y = originY !== null ? originY - 30 : -60 - Math.random() * 60;
      const vx = (Math.random() - 0.5) * 4.5;
      let vy = originY !== null ? -4 - Math.random() * 5 : 3 + Math.random() * 3.5;
      const gravity = 0.28;
      let rx = Math.random() * 360;
      let ry = Math.random() * 360;
      let rz = Math.random() * 360;
      const vrx = (Math.random() - 0.5) * 12;
      const vry = (Math.random() - 0.5) * 14;
      const vrz = (Math.random() - 0.5) * 8;

      function step() {
        x += vx;
        vy += gravity;
        y += vy;
        rx += vrx;
        ry += vry;
        rz += vrz;

        el.style.transform = `translate3d(${x}px, ${y}px, 0) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`;

        if (y < window.innerHeight + 90) {
          requestAnimationFrame(step);
        } else {
          el.remove();
        }
      }
      requestAnimationFrame(step);
    }
  }

  // =========================================================================
  // VIEW NAVIGATION
  // =========================================================================
  function switchView(viewName) {
    state.activeView = viewName;
    Object.entries(views).forEach(([key, section]) => {
      section.classList.toggle('active', key === viewName);
    });
    navItems.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });
  }

  navItems.forEach((btn) => {
    btn.addEventListener('click', () => {
      switchView(btn.dataset.view);
    });
  });

  brandHome.addEventListener('click', () => {
    switchView('welcome');
  });

  // =========================================================================
  // VIEW 1: WELCOME -> REDIRECT TO 15s CHALLENGE
  // =========================================================================
  welcomeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = playerNameInput.value.trim();
    state.playerName = stripAccents(raw || 'Voyageur');
    const sign = getActiveSignData();
    hudPlayerName.textContent = `${state.playerName.toUpperCase()} ${sign.symbol}`;

    SoundFX.sparkleChime();
    spawnSparkle(window.innerWidth / 2, window.innerHeight / 2, 42, sign.accent);
    switchView('challenge');
    resetChallengeUI();
  });

  // =========================================================================
  // VIEW 2: 15s NEW YEAR CHALLENGE (TAP-TO-FILL PIGGY BANK)
  // =========================================================================
  const RING_CIRCUMFERENCE = 615.75;

  function resetChallengeUI() {
    clearInterval(state.challenge.timerId);
    state.challenge.running = false;
    state.challenge.finished = false;
    state.challenge.timeLeft = state.challenge.duration;
    state.challenge.score = 0;
    state.challenge.taps = 0;
    state.challenge.combo = 1;

    gameTimerEl.textContent = '15.0s';
    gameScoreEl.textContent = '0 €';
    piggyPercent.textContent = '0%';
    comboBadge.textContent = 'x1 COMBO';
    piggyRingFill.style.strokeDashoffset = RING_CIRCUMFERENCE;
    piggyLiquid.setAttribute('y', '116');
    tapArena.classList.remove('playing');
    startChallengeBtn.style.display = 'inline-flex';
  }

  function startChallenge() {
    resetChallengeUI();
    state.challenge.running = true;
    tapArena.classList.add('playing');
    startChallengeBtn.style.display = 'none';

    const startTime = performance.now();
    state.challenge.timerId = setInterval(() => {
      const elapsed = (performance.now() - startTime) / 1000;
      const remaining = Math.max(0, state.challenge.duration - elapsed);
      state.challenge.timeLeft = remaining;
      gameTimerEl.textContent = `${remaining.toFixed(1)}s`;

      if (remaining <= 0) {
        finishChallenge();
      }
    }, 50);
  }

  function registerTap(clientX, clientY) {
    if (!state.challenge.running) {
      if (!state.challenge.finished && state.activeView === 'challenge') {
        startChallenge();
      } else {
        return;
      }
    }

    const now = performance.now();
    const delta = now - state.challenge.lastTapTime;
    state.challenge.lastTapTime = now;

    if (delta < 210) {
      state.challenge.combo = Math.min(5, state.challenge.combo + 1);
    } else if (delta > 500) {
      state.challenge.combo = 1;
    }

    const gain = 250 * state.challenge.combo;
    state.challenge.score += gain;
    state.challenge.taps += 1;

    gameScoreEl.textContent = `${state.challenge.score.toLocaleString('fr-FR')} €`;
    comboBadge.textContent = `x${state.challenge.combo} COMBO`;

    const ratio = Math.min(1, state.challenge.score / state.challenge.goalScore);
    const pct = Math.round(ratio * 100);
    piggyPercent.textContent = `${pct}%`;
    piggyRingFill.style.strokeDashoffset = RING_CIRCUMFERENCE * (1 - ratio);
    piggyLiquid.setAttribute('y', String(116 - ratio * 82));

    piggyFillRing.classList.remove('bump');
    void piggyFillRing.offsetWidth;
    piggyFillRing.classList.add('bump');

    const px = clientX || window.innerWidth / 2;
    const py = clientY || window.innerHeight / 2;
    const floatEl = document.createElement('div');
    floatEl.className = 'tap-float';
    floatEl.textContent = `+${gain} €`;
    floatEl.style.left = `${px}px`;
    floatEl.style.top = `${py}px`;
    document.body.appendChild(floatEl);
    setTimeout(() => floatEl.remove(), 800);

    SoundFX.coin(state.challenge.combo);
    spawnSparkle(px, py, 24 + state.challenge.combo * 4, '#fef08a');
    spawnMoney3D(px, py, state.challenge.combo >= 3 ? 3 : 2);
  }

  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function finishChallenge() {
    clearInterval(state.challenge.timerId);
    state.challenge.running = false;
    state.challenge.finished = true;
    tapArena.classList.remove('playing');

    const sign = getActiveSignData();
    SoundFX.sparkleChime();
    spawnMoney3D(null, null, 36);
    for (let i = 0; i < 8; i++) {
      setTimeout(() => {
        spawnSparkle(
          window.innerWidth * (0.2 + Math.random() * 0.6),
          window.innerHeight * (0.2 + Math.random() * 0.6),
          36,
          i % 2 === 0 ? '#fef08a' : sign.accent
        );
      }, i * 110);
    }

    state.wishCount += 1;
    wishCountEl.textContent = state.wishCount;

    const signQuote = pickRandom(sign.challengeQuotes);
    showGreetingReveal(
      state.playerName,
      `${sign.symbol} ${sign.nameFr.toUpperCase()} · ${state.challenge.score.toLocaleString('fr-FR')} € (${state.challenge.taps} TAPS)`,
      `Cher(ere) ${state.playerName}, ${signQuote}`
    );
  }

  startChallengeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    startChallenge();
  });

  tapArena.addEventListener('pointerdown', (e) => {
    if (e.target.closest('#start-challenge-btn')) return;
    registerTap(e.clientX, e.clientY);
  });

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && state.activeView === 'challenge' && greetingOverlay.hidden) {
      e.preventDefault();
      const rect = tapArena.getBoundingClientRect();
      registerTap(rect.left + rect.width / 2, rect.top + rect.height / 2);
    }
  });

  // =========================================================================
  // FINAL GREETING OVERLAY & PNG CARD DOWNLOAD
  // =========================================================================
  function showGreetingReveal(name, fortuneTag, message) {
    greetingOverlay.hidden = false;
    greetingFortuneTag.textContent = fortuneTag;
    decodeText(greetingRecipient, `A ${name.toUpperCase()}`, 48);
    decodeText(greetingMessage, message, 34);
  }

  closeGreetingBtn.addEventListener('click', () => {
    greetingOverlay.hidden = true;
  });

  replayChallengeBtn.addEventListener('click', () => {
    greetingOverlay.hidden = true;
    resetChallengeUI();
  });

  downloadCardBtn.addEventListener('click', () => {
    const sign = getActiveSignData();
    const c = document.createElement('canvas');
    c.width = 960;
    c.height = 540;
    const g = c.getContext('2d');

    const grad = g.createRadialGradient(540, 220, 40, 480, 270, 560);
    grad.addColorStop(0, sign.nebula);
    grad.addColorStop(0.55, '#0b2447');
    grad.addColorStop(1, '#030917');
    g.fillStyle = grad;
    g.fillRect(0, 0, c.width, c.height);

    for (let i = 0; i < 140; i++) {
      g.fillStyle = `rgba(224, 242, 254, ${0.25 + Math.random() * 0.7})`;
      g.beginPath();
      g.arc(Math.random() * c.width, Math.random() * c.height, Math.random() * 2 + 0.5, 0, Math.PI * 2);
      g.fill();
    }

    g.strokeStyle = sign.accent;
    g.globalAlpha = 0.55;
    g.lineWidth = 2;
    g.beginPath();
    g.arc(480, 270, 225, 0, Math.PI * 2);
    g.stroke();
    g.globalAlpha = 1;

    g.fillStyle = sign.accent;
    g.font = '16px Audiowide, sans-serif';
    g.textAlign = 'center';
    g.fillText(`ALL I WISH YOU · ${sign.nameFr.toUpperCase()} ${sign.symbol} 2027`, 480, 115);

    g.fillStyle = '#ffffff';
    g.font = 'bold 34px Audiowide, sans-serif';
    g.fillText(`A ${state.playerName.toUpperCase()}`, 480, 185);

    g.fillStyle = '#fef08a';
    g.font = 'bold 18px Audiowide, sans-serif';
    g.fillText(greetingFortuneTag.textContent, 480, 230);

    g.fillStyle = '#e0f2fe';
    g.font = '17px Audiowide, sans-serif';
    const words = greetingMessage.textContent.split(' ');
    let line = '';
    let y = 285;
    words.forEach((word) => {
      const test = line + word + ' ';
      if (g.measureText(test).width > 360) {
        g.fillText(line.trim(), 480, y);
        line = word + ' ';
        y += 28;
      } else {
        line = test;
      }
    });
    if (line) g.fillText(line.trim(), 480, y);

    g.fillStyle = sign.accent;
    g.font = '14px sans-serif';
    g.fillText(`— Constellation ${sign.nameFr} ${sign.symbol} · 2027`, 480, 445);

    const link = document.createElement('a');
    link.download = `voeux-2027-${state.playerName.toLowerCase()}.png`;
    link.href = c.toDataURL('image/png');
    link.click();
  });

  // =========================================================================
  // VIEW 3: MYSTERY BOX (uses quotes.json per zodiac sign)
  // =========================================================================
  const mysteryBoxTrigger = document.getElementById('mystery-box-trigger');
  const mysteryBox = document.getElementById('mystery-box');
  const mysteryResult = document.getElementById('mystery-result');
  const mysteryDecodedText = document.getElementById('mystery-decoded-text');
  const mysteryResetBtn = document.getElementById('mystery-reset-btn');

  function openMysteryBox() {
    if (mysteryBox.classList.contains('opened')) return;
    const sign = getActiveSignData();
    mysteryBox.classList.add('opened');
    SoundFX.sparkleChime();
    const rect = mysteryBox.getBoundingClientRect();
    spawnSparkle(rect.left + rect.width / 2, rect.top + 20, 42, '#fef08a');
    spawnMoney3D(rect.left + rect.width / 2, rect.top + 20, 8);

    const msg = pickRandom(sign.mysteryQuotes);
    mysteryResult.hidden = false;
    decodeText(mysteryDecodedText, `🎁 ${state.playerName} (${sign.symbol} ${sign.nameFr}) — ${msg}`, 36);
  }

  mysteryBoxTrigger.addEventListener('click', openMysteryBox);
  mysteryResetBtn.addEventListener('click', () => {
    mysteryBox.classList.remove('opened');
    mysteryResult.hidden = true;
  });

  // =========================================================================
  // VIEW 4: NEW YEAR WHEEL (uses quotes.json)
  // =========================================================================
  const wheelCanvas = document.getElementById('wheel-canvas');
  const wCtx = wheelCanvas.getContext('2d');
  const spinWheelBtn = document.getElementById('spin-wheel-btn');
  const wheelResult = document.getElementById('wheel-result');
  const wheelDecodedText = document.getElementById('wheel-decoded-text');

  function drawWheel(angle) {
    const slices = quotesDB.wheelPredictions || FALLBACK_DB.wheelPredictions;
    const cx = 160;
    const cy = 160;
    const r = 152;
    const sliceAngle = (Math.PI * 2) / slices.length;

    wCtx.clearRect(0, 0, 320, 320);
    slices.forEach((sl, i) => {
      const start = angle + i * sliceAngle;
      const end = start + sliceAngle;

      wCtx.beginPath();
      wCtx.moveTo(cx, cy);
      wCtx.arc(cx, cy, r, start, end);
      wCtx.closePath();
      wCtx.fillStyle = sl.color;
      wCtx.fill();
      wCtx.strokeStyle = 'rgba(186, 230, 253, 0.5)';
      wCtx.lineWidth = 2;
      wCtx.stroke();

      wCtx.save();
      wCtx.translate(cx, cy);
      wCtx.rotate(start + sliceAngle / 2);
      wCtx.fillStyle = '#fef08a';
      wCtx.font = 'bold 11px Audiowide, sans-serif';
      wCtx.textAlign = 'right';
      wCtx.fillText(sl.label, r - 14, 4);
      wCtx.restore();
    });

    wCtx.beginPath();
    wCtx.arc(cx, cy, 22, 0, Math.PI * 2);
    wCtx.fillStyle = '#030917';
    wCtx.fill();
    wCtx.strokeStyle = '#fbbf24';
    wCtx.lineWidth = 3;
    wCtx.stroke();
  }
  drawWheel(0);

  spinWheelBtn.addEventListener('click', () => {
    if (state.wheel.spinning) return;
    state.wheel.spinning = true;
    wheelResult.hidden = true;

    const slices = quotesDB.wheelPredictions || FALLBACK_DB.wheelPredictions;
    const startAngle = state.wheel.angle;
    const extraSpins = Math.PI * 2 * (5 + Math.random() * 4);
    const duration = 3400;
    const startTime = performance.now();

    function animateSpin(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const easeOut = 1 - Math.pow(1 - t, 3);
      state.wheel.angle = startAngle + extraSpins * easeOut;
      drawWheel(state.wheel.angle);

      if (t < 1) {
        requestAnimationFrame(animateSpin);
      } else {
        state.wheel.spinning = false;
        const sliceAngle = (Math.PI * 2) / slices.length;
        const normalized = (((-Math.PI / 2 - state.wheel.angle) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        const index = Math.floor(normalized / sliceAngle);
        const chosen = slices[index];
        const sign = getActiveSignData();

        SoundFX.sparkleChime();
        spawnSparkle(window.innerWidth / 2, window.innerHeight / 2, 40, sign.accent);
        wheelResult.hidden = false;
        decodeText(
          wheelDecodedText,
          `🎡 ${chosen.label} — ${state.playerName} (${sign.symbol} ${sign.nameFr}), ${chosen.text}`,
          22
        );
      }
    }
    requestAnimationFrame(animateSpin);
  });

  // =========================================================================
  // VIEW 5: WISH GENERATOR (uses quotes.json per zodiac sign + theme)
  // =========================================================================
  const themeChips = document.querySelectorAll('.theme-chip');
  const generateWishBtn = document.getElementById('generate-wish-btn');
  const wishResult = document.getElementById('wish-result');
  const wishDecodedText = document.getElementById('wish-decoded-text');

  const themePrefixes = {
    prosperity: '💎 Prosperite',
    love: '💫 Amour & Liens',
    adventure: '🚀 Audace & Projets',
    serenity: '🌌 Serenite',
  };

  themeChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      themeChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      state.selectedWishTheme = chip.dataset.theme;
    });
  });

  generateWishBtn.addEventListener('click', () => {
    const sign = getActiveSignData();
    const line = pickRandom(sign.wishes);
    const prefix = themePrefixes[state.selectedWishTheme] || '✨';

    SoundFX.sparkleChime();
    spawnSparkle(window.innerWidth / 2, window.innerHeight / 2, 38, sign.accent);
    state.wishCount += 1;
    wishCountEl.textContent = state.wishCount;
    wishResult.hidden = false;
    decodeText(wishDecodedText, `${prefix} · ${state.playerName} (${sign.symbol} ${sign.nameFr}) : ${line}`, 34);
  });

  // =========================================================================
  // STOIC FUNKY BUDDY (Bottom Right Mascot)
  // =========================================================================
  const stoicWidget = document.getElementById('stoic-widget');
  const stoicOrb = stoicWidget ? stoicWidget.querySelector('.stoic-orb') : null;
  const stoicSpeech = document.getElementById('stoic-speech');
  let stoicHideTimer = null;

  const stoicQuips = [
    'RESTE ZEN ET TAPE PLUS VITE !',
    'UN VRAI STOICIEN VISE LE MILLION EN 2027 !',
    'TES DOIGTS SONT PLUS RAPIDES QUE LES ETOILES !',
    'PAS DE STRESS, QUE DES BILLETS EN 2027 !',
    'MARC AURELE VALIDE TON STYLE COSMIQUE !',
  ];

  if (stoicWidget && stoicOrb && stoicSpeech) {
    stoicWidget.addEventListener('click', () => {
      stoicOrb.classList.remove('party-spin');
      void stoicOrb.offsetWidth;
      stoicOrb.classList.add('party-spin');

      const rect = stoicOrb.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      SoundFX.coin(4);
      spawnSparkle(cx, cy, 34, '#fef08a');
      spawnMoney3D(cx, cy, 6);

      stoicSpeech.hidden = false;
      decodeText(stoicSpeech, pickRandom(stoicQuips), 30);

      clearTimeout(stoicHideTimer);
      stoicHideTimer = setTimeout(() => {
        stoicSpeech.hidden = true;
      }, 3000);
    });
  }
})();
