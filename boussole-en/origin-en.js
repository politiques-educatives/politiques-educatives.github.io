// Social origin, course choice, success and AI exposure (30/11/2026). Draws into any of these containers if present:
//   choice:  #o-choice-a (bubble scatter, licence families), #o-choice-b (ranked bars), #o-choice-c (by type of course)
//   success: #o-succ-a (funnel by origin, discipline chips), #o-succ-b (dumbbells, small multiples), #o-succ-c (gap vs exposure)
// Data: window.BOUSSOLE_EN_INSIGHTS (origin, origin_all, by_grade, by_bactype, families, all_pool, masters if present).
(function () {
  const I = window.BOUSSOLE_EN_INSIGHTS; if (!I || !I.origin) return;
  const NS = "http://www.w3.org/2000/svg";
  const C = { hi: "#C2423A", lo: "#2F5DB8", adv: "#2F5DB8", dis: "#C26A12", mid: "#B9B7B0", ink: "#1B1D22", ink2: "#444850", mut: "#74767C", grid: "rgba(27,29,34,.10)", surf: "#fff" };
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const p0 = (v) => v == null ? "n/a" : Math.round(v) + "%";
  const num = (n) => Math.round(n).toLocaleString("en-GB");
  function el(t, a, p) { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function svg(w, h, l) { return el("svg", { viewBox: `0 0 ${w} ${h}`, width: "100%", role: "img", "aria-label": l, class: "ch" }); }
  function txt(p, x, y, s, a = {}) { const t = el("text", Object.assign({ x, y, fill: C.mut, "font-size": 12 }, a), p); t.textContent = s; return t; }
  const halo = { stroke: "#fff", "stroke-width": 3.5, "paint-order": "stroke", "stroke-linejoin": "round" };
  let tip = document.querySelector(".tip"); if (!tip) { tip = document.createElement("div"); tip.className = "tip"; tip.hidden = true; document.body.appendChild(tip); }
  function show(e, h) { tip.innerHTML = h; tip.hidden = false; const r = tip.getBoundingClientRect(); let x = e.clientX + 14, y = e.clientY + 14; if (x + r.width > innerWidth - 8) x = e.clientX - r.width - 14; if (y + r.height > innerHeight - 8) y = e.clientY - r.height - 14; tip.style.left = x + "px"; tip.style.top = y + "px"; }
  function hover(n, f) { n.setAttribute("tabindex", "0"); n.addEventListener("mousemove", (e) => show(e, f())); n.addEventListener("mouseleave", () => tip.hidden = true); n.addEventListener("focus", () => { const b = n.getBoundingClientRect(); show({ clientX: b.right, clientY: b.top }, f()); }); n.addEventListener("blur", () => tip.hidden = true); }
  function table(box, head, rows) { const d = document.createElement("div"); d.innerHTML = `<details class="tv"><summary>Show the numbers as a table</summary><div class="tvw"><table><thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></details>`; box.appendChild(d); }

  const F = I.families, AVG = I.all_pool;
  const LIC = ["maths", "info", "physique", "bio", "eco", "droit", "socio_psy", "lettres", "langues", "journalisme", "arts", "staps"];
  const lic = F.filter((f) => LIC.includes(f.k) && f.pool);
  const short = (n) => n.replace(/ \(university\)$/, "").replace(/ \(.*\)$/, "");
  const fTip = (f) => `<b>${esc(f.name)}</b><div class="mut">${num(f.pool[0])} new bac holders admitted, Parcoursup 2021-2025</div><div>Grant holders: <b>${f.pool[1]}%</b> <span class="mut">(all courses ${AVG[1]}%)</span></div><div>Vocational or technological bac: ${f.pool[2]}%</div><div>Top bac grade: ${f.pool[3]}%</div><div>AI exposure of target jobs: centile <b>${f.expo}</b></div><div>Permanent hires of 21-29 in those jobs: ${f.cdi > 0 ? "+" : "−"}${Math.abs(f.cdi).toFixed(0)}%</div>${f.succ ? `<div>Move up to year 2: ${f.succ.l2}% · degree: ${f.succ.dip}% <span class="mut">(older cohorts)</span></div>` : ""}`;

  // ---------- Choice A: bubble scatter, licence families + short courses toggle ----------
  function choiceA(box, withShort) {
    box.innerHTML = "";
    const ctl = document.createElement("div"); ctl.className = "ctl"; ctl.innerHTML = `<label><input type="checkbox" ${withShort ? "checked" : ""}> Also show two-year courses (BTS / BUT) and prep classes</label>`; box.appendChild(ctl);
    ctl.querySelector("input").onchange = (e) => choiceA(box, e.target.checked);
    const lg = document.createElement("div"); lg.className = "legend"; lg.innerHTML = `<span><i style="background:${C.lo}"></i>University bachelor's (licence)</span>${withShort ? `<span><i style="background:${C.mid}"></i>BTS / BUT and prep classes</span>` : ""}<span>Circle size: students admitted</span>`; box.appendChild(lg);
    const rows = withShort ? F.filter((f) => f.pool && f.expo != null && f.pool[0] >= 5000 && (LIC.includes(f.k) || f.group === "BTS / BUT" || f.group === "Prep class")) : lic;
    const W = 760, H = 380, m = { l: 52, r: 20, t: 12, b: 44 }, s = svg(W, H, "Share of grant holders against AI exposure, by course"); box.appendChild(s);
    const ymax = withShort ? 45 : 35, ymin = withShort ? 0 : 15, xmin = 20;
    const X = (v) => m.l + (v - xmin) / (100 - xmin) * (W - m.l - m.r), Y = (v) => m.t + (ymax - v) / (ymax - ymin) * (H - m.t - m.b);
    for (let v = ymin; v <= ymax; v += 5) { el("line", { x1: m.l, x2: W - m.r, y1: Y(v), y2: Y(v), stroke: C.grid }, s); txt(s, m.l - 8, Y(v) + 4, v + "%", { "text-anchor": "end" }); }
    for (let v = 20; v <= 100; v += 20) txt(s, X(v), H - m.b + 18, v, { "text-anchor": "middle" });
    txt(s, (m.l + W - m.r) / 2, H - 6, "AI exposure of the jobs the course leads to (centile: 100 = most exposed)", { "text-anchor": "middle", fill: C.ink2 });
    el("line", { x1: m.l, x2: W - m.r, y1: Y(AVG[1]), y2: Y(AVG[1]), stroke: C.ink, "stroke-dasharray": "4 4", opacity: .55 }, s);
    txt(s, W - m.r - 4, Y(AVG[1]) + 15, `All courses: ${AVG[1]}%`, Object.assign({ fill: C.ink2, "font-size": 11, "text-anchor": "end" }, halo));
    const r = (n) => Math.max(4, Math.sqrt(n) / 15);
    rows.slice().sort((a, b) => b.pool[0] - a.pool[0]).forEach((f) => {
      const isL = LIC.includes(f.k), c = el("circle", { cx: X(f.expo), cy: Y(f.pool[1]), r: r(f.pool[0]), fill: isL ? C.lo : C.mid, "fill-opacity": isL ? .6 : .55, stroke: C.surf, "stroke-width": 1.5 }, s);
      hover(c, () => fTip(f));
    });
    const OFF = { eco: [0, -1, "middle"], info: [0, 1, "middle"], socio_psy: [1, -0.6, "start"], lettres: [1, -0.6, "start"] };
    rows.forEach((f) => { if (!(LIC.includes(f.k) || ["admin", "compta", "banque", "prepa_sci", "info_court", "vente"].includes(f.k))) return;
      const o = OFF[f.k], rr = r(f.pool[0]); const x = o ? X(f.expo) + o[0] * (rr + 3) : X(f.expo) + rr + 3, y = o ? Y(f.pool[1]) + o[1] * (rr + 8) + 4 : Y(f.pool[1]) + 4;
      txt(s, x, y, short(f.name), Object.assign({ fill: C.ink, "font-size": 11.5, "text-anchor": o ? o[2] : "start" }, halo)); });
    table(box, ["Course", "Exposure centile", "Grant holders", "Admitted 2021-25"], rows.slice().sort((a, b) => b.pool[1] - a.pool[1]).map((f) => [f.name, f.expo, f.pool[1] + "%", num(f.pool[0])]));
  }

  // ---------- Choice B: ranked bars of grant share, licence families, coloured by exposure ----------
  function choiceB(box) {
    const rows = lic.slice().sort((a, b) => b.pool[1] - a.pool[1]);
    box.innerHTML = `<div class="legend"><span><i style="background:${C.hi}"></i>Target jobs in the most exposed third (centile 67+)</span><span><i style="background:${C.mid}"></i>Less exposed</span><span>Right: exposure centile</span></div>` +
      rows.map((f) => `<div class="hbr wide" data-k="${f.k}"><span class="hbl">${esc(short(f.name))}</span><span class="hbt one"><i style="width:${f.pool[1] / 35 * 100}%;background:${f.expo >= 67 ? C.hi : C.mid}"></i><span class="avg" style="left:${AVG[1] / 35 * 100}%"></span></span><b>${f.pool[1]}%</b><span class="ex">${f.expo}</span></div>`).join("") +
      `<p class="src">Dashed mark: all courses, ${AVG[1]}%.</p>`;
    box.querySelectorAll("[data-k]").forEach((n) => { const f = F.find((x) => x.k === n.dataset.k); hover(n, () => fTip(f)); });
  }

  // ---------- Choice C: by type of course (admit-weighted) ----------
  function choiceC(box) {
    const G = {}; F.filter((f) => f.pool && f.expo != null).forEach((f) => { const g = LIC.includes(f.k) ? "University bachelor's" : f.group === "University" ? "Sciences Po and other university courses" : f.group; (G[g] = G[g] || []).push(f); });
    const rows = Object.entries(G).map(([g, fs]) => { const n = fs.reduce((a, f) => a + f.pool[0], 0); const w = (i) => fs.reduce((a, f) => a + f.pool[i] * f.pool[0], 0) / n; return { g, n, brs: w(1), tb: w(3), expo: fs.reduce((a, f) => a + f.expo * f.pool[0], 0) / n }; }).filter((r) => r.n > 20000).sort((a, b) => b.brs - a.brs);
    box.innerHTML = `<table class="pt"><thead><tr><th>Type of course</th><th>Grant holders</th><th>Top bac grade</th><th>AI exposure of target jobs</th><th>Admitted 2021-25</th></tr></thead><tbody>${rows.map((r) => `<tr><td>${esc(r.g)}</td><td><b>${r.brs.toFixed(1)}%</b></td><td>${r.tb.toFixed(1)}%</td><td>${Math.round(r.expo)}</td><td>${num(r.n)}</td></tr>`).join("")}<tr class="tot"><td>All courses</td><td>${AVG[1]}%</td><td>${AVG[3]}%</td><td></td><td>${num(AVG[0])}</td></tr></tbody></table><p class="src">Grant holders and grades: Parcoursup admissions 2021 to 2025.</p>` + (I.types ? `<h4>All students, by parent's occupation (2025-26)</h4><table class="pt"><thead><tr><th>Type of course</th><th>Managers, professionals</th><th>Clerical, service</th><th>Manual workers</th></tr></thead><tbody>${I.types.map((t) => `<tr${t.type.startsWith("All") ? ' class="tot"' : ""}><td>${esc(t.type)}</td><td>${t.managers}%</td><td>${t.clerks}%</td><td><b>${t.manual}%</b></td></tr>`).join("")}</tbody></table><p class="src">French students, all years of study. RERS 2026, fiche 7.15, table 1 (DEPP, SIES).</p>` : "");
  }

  // ---------- Success: stages by origin ----------
  const O = I.origin, MA = I.masters || null; // MA: {disc_en: {very_adv: x, disadv: y, all: z, label: ""}} if found
  const STAGES = [["l2", "Move up to year 2 in one year", "entered 2023"], ["lic34", "Licence in 3 or 4 years", "entered 2020"]];
  function stagesFor(o) { const st = STAGES.map(([k, l, c]) => [l, c, o.very_adv[k], o.disadv[k]]); if (MA && MA[o.disc]) st.push([MA.label || "Go on to a master's", MA.cohort || "", MA[o.disc].very_adv, MA[o.disc].disadv]); return st; }
  let dSel = -1, meas = "income";
  const MEAS = { income: { a: "nonbcs", d: "bcs", la: "Students without a grant", ld: "Grant holders (household income below the grant threshold)", ta: "without a grant", td: "grant holders" },
                 occ: { a: "very_adv", d: "disadv", la: "Parent in a very advantaged occupation (managers, professionals, teachers)", ld: "Parent in a disadvantaged occupation (manual workers, no job)", ta: "very advantaged", td: "disadvantaged" } };
  function succA(box) {
    const M = MEAS[meas];
    const all = meas === "income" ? { disc: "All disciplines", nonbcs: I.income_all.nonbcs, bcs: I.income_all.bcs } : { disc: "All disciplines", very_adv: I.origin_all.very_adv, disadv: I.origin_all.disadv };
    const o = dSel < 0 ? all : O[dSel];
    box.innerHTML = `<div class="ctl">Measure of background: <button type="button" class="chip" data-m="income" aria-pressed="${meas === "income"}">Household income (grant status)</button><button type="button" class="chip" data-m="occ" aria-pressed="${meas === "occ"}">Parent's occupation</button></div>
      <div class="chips">${[["All disciplines", -1]].concat(O.map((x, i) => [x.disc, i])).map(([n, i]) => `<button type="button" class="chip" aria-pressed="${i === dSel}" data-i="${i}">${esc(n)}</button>`).join("")}</div>
      <div class="legend"><span><i style="background:${C.adv}"></i>${M.la}</span><span><i style="background:${C.dis}"></i>${M.ld}</span></div>`;
    box.querySelectorAll("[data-i]").forEach((b) => b.onclick = () => { dSel = +b.dataset.i; succA(box); });
    box.querySelectorAll("[data-m]").forEach((b) => b.onclick = () => { meas = b.dataset.m; succA(box); });
    const st = STAGES.map(([k, l, c]) => [l, c, o[M.a][k], o[M.d][k]]);
    const W = 760, H = 300, m = { l: 40, r: 10, t: 24, b: 54 }, s = svg(W, H, "Out of 100 students starting a licence, by background"); box.appendChild(s);
    const gw = (W - m.l - m.r) / st.length, bw = Math.min(70, gw / 3.2), Y = (v) => m.t + (100 - v) / 100 * (H - m.t - m.b);
    for (let v = 0; v <= 100; v += 25) { el("line", { x1: m.l, x2: W - m.r, y1: Y(v), y2: Y(v), stroke: C.grid }, s); txt(s, m.l - 6, Y(v) + 4, v, { "text-anchor": "end" }); }
    st.forEach(([lab, coh, a, d], i) => {
      const cx = m.l + gw * i + gw / 2;
      [[a, C.adv, -1, M.ta], [d, C.dis, 1, M.td]].forEach(([v, c, sgn, who]) => {
        const x = cx + sgn * (bw / 2 + 3) - bw / 2; const b = el("rect", { x, y: Y(v), width: bw, height: Y(0) - Y(v), fill: c, rx: 3 }, s);
        txt(s, x + bw / 2, Y(v) - 6, Math.round(v), { "text-anchor": "middle", fill: C.ink, "font-weight": 700, "font-size": 13 });
        hover(b, () => `<b>${esc(lab)}</b><div class="mut">${esc(o.disc)} · ${esc(coh)}</div><div>${who}: <b>${v}</b> out of 100</div>`);
      });
      txt(s, cx, H - m.b + 20, lab, { "text-anchor": "middle", fill: C.ink, "font-size": 12.5 }); txt(s, cx, H - m.b + 36, coh, { "text-anchor": "middle", "font-size": 11 });
      txt(s, cx, H - m.b + 50, `gap: ${Math.round(a - d)} points`, { "text-anchor": "middle", "font-size": 11, fill: C.ink2 });
    });
    table(box, ["Stage", "Cohort", M.ta, M.td], st.map(([l, c, a, d]) => [l, c, a, d]));
  }
  // ---------- Income pipeline: grant holders among first-year students vs master's graduates ----------
  function incomePipe(box) {
    const rows = O.filter((o) => o.bcs_share_master_grads != null).concat([{ disc: "All disciplines", bcs_share_l1: I.income_all.share_l1, bcs_share_master_grads: I.income_all.share_master_grads, all: 1 }]);
    const W = 760, rowH = 34, m = { l: 230, r: 60, t: 28, b: 30 }, H = m.t + m.b + rows.length * rowH, s = svg(W, H, "Grant holders among first-year licence students and among master's graduates"); 
    box.innerHTML = `<div class="legend"><span><i style="background:#8E9097"></i>Share of grant holders among first-year licence students (entered 2023)</span><span><i style="background:${C.dis}"></i>Share among master's graduates (2020)</span></div>`; box.appendChild(s);
    const X = (v) => m.l + (v - 15) / 45 * (W - m.l - m.r);
    for (let v = 20; v <= 60; v += 10) { el("line", { x1: X(v), x2: X(v), y1: m.t - 6, y2: H - m.b, stroke: C.grid }, s); txt(s, X(v), H - 10, v + "%", { "text-anchor": "middle" }); }
    rows.forEach((o, i) => {
      const y = m.t + i * rowH + rowH / 2, a = o.bcs_share_l1, b = o.bcs_share_master_grads;
      txt(s, m.l - 10, y + 4, o.disc, { "text-anchor": "end", fill: C.ink, "font-size": 12.5, "font-weight": o.all ? 700 : 400 });
      el("line", { x1: X(b), x2: X(a), y1: y, y2: y, stroke: "rgba(27,29,34,.3)", "stroke-width": 2 }, s);
      el("circle", { cx: X(a), cy: y, r: 6.5, fill: "#8E9097", stroke: C.surf, "stroke-width": 1.5 }, s); el("circle", { cx: X(b), cy: y, r: 6.5, fill: C.dis, stroke: C.surf, "stroke-width": 1.5 }, s);
      txt(s, X(a) + 10, y + 4, a.toFixed(0) + "%", { fill: C.ink, "font-size": 11.5 }); txt(s, X(b) - 10, y + 4, b.toFixed(0) + "%", { fill: C.ink, "font-size": 11.5, "text-anchor": "end" });
      const hit = el("rect", { x: 0, y: y - rowH / 2, width: W, height: rowH, fill: "transparent" }, s);
      hover(hit, () => `<b>${esc(o.disc)}</b><div>Grant holders among first-year students: <b>${a}%</b></div><div>Among master's graduates: <b>${b}%</b></div>`);
    });
    table(box, ["Discipline", "First-year licence students (2023)", "Master's graduates (2020)"], rows.map((o) => [o.disc, o.bcs_share_l1 + "%", o.bcs_share_master_grads + "%"]));
  }
  function monMaster(box) {
    const R = I.monmaster; if (!R) return;
    box.innerHTML = `<table class="pt"><thead><tr><th>Master's discipline</th><th>Places</th><th>Candidates</th><th>Candidates per place</th><th>Accepted an offer</th></tr></thead><tbody>${R.map((r) => `<tr><td>${esc(r.disc)}</td><td>${num(r.places)}</td><td>${num(r.candidates)}</td><td><b>${(r.candidates / r.places).toFixed(1)}</b></td><td>${num(r.accepted)}</td></tr>`).join("")}</tbody></table>`;
  }
  function succB(box) {
    box.innerHTML = `<div class="legend"><span><i style="background:${C.adv}"></i>Very advantaged</span><span><i style="background:${C.dis}"></i>Disadvantaged</span><span>Right: AI exposure of target jobs</span></div>`;
    const rows = O.slice().sort((a, b) => (b.very_adv.lic34 - b.disadv.lic34) - (a.very_adv.lic34 - a.disadv.lic34));
    const ns = stagesFor(rows[0]).length, W = 760, rowH = 34, m = { l: 210, r: 70, t: 30, b: 26 }, colW = (W - m.l - m.r) / ns, H = m.t + m.b + rows.length * rowH;
    const s = svg(W, H, "Success by social origin and discipline"); box.appendChild(s);
    stagesFor(rows[0]).forEach(([lab], j) => { const x0 = m.l + j * colW; txt(s, x0 + colW / 2, 14, lab, { "text-anchor": "middle", fill: C.ink2, "font-size": 11.5 }); [0, 50, 100].forEach((v) => { el("line", { x1: x0 + 22 + v / 100 * (colW - 44), x2: x0 + 22 + v / 100 * (colW - 44), y1: m.t - 4, y2: H - m.b, stroke: C.grid }, s); txt(s, x0 + 22 + v / 100 * (colW - 44), H - 8, v + "%", { "text-anchor": "middle", "font-size": 10 }); }); });
    rows.forEach((o, i) => {
      const y = m.t + i * rowH + rowH / 2; txt(s, m.l - 10, y + 4, o.disc, { "text-anchor": "end", fill: C.ink, "font-size": 12.5 });
      txt(s, W - m.r + 10, y + 4, o.expo + "/100", { fill: o.expo >= 67 ? C.hi : C.ink2, "font-size": 12 });
      stagesFor(o).forEach(([lab, coh, a, d], j) => {
        const x0 = m.l + j * colW, X = (v) => x0 + 22 + v / 100 * (colW - 44);
        el("line", { x1: X(d), x2: X(a), y1: y, y2: y, stroke: "rgba(27,29,34,.3)", "stroke-width": 2 }, s);
        el("circle", { cx: X(d), cy: y, r: 6, fill: C.dis, stroke: C.surf, "stroke-width": 1.5 }, s); el("circle", { cx: X(a), cy: y, r: 6, fill: C.adv, stroke: C.surf, "stroke-width": 1.5 }, s);
        const hit = el("rect", { x: x0, y: y - rowH / 2, width: colW, height: rowH, fill: "transparent" }, s);
        hover(hit, () => `<b>${esc(o.disc)}</b><div class="mut">${esc(lab)} · ${esc(coh)}</div><div>Very advantaged: <b>${a}%</b></div><div>Disadvantaged: <b>${d}%</b></div><div>Gap: ${Math.round(a - d)} points</div>`);
      });
    });
  }
  function succC(box) {
    const W = 760, H = 320, m = { l: 52, r: 24, t: 14, b: 44 }, s = svg(W, H, "Gap in licence completion by social origin against AI exposure"); box.appendChild(s);
    const X = (v) => m.l + (v - 20) / 60 * (W - m.l - m.r), Y = (v) => m.t + (30 - v) / 30 * (H - m.t - m.b);
    for (let v = 0; v <= 30; v += 10) { el("line", { x1: m.l, x2: W - m.r, y1: Y(v), y2: Y(v), stroke: C.grid }, s); txt(s, m.l - 8, Y(v) + 4, v + " pts", { "text-anchor": "end" }); }
    for (let v = 20; v <= 80; v += 20) txt(s, X(v), H - m.b + 18, v, { "text-anchor": "middle" });
    txt(s, (m.l + W - m.r) / 2, H - 6, "AI exposure of the discipline's target jobs (centile)", { "text-anchor": "middle", fill: C.ink2 });
    O.forEach((o) => { [["l2", C.lo, "year 2"], ["lic34", C.dis, "licence"]].forEach(([k, c, l]) => { const g = o.very_adv[k] - o.disadv[k]; const n = el("circle", { cx: X(o.expo), cy: Y(g), r: 7, fill: c, stroke: C.surf, "stroke-width": 1.5 }, s); hover(n, () => `<b>${esc(o.disc)}</b><div>Gap in ${l}: <b>${g.toFixed(1)} points</b></div><div>Exposure centile ${o.expo}</div>`); });
      txt(s, X(o.expo) + 10, Y(o.very_adv.lic34 - o.disadv.lic34) + 4, o.disc, Object.assign({ fill: C.ink, "font-size": 11.5 }, halo)); });
    const lg = document.createElement("div"); lg.className = "legend"; lg.innerHTML = `<span><i style="background:${C.lo}"></i>Gap in moving up to year 2</span><span><i style="background:${C.dis}"></i>Gap in licence completion</span>`; box.insertBefore(lg, s);
  }

  // ---------- Bac type by family background (DEPP, session 2025) ----------
  function bacChart(box) {
    const B = I.bac_origin; if (!B) return;
    const rows = [["managers", "Managers and professionals"], ["clerks", "Clerical and service workers"], ["manual", "Manual workers"], ["no_job", "Parents without a job"]];
    const K = [["general", "General bac", "#2F5DB8"], ["techno", "Technological bac", "#8FA6D6"], ["pro", "Vocational bac", "#5E6168"]];
    box.innerHTML = `<div class="legend">${K.map(([, l, c]) => `<span><i style="background:${c}"></i>${l}</span>`).join("")}</div>` + rows.map(([k, l]) => `<div class="stk"><span class="hbl">${l}</span><span class="stb">${K.map(([kk, ll, c]) => `<i style="width:${B[k][kk]}%;background:${c}" data-tip="${esc(l + ": " + B[k][kk] + "% " + ll.toLowerCase())}"><em>${B[k][kk] >= 8 ? Math.round(B[k][kk]) + "%" : ""}</em></i>`).join("")}</span></div>`).join("");
    box.querySelectorAll("[data-tip]").forEach((n) => { n.addEventListener("mousemove", (e) => show(e, esc(n.dataset.tip))); n.addEventListener("mouseleave", () => tip.hidden = true); });
    table(box, ["Parent's occupation", "General", "Technological", "Vocational", "Pass rate"], rows.map(([k, l]) => [l, B[k].general + "%", B[k].techno + "%", B[k].pro + "%", B[k].pass_rate + "%"]));
  }
  // ---------- Who is still there: licence, master's, doctorate (RERS 2026, 2025-26) ----------
  function levelsChart(box) {
    const V = I.levels; if (!V) return;
    const W = 760, H = 260, m = { l: 48, r: 230, t: 18, b: 34 }, s = svg(W, H, "Share of students by parent's occupation at licence, master's and doctorate"); box.appendChild(s);
    const labs = ["Licence", "Master's", "Doctorate"], X = (i) => m.l + 40 + i * (W - m.l - m.r - 80) / 2, Y = (v) => m.t + (50 - v) / 50 * (H - m.t - m.b);
    for (let v = 0; v <= 50; v += 10) { el("line", { x1: m.l, x2: W - m.r + 20, y1: Y(v), y2: Y(v), stroke: C.grid }, s); txt(s, m.l - 8, Y(v) + 4, v + "%", { "text-anchor": "end" }); }
    labs.forEach((l, i) => txt(s, X(i), H - 10, l, { "text-anchor": "middle", fill: C.ink }));
    [["managers", C.adv, "Children of managers and professionals"], ["clerks_manual", C.dis, "Children of clerical, service and manual workers"]].forEach(([k, c, l]) => {
      el("path", { d: V[k].map((v, i) => (i ? "L" : "M") + X(i) + " " + Y(v)).join(""), fill: "none", stroke: c, "stroke-width": 2.4 }, s);
      V[k].forEach((v, i) => { const n = el("circle", { cx: X(i), cy: Y(v), r: 5.5, fill: c, stroke: C.surf, "stroke-width": 1.5 }, s); txt(s, X(i), Y(v) + (k === "managers" ? -10 : 20), v.toFixed(1) + "%", Object.assign({ "text-anchor": "middle", fill: C.ink, "font-weight": 700 }, halo)); hover(n, () => `<b>${esc(l)}</b><div>${labs[i]}: <b>${v}%</b> of French university students, 2025-26</div>`); });
      txt(s, X(2) + 14, Y(V[k][2]) + 4, l, { fill: C.ink, "font-size": 11.5 });
    });
    table(box, ["Parent's occupation", "Licence", "Master's", "Doctorate"], [["Managers and professionals"].concat(V.managers.map((v) => v + "%")), ["Clerical and service workers"].concat(V.clerks.map((v) => v + "%")), ["Manual workers"].concat(V.manual.map((v) => v + "%"))]);
  }

  // ---------- Step 5: AI exposure of the course chosen, by family income ----------
  function incomeExposure(box) {
    const P = I.ses && I.ses.postbac; if (!P) return;
    const rows = [["licence", "University bachelor's degrees"], ["short", "Two-year courses (BTS / BUT)"], ["all", "All post-bac courses"]];
    box.innerHTML = `<div class="legend"><span><i style="background:${C.dis}"></i>Grant holders (lower household income)</span><span><i style="background:${C.adv}"></i>Students without a grant</span></div>`;
    const W = 760, H = 270, m = { l: 40, r: 10, t: 24, b: 40 }, s = svg(W, H, "Share of new students in courses whose target jobs are in the most AI-exposed third, by grant status"); box.appendChild(s);
    const gw = (W - m.l - m.r) / rows.length, bw = 64, Y = (v) => m.t + (80 - v) / 80 * (H - m.t - m.b);
    for (let v = 0; v <= 80; v += 20) { el("line", { x1: m.l, x2: W - m.r, y1: Y(v), y2: Y(v), stroke: C.grid }, s); txt(s, m.l - 6, Y(v) + 4, v + "%", { "text-anchor": "end" }); }
    rows.forEach(([k, lab], i) => { const cx = m.l + gw * i + gw / 2;
      [[P[k].grant, C.dis, -1, "Grant holders"], [P[k].nongrant, C.adv, 1, "Without a grant"]].forEach(([g, c, sgn, who]) => { const v = g.share_top_third, x = cx + sgn * (bw / 2 + 3) - bw / 2;
        const b = el("rect", { x, y: Y(v), width: bw, height: Y(0) - Y(v), fill: c, rx: 3 }, s); txt(s, x + bw / 2, Y(v) - 6, v.toFixed(0) + "%", { "text-anchor": "middle", fill: C.ink, "font-weight": 700 });
        hover(b, () => `<b>${esc(lab)}</b><div>${who}: <b>${v}%</b> in courses whose target jobs are in the most AI-exposed third</div><div>Average exposure centile: ${g.mean_centile}</div><div class="mut">${num(g.n)} new bac holders admitted, 2021-2025</div>`); });
      txt(s, cx, H - 16, lab, { "text-anchor": "middle", fill: C.ink, "font-size": 12.5 }); });
    table(box, ["Courses", "Grant holders: share in most exposed third", "Without a grant", "Mean centile, grant", "Mean centile, without"], rows.map(([k, l]) => [l, P[k].grant.share_top_third + "%", P[k].nongrant.share_top_third + "%", P[k].grant.mean_centile, P[k].nongrant.mean_centile]));
  }
  function vocIps(box) {
    const V = I.ses && I.ses.vocational_by_ips; if (!V) return;
    box.innerHTML = `<table class="pt"><thead><tr><th>Vocational lycées, by social position index (IPS)</th><th>IPS</th><th>Final-year pupils</th><th>In specialities leading to the most AI-exposed third of jobs</th><th>In industries most exposed to Chinese imports</th></tr></thead><tbody>${V.map((r) => `<tr><td>${esc(r.quarter)}</td><td>${r.ips_range[0]} to ${r.ips_range[1]}</td><td>${num(r.pupils)}</td><td><b>${r.share_top_third}%</b></td><td>${r.share_china}%</td></tr>`).join("")}</tbody></table>`;
  }
  function init() {
    [["o-choice-a", (b) => choiceA(b, false)], ["o-choice-b", choiceB], ["o-choice-c", choiceC], ["o-succ-a", succA], ["o-succ-b", succB], ["o-succ-c", succC], ["o-bac", bacChart], ["o-inc-expo", incomeExposure], ["o-voc-ips", vocIps], ["o-income-pipe", incomePipe], ["o-monmaster", monMaster], ["o-levels", levelsChart]].forEach(([id, f]) => { const b = $(id); if (b) f(b); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
