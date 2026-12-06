const WORKER_URL = ""; // Set your Cloudflare Worker URL when using live API; leave empty for safe cached/preview feed
const STORAGE_KEY = "creaseline_broadcast_v1";

const FIXTURES = [
  {
    id: "smat-final",
    title: "Syed Mushtaq Ali Trophy Elite Final, 2026–27",
    teamsLabel: "BAR vs AND",
    venue: "Vidarbha Cricket Association Stadium, Jamtha, Nagpur",
    status: "UPCOMING",
    scoreA: "Yet to bat",
    scoreB: "Yet to bat",
    probA: 50,
    probB: 50,
    overs: [7, 9, 6, 11, 8, 10, 12, 7, 9, 14, 8, 11, 13, 9, 10, 15, 11, 12, 9, 14],
    partnerships: ["1st Wicket: 34 (24b)", "2nd Wicket: 58 (39b)"],
    scorecard: [
      { player: "Shashwat Rawat (BAR)", r: 46, b: 29, sr: "158.6" },
      { player: "Karan Bhosale (AND)", r: 39, b: 25, sr: "156.0" }
    ]
  },
  {
    id: "ind-sa-t20",
    title: "India T20I Squad vs SA — Dec 20–25, 2026",
    teamsLabel: "IND vs SA",
    venue: "Vidarbha Cricket Association Stadium, Jamtha, Nagpur",
    status: "LIVE",
    scoreA: "186/4 (17.2)",
    scoreB: "Yet to bat",
    probA: 64,
    probB: 36,
    overs: [8, 10, 14, 6, 12, 11, 9, 13, 7, 15, 10, 8, 12, 14, 9, 11, 13, 8],
    partnerships: ["Abhishek Sharma & Ruturaj Gaikwad: 72 (43b)", "Nitish Kumar Reddy & Hardik Pandya: 49 (27b)"],
    scorecard: [
      { player: "Abhishek Sharma", r: 68, b: 37, sr: "183.8" },
      { player: "Nitish Kumar Reddy", r: 44, b: 24, sr: "183.3" },
      { player: "Hardik Pandya", r: 35, b: 19, sr: "184.2" }
    ]
  },
  {
    id: "sl-ind",
    title: "Sri Lanka Tour of India, 2026 — Jun 30",
    teamsLabel: "SL vs IND",
    venue: "Wankhede Stadium, Mumbai",
    status: "RESULT",
    scoreA: "174/8 (20.0)",
    scoreB: "178/3 (17.4)",
    probA: 22,
    probB: 78,
    overs: [6, 8, 9, 7, 10, 8, 11, 6, 9, 12, 7, 8, 10, 9, 11, 8, 13, 9, 10, 12],
    partnerships: ["Opening stand: 54 (38b)"],
    scorecard: [
      { player: "Suryakumar Yadav", r: 61, b: 33, sr: "184.8" },
      { player: "Tilak Varma", r: 48, b: 31, sr: "154.8" }
    ]
  }
];

const SQUADS = {
  "IND T20I Squad vs SA": [
    "Ruturaj Gaikwad (C)",
    "Abhishek Sharma (VC)",
    "Tilak Varma",
    "Ishan Kishan (WK)",
    "Nitish Kumar Reddy",
    "Washington Sundar",
    "Hardik Pandya",
    "Axar Patel",
    "Arshdeep Singh",
    "Varun Chakaravarthy",
    "Mohammed Siraj"
  ],
  "SMAT Rival Hub": ["Baroda Squad", "Andhra Squad", "Vidarbha Squad", "Mumbai Squad"]
};

const ALL_MATCHES = [
  { title: "Syed Mushtaq Ali Trophy Elite Final, 2026–27", fmt: "T20", status: "Upcoming", venue: "Nagpur", summary: "BAR vs AND • Final Dec 6, 2026" },
  { title: "India T20I Squad vs SA — Dec 20–25, 2026", fmt: "T20I", status: "Live", venue: "Nagpur", summary: "IND Squad Ready vs SA Squad Ready" },
  { title: "Sri Lanka Tour of India, 2026 — Jun 30", fmt: "ODI", status: "Result", venue: "Mumbai", summary: "IND won by 7 wickets" },
  { title: "ICC Test Championship — Dec 2026", fmt: "Test", status: "Result", venue: "Centurion", summary: "RSA 321/6 vs BAN 234" },
  { title: "England v Australia T20I Series, 2026", fmt: "T20I", status: "Result", venue: "London", summary: "AUS 184 vs ENG 131" }
];

