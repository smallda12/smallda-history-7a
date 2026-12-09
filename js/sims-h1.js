// 第 1 課〈史前文化與原住民族〉互動模擬器與會考向量配圖
export function mountH1Sim(container, type) {
  if (type === "h1-dig") renderDigSim(container);
  else if (type === "h1-names") renderNamesSim(container);
}

export function getH1ExamSvg(type) {
  if (type !== "examH1_stones") return "";
  // 依真題附圖的文字說明自行重繪的示意圖（石器外形為示意）
  const cell = (x, y, tag, line1, line2, shapes) => `
    <g transform="translate(${x},${y})">
      <rect width="280" height="170" fill="#fff" stroke="#334155" stroke-width="1.5" />
      <circle cx="28" cy="30" r="18" fill="#e2e8f0" />
      <text x="28" y="37" text-anchor="middle" font-size="20" font-weight="900" fill="#0f172a">${tag}</text>
      <text x="54" y="28" font-size="15" font-weight="700" fill="#0f172a">${line1}</text>
      <text x="54" y="49" font-size="15" font-weight="700" fill="#0f172a">${line2}</text>
      <g fill="#a8a29e" stroke="#57534e" stroke-width="2">${shapes}</g>
    </g>`;
  return `
    <svg viewBox="0 0 560 340" style="max-width:560px;width:100%;" aria-label="四種石器：甲石支腳、乙凹石、丙砥石、丁網墜">
      ${cell(0, 0, "甲", "石支腳：架高陶罐以", "便生火煮食", '<path d="M62 78 L106 80 L118 148 L52 146 Z" /><path d="M160 150 L172 90 L196 72 L224 148 Z" />')}
      ${cell(280, 0, "乙", "凹石：具有多種錘打", "功能的器具", '<circle cx="86" cy="112" r="40" /><ellipse cx="196" cy="112" rx="36" ry="45" /><circle cx="86" cy="112" r="8" fill="#78716c" /><circle cx="196" cy="112" r="9" fill="#78716c" />')}
      ${cell(0, 170, "丙", "砥石：用來磨利當地", "生產的鐵器", '<path d="M52 82 L118 78 L112 146 L50 142 Z" /><path d="M158 100 L190 76 L226 84 L216 150 L150 144 Z" />')}
      ${cell(280, 170, "丁", "網墜：綁在漁網上加", "強固定效果", '<path d="M58 80 L112 80 L108 148 L62 148 Z" /><ellipse cx="196" cy="114" rx="38" ry="42" />')}
    </svg>`;
}

const ERAS = [
  { name: "舊石器時代", time: "約 5 萬～5 千年前" },
  { name: "新石器時代", time: "約 7 千～2 千年前" },
  { name: "金屬器時代", time: "約 2 千～4 百年前" },
];

