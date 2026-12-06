// =========================================================
// CREASELINE. — MATCHING SCRIPT FOR INDEX.HTML (0 API HITS)
// =========================================================

function escapeHtml(val) {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const SAMPLE_MATCHES = [
  {
    id: "smat-final-bar-and-2026-12-06",
    series: "Syed Mushtaq Ali Trophy Elite Final, 2026–27",
    venue: "Vidarbha Cricket Association Stadium, Jamtha, Nagpur",
    date: "06 Dec, 2026 • 4:30 PM IST",
    status: "UPCOMING",
    format: "T20",
    teamA: { code: "BAR", name: "Baroda", score: "Yet to bat", overs: "0" },
    teamB: { code: "AND", name: "Andhra", score: "Yet to bat", overs: "0" },
    targetLine: "SMAT 2026–27 Final • Baroda vs Andhra in Nagpur",
    crr: "—",
    rrr: "—",
    batters: [
      { name: "Jitesh Sharma (BAR)", r: 42, b: 21, f4: 4, s6: 3, sr: "200.00" },
      { name: "Krunal Pandya (BAR)", r: 34, b: 24, f4: 3, s6: 1, sr: "141.67" },
      { name: "Shaik Rasheed (AND)", r: 51, b: 33, f4: 6, s6: 1, sr: "154.55" },
      { name: "Nitish Kumar Reddy (AND)", r: 39, b: 22, f4: 2, s6: 3, sr: "177.27" }
    ],
    oversAxis: Array.from({ length: 20 }, (_, i) => i + 1),
    teamAWorm: [8, 19, 28, 41, 52, 64, 71, 80, 89, 98, 108, 117, 129, 141, 152, 161, 170, 178, 185, 194],
    teamBWorm: [10, 21, 30, 39, 50, 61, 69, 77, 86, 95, 104, 115, 126, 138, 149, 159, 168, 176, 184, 190],
    recentBalls: ["4", "1", "6", "0", "2", "1"],
    commentary: [
      { over: "FINAL PREVIEW", text: "Andhra reach their maiden SMAT final in Nagpur against Baroda at VCA Stadium, Jamtha." },
      { over: "KEY WATCH", text: "Jitesh Sharma and Krunal Pandya headline Baroda's core against Andhra's Nitish Kumar Reddy and Shaik Rasheed." }
    ]
  },
  {
    id: "ind-sl-1st-odi-2026-12-13",
    series: "Sri Lanka Tour of India 2026 — 1st ODI",
    venue: "ACA-VDCA Cricket Stadium, Visakhapatnam",
    date: "13 Dec, 2026",
    status: "UPCOMING",
    format: "ODI",
    teamA: { code: "IND", name: "India", score: "Squad Ready", overs: "0" },
    teamB: { code: "SL", name: "Sri Lanka", score: "Squad Ready", overs: "0" },
    targetLine: "1st of 3 ODIs • Shubman Gill (C) vs Kusal Mendis (C)",
    crr: "—",
    rrr: "—",
    batters: [
      { name: "Shubman Gill", r: 78, b: 64, f4: 9, s6: 2, sr: "121.88" },
      { name: "Virat Kohli", r: 64, b: 58, f4: 6, s6: 1, sr: "110.34" },
      { name: "Rohit Sharma", r: 52, b: 41, f4: 7, s6: 2, sr: "126.83" },
      { name: "KL Rahul", r: 45, b: 39, f4: 4, s6: 1, sr: "115.38" }
    ],
    oversAxis: Array.from({ length: 20 }, (_, i) => i + 1),
    teamAWorm: [6, 14, 23, 32, 40, 48, 56, 65, 73, 81, 89, 98, 106, 114, 123, 132, 141, 150, 160, 171],
    teamBWorm: [5, 11, 18, 26, 33, 41, 49, 56, 64, 72, 79, 87, 95, 103, 112, 120, 128, 137, 145, 154],
    recentBalls: ["1", "4", "0", "2", "1", "6"],
    commentary: [
      { over: "ODI SQUAD", text: "Shubman Gill captains India's ODI squad with KL Rahul as vice-captain; Jasprit Bumrah and Ravindra Jadeja return." }
    ]
  },
  {
    id: "ind-sl-1st-t20i-2026-12-22",
    series: "Sri Lanka Tour of India 2026 — 1st T20I",
    venue: "Niranjan Shah Stadium, Rajkot",
    date: "22 Dec, 2026",
    status: "UPCOMING",
    format: "T20",
    teamA: { code: "IND", name: "India", score: "Squad Ready", overs: "0" },
    teamB: { code: "SL", name: "Sri Lanka", score: "Squad Ready", overs: "0" },
    targetLine: "1st of 3 T20Is • Shreyas Iyer (C) vs Kusal Mendis (C)",
    crr: "—",
    rrr: "—",
    batters: [
      { name: "Abhishek Sharma", r: 56, b: 27, f4: 6, s6: 4, sr: "207.41" },
      { name: "Tilak Varma", r: 44, b: 29, f4: 4, s6: 2, sr: "151.72" },
      { name: "Shreyas Iyer", r: 38, b: 25, f4: 3, s6: 2, sr: "152.00" },
      { name: "Vaibhav Sooryavanshi", r: 29, b: 18, f4: 3, s6: 2, sr: "161.11" }
    ],
    oversAxis: Array.from({ length: 20 }, (_, i) => i + 1),
    teamAWorm: [11, 24, 38, 52, 65, 78, 88, 99, 111, 123, 134, 146, 158, 171, 184, 196, 208, 220, 232, 244],
    teamBWorm: [8, 18, 29, 39, 50, 61, 72, 83, 94, 105, 116, 128, 139, 150, 162, 173, 185, 196, 207, 218],
    recentBalls: ["6", "4", "1", "6", "2", "4"],
    commentary: [
      { over: "T20I SQUAD", text: "Shreyas Iyer captains India's T20I squad with Tilak Varma as vice-captain; Abhishek Sharma and Vaibhav Sooryavanshi feature at the top." }
    ]
  }
];

const UPCOMING_DEC_FIXTURES = [
  {
    id: "smat-final-bar-and-2026-12-06",
    date: "06 Dec, 2026 • 4:30 PM IST",
    league: "Syed Mushtaq Ali Trophy Final",
    teams: "Baroda vs Andhra",
    venue: "VCA Stadium, Jamtha, Nagpur",
    defaultTarget: 185
  },
  {
    id: "ind-sl-1st-odi-2026-12-13",
    date: "13 Dec, 2026",
    league: "IND vs SL 1st ODI",
    teams: "India vs Sri Lanka",
    venue: "ACA-VDCA Cricket Stadium, Visakhapatnam",
    defaultTarget: 310
  },
  {
    id: "ind-sl-1st-t20i-2026-12-22",
    date: "22 Dec, 2026",
    league: "IND vs SL 1st T20I",
    teams: "India vs Sri Lanka",
    venue: "Niranjan Shah Stadium, Rajkot",
    defaultTarget: 196
  }
];

const DEC_2026_SERIES_SQUADS = {
  ind_odi: {
    title: "India ODI Squad (vs SL • Dec 2026)",
    meta: "Captain: Shubman Gill • Vice-Captain: KL Rahul (WK)",
    players: [
      "Shubman Gill (C)", "Rohit Sharma", "Virat Kohli", "Shreyas Iyer",
      "KL Rahul (VC & WK)", "Ishan Kishan (WK)", "Ruturaj Gaikwad",
      "Washington Sundar", "Ravindra Jadeja", "Nitish Kumar Reddy",
      "Kuldeep Yadav", "Jasprit Bumrah", "Arshdeep Singh", "Gurnoor Brar", "Mohammed Siraj"
    ]
  },
  ind_t20i: {
    title: "India T20I Squad (vs SL • Dec 2026)",
    meta: "Captain: Shreyas Iyer • Vice-Captain: Tilak Varma",
    players: [
      "Abhishek Sharma", "Vaibhav Sooryavanshi", "Tilak Varma (VC)", "Shreyas Iyer (C)",
      "Axar Patel", "Shahbaz Ahmed", "Naman Dhir", "Shivam Dube",
      "Ishan Kishan (WK)", "Prabhsimran Singh (WK)", "Varun Chakaravarthy",
      "Arshdeep Singh", "Prince Yadav", "Mohammed Siraj", "Gurnoor Brar"
    ]
  },
  smat_final: {
    title: "SMAT 2026–27 Final: Baroda vs Andhra (Dec 6 • 4:30 PM IST)",
    meta: "Venue: VCA Stadium, Jamtha, Nagpur",
    players: [
      "Nitish Kumar Reddy (AND)", "Shaik Rasheed (AND)", "Ashwin Hebbar (AND)",
      "Jitesh Sharma (BAR)", "Krunal Pandya (BAR)"
    ]
  }
};

const NOTABLE_PLAYERS_2026 = {
  "Abhishek Sharma": {
    role: "India • All-Rounder • SRH",
    rows: [
      { fmt: "T20I", mat: "72+", runs: "2,268", hs: "135", avg: "32.87", sr: "196.36 (12W)" },
      { fmt: "IPL", mat: "92+", runs: "2,379", hs: "141", avg: "27.34", sr: "163.50 (11W)" }
    ]
  },
  "Nitish Kumar Reddy": {
    role: "India • Pace All-Rounder • SRH / AND",
    rows: [
      { fmt: "TEST", mat: "10", runs: "396", hs: "114", avg: "26.40", sr: "57.31 (8W)" },
      { fmt: "ODI", mat: "8", runs: "109", hs: "53", avg: "27.25", sr: "94.78 (3W)" },
      { fmt: "T20I", mat: "14", runs: "224", hs: "74", avg: "32.00", sr: "170.99 (14W)" },
      { fmt: "IPL", mat: "42", runs: "787", hs: "76*", avg: "29.15", sr: "145.47 (13W)" }
    ]
  },
  "Shubman Gill": {
    role: "India • Top-Order Batter • GT",
    rows: [
      { fmt: "ODI", mat: "73", runs: "3,750", hs: "223", avg: "62.50", sr: "102.70" },
      { fmt: "ODI 2026", mat: "13", runs: "932", hs: "223*", avg: "103.56", sr: "115.06" }
    ]
  },
  "Jasprit Bumrah": {
    role: "India • Pace Bowler • MI",
    rows: [
      { fmt: "T20I", mat: "Active", runs: "126 Wkts", hs: "4/15", avg: "18.21", sr: "2026 Int'l & IPL" }
    ]
  },
  "Rishabh Pant": {
    role: "India • WK-Batter • LSG",
    rows: [
      { fmt: "TEST", mat: "54", runs: "3,876", hs: "159*", avg: "44.55", sr: "74.32" },
      { fmt: "ODI", mat: "31", runs: "871", hs: "125*", avg: "33.50", sr: "106.22" },
      { fmt: "T20I", mat: "76", runs: "1,209", hs: "65*", avg: "22.39", sr: "125.49" },
      { fmt: "IPL", mat: "139", runs: "3,865", hs: "128*", avg: "33.61", sr: "146.79" }
    ]
  },
  "Virat Kohli": {
    role: "India • Top-Order Batter • RCB",
    rows: [
      { fmt: "TEST", mat: "123 (Ret.)", runs: "9,230", hs: "254*", avg: "46.85", sr: "55.57" },
      { fmt: "ODI", mat: "317+", runs: "15,109+", hs: "183", avg: "58.78", sr: "93.50" },
      { fmt: "T20I", mat: "125 (Ret.)", runs: "4,188", hs: "122*", avg: "48.69", sr: "137.04" },
      { fmt: "IPL", mat: "283", runs: "9,336", hs: "113*", avg: "40.42", sr: "134.80" }
    ]
  },
  "Rohit Sharma": {
    role: "India • Opening Batter • MI",
    rows: [
      { fmt: "TEST", mat: "67", runs: "4,301", hs: "212", avg: "40.58", sr: "57.06" },
      { fmt: "ODI", mat: "288+", runs: "11,787+", hs: "264", avg: "48.11", sr: "92.66" },
      { fmt: "T20I", mat: "159", runs: "4,231", hs: "118", avg: "31.46", sr: "140.31" },
      { fmt: "IPL", mat: "281", runs: "7,329", hs: "109*", avg: "29.91", sr: "132.92" }
    ]
  }
};

const CREASELINE_VENUES = [
  {
    key: "jamtha",
    name: "Vidarbha Cricket Association Stadium, Jamtha, Nagpur",
    city: "Nagpur",
    pitchType: "Balanced / Red & Black Soil",
    avgT20: "172–184",
    avgOdi: "285–305",
    paceSpinSplit: "54% Pace • 46% Spin",
    tossTendency: "Bat first or chase depending on dew"
  },
  {
    key: "visakhapatnam",
    name: "ACA-VDCA Cricket Stadium, Visakhapatnam",
    city: "Visakhapatnam",
    pitchType: "Batting-Friendly / True Bounce",
    avgT20: "178–192",
    avgOdi: "300–325",
    paceSpinSplit: "52% Pace • 48% Spin",
    tossTendency: "Chasing favored under lights"
  },
  {
    key: "rajkot",
    name: "Niranjan Shah Stadium, Rajkot",
    city: "Rajkot",
    pitchType: "Flat Batting Surface",
    avgT20: "188–205",
    avgOdi: "310–335",
    paceSpinSplit: "58% Pace • 42% Spin",
    tossTendency: "High-scoring venue"
  }
];

const ICC_RANKINGS_DATA = {
  TEST: {
    TEAMS: [
      { rank: 1, name: "Australia", rating: 126, points: "3,654" },
      { rank: 2, name: "South Africa", rating: 115, points: "2,990" },
      { rank: 3, name: "India", rating: 112, points: "3,472" },
      { rank: 4, name: "England", rating: 108, points: "3,888" }
    ],
    BATTERS: [
      { rank: 1, name: "Joe Root (ENG)", rating: 895, points: "Test Batter" },
      { rank: 2, name: "Harry Brook (ENG)", rating: 854, points: "Test Batter" },
      { rank: 3, name: "Yashasvi Jaiswal (IND)", rating: 825, points: "Test Batter" }
    ],
    BOWLERS: [
      { rank: 1, name: "Jasprit Bumrah (IND)", rating: 904, points: "Test Bowler" },
      { rank: 2, name: "Kagiso Rabada (SA)", rating: 862, points: "Test Bowler" },
      { rank: 3, name: "Josh Hazlewood (AUS)", rating: 847, points: "Test Bowler" }
    ]
  },
  ODI: {
    TEAMS: [
      { rank: 1, name: "India", rating: 122, points: "4,392" },
      { rank: 2, name: "Australia", rating: 114, points: "3,762" },
      { rank: 3, name: "South Africa", rating: 109, points: "3,379" },
      { rank: 4, name: "Sri Lanka", rating: 99, points: "3,168" }
    ],
    BATTERS: [
      { rank: 1, name: "Shubman Gill (IND)", rating: 816, points: "ODI Batter" },
      { rank: 2, name: "Rohit Sharma (IND)", rating: 784, points: "ODI Batter" },
      { rank: 3, name: "Virat Kohli (IND)", rating: 772, points: "ODI Batter" }
    ],
    BOWLERS: [
      { rank: 1, name: "Rashid Khan (AFG)", rating: 710, points: "ODI Bowler" },
      { rank: 2, name: "Maheesh Theekshana (SL)", rating: 689, points: "ODI Bowler" },
      { rank: 3, name: "Kuldeep Yadav (IND)", rating: 678, points: "ODI Bowler" }
    ]
  },
  T20I: {
    TEAMS: [
      { rank: 1, name: "India", rating: 268, points: "11,256" },
      { rank: 2, name: "Australia", rating: 257, points: "9,509" },
      { rank: 3, name: "England", rating: 254, points: "9,652" },
      { rank: 4, name: "Sri Lanka", rating: 236, points: "8,496" }
    ],
    BATTERS: [
      { rank: 1, name: "Abhishek Sharma (IND)", rating: 848, points: "T20I Batter" },
      { rank: 2, name: "Travis Head (AUS)", rating: 834, points: "T20I Batter" },
      { rank: 3, name: "Tilak Varma (IND)", rating: 798, points: "T20I Batter" }
    ],
    BOWLERS: [
      { rank: 1, name: "Varun Chakaravarthy (IND)", rating: 732, points: "T20I Bowler" },
      { rank: 2, name: "Rashid Khan (AFG)", rating: 718, points: "T20I Bowler" },
      { rank: 3, name: "Arshdeep Singh (IND)", rating: 704, points: "T20I Bowler" }
    ]
  }
};

const TEAM_H2H_ARCHIVE = {
  IND_SL: {
    label: "India vs Sri Lanka (White-Ball)",
    teamA: "IND",
    teamB: "SL",
    played: 202,
    winsA: 121,
    winsB: 68,
    noResult: 13,
    recentForm: ["IND", "IND", "SL", "IND", "IND"],
    note: "Dec 2026 white-ball tour: 3 ODIs (Dec 13–19) and 3 T20Is (Dec 22–27)."
  },
  BAR_AND: {
    label: "Baroda vs Andhra (SMAT Final)",
    teamA: "BAR",
    teamB: "AND",
    played: 12,
    winsA: 7,
    winsB: 5,
    noResult: 0,
    recentForm: ["AND", "BAR", "AND", "BAR", "AND"],
    note: "SMAT 2026–27 Final at VCA Stadium, Jamtha, Nagpur on Dec 6, 2026."
  }
};

const DEFAULT_STANDINGS_ROWS = [
  { team: "India", p: 8, w: 6, l: 1, nrr: 1.42, pts: 13 },
  { team: "Sri Lanka", p: 8, w: 5, l: 2, nrr: 0.785, pts: 11 },
  { team: "Baroda", p: 7, w: 6, l: 1, nrr: 1.31, pts: 12 },
  { team: "Andhra", p: 7, w: 6, l: 1, nrr: 1.18, pts: 12 }
];

let standingsRows = JSON.parse(JSON.stringify(DEFAULT_STANDINGS_ROWS));
let selectedMatchId = SAMPLE_MATCHES[0].id;
let activeSeriesSquadTab = "ind_odi";
let activeNewsCategory = "ALL";
let selectedPlayerName = "Abhishek Sharma";
let activeIccFormat = "T20I";
let activeIccCategory = "TEAMS";
let selectedH2hMatchupKey = "IND_SL";
let ballLogEntries = [];

let superOverState = {
  innings: 1,
  target: null,
  teamA: { runs: 0, wkts: 0, balls: [] },
  teamB: { runs: 0, wkts: 0, balls: [] }
};

function getActiveMatch() {
  return SAMPLE_MATCHES.find((m) => m.id === selectedMatchId) || SAMPLE_MATCHES[0];
}

function selectMatch(id) {
  selectedMatchId = id;
  renderBroadcastMatch();
}

function switchSection(sectionId) {
  document.querySelectorAll(".view-section").forEach((sec) => {
    sec.classList.toggle("active", sec.id === sectionId);
  });
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.section === sectionId);
  });
}