const PLAYERS = [
  { name: "Virat Kohli", team: "India", role: "Batter", fmt: "ODI", matches: 295, runs: 13906, sr: "93.6", avg: "58.2" },
  { name: "Rashid Khan", team: "Afghanistan", role: "All-Rounder", fmt: "T20I", matches: 102, runs: 540, sr: "142.1", avg: "Econ 6.2" },
  { name: "Nitish Kumar Reddy", team: "India", role: "All-Rounder", fmt: "T20I", matches: 14, runs: 286, sr: "164.3", avg: "35.8" },
  { name: "Heinrich Klaasen", team: "South Africa", role: "Batter", fmt: "T20I", matches: 58, runs: 1124, sr: "148.9", avg: "31.2" },
  { name: "Jasprit Bumrah", team: "India", role: "Bowler", fmt: "Test", matches: 42, runs: 190, sr: "SR 43.1", avg: "Bowl 20.1" }
];

const POINTS = [
  { team: "India", p: 5, w: 4, l: 1, nrr: "+1.240", pts: 8 },
  { team: "Australia", p: 5, w: 3, l: 2, nrr: "+0.610", pts: 6 },
  { team: "England", p: 5, w: 3, l: 2, nrr: "+0.340", pts: 6 },
  { team: "South Africa", p: 5, w: 2, l: 3, nrr: "-0.190", pts: 4 }
];

const ICC_RANKINGS = {
  ODI: [
    { rank: 1, team: "India", rating: 122, points: "11,224" },
    { rank: 2, team: "Australia", rating: 115, points: "9,920" },
    { rank: 3, team: "England", rating: 104, points: "9,412" },
    { rank: 4, team: "South Africa", rating: 102, points: "8,120" }
  ],
  Test: [
    { rank: 1, team: "India", rating: 124, points: "4,960" },
    { rank: 2, team: "Australia", rating: 118, points: "4,720" },
    { rank: 3, team: "South Africa", rating: 106, points: "3,180" }
  ],
  T20I: [
    { rank: 1, team: "India", rating: 268, points: "17,420" },
    { rank: 2, team: "Australia", rating: 257, points: "14,135" },
    { rank: 3, team: "England", rating: 254, points: "13,208" }
  ]
};

const H2H_ARCHIVES = {
  "India vs Sri Lanka (All Formats)": { played: 215, winA: 121, winB: 82, highest: "409/8 (IND)" },
  "India vs Australia (All Formats)": { played: 156, winA: 64, winB: 84, highest: "383/6 (IND)" },
  "India vs South Africa (All Formats)": { played: 124, winA: 56, winB: 63, highest: "331/7 (RSA)" }
};

const DEFAULT_STATE = {
  view: "analysis",
  liveApi: true,
  maintenance: false,
  search: "",
  fixtureId: "smat-final",
  compareId: "ind-sa-t20",
  chartMode: "worm",
  scorecardExpanded: true,
  analystNotes: [],
  selectedSquad: "IND T20I Squad vs SA",
  matchFilter: "All Formats",
  iplSubtab: "Records",
  playerRole: "All Roles",
  playerTeam: "All Teams",
  selectedPlayer: "Virat Kohli",
  iccFmt: "ODI",
  h2hKey: "India vs Sri Lanka (All Formats)",
  h2hSwapped: false
};

