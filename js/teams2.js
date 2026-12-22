/**
 * Times do Tier 2, separados por região.
 *
 * Time:    [id, nome, ehAcademy (1 = sim), jogadores]
 * Jogador: [nome, rota, over, idade, nacionalidade, ehImport (1 = sim)]
 *
 * Os 5 primeiros jogadores de cada time são os titulares.
 */
const TIER2_DATA = {
  // ==================================================================
  // BR
  // ==================================================================
  BR: [
    ["7REX", "7REX", 0, [
      ["Hakari",      "Top",     74, 21, "br",    0],
      ["Hirotto",     "Jungle",  73, 18, "br",    0],
      ["lolo",        "Mid",     73, 22, "br",    0],
      ["Aikawa",      "ADC",     74, 22, "br",    0],
      ["bulas",       "Support", 76, 23, "br",    0],
    ]],
    ["NERD", "Ei Nerd Esports", 0, [
      ["Makes",       "Top",     73, 22, "br",    0],
      ["Drakehero",   "Jungle",  75, 23, "br",    0],
      ["Pilot",       "Mid",     75, 27, "br",    0],
      ["Kog",         "ADC",     72, 21, "br",    0],
      ["Elkinho",     "Support", 73, 22, "br",    0],
    ]],
    ["INTZ", "INTZ", 0, [
      ["Kiari",       "Top",     76, 27, "br",    0],
      ["StineR",      "Jungle",  76, 21, "br",    0],
      ["Leleko",      "Mid",     76, 27, "br",    0],
      ["Netuno",      "ADC",     75, 23, "br",    0],
      ["konseki",     "Support", 76, 22, "br",    0],
    ]],
    ["PAINA", "paiN Gaming Academy", 1, [
      ["Zoen",        "Top",     72, 21, "ar",    0],
      ["Samkz",       "Jungle",  73, 23, "br",    0],
      ["Cristal",     "Mid",     74, 21, "br",    0],
      ["Marvin",      "ADC",     73, 21, "br",    0],
      ["Gatovisck",   "Support", 74, 20, "br",    0],
    ]],
    ["REDA", "RED Academy", 1, [
      ["jmz",         "Top",     71, 21, "br",    1],
      ["Smooth",      "Jungle",  71, 18, "br",    1],
      ["Nukenin",     "Mid",     71, 20, "br",    0],
      ["Nanashi",     "ADC",     71, 19, "br",    0],
      ["Sthe",        "Support", 72, 20, "br",    0],
    ]],
    ["RMD", "RMD Gaming", 0, [
      ["Hidan",       "Top",     73, 24, "br",    0],
      ["Nero",        "Jungle",  75, 22, "",      1],
      ["Blacky",      "Mid",     73, 26, "br",    0],
      ["Celo",        "ADC",     76, 26, "br",    0],
      ["murilao",     "Support", 76, 21, "br",    0],
    ]],
    ["SOLID", "Team Solid", 0, [
      ["Tyrin",       "Top",     73, 25, "",      1],
      ["Aegis",       "Jungle",  72, 27, "br",    1],
      ["random",      "Mid",     72, 24, "br",    1],
      ["bipi",        "ADC",     71, 23, "br",    0],
      ["Houndin",     "Support", 72, 21, "",      1],
    ]],
    ["KEYDA", "Vivo Keyd Stars Academy", 1, [
      ["SuperCleber", "Top",     75, 23, "br",    0],
      ["Sarolu",      "Jungle",  74, 21, "br",    0],
      ["Qats",        "Mid",     74, 23, "br",    0],
      ["Buero",       "ADC",     74, 27, "br",    0],
      ["zay",         "Support", 74, 22, "br",    0],
    ]],
    ["RENSGA", "RENSGA Esports", 0, []],
    ["oNe", "Team oNe", 0, []]
  ],

  // ==================================================================
  // NA
  // ==================================================================
  NA: [
    ["CCG", "CCG Esports", 0, [
      ["Fiji",         "Top",     78, 25, "us",    0],
      ["Aeon Crystal", "Jungle",  78, 22, "us",    0],
      ["Leza",         "Mid",     78, 28, "mx",    1],
      ["Spawn",        "ADC",     77, 21, "us",    1],
      ["Only35",       "Support", 80, 26, "tr",    1],
    ]],
    ["CUPID", "Cupid eSports", 0, [
      ["Horder",       "Top",     72, 22, "ca",    1],
      ["Music",        "Jungle",  77, 22, "us",    1],
      ["Ablazeolive",  "Mid",     74, 27, "ca",    1],
      ["Mobility",     "ADC",     73, 23, "us",    0],
      ["Breezy",       "Support", 72, 27, "us",    0],
    ]],
    ["MARYV", "Maryville University", 0, [
      ["Crimson",      "Top",     77, 22, "us",    1],
      ["Yuuji",        "Jungle",  78, 23, "mn,us", 1],
      ["AoJune",       "Mid",     76, 20, "cn,us", 1],
      ["ScaryJerry",   "ADC",     76, 24, "ar",    1],
      ["Obstinatus",   "Support", 77, 23, "pt",    1],
    ]],
    ["NRG", "NRG", 0, [
      ["Zamudo",       "Top",     77, 22, "ca,us", 1],
      ["Kisno",        "Jungle",  76, 23, "us",    0],
      ["PhyMini",      "Mid",     73, 20, "us",    0],
      ["Sushee",       "ADC",     76, 20, "ca",    1],
      ["Spica",        "Support", 73, 25, "cn",    1],
    ]],
    ["OLEMIS", "University of Mississippi (Ole Miss)", 0, [
      ["Ariana",       "Top",     78, 22, "pl",    1],
      ["Griffin",      "Jungle",  76, 21, "us",    1],
      ["Bradley",      "Mid",     78, 25, "us",    0],
      ["Array",        "ADC",     77, 25, "us",    0],
      ["Bounty",       "Support", 75, 23, "br",    1],
    ]],
    ["WINTH", "Winthrop University", 0, [
      ["Berik",        "Top",     78, 23, "us",    0],
      ["Wilson",       "Jungle",  75, 22, "us",    1],
      ["Samikin",      "Mid",     78, 23, "kh",    1],
      ["Tomo",         "ADC",     77, 25, "us",    0],
      ["Kim Down",     "Support", 78, 26, "kr",    1],
    ]],
    ["BLUEOT", "Blue Otter", 0, [
      ["Philip",       "Top",     80, 19, "us",    1],
      ["Munchy",       "Jungle",  79, 22, "ca",    1],
      ["Young",        "Mid",     79, 19, "us",    1],
      ["Levitate",     "ADC",     80, 21, "us",    0],
      ["Minui",        "Support", 80, 23, "us",    0],
    ]],
  ],

  // ==================================================================
  // EUW
  // ==================================================================
  EUW: [
    ["ANUBIS", "Anubis Gaming", 0, [
      ["Maged",       "Top",     80, 25, "eg,eu", 1],
      ["Theocacs",    "Jungle",  78, 19, "fr",    1],
      ["Giyuu",       "Mid",     78, 24, "lb",    1],
      ["Shy Carry",   "ADC",     79, 22, "rs",    1],
      ["B Butcher",   "Support", 79, 26, "sy",    1],
    ]],
    ["G2NORD", "G2 NORD", 1, [
      ["Shelfmade",   "Top",     76, 20, "de",    1],
      ["Markoon",     "Jungle",  79, 24, "nl",    1],
      ["Toasty",      "Mid",     77, 20, "us",    1],
      ["Rin",         "ADC",     76, 20, "fr",    1],
      ["Tockimo",     "Support", 80, 24, "de",    1],
    ]],
    ["GALION", "Galions", 0, [
      ["Carlsen",     "Top",     77, 20, "dk",    1],
      ["Thayger",     "Jungle",  76, 24, "es",    1],
      ["OMON",        "Mid",     76, 23, "cz",    1],
      ["HARPOON",     "ADC",     80, 21, "pl",    1],
      ["Zoelys",      "Support", 79, 23, "fr",    1],
    ]],
    ["KCB", "Karmine Corp Blue", 1, [
      ["Tao",         "Top",     74, 23, "fr",    1],
      ["Yukino",      "Jungle",  79, 20, "us",    1],
      ["Kamiloo",     "Mid",     76, 21, "fr",    1],
      ["Looki",       "ADC",     76, 21, "de",    1],
      ["Prime",       "Support", 76, 21, "fr",    1],
    ]],
    ["KHK", "Kaufland Hangry Knights", 0, [
      ["Boda",        "Top",     75, 20, "eg",    1],
      ["Densi",       "Jungle",  78, 23, "de",    1],
      ["Abbedagge",   "Mid",     76, 27, "de",    1],
      ["UNF0RGIVEN",  "ADC",     77, 26, "se",    1],
      ["Doss",        "Support", 78, 27, "dk",    1],
    ]],
    ["KOIF", "Movistar KOI Fénix", 1, [
      ["NightSlayer", "Top",     76, 18, "ua",    1],
      ["XnS",         "Jungle",  75, 23, "tr",    1],
      ["Fresskowy",   "Mid",     78, 26, "pl",    1],
      ["13",          "ADC",     76, 20, "fr",    1],
      ["Myrtus",      "Support", 79, 21, "it",    1],
    ]],
    ["SOLARY", "Solary", 0, [
      ["Kryze",       "Top",     80, 27, "se",    1],
      ["Zicssi",      "Jungle",  80, 24, "fr",    1],
      ["Jool",        "Mid",     80, 24, "kr",    1],
      ["Aetinoth",    "ADC",     80, 21, "tr",    1],
      ["Piero",       "Support", 80, 22, "tr",    1],
    ]],
    ["TLNP", "TLN Pirates", 0, [
      ["Spooder",     "Top",     79, 24, "se",    1],
      ["Stefan",      "Jungle",  79, 23, "rs",    1],
      ["Toffe",       "Mid",     78, 21, "lt",    1],
      ["Axelent",     "ADC",     76, 22, "mk",    1],
      ["Thomas",      "Support", 77, 23, "hr",    1],
    ]],
  ],

  // ==================================================================
  // KR
  // ==================================================================
  KR: [
    ["T1A", "T1 Esports Academy (T1A)", 1, [
      ["Haetae",      "Top",     83, 20, "kr",    0],
      ["Painter",     "Jungle",  83, 19, "kr",    1],
      ["Guti",        "Mid",     83, 22, "kr",    0],
      ["Eclipse",     "ADC",     82, 17, "kr",    0],
      ["Cloud",       "Support", 84, 19, "kr",    1],
    ]],
    ["DKC", "DK Challengers", 1, [
      ["Jaehyuk",     "Top",     78, 19, "kr",    0],
      ["Solid",       "Jungle",  79, 17, "kr",    0],
      ["Garden",      "Mid",     80, 19, "kr",    0],
      ["Wayne",       "ADC",     80, 23, "kr",    0],
      ["Loopy",       "Support", 81, 22, "kr",    0],
    ]],
    ["NSC", "NS Challengers", 1, [
      ["Janus",       "Top",     82, 19, "kr",    1],
      ["Mihawk",      "Jungle",  79, 17, "kr",    1],
      ["SeTab",       "Mid",     82, 22, "kr",    0],
      ["Lucy",        "ADC",     82, 20, "kr",    0],
      ["Pleata",      "Support", 84, 23, "kr",    0],
    ]],
    ["DNSC", "DNS Challengers", 1, [
      ["Lancer",      "Top",     77, 22, "kr",    0],
      ["DDoiV",       "Jungle",  78, 23, "kr",    1],
      ["Flip",        "Mid",     78, 18, "kr",    0],
      ["Enosh",       "ADC",     79, 22, "kr",    0],
      ["Quantum",     "Support", 78, 22, "kr",    0],
    ]],
    ["KTC", "kt Challengers", 1, [
      ["Sero",        "Top",     80, 21, "kr",    0],
      ["Sylvie",      "Jungle",  80, 24, "kr",    0],
      ["Hwichan",     "Mid",     84, 20, "kr",    0],
      ["FenRir",      "ADC",     82, 20, "kr",    0],
      ["Pollu",       "Support", 83, 20, "kr",    0],
    ]],
    ["KRXC", "KRX Challengers", 1, [
      ["Frog",        "Top",     79, 21, "kr",    1],
      ["Winner",      "Jungle",  81, 23, "kr",    1],
      ["AKaJe",       "Mid",     81, 18, "kr",    1],
      ["LazyFeel",    "ADC",     84, 19, "kr",    0],
      ["Minous",      "Support", 82, 22, "kr",    0],
    ]],
    ["HLEC", "HLE Challengers", 1, [
      ["Panther",     "Top",     79, 18, "kr",    0],
      ["Jackal",      "Jungle",  78, 19, "kr",    0],
      ["Cracker",     "Mid",     75, 18, "kr",    1],
      ["Pyeonsik",    "ADC",     77, 20, "kr",    1],
      ["Bluffing",    "Support", 80, 18, "kr",    0],
    ]],
    ["BNKY", "BNK FEARX Youth", 1, [
      ["Kangin",      "Top",     83, 23, "kr",    0],
      ["Grizzly",     "Jungle",  84, 21, "kr",    1],
      ["MG",          "Mid",     82, 24, "kr",    0],
      ["Slayer",      "ADC",     79, 23, "kr",    0],
      ["Luon",        "Support", 83, 23, "kr",    0],
    ]],
    ["BROC", "BRO Challengers", 1, [
      ["DDahyuk",     "Top",     78, 22, "kr",    0],
      ["Dinai",       "Jungle",  77, 21, "kr",    0],
      ["Tempester",   "Mid",     79, 21, "kr,vn", 0],
      ["OddEye",      "ADC",     82, 21, "kr",    0],
      ["PlanB",       "Support", 81, 20, "kr",    0],
    ]],
    ["GENGA", "Gen.G Global Academy", 1, [
      ["Ripple",      "Top",     76, 20, "kr",    0],
      ["Courage",     "Jungle",  75, 21, "kr",    0],
      ["Kemish",      "Mid",     77, 21, "kr",    1],
      ["MUDAI",       "ADC",     75, 21, "kr",    0],
      ["Lumos",       "Support", 75, 19, "kr",    0],
    ]],
  ],
};