function renderMatchSelectorBar() {
  const bar = document.getElementById("match-selector-bar");
  if (!bar) return;
  bar.innerHTML = SAMPLE_MATCHES.map(
    (m) => `
    <button
      type="button"
      class="filter-btn ${m.id === selectedMatchId ? "active" : ""}"
      onclick="selectMatch('${escapeHtml(m.id)}')"
    >
      ${escapeHtml(m.teamA.code)} vs ${escapeHtml(m.teamB.code)}
    </button>
  `
  ).join("");
}

function renderUpcomingMatchdayStrip() {
  const analysisView = document.getElementById("analysis-view");
  if (!analysisView) return;

  let strip = document.getElementById("upcoming-matchday-strip");
  if (!strip) {
    strip = document.createElement("div");
    strip.id = "upcoming-matchday-strip";
    strip.className = "studio-card";
    strip.style.marginTop = "0";
    analysisView.prepend(strip);
  }

  strip.innerHTML = `
    <div class="compare-header-row">
      <strong style="font-size:12px;color:var(--accent);">Matchday Fixtures (Dec 2026)</strong>
      <span class="muted-text" style="font-size:11px;">Tap fixture to load match &amp; par target • 0 API Hits</span>
    </div>
    <div class="cards-grid" style="margin-top:10px;">
      ${UPCOMING_DEC_FIXTURES.map(
        (f) => `
        <div class="match-card" style="padding:10px 12px;" onclick="quickSimUpcomingFixture('${escapeHtml(f.id)}', ${Number(f.defaultTarget)})">
          <div class="muted-text">${escapeHtml(f.date)} • ${escapeHtml(f.league)}</div>
          <div style="font-weight:700;font-size:13px;margin-top:4px;">${escapeHtml(f.teams)}</div>
          <div class="muted-text" style="margin-top:2px;">${escapeHtml(f.venue)}</div>
          <div style="font-size:11px;color:var(--accent);font-weight:700;margin-top:6px;">
            Par Target: ${Number(f.defaultTarget)} → Load &amp; Sim
          </div>
        </div>
      `
      ).join("")}
    </div>
  `;
}