function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!raw || typeof raw !== "object") return { ...DEFAULT_STATE };
    return {
      ...DEFAULT_STATE,
      ...raw,
      analystNotes: Array.isArray(raw.analystNotes) ? raw.analystNotes.slice(0, 20) : []
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

let state = loadState();

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

async function fetchLiveOverride() {
  if (!state.liveApi || !WORKER_URL) return;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 5000);
  try {
    const res = await fetch(WORKER_URL, { signal: ctrl.signal });
    if (!res.ok) return;
    const data = await res.json();
    if (Array.isArray(data?.data) && data.data[0]?.name) {
      FIXTURES[0] = {
        ...FIXTURES[0],
        title: String(data.data[0].name),
        status: data.data[0].matchEnded ? "RESULT" : "LIVE"
      };
    }
  } catch {
    // Keep safe local fixtures
  } finally {
    clearTimeout(timer);
  }
}

function getFixture(id) {
  return FIXTURES.find((f) => f.id === id) || FIXTURES[0];
}

function renderChart(overs, mode) {
  const list = Array.isArray(overs) ? overs.slice(0, 20) : [8, 10, 12];
  let acc = 0;
  const points = list.map((n) => {
    const val = Math.max(0, Number(n) || 0);
    acc += val;
    return mode === "worm" ? acc : val;
  });
  const max = Math.max(1, ...points);
  return `<div class="bars">${points
    .map((p, idx) => {
      const h = Math.max(6, Math.round((p / max) * 72));
      return `<div class="bar-wrap"><div class="bar" style="height:${h}px" title="Over ${idx + 1}: ${p}"></div><span>${idx + 1}</span></div>`;
    })
    .join("")}</div>`;
}

