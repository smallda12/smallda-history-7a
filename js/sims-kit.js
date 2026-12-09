// 序章與第 2～6 課的互動模擬器引擎：內容寫在各單元資料的 simDefs，這裡只管畫面
// 四種類型：guess（看線索猜類別）、steps（分頁圖解）、map（臺灣地圖標點）、year（紀年換算）
const REGISTRY = {};

export function registerSims(defs) {
  Object.assign(REGISTRY, defs || {});
}

export function mountKitSim(el, type) {
  const def = REGISTRY[type];
  if (!def) return false;
  const render = { guess: renderGuess, steps: renderSteps, map: renderMap, year: renderYear }[def.kind];
  render(el, def);
  return true;
}

/* ---------- 臺灣輪廓（依經緯度簡化繪製，僅供示意） ---------- */
const COAST = [
  [121.54, 25.29], [121.75, 25.16], [122.0, 25.01], [121.87, 24.85], [121.86, 24.6], [121.77, 24.31], [121.64, 23.98],
  [121.53, 23.5], [121.4, 23.1], [121.18, 22.76], [120.93, 22.36], [120.87, 21.92], [120.72, 21.94], [120.66, 22.24],
  [120.45, 22.46], [120.27, 22.6], [120.15, 23.0], [120.06, 23.3], [120.12, 23.6], [120.25, 23.87], [120.42, 24.1],
  [120.57, 24.36], [120.74, 24.62], [120.93, 24.84], [121.04, 25.04], [121.3, 25.13], [121.43, 25.19],
];

export function project(lon, lat) {
  return [Math.round((lon - 119.1) * 75 + 28), Math.round((25.45 - lat) * 82 + 8)];
}

export function taiwanShapes(fill = "#fde68a", stroke = "#92400e") {
  const path = "M" + COAST.map(([a, b]) => project(a, b).join(" ")).join(" L") + " Z";
  const isles = [[119.58, 23.57, 6], [119.62, 23.66, 4], [119.52, 23.45, 3]]
    .map(([a, b, r]) => {
      const [x, y] = project(a, b);
      return `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" />`;
    })
    .join("");
  return `<path d="${path}" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round" />${isles}`;
}

/* ---------- 共用外框 ---------- */
function frame(el, title, buttons, active, stage, readout, onPick) {
  el.innerHTML = `
    <div class="diagram-panel">
      <div class="diagram-head">
        <div class="diagram-title">${title}</div>
        <div class="diagram-controls">
          ${buttons.map((b, i) => `<button class="sim-btn ${i === active ? "active" : ""}" data-i="${i}">${b}</button>`).join("")}
        </div>
      </div>
      <div class="diagram-body">
        <div class="svg-stage">${stage}</div>
        <div class="info-readout">${readout}</div>
      </div>
    </div>`;
  el.querySelectorAll("[data-i]").forEach((b) => b.addEventListener("click", () => onPick(Number(b.dataset.i))));
}

const lines = (rows) => rows.map(([k, v]) => `<p><strong>${k}</strong>：${v}</p>`).join("");