function renderDigSim(el) {
  const finds = [
    { btn: "線索 1", icon: "🔥", find: "敲打成的粗糙石器、用火痕跡（沒有陶器）", culture: "長濱文化", place: "臺東縣長濱鄉八仙洞", era: 0, why: "打製石器、已知用火、靠採集漁獵，是舊石器時代晚期的特徵。", color: "#a16207" },
    { btn: "線索 2", icon: "🏺", find: "粗繩紋陶器的碎片、磨製石器", culture: "大坌坑文化", place: "新北市八里區", era: 1, why: "磨製石器和陶器代表進入新石器時代；粗繩紋是大坌坑文化的特色，屬早期。", color: "#047857" },
    { btn: "線索 3", icon: "🐚", find: "大量貝殼堆積成的貝塚", culture: "圓山文化", place: "臺北盆地", era: 1, why: "貝塚顯示當時常撈取貝類為食，是新石器時代晚期的圓山文化。", color: "#047857" },
    { btn: "線索 4", icon: "💚", find: "石板棺、陪葬的玉器", culture: "卑南文化", place: "臺東縣", era: 1, why: "石板棺與玉器展現工藝水準，屬新石器時代晚期；有玉器不代表是金屬器時代。", color: "#047857" },
    { btn: "線索 5", icon: "⚒️", find: "鐵渣、煉鐵作坊、玻璃手環與銅錢", culture: "十三行文化", place: "新北市八里區", era: 2, why: "煉鐵遺跡說明可能已使用鐵器；外來器物顯示和其他地區有貿易往來。", color: "#9a3412" },
  ];
  let idx = 0;
  let shown = false;

  function update() {
    const f = finds[idx];
    el.innerHTML = `
      <div class="diagram-panel">
        <div class="diagram-head">
          <div class="diagram-title">🏺 小小考古學家｜看出土物，猜是哪一個文化</div>
          <div class="diagram-controls">
            ${finds.map((x, i) => `<button class="sim-btn ${i === idx ? "active" : ""}" data-i="${i}">${x.btn}</button>`).join("")}
          </div>
        </div>
        <div class="diagram-body">
          <div class="svg-stage">
            <svg viewBox="0 0 360 240" aria-label="史前時代時間軸">
              <rect width="360" height="240" rx="14" fill="#fff7ed" />
              <text x="180" y="82" text-anchor="middle" font-size="58">${f.icon}</text>
              <text x="180" y="122" text-anchor="middle" font-size="17" font-weight="900" fill="${f.color}">${shown ? f.culture : "？？文化"}</text>
              ${ERAS.map((e, i) => {
                const on = shown && i === f.era;
                return `<rect x="${12 + i * 113}" y="146" width="106" height="66" rx="10" fill="${on ? f.color : "#fff"}" stroke="#9a3412" stroke-width="1.5" />
                  <text x="${65 + i * 113}" y="174" text-anchor="middle" font-size="14" font-weight="900" fill="${on ? "#fff" : "#0f172a"}">${e.name}</text>
                  <text x="${65 + i * 113}" y="197" text-anchor="middle" font-size="9.5" fill="${on ? "#fff" : "#475569"}">${e.time}</text>`;
              }).join("")}
              <text x="180" y="232" text-anchor="middle" font-size="11" fill="#64748b">早 ─────────────▶ 晚</text>
            </svg>
          </div>
          <div class="info-readout">
            <h4>出土線索：${f.find}</h4>
            ${
              shown
                ? `<p><strong>答案</strong>：<span style="color:${f.color};font-weight:900;">${f.culture}</span>（${f.place}）｜${ERAS[f.era].name}</p>
                   <p style="margin-bottom:0;"><strong>判讀理由</strong>：${f.why}</p>`
                : `<p>先想一想：它屬於哪個時代？哪一個文化？想好再按下面的按鈕。</p>
                   <button class="btn-primary" data-show>🔎 揭曉答案</button>`
            }
          </div>
        </div>
      </div>
    `;
    el.querySelectorAll("[data-i]").forEach((b) =>
      b.addEventListener("click", () => { idx = Number(b.dataset.i); shown = false; update(); })
    );
    const s = el.querySelector("[data-show]");
    if (s) s.addEventListener("click", () => { shown = true; update(); });
  }
  update();
}

function renderNamesSim(el) {
  const periods = [
    { btn: "清帝國", title: "清帝國時期", boxes: ["熟番", "生番"], how: "依是否納稅、服勞役來區分。", note: "這兩個詞是當時的官方用語，帶有歧視，今天不能用來稱呼任何人。", color: "#78716c" },
    { btn: "日治", title: "日治時期", boxes: ["平埔族", "高砂族"], how: "官方把原住民分為平埔族與高砂族。", note: "平埔族大多居住在平地；高砂族大多居住在山區、東部與蘭嶼。", color: "#1d4ed8" },
    { btn: "中華民國（早期）", title: "中華民國時期（早期）", boxes: ["山地同胞", "平埔族"], how: "高砂族改稱山地同胞。", note: "部分平埔族因漢化較深，沒有被政府視為原住民。", color: "#a16207" },
    { btn: "民國八十年代起", title: "民國八十年代起", boxes: ["原住民族"], how: "政府統稱為原住民族。", note: "名稱的改變，反映社會對族群身分的重視。談到某一族時，用族人認同的族名。", color: "#047857" },
  ];
  let idx = 0;

  function update() {
    const p = periods[idx];
    const w = p.boxes.length === 1 ? 300 : 144;
    el.innerHTML = `
      <div class="diagram-panel">
        <div class="diagram-head">
          <div class="diagram-title">🪪 時光切換器｜原住民族的名稱怎麼改變？</div>
          <div class="diagram-controls">
            ${periods.map((x, i) => `<button class="sim-btn ${i === idx ? "active" : ""}" data-p="${i}">${x.btn}</button>`).join("")}
          </div>
        </div>
        <div class="diagram-body">
          <div class="svg-stage">
            <svg viewBox="0 0 360 220" aria-label="${p.title}的名稱分類">
              <rect width="360" height="220" rx="14" fill="#fff7ed" />
              <text x="180" y="42" text-anchor="middle" font-size="17" font-weight="900" fill="#0f172a">${p.title}</text>
              ${p.boxes.map((b, i) => `
                <rect x="${30 + i * 156}" y="70" width="${w}" height="80" rx="14" fill="${p.color}" />
                <text x="${30 + i * 156 + w / 2}" y="119" text-anchor="middle" font-size="24" font-weight="900" fill="#fff">${b}</text>`).join("")}
              ${periods.map((_, i) => `<circle cx="${105 + i * 50}" cy="188" r="${i === idx ? 10 : 6}" fill="${i <= idx ? p.color : "#cbd5e1"}" />`).join("")}
            </svg>
          </div>
          <div class="info-readout">
            <h4>${p.title}</h4>
            <p><strong>怎麼稱呼</strong>：${p.how}</p>
            <p style="margin-bottom:0;"><strong>想一想</strong>：${p.note}</p>
          </div>
        </div>
      </div>
    `;
    el.querySelectorAll("[data-p]").forEach((b) =>
      b.addEventListener("click", () => { idx = Number(b.dataset.p); update(); })
    );
  }
  update();
}