function render() {
  const root = document.getElementById("mainView");
  const apiBtn = document.getElementById("btnLiveApi");
  const maintBtn = document.getElementById("btnMaintenance");
  if (!root) return;

  if (apiBtn) {
    apiBtn.classList.toggle("active", state.liveApi);
    apiBtn.textContent = state.liveApi ? "● Live API Enabled" : "○ Live API Off (Cached)";
  }
  if (maintBtn) {
    maintBtn.classList.toggle("active", state.maintenance);
    maintBtn.textContent = state.maintenance ? "Disable Maintenance Mode" : "Enable Maintenance Mode";
  }

  if (state.maintenance) {
    root.innerHTML = `<section class="card"><h2>Maintenance Mode</h2><p class="muted">Maintenance mode is active. Toggle it off in the sidebar to restore broadcast views.</p></section>`;
    return;
  }

  const q = state.search.trim().toLowerCase();
  const fx = getFixture(state.fixtureId);
  const cmp = getFixture(state.compareId);

  if (state.view === "matches" || state.view === "history") {
    const filters = ["All Formats", "T20", "T20I", "ODI", "Test"];
    const rows = ALL_MATCHES.filter((m) => {
      const fmtOk = state.matchFilter === "All Formats" || m.fmt === state.matchFilter;
      const qOk = !q || `${m.title} ${m.venue} ${m.summary}`.toLowerCase().includes(q);
      return fmtOk && qOk;
    });
    root.innerHTML = `
      <section class="card">
        <h2>${state.view === "matches" ? "Live & Scheduled Fixtures" : "Match History"}</h2>
        <div class="chip-row">${filters
          .map((f) => `<button class="chip ${state.matchFilter === f ? "active" : ""}" data-mfilter="${f}">${f}</button>`)
          .join("")}</div>
        <div class="grid-2">${rows
          .map((r) => `<div class="card"><strong>${r.title}</strong><p class="muted">${r.venue} • ${r.status}</p><p style="margin-top:6px">${r.summary}</p></div>`)
          .join("")}</div>
      </section>`;
    return;
  }

  if (state.view === "ipl") {
    const tabs = ["Records", "Stats", "Squads", "Auction", "Analysis"];
    root.innerHTML = `
      <section class="card">
        <h2>IPL Records, Stats, Squads, Auction &amp; Analysis</h2>
        <div class="chip-row">${tabs
          .map((t) => `<button class="chip ${state.iplSubtab === t ? "active" : ""}" data-ipltab="${t}">${t}</button>`)
          .join("")}</div>
        <p class="muted">Active IPL Hub section: <strong>${state.iplSubtab}</strong></p>
        <table><thead><tr><th>Milestone / Franchise</th><th>Record</th></tr></thead><tbody>
          <tr><td>Most Career Runs</td><td>Virat Kohli (8,004)</td></tr>
          <tr><td>Most Career Wickets</td><td>Yuzvendra Chahal (205)</td></tr>
          <tr><td>Highest Team Total</td><td>SRH — 287/3 vs RCB</td></tr>
        </tbody></table>
      </section>`;
    return;
  }

  if (state.view === "players") {
    const roles = ["All Roles", "Batters", "Bowlers", "All-Rounders"];
    const teams = ["All Teams", "India", "Afghanistan", "South Africa"];
    const filtered = PLAYERS.filter((p) => {
      const roleOk =
        state.playerRole === "All Roles" ||
        (state.playerRole === "Batters" && p.role === "Batter") ||
        (state.playerRole === "Bowlers" && p.role === "Bowler") ||
        (state.playerRole === "All-Rounders" && p.role === "All-Rounder");
      const teamOk = state.playerTeam === "All Teams" || p.team === state.playerTeam;
      const qOk = !q || `${p.name} ${p.team} ${p.role}`.toLowerCase().includes(q);
      return roleOk && teamOk && qOk;
    });
    const activePlayer = filtered.find((p) => p.name === state.selectedPlayer) || filtered[0] || PLAYERS[0];

    root.innerHTML = `
      <section class="card">
        <h2>Player Stats</h2>
        <div class="chip-row">${roles.map((r) => `<button class="chip ${state.playerRole === r ? "active" : ""}" data-prole="${r}">${r}</button>`).join("")}</div>
        <div class="chip-row">${teams.map((t) => `<button class="chip ${state.playerTeam === t ? "active" : ""}" data-pteam="${t}">${t}</button>`).join("")}</div>
        <div class="chip-row">${PLAYERS.map((p) => `<button class="chip ${activePlayer.name === p.name ? "active" : ""}" data-pchip="${p.name}">${p.name}</button>`).join("")}</div>
        <div class="card" style="margin-top:10px">
          <h3>${activePlayer.name}</h3>
          <p class="muted">${activePlayer.team} • ${activePlayer.role} • ${activePlayer.fmt}</p>
          <p style="margin-top:6px">Matches: <strong>${activePlayer.matches}</strong> • Runs: <strong>${activePlayer.runs}</strong> • Rate: <strong>${activePlayer.sr}</strong> • Avg: <strong>${activePlayer.avg}</strong></p>
        </div>
      </section>`;
    return;
  }

  if (state.view === "points") {
    const h2h = H2H_ARCHIVES[state.h2hKey] || H2H_ARCHIVES["India vs Sri Lanka (All Formats)"];
    const [sideA, sideB] = state.h2hSwapped ? ["Team B", "Team A"] : ["Team A", "Team B"];
    const iccRows = ICC_RANKINGS[state.iccFmt] || ICC_RANKINGS.ODI;

    root.innerHTML = `
      <div class="grid-2">
        <section class="card">
          <h2>Tournament Points Table</h2>
          <table><thead><tr><th>Team</th><th>P</th><th>W</th><th>L</th><th>NRR</th><th>Pts</th></tr></thead><tbody>${POINTS.map(
            (r) => `<tr><td>${r.team}</td><td>${r.p}</td><td>${r.w}</td><td>${r.l}</td><td>${r.nrr}</td><td><strong>${r.pts}</strong></td></tr>`
          ).join("")}</tbody></table>
        </section>

        <section class="card">
          <div class="card-head">
            <h2>Team Head-to-Head Archive</h2>
            <button id="btnSwapH2H" class="btn" type="button">Swap Sides</button>
          </div>
          <select id="selH2H">${Object.keys(H2H_ARCHIVES)
            .map((k) => `<option value="${k}" ${state.h2hKey === k ? "selected" : ""}>${k}</option>`)
            .join("")}</select>
          <p class="muted" style="margin-top:8px">${state.h2hKey} • Played: ${h2h.played} • ${sideA}: ${h2h.winA} • ${sideB}: ${h2h.winB} • Highest: ${h2h.highest}</p>
        </section>
      </div>

      <section class="card">
        <div class="card-head">
          <h2>ICC Rankings</h2>
          <div class="chip-row">${["ODI", "Test", "T20I"]
            .map((f) => `<button class="chip ${state.iccFmt === f ? "active" : ""}" data-iccfmt="${f}">${f}</button>`)
            .join("")}</div>
        </div>
        <table><thead><tr><th>Rank</th><th>Team</th><th>Rating</th><th>Points</th></tr></thead><tbody>${iccRows
          .map((r) => `<tr><td>${r.rank}</td><td>${r.team}</td><td>${r.rating}</td><td>${r.points}</td></tr>`)
          .join("")}</tbody></table>
      </section>`;
    return;
  }

  const squadList = SQUADS[state.selectedSquad] || SQUADS["IND T20I Squad vs SA"];
  root.innerHTML = `
    <section class="card">
      <div class="chip-row">${FIXTURES.map(
        (f) => `<button class="chip ${state.fixtureId === f.id ? "active" : ""}" data-fx="${f.id}">${f.teamsLabel} • ${f.status}</button>`
      ).join("")}</div>
      <div class="banner-note">Showing cached/preview feed — ready for live broadcast or offline analysis.</div>
      <h1>${fx.title}</h1>
      <p class="muted">${fx.venue} • ${fx.status}</p>
      <p style="margin-top:8px"><strong>Score 1:</strong> ${fx.scoreA} &nbsp;|&nbsp; <strong>Score 2:</strong> ${fx.scoreB}</p>
      <p class="muted" style="margin-top:6px">Win Probability: ${fx.probA}% vs ${fx.probB}%</p>
      <div class="prob-bar"><div class="prob-a" style="width:${fx.probA}%"></div><div class="prob-b" style="width:${fx.probB}%"></div></div>
    </section>

    <div class="grid-2">
      <section class="card">
        <div class="card-head">
          <h2>Game Progress</h2>
          <select id="selChartMode">
            <option value="worm" ${state.chartMode === "worm" ? "selected" : ""}>Run Worm</option>
            <option value="rate" ${state.chartMode === "rate" ? "selected" : ""}>Run Rate</option>
          </select>
        </div>
        ${renderChart(fx.overs, state.chartMode)}
      </section>

      <section class="card">
        <div class="card-head">
          <h2>Side-by-Side Match Comparison</h2>
          <button id="btnSwapCompare" class="btn" type="button">Swap Matches</button>
        </div>
        <p><strong>${fx.title}</strong> (${fx.scoreA})</p>
        <p class="muted" style="margin-top:6px">vs <strong>${cmp.title}</strong> (${cmp.scoreA})</p>
      </section>
    </div>

    <div class="grid-2">
      <section class="card">
        <h2>Match Analyst Notes</h2>
        <div style="display:flex;gap:8px;margin-top:8px">
          <input id="noteInput" placeholder="Write analyst note..." style="flex:1" />
          <button id="btnSaveNote" class="btn" type="button">Save Note</button>
        </div>
        <ul style="margin-top:8px;padding-left:18px">${(state.analystNotes.length ? state.analystNotes : ["No analyst notes yet."])
          .map((n) => `<li>${n}</li>`)
          .join("")}</ul>
      </section>

      <section class="card">
        <h2>Official Squads / SMAT Rival Hub</h2>
        <div class="chip-row">${Object.keys(SQUADS)
          .map((k) => `<button class="chip ${state.selectedSquad === k ? "active" : ""}" data-sq="${k}">${k}</button>`)
          .join("")}</div>
        <p class="muted">${squadList.join(" • ")}</p>
      </section>
    </div>

    <div class="grid-2">
      <section class="card">
        <h2>Partnerships &amp; Fall of Wickets</h2>
        <ul style="padding-left:18px">${fx.partnerships.map((p) => `<li>${p}</li>`).join("")}</ul>
      </section>

      <section class="card">
        <div class="card-head">
          <h2>Full Scorecard</h2>
          <button id="btnToggleCard" class="btn" type="button">${state.scorecardExpanded ? "Collapse" : "Expand"}</button>
        </div>
        ${
          state.scorecardExpanded
            ? `<table><thead><tr><th>Player</th><th>R</th><th>B</th><th>SR</th></tr></thead><tbody>${fx.scorecard
                .map((s) => `<tr><td>${s.player}</td><td>${s.r}</td><td>${s.b}</td><td>${s.sr}</td></tr>`)
                .join("")}</tbody></table>`
            : `<p class="muted">Scorecard collapsed.</p>`
        }
      </section>
    </div>
  `;
}