/* ---------- guess ---------- */
function renderGuess(el, def) {
  let idx = 0;
  let shown = false;
  function update() {
    const it = def.items[idx];
    const n = def.groups.length;
    const w = Math.floor((336 - (n - 1) * 8) / n);
    const stage = `
      <svg viewBox="0 0 360 220" aria-label="分類判讀">
        <rect width="360" height="220" rx="14" fill="#fff7ed" />
        <text x="180" y="82" text-anchor="middle" font-size="60">${it.icon}</text>
        <text x="180" y="124" text-anchor="middle" font-size="18" font-weight="900" fill="#9a3412">${shown ? it.answer : "？？？"}</text>
        ${def.groups
          .map((g, i) => {
            const on = shown && i === it.group;
            const x = 12 + i * (w + 8);
            return `<rect x="${x}" y="146" width="${w}" height="54" rx="10" fill="${on ? "#9a3412" : "#fff"}" stroke="#9a3412" stroke-width="1.5" />
              <text x="${x + w / 2}" y="179" text-anchor="middle" font-size="15" font-weight="900" fill="${on ? "#fff" : "#0f172a"}">${g}</text>`;
          })
          .join("")}
      </svg>`;
    const readout = `
      <h4>${it.clue}</h4>
      ${
        shown
          ? `<p><strong>答案</strong>：${it.answer}</p><p style="margin-bottom:0;"><strong>判讀理由</strong>：${it.why}</p>`
          : `<p>${def.prompt}想好再按下面的按鈕。</p><button class="btn-primary" data-show>🔎 揭曉答案</button>`
      }`;
    frame(el, def.title, def.items.map((x) => x.btn), idx, stage, readout, (i) => { idx = i; shown = false; update(); });
    const s = el.querySelector("[data-show]");
    if (s) s.addEventListener("click", () => { shown = true; update(); });
  }
  update();
}

/* ---------- steps ---------- */
function renderSteps(el, def) {
  let idx = 0;
  function update() {
    const t = def.tabs[idx];
    const h = 34;
    const gap = t.flow ? 16 : 9;
    const total = t.boxes.length * h + (t.boxes.length - 1) * gap;
    const top = 48 + Math.max(0, (184 - total) / 2);
    const stage = `
      <svg viewBox="0 0 360 240" aria-label="${t.heading}">
        <rect width="360" height="240" rx="14" fill="#fff7ed" />
        <text x="180" y="31" text-anchor="middle" font-size="17" font-weight="900" fill="#0f172a">${t.heading}</text>
        ${t.boxes
          .map((b, i) => {
            const y = top + i * (h + gap);
            return `<rect x="34" y="${y}" width="292" height="${h}" rx="10" fill="${t.color}" />
              <text x="180" y="${y + 23}" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">${b}</text>
              ${t.flow && i < t.boxes.length - 1 ? `<text x="180" y="${y + h + 13}" text-anchor="middle" font-size="13" fill="${t.color}">▼</text>` : ""}`;
          })
          .join("")}
      </svg>`;
    frame(el, def.title, def.tabs.map((x) => x.btn), idx, stage, `<h4>${t.heading}</h4>${lines(t.lines)}`, (i) => { idx = i; update(); });
  }
  update();
}

/* ---------- map ---------- */
function renderMap(el, def) {
  let idx = 0;
  function update() {
    const it = def.items[idx];
    const stage = `
      <svg viewBox="0 0 280 300" aria-label="臺灣示意地圖：${it.heading}">
        <rect width="280" height="300" rx="14" fill="#e0f2fe" />
        ${taiwanShapes()}
        ${it.pins
          .map(([lon, lat], i) => {
            const [x, y] = project(lon, lat);
            return `<circle cx="${x}" cy="${y}" r="10" fill="${it.color}" stroke="#fff" stroke-width="2" />
              <text x="${x}" y="${y + 4}" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">${i + 1}</text>`;
          })
          .join("")}
        <text x="12" y="290" font-size="10" fill="#475569">示意圖，位置為約略標示</text>
      </svg>`;
    const readout = `
      <h4>${it.heading}</h4>
      <p>${it.pins.map((p, i) => `<span class="section-pill" style="margin:0 6px 6px 0;">${i + 1}　${p[2]}</span>`).join("")}</p>
      ${lines(it.lines)}`;
    frame(el, def.title, def.items.map((x) => x.btn), idx, stage, readout, (i) => { idx = i; update(); });
  }
  update();
}

/* ---------- year ---------- */
const STEMS = "甲乙丙丁戊己庚辛壬癸";
const BRANCHES = "子丑寅卯辰巳午未申酉戌亥";
const CN = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二", "十三", "十四", "十五", "十六", "十七", "十八", "十九", "二十", "二十一"];
const PRESETS = [1624, 1683, 1885, 1895, 1912, 2026];

function renderYear(el, def) {
  let year = 1624;
  el.innerHTML = `
    <div class="diagram-panel">
      <div class="diagram-head">
        <div class="diagram-title">${def.title}</div>
        <div class="diagram-controls">${PRESETS.map((y) => `<button class="sim-btn" data-y="${y}">${y}</button>`).join("")}</div>
      </div>
      <div class="diagram-body">
        <div class="svg-stage" data-stage></div>
        <div class="info-readout">
          <h4>拖拉滑桿改變年份</h4>
          <input type="range" min="1501" max="2100" value="${year}" data-range style="width:100%;" aria-label="西元年份" />
          <div data-out></div>
        </div>
      </div>
    </div>`;
  const range = el.querySelector("[data-range]");
  function update() {
    const c = Math.ceil(year / 100);
    const decade = Math.floor(year / 10) * 10;
    const roc = year >= 1912 ? `民國 ${year - 1911} 年` : `民國前 ${1912 - year} 年`;
    const gz = STEMS[(year - 4) % 10] + BRANCHES[(year - 4) % 12];
    el.querySelector("[data-stage]").innerHTML = `
      <svg viewBox="0 0 360 200" aria-label="西元 ${year} 年">
        <rect width="360" height="200" rx="14" fill="#fff7ed" />
        <text x="180" y="66" text-anchor="middle" font-size="40" font-weight="900" fill="#9a3412">西元 ${year} 年</text>
        <text x="180" y="100" text-anchor="middle" font-size="19" font-weight="900" fill="#0f172a">${CN[c]}世紀・${decade} 年代</text>
        <rect x="20" y="130" width="320" height="16" rx="8" fill="#fed7aa" />
        <rect x="20" y="130" width="${Math.max(8, (((year - 1) % 100) + 1) * 3.2)}" height="16" rx="8" fill="#9a3412" />
        <text x="20" y="170" font-size="12" fill="#475569">${(c - 1) * 100 + 1}</text>
        <text x="340" y="170" text-anchor="end" font-size="12" fill="#475569">${c * 100}</text>
        <text x="180" y="188" text-anchor="middle" font-size="12" fill="#475569">在這個世紀裡的位置</text>
      </svg>`;
    el.querySelector("[data-out]").innerHTML = lines([["民國紀年", roc], ["干支紀年", `${gz}年`], ["小提醒", "干支每 60 年重複一次；傳統上以農曆年交接。"]]);
    el.querySelectorAll("[data-y]").forEach((b) => b.classList.toggle("active", Number(b.dataset.y) === year));
  }
  range.addEventListener("input", () => { year = Number(range.value); update(); });
  el.querySelectorAll("[data-y]").forEach((b) =>
    b.addEventListener("click", () => { year = Number(b.dataset.y); range.value = year; update(); })
  );
  update();
}