function quickSimUpcomingFixture(id, targetRuns) {
  selectMatch(id);
  const targetInput = document.getElementById("sim-target");
  if (targetInput) {
    targetInput.value = targetRuns;
    recalcChaseSimulator();
  }
}

function renderRunWormSvg(matchObj) {
  const wA = matchObj.teamAWorm || [];
  const wB = matchObj.teamBWorm || [];
  const maxVal = Math.max(10, ...wA, ...wB);
  const count = Math.max(2, wA.length, wB.length);
  const width = 420;
  const height = 130;

  const toPoints = (arr) =>
    arr
      .map((val, idx) => {
        const x = 16 + (idx / Math.max(1, count - 1)) * (width - 32);
        const y = height - 16 - (Number(val || 0) / maxVal) * (height - 32);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");

  return `
    <svg class="worm-svg" viewBox="0 0 ${width} ${height}" aria-label="Run Worm">
      <polyline fill="none" stroke="#38bdf8" stroke-width="2.5" points="${toPoints(wA)}" />
      <polyline fill="none" stroke="#f59e0b" stroke-width="2.5" points="${toPoints(wB)}" />
    </svg>
  `;
}

function computePerOverRuns(wormArr) {
  let prev = 0;
  return (wormArr || []).map((cum) => {
    const diff = Math.max(0, Number(cum || 0) - prev);
    prev = Number(cum || 0);
    return diff;
  });
}

function renderManhattanChart(matchObj) {
  const runsA = computePerOverRuns(matchObj.teamAWorm);
  const runsB = computePerOverRuns(matchObj.teamBWorm);
  const count = Math.max(runsA.length, runsB.length, 20);
  const peak = Math.max(6, ...runsA, ...runsB);

  const cols = Array.from({ length: count }, (_, i) => {
    const a = runsA[i] ?? 0;
    const b = runsB[i] ?? 0;
    const hA = Math.max(4, Math.min(100, Math.round((a / peak) * 100)));
    const hB = Math.max(4, Math.min(100, Math.round((b / peak) * 100)));
    return `
      <div class="manhattan-col">
        <div class="manhattan-bar-pair">
          <div class="manhattan-bar-a" style="height:${hA}%;"></div>
          <div class="manhattan-bar-b" style="height:${hB}%;"></div>
        </div>
        <span class="manhattan-over-label">${i + 1}</span>
      </div>
    `;
  }).join("");

  return `
    <div class="manhattan-chart-box">
      <div class="manhattan-legend">
        <span><strong style="color:var(--accent);">${escapeHtml(matchObj.teamA.code)}</strong> (Peak: ${Math.max(...runsA, 0)}/ov)</span>
        <span><strong style="color:var(--accent-2);">${escapeHtml(matchObj.teamB.code)}</strong> (Peak: ${Math.max(...runsB, 0)}/ov)</span>
      </div>
      <div class="manhattan-bars-row">${cols}</div>
    </div>
  `;
}

function renderProgressChart(matchObj) {
  const box = document.getElementById("game-progress-chart");
  const mode = document.getElementById("chart-mode-select")?.value || "worm";
  if (!box) return;
  box.innerHTML = mode === "manhattan" ? renderManhattanChart(matchObj) : renderRunWormSvg(matchObj);
}

function recalcChaseSimulator() {
  const target = Math.max(1, Number(document.getElementById("sim-target")?.value || 185));
  const scored = Math.max(0, Number(document.getElementById("sim-scored")?.value || 0));
  const ballsLeft = Math.max(1, Number(document.getElementById("sim-balls-left")?.value || 1));
  const wktsLeft = Math.max(0, Math.min(10, Number(document.getElementById("sim-wkts-left")?.value || 0)));
  const out = document.getElementById("sim-chase-output");
  if (!out) return;

  const needed = Math.max(0, target - scored);
  const rrr = ((needed / ballsLeft) * 6).toFixed(2);
  out.textContent =
    needed === 0
      ? `Target chased! (${scored}/${10 - wktsLeft} with ${ballsLeft} balls left)`
      : `Need ${needed} runs from ${ballsLeft} balls • RRR: ${rrr} • ${wktsLeft} wkts in hand`;
}

function addBallLogEntry(code) {
  ballLogEntries.push(code);
  renderBallLog();
}

function clearBallLog() {
  ballLogEntries = [];
  renderBallLog();
}

function renderBallLog() {
  const pills = document.getElementById("ball-log-pills");
  const summary = document.getElementById("ball-log-summary");
  if (!pills || !summary) return;

  pills.innerHTML = ballLogEntries
    .map((b) => `<span class="ball-pill ${b === "4" ? "ball-4" : b === "6" ? "ball-6" : b === "W" ? "ball-w" : ""}">${escapeHtml(b)}</span>`)
    .join("");

  let runs = 0;
  let wkts = 0;
  ballLogEntries.forEach((b) => {
    if (b === "W") wkts++;
    else runs += Number(b) || 0;
  });
  summary.textContent = `${ballLogEntries.length} balls • ${runs} runs • ${wkts} wkts`;
}

function resetSuperOverSimulator() {
  superOverState = {
    innings: 1,
    target: null,
    teamA: { runs: 0, wkts: 0, balls: [] },
    teamB: { runs: 0, wkts: 0, balls: [] }
  };
  renderSuperOverSimulator();
}

function recordSuperOverBall(outcome) {
  const side = superOverState.innings === 1 ? superOverState.teamA : superOverState.teamB;
  if (side.balls.length >= 6 || side.wkts >= 2) {
    if (superOverState.innings === 1) {
      superOverState.innings = 2;
      superOverState.target = superOverState.teamA.runs + 1;
    }
    renderSuperOverSimulator();
    return;
  }

  side.balls.push(outcome);
  if (outcome === "W") side.wkts++;
  else side.runs += Number(outcome) || 0;

  if (superOverState.innings === 1 && (side.balls.length >= 6 || side.wkts >= 2)) {
    superOverState.innings = 2;
    superOverState.target = superOverState.teamA.runs + 1;
  }

  renderSuperOverSimulator();
}

function autoSimSuperOver() {
  const pool = ["0", "1", "1", "2", "4", "6", "W"];
  for (let i = 0; i < 12; i++) {
    recordSuperOverBall(pool[Math.floor(Math.random() * pool.length)]);
  }
}

function renderSuperOverSimulator() {
  const anchor = document.getElementById("ball-log-studio-card");
  if (!anchor) return;

  let card = document.getElementById("super-over-sim-card");
  if (!card) {
    card = document.createElement("div");
    card.id = "super-over-sim-card";
    card.className = "super-over-card";
    anchor.insertAdjacentElement("afterend", card);
  }

  const m = getActiveMatch();
  const a = superOverState.teamA;
  const b = superOverState.teamB;
  const verdict =
    superOverState.innings === 1
      ? `${m.teamA.code} batting (${a.balls.length}/6 balls • Max 2 wkts)`
      : `${m.teamB.code} chasing ${superOverState.target ?? a.runs + 1}: ${b.runs}/${b.wkts} (${b.balls.length}/6 balls)`;

  card.innerHTML = `
    <div class="compare-header-row">
      <strong style="font-size:13px;color:var(--accent);">6-Ball Super Over Tie-Breaker</strong>
      <div class="compare-header-actions">
        <button type="button" class="compare-swap-btn" onclick="autoSimSuperOver()">Auto-Sim</button>
        <button type="button" class="compare-swap-btn" onclick="resetSuperOverSimulator()">Reset</button>
      </div>
    </div>
    <div class="super-over-scoreboard">
      <div class="super-over-team-box ${superOverState.innings === 1 ? "active-bat" : ""}">
        <div class="compare-header-row"><strong>${escapeHtml(m.teamA.code)}</strong><strong>${a.runs}/${a.wkts} (${a.balls.length}/6)</strong></div>
      </div>
      <div class="super-over-team-box ${superOverState.innings === 2 ? "active-bat" : ""}">
        <div class="compare-header-row"><strong>${escapeHtml(m.teamB.code)}</strong><strong>${b.runs}/${b.wkts} (${b.balls.length}/6)</strong></div>
      </div>
    </div>
    <div class="ball-pad-grid" style="margin-top:10px;">
      <button type="button" class="ball-pad-btn" onclick="recordSuperOverBall('0')">0</button>
      <button type="button" class="ball-pad-btn" onclick="recordSuperOverBall('1')">1</button>
      <button type="button" class="ball-pad-btn" onclick="recordSuperOverBall('2')">2</button>
      <button type="button" class="ball-pad-btn boundary" onclick="recordSuperOverBall('4')">4</button>
      <button type="button" class="ball-pad-btn boundary" onclick="recordSuperOverBall('6')">6</button>
      <button type="button" class="ball-pad-btn wicket" onclick="recordSuperOverBall('W')">W</button>
    </div>
    <div class="super-over-verdict">${escapeHtml(verdict)}</div>
  `;
}

function renderBroadcastMatch() {
  renderMatchSelectorBar();
  renderUpcomingMatchdayStrip();
  const m = getActiveMatch();

  const banner = document.getElementById("broadcast-match-banner");
  if (banner) {
    banner.innerHTML = `
      <div class="compare-header-row">
        <div>
          <div class="muted-text">${escapeHtml(m.series)} • ${escapeHtml(m.venue)}</div>
          <h2 style="margin:4px 0 0;font-size:18px;">${escapeHtml(m.teamA.name)} vs ${escapeHtml(m.teamB.name)}</h2>
        </div>
        <span class="status-pill">${escapeHtml(m.date)}</span>
      </div>
      <div class="muted-text" style="margin-top:8px;">${escapeHtml(m.targetLine)}</div>
    `;
  }

  renderProgressChart(m);
  recalcChaseSimulator();
  renderBallLog();
  renderSuperOverSimulator();

  const ballsBox = document.getElementById("recent-balls-box");
  if (ballsBox) {
    ballsBox.innerHTML = (m.recentBalls || [])
      .map((b) => `<span class="ball-pill ${b === "4" ? "ball-4" : b === "6" ? "ball-6" : b === "W" ? "ball-w" : ""}">${escapeHtml(b)}</span>`)
      .join("");
  }

  const commBox = document.getElementById("commentary-feed-box");
  if (commBox) {
    commBox.innerHTML = (m.commentary || [])
      .map((c) => `<li class="commentary-item"><strong>${escapeHtml(c.over)}:</strong> ${escapeHtml(c.text)}</li>`)
      .join("");
  }

  const scorecardBox = document.getElementById("full-scorecard-box");
  if (scorecardBox) {
    scorecardBox.innerHTML = `
      <table class="data-table">
        <thead><tr><th>Batter</th><th>R</th><th>B</th><th>4s</th><th>6s</th><th>SR</th></tr></thead>
        <tbody>
          ${(m.batters || [])
            .map((b) => `<tr><td><strong>${escapeHtml(b.name)}</strong></td><td>${b.r}</td><td>${b.b}</td><td>${b.f4}</td><td>${b.s6}</td><td>${escapeHtml(b.sr)}</td></tr>`)
            .join("")}
        </tbody>
      </table>
    `;
  }

  renderVenuePitchCard(m);
  renderFallOfWicketsAndPartnerships(m);
  renderSquadsHub();
  renderMatchNotes();
}

function renderVenuePitchCard(matchObj) {
  const analysisView = document.getElementById("analysis-view");
  if (!analysisView) return;

  let card = document.getElementById("venue-pitch-stats-card");
  if (!card) {
    card = document.createElement("div");
    card.id = "venue-pitch-stats-card";
    card.className = "venue-pitch-card";
    const fullScorecardPanel = document.getElementById("full-scorecard-box")?.closest(".panel-card");
    if (fullScorecardPanel) fullScorecardPanel.insertAdjacentElement("beforebegin", card);
  }

  const vStr = String(matchObj.venue || "").toLowerCase();
  const profile =
    CREASELINE_VENUES.find((v) => vStr.includes(v.key) || vStr.includes(v.city.toLowerCase())) || {
      name: matchObj.venue,
      pitchType: "Balanced Match Pitch",
      avgT20: "175–190",
      avgOdi: "290–315",
      paceSpinSplit: "55% Pace • 45% Spin",
      tossTendency: "Assess conditions at toss"
    };

  const isT20 = String(matchObj.format || "T20").toUpperCase() === "T20";

  card.innerHTML = `
    <div class="compare-header-row">
      <strong style="font-size:13px;color:var(--accent);">Stadium &amp; Pitch Report</strong>
      <span class="muted-text">${escapeHtml(profile.name)}</span>
    </div>
    <div class="venue-pitch-grid">
      <div class="venue-metric-box"><div class="venue-metric-label">Pitch Character</div><div class="venue-metric-value">${escapeHtml(profile.pitchType)}</div></div>
      <div class="venue-metric-box"><div class="venue-metric-label">Avg 1st Innings (${isT20 ? "T20" : "ODI"})</div><div class="venue-metric-value">${escapeHtml(isT20 ? profile.avgT20 : profile.avgOdi)}</div></div>
      <div class="venue-metric-box"><div class="venue-metric-label">Pace vs. Spin Split</div><div class="venue-metric-value">${escapeHtml(profile.paceSpinSplit)}</div></div>
      <div class="venue-metric-box"><div class="venue-metric-label">Toss Note</div><div class="venue-metric-value">${escapeHtml(profile.tossTendency)}</div></div>
    </div>
  `;
}

function renderFallOfWicketsAndPartnerships(matchObj) {
  const analysisView = document.getElementById("analysis-view");
  if (!analysisView) return;

  let card = document.getElementById("fow-partnerships-card");
  if (!card) {
    card = document.createElement("div");
    card.id = "fow-partnerships-card";
    card.className = "fow-partnerships-card";
    const fullScorecardPanel = document.getElementById("full-scorecard-box")?.closest(".panel-card");
    if (fullScorecardPanel) fullScorecardPanel.insertAdjacentElement("beforebegin", card);
  }

  const batters = matchObj.batters || [];
  const stands = [];
  const fow = [];
  let cum = 0;

  for (let i = 0; i < batters.length - 1; i += 2) {
    const a = batters[i];
    const b = batters[i + 1];
    const runs = Math.max(6, Number(a.r || 0) + Number(b.r || 0));
    const balls = Math.max(4, Number(a.b || 0) + Number(b.b || 0));
    cum += runs;
    stands.push({ label: `${a.name} & ${b.name}`, runs, balls });
    fow.push({ wicket: stands.length, score: cum, batter: b.name, over: `${stands.length * 6}.0` });
  }

  const maxRuns = Math.max(1, ...stands.map((s) => s.runs));

  card.innerHTML = `
    <div class="compare-header-row">
      <strong style="font-size:13px;color:var(--accent);">Partnerships &amp; Fall of Wickets</strong>
      <span class="muted-text" style="font-size:11px;">0 API Hits</span>
    </div>
    <div class="fow-chips-row">
      ${fow.map((w) => `<span class="fow-chip"><strong>${w.wicket}-${w.score}</strong> (${escapeHtml(w.batter)}, ${escapeHtml(w.over)} ov)</span>`).join("")}
    </div>
    <div class="partnership-bars-list">
      ${stands
        .map((s) => {
          const pct = Math.max(10, Math.min(100, Math.round((s.runs / maxRuns) * 100)));
          return `
            <div class="partnership-item">
              <div class="partnership-meta"><strong>${escapeHtml(s.label)}</strong><span><strong>${s.runs}</strong> (${s.balls}b)</span></div>
              <div class="partnership-track"><div class="partnership-fill" style="width:${pct}%;"></div></div>
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

function loadSquadIntoPlayingXi(tabKey) {
  const squad = DEC_2026_SERIES_SQUADS[tabKey];
  if (!squad) return;
  const cleanPlayers = squad.players.slice(0, 11).map((n) => n.replace(/\s*\([^)]*\)\s*/g, "").trim());
  localStorage.setItem("creaseline_playing_xi", JSON.stringify({ squadName: squad.title, players: cleanPlayers }));
  renderPlayingXi();
  switchSection("ipl-view");
}

function renderSquadsHub() {
  const analysisView = document.getElementById("analysis-view");
  if (!analysisView) return;

  let card = document.getElementById("dec-2026-squads-hub");
  if (!card) {
    card = document.createElement("div");
    card.id = "dec-2026-squads-hub";
    card.className = "studio-card";
    card.style.marginTop = "14px";
    analysisView.appendChild(card);
  }

  const squad = DEC_2026_SERIES_SQUADS[activeSeriesSquadTab] || DEC_2026_SERIES_SQUADS.ind_odi;
  card.innerHTML = `
    <div class="compare-header-row">
      <strong style="font-size:13px;color:var(--accent);">December 2026 Squads &amp; SMAT Final</strong>
      <div class="filter-row">
        <button type="button" class="filter-btn ${activeSeriesSquadTab === "ind_odi" ? "active" : ""}" onclick="activeSeriesSquadTab='ind_odi';renderSquadsHub();">IND ODI</button>
        <button type="button" class="filter-btn ${activeSeriesSquadTab === "ind_t20i" ? "active" : ""}" onclick="activeSeriesSquadTab='ind_t20i';renderSquadsHub();">IND T20I</button>
        <button type="button" class="filter-btn ${activeSeriesSquadTab === "smat_final" ? "active" : ""}" onclick="activeSeriesSquadTab='smat_final';renderSquadsHub();">SMAT Final</button>
        <button type="button" class="compare-swap-btn" onclick="loadSquadIntoPlayingXi('${escapeHtml(activeSeriesSquadTab)}')">Load Top XI →</button>
      </div>
    </div>
    <div style="font-weight:700;font-size:13px;margin-top:10px;">${escapeHtml(squad.title)}</div>
    <div class="muted-text" style="margin-bottom:8px;">${escapeHtml(squad.meta)}</div>
    <div class="ipl-squad-pills">
      ${squad.players.map((p) => `<span class="ipl-roster-tag">${escapeHtml(p)}</span>`).join("")}
    </div>
  `;
}

function renderFixtureGrids() {
  const liveGrid = document.getElementById("live-matches-grid");
  const histGrid = document.getElementById("history-matches-grid");
  const cardsHtml = UPCOMING_DEC_FIXTURES.map(
    (f) => `
    <div class="match-card" onclick="selectMatch('${escapeHtml(f.id)}');switchSection('analysis-view');">
      <div class="muted-text">${escapeHtml(f.date)} • ${escapeHtml(f.league)}</div>
      <div style="font-weight:700;font-size:14px;margin-top:4px;">${escapeHtml(f.teams)}</div>
      <div class="muted-text" style="margin-top:2px;">${escapeHtml(f.venue)}</div>
    </div>
  `
  ).join("");
  if (liveGrid) liveGrid.innerHTML = cardsHtml;
  if (histGrid) histGrid.innerHTML = cardsHtml;
}

function getNotesMap() {
  try {
    return JSON.parse(localStorage.getItem("creaseline_match_notes") || "{}");
  } catch {
    return {};
  }
}

function addMatchNote() {
  const input = document.getElementById("match-note-input");
  const text = input?.value.trim();
  if (!text) return;
  const map = getNotesMap();
  map[selectedMatchId] = map[selectedMatchId] || [];
  map[selectedMatchId].unshift(text);
  localStorage.setItem("creaseline_match_notes", JSON.stringify(map));
  input.value = "";
  renderMatchNotes();
}

function renderMatchNotes() {
  const list = document.getElementById("match-notes-list");
  if (!list) return;
  const notes = getNotesMap()[selectedMatchId] || [];
  list.innerHTML = notes.map((n) => `<li class="note-item">${escapeHtml(n)}</li>`).join("");
}

function getCustomNews() {
  try {
    return JSON.parse(localStorage.getItem("creaseline_custom_news") || "[]");
  } catch {
    return [];
  }
}

function publishCustomNews(e) {
  e.preventDefault();
  const title = document.getElementById("news-headline-input")?.value.trim();
  const category = document.getElementById("news-category-select")?.value || "SEASON WRAP";
  const body = document.getElementById("news-body-input")?.value.trim();
  if (!title || !body) return;
  const items = getCustomNews();
  items.unshift({ title, category, body });
  localStorage.setItem("creaseline_custom_news", JSON.stringify(items));
  e.target.reset();
  renderNewsHub();
}

function renderNewsHub() {
  const hub = document.getElementById("ipl-teams-news-hub");
  const list = hub?.querySelector(".ipl-news-list");
  if (!hub || !list) return;

  let bar = document.getElementById("ipl-news-category-bar");
  if (!bar) {
    bar = document.createElement("div");
    bar.id = "ipl-news-category-bar";
    bar.className = "filter-row";
    bar.style.marginTop = "10px";
    list.parentNode.insertBefore(bar, list);
  }

  const cats = ["ALL", "SEASON WRAP", "IPL 2027 AUCTION", "TRADE WATCH", "SQUAD WATCH"];
  bar.innerHTML = cats
    .map((c) => `<button type="button" class="filter-btn ${activeNewsCategory === c ? "active" : ""}" onclick="activeNewsCategory='${c}';renderNewsHub();">${c === "ALL" ? "All News" : escapeHtml(c)}</button>`)
    .join("");

  const defaults = [
    { title: "SMAT 2026–27 Final: Baroda vs Andhra in Nagpur", category: "SEASON WRAP", body: "Dec 6 at 4:30 PM IST at VCA Stadium, Jamtha." },
    { title: "India White-Ball Squads Named for Sri Lanka Series", category: "SQUAD WATCH", body: "Shubman Gill leads ODIs; Shreyas Iyer captains T20Is starting Dec 13." }
  ];
  const all = [...getCustomNews(), ...defaults].filter(
    (item) => activeNewsCategory === "ALL" || item.category === activeNewsCategory
  );

  list.innerHTML = all
    .map((item) => `<li class="ipl-news-item"><div class="muted-text">${escapeHtml(item.category)}</div><strong>${escapeHtml(item.title)}</strong><div style="margin-top:4px;">${escapeHtml(item.body)}</div></li>`)
    .join("");
}

function getXiState() {
  try {
    return JSON.parse(localStorage.getItem("creaseline_playing_xi") || '{"squadName":"India XI","players":["Abhishek Sharma","Shubman Gill","Nitish Kumar Reddy","Rishabh Pant"]}');
  } catch {
    return { squadName: "India XI", players: [] };
  }
}

function addPlayerToPlayingXi() {
  const squadInput = document.getElementById("xi-squad-name-input");
  const input = document.getElementById("xi-new-player-input");
  const name = input?.value.trim();
  const st = getXiState();
  if (squadInput && squadInput.value.trim()) {
    st.squadName = squadInput.value.trim();
  }
  if (name && st.players.length < 11) {
    st.players.push(name);
    input.value = "";
  }
  localStorage.setItem("creaseline_playing_xi", JSON.stringify(st));
  renderPlayingXi();
}

function removePlayerFromXi(idx) {
  const st = getXiState();
  st.players.splice(idx, 1);
  localStorage.setItem("creaseline_playing_xi", JSON.stringify(st));
  renderPlayingXi();
}

function renderPlayingXi() {
  const st = getXiState();
  const squadInput = document.getElementById("xi-squad-name-input");
  const label = document.getElementById("xi-count-label");
  const list = document.getElementById("xi-players-list");
  if (squadInput && !squadInput.value && st.squadName) {
    squadInput.value = st.squadName;
  }
  if (label) label.textContent = `${st.players.length} / 11 Selected (${st.squadName || "Custom XI"})`;
  if (list) {
    list.innerHTML = st.players
      .map((p, idx) => `<span class="ipl-roster-tag" title="Click to remove" onclick="removePlayerFromXi(${idx})">${escapeHtml(p)} ✕</span>`)
      .join("");
  }
}

function loadCustomPlayerStatsMap() {
  try {
    const parsed = JSON.parse(localStorage.getItem("creaseline_custom_player_stats") || "{}");
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function savePlayerStatsFromForm(event) {
  event.preventDefault();
  const name = document.getElementById("quick-stat-name")?.value.trim();
  const role = document.getElementById("quick-stat-role")?.value.trim() || "International / Domestic Player";
  const fmt = document.getElementById("quick-stat-fmt")?.value || "T20I";
  const mat = document.getElementById("quick-stat-mat")?.value.trim() || "—";
  const runs = document.getElementById("quick-stat-runs")?.value.trim() || "—";
  const hs = document.getElementById("quick-stat-hs")?.value.trim() || "—";
  const avg = document.getElementById("quick-stat-avg")?.value.trim() || "—";
  const sr = document.getElementById("quick-stat-sr")?.value.trim() || "—";
  if (!name) return;

  const map = loadCustomPlayerStatsMap();
  const key = Object.keys(map).find((k) => k.toLowerCase() === name.toLowerCase()) || name;
  const entry = map[key] || {
    role,
    rows: [
      { fmt: "TEST", mat: "—", runs: "—", hs: "—", avg: "—", sr: "—" },
      { fmt: "ODI", mat: "—", runs: "—", hs: "—", avg: "—", sr: "—" },
      { fmt: "T20I", mat: "—", runs: "—", hs: "—", avg: "—", sr: "—" },
      { fmt: "IPL", mat: "—", runs: "—", hs: "—", avg: "—", sr: "—" }
    ]
  };
  entry.role = role;
  const idx = entry.rows.findIndex((r) => r.fmt === fmt);
  const newRow = { fmt, mat, runs, hs, avg, sr };
  if (idx >= 0) entry.rows[idx] = newRow;
  else entry.rows.push(newRow);

  map[key] = entry;
  localStorage.setItem("creaseline_custom_player_stats", JSON.stringify(map));
  selectedPlayerName = key;
  renderPlayerProfile();
}

function handlePlayerSearchSubmit(e) {
  e.preventDefault();
  const q = document.getElementById("player-search-input")?.value.trim();
  if (q) selectedPlayerName = q;
  renderPlayerProfile();
}

function renderPlayerProfile() {
  const box = document.getElementById("player-profile-box");
  if (!box) return;

  const customMap = loadCustomPlayerStatsMap();
  const mergedRoster = { ...NOTABLE_PLAYERS_2026, ...customMap };
  const matchedKey = Object.keys(mergedRoster).find(
    (k) => k.toLowerCase() === selectedPlayerName.toLowerCase()
  );

  const displayName = matchedKey || selectedPlayerName || "Abhishek Sharma";
  const p = mergedRoster[matchedKey] || {
    role: "Player Profile • Add custom stats below",
    rows: [
      { fmt: "TEST", mat: "—", runs: "—", hs: "—", avg: "—", sr: "—" },
      { fmt: "ODI", mat: "—", runs: "—", hs: "—", avg: "—", sr: "—" },
      { fmt: "T20I", mat: "—", runs: "—", hs: "—", avg: "—", sr: "—" },
      { fmt: "IPL", mat: "—", runs: "—", hs: "—", avg: "—", sr: "—" }
    ]
  };

  const pills = Object.keys(mergedRoster)
    .map((name) => `<button type="button" class="quick-pill ${name.toLowerCase() === displayName.toLowerCase() ? "active" : ""}" onclick="selectedPlayerName='${escapeHtml(name)}';renderPlayerProfile();">${escapeHtml(name)}</button>`)
    .join("");

  box.innerHTML = `
    <div class="filter-row" style="margin-bottom:10px;">${pills}</div>
    <h3 style="margin:0;">${escapeHtml(displayName)}</h3>
    <div class="muted-text" style="margin-top:2px;">${escapeHtml(p.role)}</div>
    <div class="table-wrap" style="margin-top:10px;">
      <table class="data-table">
        <thead><tr><th>Format</th><th>Mat</th><th>Runs / Wkts</th><th>HS / BBI</th><th>Avg</th><th>SR / Notes</th></tr></thead>
        <tbody>
          ${p.rows.map((r) => `<tr><td><strong>${escapeHtml(r.fmt)}</strong></td><td>${escapeHtml(r.mat)}</td><td><strong>${escapeHtml(r.runs)}</strong></td><td>${escapeHtml(r.hs)}</td><td>${escapeHtml(r.avg)}</td><td>${escapeHtml(r.sr)}</td></tr>`).join("")}
        </tbody>
      </table>
    </div>
  `;

  const playersView = document.getElementById("players-view");
  if (playersView && !document.getElementById("quick-player-stat-editor")) {
    const editor = document.createElement("div");
    editor.id = "quick-player-stat-editor";
    editor.className = "studio-card";
    editor.style.marginTop = "14px";
    editor.innerHTML = `
      <div class="compare-header-row">
        <strong style="font-size:13px;color:var(--accent);">Add / Update Any Player's Stats</strong>
        <span class="muted-text" style="font-size:11px;">Saved locally • 0 API Hits</span>
      </div>
      <form onsubmit="savePlayerStatsFromForm(event)" class="filter-row" style="margin-top:10px;">
        <input id="quick-stat-name" type="text" class="compare-select" style="width:auto;min-width:140px;" placeholder="Player Name" required />
        <input id="quick-stat-role" type="text" class="compare-select" style="width:auto;min-width:140px;" placeholder="Role / Team" />
        <select id="quick-stat-fmt" class="compare-select" style="width:auto;">
          <option value="TEST">TEST</option>
          <option value="ODI">ODI</option>
          <option value="T20I" selected>T20I</option>
          <option value="IPL">IPL</option>
        </select>
        <input id="quick-stat-mat" type="text" class="compare-select" style="width:76px;" placeholder="Mat" />
        <input id="quick-stat-runs" type="text" class="compare-select" style="width:92px;" placeholder="Runs" />
        <input id="quick-stat-hs" type="text" class="compare-select" style="width:76px;" placeholder="HS" />
        <input id="quick-stat-avg" type="text" class="compare-select" style="width:76px;" placeholder="Avg" />
        <input id="quick-stat-sr" type="text" class="compare-select" style="width:76px;" placeholder="SR" />
        <button type="submit" class="compare-swap-btn">Save Stats</button>
      </form>
    `;
    playersView.appendChild(editor);
  }
}

function simStandingsResult(idx, outcome) {
  const row = standingsRows[idx];
  if (!row) return;
  row.p += 1;
  if (outcome === "W") {
    row.w += 1;
    row.pts += 2;
    row.nrr = Number((row.nrr + 0.145).toFixed(3));
  } else {
    row.l += 1;
    row.nrr = Number((row.nrr - 0.125).toFixed(3));
  }
  standingsRows.sort((a, b) => b.pts - a.pts || b.nrr - a.nrr);
  renderStandingsAndIccH2h();
}

function resetStandingsSim() {
  standingsRows = JSON.parse(JSON.stringify(DEFAULT_STANDINGS_ROWS));
  renderStandingsAndIccH2h();
}

function renderStandingsAndIccH2h() {
  const tbody = document.getElementById("standings-body");
  if (tbody) {
    tbody.innerHTML = standingsRows
      .map(
        (r, i) => `
        <tr>
          <td>${i + 1}</td>
          <td><strong>${escapeHtml(r.team)}</strong></td>
          <td>${r.p}</td>
          <td>${r.w}</td>
          <td>${r.l}</td>
          <td>${r.nrr >= 0 ? `+${r.nrr.toFixed(3)}` : r.nrr.toFixed(3)}</td>
          <td><strong>${r.pts}</strong></td>
          <td>
            <button type="button" class="quick-pill" onclick="simStandingsResult(${i}, 'W')">+W</button>
            <button type="button" class="quick-pill" onclick="simStandingsResult(${i}, 'L')">+L</button>
          </td>
        </tr>
      `
      )
      .join("");
  }

  const standingsView = document.getElementById("standings-view");
  if (!standingsView) return;

  let wrapper = document.getElementById("icc-h2h-wrapper");
  if (!wrapper) {
    wrapper = document.createElement("div");
    wrapper.id = "icc-h2h-wrapper";
    wrapper.className = "icc-h2h-wrapper";
    standingsView.appendChild(wrapper);
  }

  const iccRows = ICC_RANKINGS_DATA[activeIccFormat]?.[activeIccCategory] || [];
  const h2h = TEAM_H2H_ARCHIVE[selectedH2hMatchupKey] || TEAM_H2H_ARCHIVE.IND_SL;

  wrapper.innerHTML = `
    <div class="icc-card">
      <div class="compare-header-row">
        <strong style="font-size:13px;color:var(--accent);">ICC Rankings (${escapeHtml(activeIccFormat)})</strong>
        <div class="filter-row">
          ${["TEST", "ODI", "T20I"].map((f) => `<button type="button" class="filter-btn ${activeIccFormat === f ? "active" : ""}" onclick="activeIccFormat='${f}';renderStandingsAndIccH2h();">${f}</button>`).join("")}
          ${["TEAMS", "BATTERS", "BOWLERS"].map((c) => `<button type="button" class="quick-pill ${activeIccCategory === c ? "active" : ""}" onclick="activeIccCategory='${c}';renderStandingsAndIccH2h();">${c}</button>`).join("")}
        </div>
      </div>
      <div class="table-wrap" style="margin-top:10px;">
        <table class="data-table">
          <thead><tr><th>#</th><th>Name</th><th>Rating</th><th>Info</th></tr></thead>
          <tbody>
            ${iccRows.map((r) => `<tr><td><strong>${r.rank}</strong></td><td><strong>${escapeHtml(r.name)}</strong></td><td>${escapeHtml(r.rating)}</td><td class="muted-text">${escapeHtml(r.points)}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="h2h-card">
      <div class="compare-header-row">
        <strong style="font-size:13px;color:var(--accent);">Team Head-to-Head</strong>
        <select class="compare-select" style="width:auto;" onchange="selectedH2hMatchupKey=this.value;renderStandingsAndIccH2h();">
          ${Object.entries(TEAM_H2H_ARCHIVE).map(([k, v]) => `<option value="${escapeHtml(k)}" ${selectedH2hMatchupKey === k ? "selected" : ""}>${escapeHtml(v.label)}</option>`).join("")}
        </select>
      </div>
      <div class="h2h-scoreboard">
        <div class="h2h-stat-pill"><div class="h2h-stat-num">${h2h.winsA}</div><div class="h2h-stat-label">${escapeHtml(h2h.teamA)} Wins</div></div>
        <div class="h2h-stat-pill"><div class="h2h-stat-num" style="color:var(--text);">${h2h.played}</div><div class="h2h-stat-label">Played</div></div>
        <div class="h2h-stat-pill"><div class="h2h-stat-num" style="color:var(--accent-2);">${h2h.winsB}</div><div class="h2h-stat-label">${escapeHtml(h2h.teamB)} Wins</div></div>
      </div>
      <div class="h2h-form-strip">
        ${h2h.recentForm.map((w) => `<span class="form-badge ${w === h2h.teamA ? "win-a" : "win-b"}">${escapeHtml(w)} W</span>`).join("")}
      </div>
      <div class="muted-text" style="margin-top:10px;">${escapeHtml(h2h.note)}</div>
    </div>
  `;
}

const BACKUP_KEYS = [
  "creaseline_match_notes",
  "creaseline_playing_xi",
  "creaseline_custom_news",
  "creaseline_custom_player_stats"
];

function exportJsonBackup() {
  const payload = { app: "CreaseLine.", exportedAt: new Date().toISOString(), data: {} };
  BACKUP_KEYS.forEach((k) => {
    const raw = localStorage.getItem(k);
    if (raw !== null) payload.data[k] = JSON.parse(raw);
  });
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `creaseline-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function importJsonBackup(event) {
  const file = event?.target?.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || "{}"));
      const bucket = parsed?.data || parsed;
      BACKUP_KEYS.forEach((k) => {
        if (bucket[k] !== undefined) localStorage.setItem(k, JSON.stringify(bucket[k]));
      });
      renderBroadcastMatch();
      renderNewsHub();
      renderPlayingXi();
      renderPlayerProfile();
    } finally {
      event.target.value = "";
    }
  };
  reader.readAsText(file);
}

function renderBackupCard() {
  const footer = document.querySelector(".sidebar-footer");
  if (!footer || document.getElementById("creaseline-backup-card")) return;
  const card = document.createElement("div");
  card.id = "creaseline-backup-card";
  card.className = "studio-card";
  card.style.marginTop = "10px";
  card.innerHTML = `
    <strong style="font-size:12px;color:var(--accent);display:block;margin-bottom:6px;">JSON Backup</strong>
    <div class="compare-header-actions">
      <button type="button" class="compare-swap-btn" onclick="exportJsonBackup()">Export</button>
      <button type="button" class="compare-swap-btn" onclick="document.getElementById('creaseline-import-file').click()">Import</button>
    </div>
    <input id="creaseline-import-file" type="file" accept=".json,application/json" style="display:none;" onchange="importJsonBackup(event)" />
  `;
  footer.appendChild(card);
}

document.addEventListener("change", (e) => {
  if (e?.target?.id === "chart-mode-select") {
    renderProgressChart(getActiveMatch());
  }
});

function initCreaseLine() {
  renderBroadcastMatch();
  renderFixtureGrids();
  renderNewsHub();
  renderPlayingXi();
  renderPlayerProfile();
  renderStandingsAndIccH2h();
  renderBackupCard();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initCreaseLine);
} else {
  initCreaseLine();
}