function wire() {
  document.getElementById("sideNav")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".nav-item");
    if (!btn) return;
    document.querySelectorAll(".nav-item").forEach((n) => n.classList.remove("active"));
    btn.classList.add("active");
    state.view = btn.dataset.view;
    persist();
    render();
  });

  document.getElementById("topSearch")?.addEventListener("input", (e) => {
    state.search = e.target.value;
    render();
  });

  document.getElementById("btnLiveApi")?.addEventListener("click", async () => {
    state.liveApi = !state.liveApi;
    persist();
    await fetchLiveOverride();
    render();
  });

  document.getElementById("btnMaintenance")?.addEventListener("click", () => {
    state.maintenance = !state.maintenance;
    persist();
    render();
  });

  document.getElementById("btnExport")?.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "creaseline-state-backup.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("btnReset")?.addEventListener("click", () => {
    state = { ...DEFAULT_STATE };
    persist();
    render();
  });

  document.getElementById("mainView")?.addEventListener("click", (e) => {
    const fxBtn = e.target.closest("[data-fx]");
    if (fxBtn) {
      state.fixtureId = fxBtn.dataset.fx;
      persist();
      render();
      return;
    }
    if (e.target.closest("#btnSwapCompare")) {
      const prev = state.fixtureId;
      state.fixtureId = state.compareId;
      state.compareId = prev;
      persist();
      render();
      return;
    }
    if (e.target.closest("#btnSaveNote")) {
      const val = document.getElementById("noteInput")?.value.trim();
      if (val) {
        state.analystNotes.unshift(val);
        persist();
        render();
      }
      return;
    }
    const sqBtn = e.target.closest("[data-sq]");
    if (sqBtn) {
      state.selectedSquad = sqBtn.dataset.sq;
      persist();
      render();
      return;
    }
    if (e.target.closest("#btnToggleCard")) {
      state.scorecardExpanded = !state.scorecardExpanded;
      persist();
      render();
      return;
    }
    const mfBtn = e.target.closest("[data-mfilter]");
    if (mfBtn) {
      state.matchFilter = mfBtn.dataset.mfilter;
      render();
      return;
    }
    const iplBtn = e.target.closest("[data-ipltab]");
    if (iplBtn) {
      state.iplSubtab = iplBtn.dataset.ipltab;
      persist();
      render();
      return;
    }
    const prBtn = e.target.closest("[data-prole]");
    if (prBtn) {
      state.playerRole = prBtn.dataset.prole;
      render();
      return;
    }
    const ptBtn = e.target.closest("[data-pteam]");
    if (ptBtn) {
      state.playerTeam = ptBtn.dataset.pteam;
      render();
      return;
    }
    const pcBtn = e.target.closest("[data-pchip]");
    if (pcBtn) {
      state.selectedPlayer = pcBtn.dataset.pchip;
      render();
      return;
    }
    const iccBtn = e.target.closest("[data-iccfmt]");
    if (iccBtn) {
      state.iccFmt = iccBtn.dataset.iccfmt;
      render();
      return;
    }
    if (e.target.closest("#btnSwapH2H")) {
      state.h2hSwapped = !state.h2hSwapped;
      render();
    }
  });

  document.getElementById("mainView")?.addEventListener("change", (e) => {
    if (e.target.id === "selChartMode") {
      state.chartMode = e.target.value;
      persist();
      render();
    } else if (e.target.id === "selH2H") {
      state.h2hKey = e.target.value;
      render();
    }
  });
}

function updateClock() {
  const el = document.getElementById("headerMeta");
  if (el) {
    el.textContent = new Date().toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  wire();
  updateClock();
  setInterval(updateClock, 30000);
  render();
  await fetchLiveOverride();
  render();
});