// ====================================================================
// Montagem dos times
// ====================================================================
(function registerTier2Teams() {
  const STARTERS = 5;
  const MIN_POWER = 35;
  const MAX_POWER = 75;

  // Força do time: calculada pela média de "over" dos titulares.
  function calculatePower(players) {
    const starters = players.slice(0, STARTERS);
    const total = starters.reduce((sum, player) => sum + player[2], 0);
    const average = total / Math.max(1, starters.length);
    const power = Math.round(30 + (average - 60) * 2);

    return Math.max(MIN_POWER, Math.min(MAX_POWER, power));
  }

  function createPlayer([name, lane, over, age, nat, isImport], index) {
    return {
      name,
      lane,
      isStarter: index < STARTERS,
      over,
      age,
      nat,
      seasonK: 0,
      seasonD: 0,
      seasonA: 0,
      splitsInRegion: 0,
      isImport: isImport === 1,
      isListed: false,
    };
  }

  function createTeam(region, [id, name, isAcademy, players]) {
    const team = {
      id,
      name,
      logo: "",
      region,
      tier: 2,
      power: calculatePower(players),
      players: players.map(createPlayer),
    };

    if (isAcademy === 1) team.academy = true;

    return team;
  }

  Object.entries(TIER2_DATA).forEach(([region, teams]) => {
    // Ignora regiões que não existem em TEAMS_BY_REGION.
    if (!Object.prototype.hasOwnProperty.call(TEAMS_BY_REGION, region)) return;

    teams.forEach((data) => {
      const team = createTeam(region, data);
      TEAMS_BY_REGION[region].push(team);
      ALL_TEAMS.push(team);
    });
  });
})();