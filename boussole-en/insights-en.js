// New sections of the English Boussole (30/11/2026): AI and young people's hiring (LIFT), courses and exposure,
// first-year and degree success by course, who enters each course (Parcoursup 2021-2025).
// Data: insights.js (scripts/build_boussole_en_insights.py in horizons-education-ia). Plain SVG, no library.
(function () {
  const I = window.BOUSSOLE_EN_INSIGHTS; if (!I) return;
  const NS = "http://www.w3.org/2000/svg";
  const C = { hi: "#C2423A", lo: "#2F5DB8", mid: "#B9B7B0", ink: "#1B1D22", ink2: "#444850", mut: "#74767C", grid: "rgba(27,29,34,.10)", surf: "#FFFFFF" };
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const pc = (v, d = 0) => v == null ? "n/a" : (v < 0 ? "−" : "") + Math.abs(v).toFixed(d) + "%";
  const sg = (v, d = 0) => v == null ? "n/a" : (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v).toFixed(d) + "%";
  const num = (n) => Math.round(n).toLocaleString("en-GB");
  const MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const ym = (s) => MONTH[+s.slice(5, 7) - 1] + " " + s.slice(0, 4);
  function el(tag, attrs, parent) { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
  function svg(w, h, label) { const s = el("svg", { viewBox: `0 0 ${w} ${h}`, width: "100%", role: "img", "aria-label": label, class: "ch" }); return s; }
  function txt(p, x, y, s, a = {}) { const t = el("text", Object.assign({ x, y, fill: C.mut, "font-size": 12 }, a), p); t.textContent = s; return t; }

  // one tooltip for the whole page
  const tip = document.createElement("div"); tip.className = "tip"; tip.hidden = true; document.body.appendChild(tip);
  function showTip(e, html) { tip.innerHTML = html; tip.hidden = false; const r = tip.getBoundingClientRect(); let x = e.clientX + 14, y = e.clientY + 14; if (x + r.width > innerWidth - 8) x = e.clientX - r.width - 14; if (y + r.height > innerHeight - 8) y = e.clientY - r.height - 14; tip.style.left = x + "px"; tip.style.top = y + "px"; }
  function hideTip() { tip.hidden = true; }
  function hover(node, html) { node.addEventListener("mousemove", (e) => showTip(e, html())); node.addEventListener("mouseleave", hideTip); node.addEventListener("focus", (e) => { const b = node.getBoundingClientRect(); showTip({ clientX: b.right, clientY: b.top }, html()); }); node.addEventListener("blur", hideTip); node.setAttribute("tabindex", "0"); }
  function tableView(id, head, rows) { const d = $(id); if (!d) return; d.innerHTML = `<details class="tv"><summary>Show the numbers as a table</summary><div class="tvw"><table><thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></details>`; }

  const L = I.lift, F = I.families, FIFTH = ["Least exposed fifth", "2nd fifth", "3rd fifth", "4th fifth", "Most exposed fifth"];

  // ---------- A1. Line chart: CDI hires of 21-29 year olds, fifths 1 and 5 (optionally all five) ----------
  function lineChart(all) {
    const box = $("ch-lift-line"); if (!box) return; box.innerHTML = "";
    const W = 760, H = 330, m = { l: 48, r: 92, t: 16, b: 34 };
    const s = svg(W, H, "Permanent-contract hires of 21 to 29 year olds by fifth of AI exposure, change against November 2022"); box.appendChild(s);
    const months = L.series[1].map((d) => d[0]); const n = months.length;
    const groups = all ? [1, 2, 3, 4, 5] : [1, 5];
    const vals = groups.flatMap((g) => L.series[g].map((d) => d[1]));
    const y0 = Math.min(-35, Math.floor(Math.min(...vals) / 5) * 5), y1 = Math.max(5, Math.ceil(Math.max(...vals) / 5) * 5);
    const X = (i) => m.l + (i / (n - 1)) * (W - m.l - m.r), Y = (v) => m.t + (y1 - v) / (y1 - y0) * (H - m.t - m.b);
    for (let v = y0; v <= y1; v += 10) { el("line", { x1: m.l, x2: W - m.r, y1: Y(v), y2: Y(v), stroke: v === 0 ? "rgba(27,29,34,.35)" : C.grid }, s); txt(s, m.l - 8, Y(v) + 4, sg(v), { "text-anchor": "end" }); }
    for (let yr = 2019; yr <= 2026; yr++) { const i = months.indexOf(yr + "-01"); if (i >= 0) txt(s, X(i), H - 12, yr, { "text-anchor": "middle" }); }
    const i0 = months.indexOf("2022-11"); el("line", { x1: X(i0), x2: X(i0), y1: m.t, y2: H - m.b, stroke: C.mut, "stroke-dasharray": "3 3" }, s);
    txt(s, X(i0) + 6, m.t + 12, "ChatGPT, Nov 2022", { "font-size": 11 });
    const col = (g) => g === 5 ? C.hi : g === 1 ? C.lo : C.mid;
    const lastY = [];
    groups.forEach((g) => {
      const d = L.series[g]; el("path", { d: d.map((p, i) => (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(p[1]).toFixed(1)).join(""), fill: "none", stroke: col(g), "stroke-width": g === 1 || g === 5 ? 2.4 : 1.6, "stroke-linejoin": "round" }, s);
      lastY.push([g, Y(d[n - 1][1]), d[n - 1][1]]);
    });
    lastY.sort((a, b) => a[1] - b[1]); for (let i = 1; i < lastY.length; i++) if (lastY[i][1] - lastY[i - 1][1] < 14) lastY[i][1] = lastY[i - 1][1] + 14;
    lastY.forEach(([g, y, v]) => { txt(s, W - m.r + 6, y + 4, sg(v), { fill: C.ink, "font-weight": g === 5 || g === 1 ? 700 : 400 }); txt(s, W - m.r + 46, y + 4, g === 5 ? "most" : g === 1 ? "least" : g + "th".replace("2th", "2nd").replace("3th", "3rd"), { "font-size": 11 }); });
    // crosshair
    const cross = el("line", { y1: m.t, y2: H - m.b, stroke: C.ink, "stroke-width": 1, opacity: 0 }, s);
    const hit = el("rect", { x: m.l, y: m.t, width: W - m.l - m.r, height: H - m.t - m.b, fill: "transparent" }, s);
    hit.addEventListener("mousemove", (e) => {
      const r = s.getBoundingClientRect(); const px = (e.clientX - r.left) * W / r.width; const i = Math.max(0, Math.min(n - 1, Math.round((px - m.l) / (W - m.l - m.r) * (n - 1))));
      cross.setAttribute("x1", X(i)); cross.setAttribute("x2", X(i)); cross.setAttribute("opacity", .5);
      showTip(e, `<b>${ym(months[i])}</b>` + groups.slice().reverse().map((g) => `<div><i style="background:${col(g)}"></i>${FIFTH[g - 1]} <b>${sg(L.series[g][i][1], 1)}</b></div>`).join(""));
    });
    hit.addEventListener("mouseleave", () => { cross.setAttribute("opacity", 0); hideTip(); });
    tableView("tv-lift-line", ["Month"].concat(groups.map((g) => FIFTH[g - 1])), months.filter((_, i) => i % 6 === 0 || i === n - 1).map((mo) => { const i = months.indexOf(mo); return [ym(mo)].concat(groups.map((g) => sg(L.series[g][i][1], 1))); }));
  }

  // ---------- A2. Bars: change by fifth, permanent and fixed-term ----------
  function fifthBars() {
    const box = $("ch-lift-fifths"); if (!box) return;
    const kinds = [["cdi", "Permanent contracts (CDI)"], ["cdd", "Fixed-term contracts (CDD)"]];
    box.innerHTML = kinds.map(([k, lab]) => `<div class="hb"><h4>${lab}</h4>` + [1, 2, 3, 4, 5].map((g) => { const v = L.fifths[g][k]; const w = Math.min(100, Math.abs(v) / 32 * 100);
      return `<div class="hbr" tabindex="0" data-tip="${esc(FIFTH[g - 1] + ": " + sg(v, 1) + " for 21 to 29 year olds, March 2026 against November 2022")}"><span class="hbl">${FIFTH[g - 1]}</span><span class="hbt"><span class="zero"></span><i class="${v < 0 ? "neg" : "pos"}" style="width:${w / 2}%;background:${g === 5 ? C.hi : g === 1 ? C.lo : C.mid}"></i></span><b>${sg(v)}</b></div>`; }).join("") + "</div>").join("");
    box.querySelectorAll("[data-tip]").forEach((n) => { n.addEventListener("mousemove", (e) => showTip(e, esc(n.dataset.tip))); n.addEventListener("mouseleave", hideTip); });
  }

  // ---------- A3. By age ----------
  function ageBars() {
    const box = $("ch-lift-age"); if (!box) return;
    const ages = Object.keys(L.ages);
    box.innerHTML = `<div class="legend"><span><i style="background:${C.lo}"></i>Least exposed fifth</span><span><i style="background:${C.hi}"></i>Most exposed fifth</span></div><div class="ag">` + ages.map((a) => { const v = L.ages[a];
      return `<div class="agc"><div class="agb">` + [["q1", C.lo], ["q5", C.hi]].map(([q, c]) => `<div class="agbar" tabindex="0" data-tip="${esc(a + (a === "50+" ? "" : " year olds") + ", " + (q === "q1" ? "least" : "most") + " exposed fifth: " + sg(v[q], 1))}"><i style="height:${Math.abs(v[q]) / 35 * 100}%;background:${c}"></i><span>${sg(v[q])}</span></div>`).join("") + `</div><div class="agl">${a === "50+" ? "50 and over" : a}</div></div>`; }).join("") + "</div>";
    box.querySelectorAll("[data-tip]").forEach((n) => { n.addEventListener("mousemove", (e) => showTip(e, esc(n.dataset.tip))); n.addEventListener("mouseleave", hideTip); });
  }

  // ---------- A4. Scatter: exposure index vs observed use ----------
  function scatter() {
    const box = $("ch-lift-scatter"); if (!box) return; box.innerHTML = "";
    const W = 760, H = 380, m = { l: 56, r: 20, t: 14, b: 46 };
    const s = svg(W, H, "Occupations: AI exposure index against observed use of Gemini"); box.appendChild(s);
    const P = L.points, xmax = 1.75, ymax = 75;
    const X = (v) => m.l + v / xmax * (W - m.l - m.r), Y = (v) => m.t + (ymax - v) / ymax * (H - m.t - m.b);
    for (let v = 0; v <= 70; v += 10) { el("line", { x1: m.l, x2: W - m.r, y1: Y(v), y2: Y(v), stroke: C.grid }, s); txt(s, m.l - 8, Y(v) + 4, v + "%", { "text-anchor": "end" }); }
    for (let v = 0; v <= 1.6; v += 0.4) txt(s, X(v), H - m.b + 18, v.toFixed(1), { "text-anchor": "middle" });
    txt(s, (m.l + W - m.r) / 2, H - 6, "Exposure index: what AI could do in the occupation's tasks (spring 2026)", { "text-anchor": "middle", fill: C.ink2 });
    txt(s, 14, (m.t + H - m.b) / 2, "Observed use: % of the occupation's tasks seen in Gemini conversations", { transform: `rotate(-90 14 ${(m.t + H - m.b) / 2})`, "text-anchor": "middle", fill: C.ink2, "font-size": 11 });
    const r = (n) => Math.max(3, Math.sqrt(n) / 28);
    const OFF = { "Special-needs educators": [-8, -14, "end"], "Bricklayers": [-10, 4, "end"], "Care assistants": [12, 18, "start"], "Car mechanics": [10, -8, "start"],
      "Food sales staff": [-12, 4, "end"], "Accounts clerks": [-14, 4, "end"], "Secretaries": [-14, 4, "end"], "Receptionists": [12, 4, "start"], "Software engineers": [14, -10, "start"] };
    const seen = new Set(), hl = [];
    P.slice().sort((a, b) => b[2] - a[2]).forEach((p) => {
      let lab = p[4]; if (lab && seen.has(lab)) lab = ""; if (lab) seen.add(lab);
      const c = el("circle", { cx: X(p[0]), cy: Y(p[1]), r: r(p[2]), fill: C.lo, "fill-opacity": .28, stroke: C.surf, "stroke-width": 1.5 }, s);
      hover(c, () => `<b>${esc(p[3])}</b><div>Exposure index <b>${p[0].toFixed(2)}</b></div><div>Observed use <b>${p[1]}%</b> of tasks</div><div>${num(p[2])} employees</div>`);
      if (lab) hl.push([p, lab]);
    });
    hl.forEach(([p, lab]) => {
      const c = el("circle", { cx: X(p[0]), cy: Y(p[1]), r: Math.max(6, r(p[2])), fill: C.hi, stroke: C.surf, "stroke-width": 2 }, s);
      hover(c, () => `<b>${esc(lab)}</b><div class="mut">${esc(p[3])}</div><div>Exposure index <b>${p[0].toFixed(2)}</b></div><div>Observed use <b>${p[1]}%</b> of tasks</div><div>${num(p[2])} employees</div>`);
      const o = OFF[lab] || [10, 4, "start"], dx = o[0] < 0 ? -Math.max(6, r(p[2])) : Math.max(6, r(p[2]));
      txt(s, X(p[0]) + dx + o[0] * .4, Y(p[1]) + o[1], lab, { "text-anchor": o[2], fill: C.ink, "font-size": 12.5, "font-weight": 600, stroke: "#fff", "stroke-width": 4, "paint-order": "stroke", "stroke-linejoin": "round" });
    });
    tableView("tv-lift-scatter", ["Occupation (French label)", "Exposure index", "Observed use (% of tasks)", "Employees"], P.slice().sort((a, b) => b[0] - a[0]).map((p) => [p[3], p[0].toFixed(2), p[1], num(p[2])]));
  }

  // ---------- A5. Profile of the least and most exposed fifths ----------
  function profile() {
    const box = $("tb-lift-profile"); if (!box) return;
    box.innerHTML = `<table class="pt"><thead><tr><th></th><th>Least exposed fifth</th><th>Most exposed fifth</th><th>All employees</th></tr></thead><tbody>` +
      L.profile.map((r) => { const u = { "%": "%", "€": " €", "ans": " years", "h": " h" }[r.unit] || ""; return `<tr><td>${esc(r.label)}</td><td>${r.q1}${u}</td><td><b>${r.q5}${u}</b></td><td>${r.all}${u}</td></tr>`; }).join("") + `</tbody></table>`;
  }

  // ---------- B. Courses: change in permanent hires in the occupations they lead to ----------
  const GROUPS = ["All", "University", "BTS / BUT", "Prep class", "Engineering school", "Business school", "Health and social", "Arts"];
  let gSel = "All";
  function courseBars() {
    const box = $("ch-courses"); if (!box) return;
    const rows = F.filter((f) => f.cdi != null && (gSel === "All" || f.group === gSel)).sort((a, b) => a.cdi - b.cdi);
    $("courses-chips").innerHTML = GROUPS.map((g) => `<button type="button" class="chip" aria-pressed="${g === gSel}" data-g="${esc(g)}">${esc(g)}</button>`).join("");
    $("courses-chips").querySelectorAll("button").forEach((b) => b.onclick = () => { gSel = b.dataset.g; courseBars(); });
    box.innerHTML = `<div class="legend"><span><i style="background:${C.hi}"></i>Target jobs in the most exposed third (exposure centile 67 or more)</span><span><i style="background:${C.mid}"></i>Other courses</span></div>` + rows.map((f) => { const w = Math.min(100, Math.abs(f.cdi) / 50 * 100);
      return `<div class="hbr wide" tabindex="0" data-k="${f.k}"><span class="hbl">${esc(f.name)}</span><span class="hbt one"><i style="width:${w}%;background:${f.expo >= 67 ? C.hi : C.mid}"></i></span><b>${sg(f.cdi)}</b></div>`; }).join("");
    box.querySelectorAll("[data-k]").forEach((n) => { const f = F.find((x) => x.k === n.dataset.k); n.addEventListener("mousemove", (e) => showTip(e, `<b>${esc(f.name)}</b><div class="mut">${esc(f.fr)} · ${esc(f.group)}</div><div>Permanent hires of 21 to 29 year olds in its target jobs: <b>${sg(f.cdi, 1)}</b></div><div>AI exposure of those jobs: centile <b>${f.expo}</b> of 100</div>`)); n.addEventListener("mouseleave", hideTip); });
    tableView("tv-courses", ["Course", "Type", "Exposure centile of target jobs", "Change in CDI hires, 21-29"], rows.map((f) => [f.name, f.group, f.expo, sg(f.cdi, 1)]));
  }

  // ---------- C. First-year and degree success by course ----------
  let succSort = "dip";
  function successChart() {
    const box = $("ch-success"); if (!box) return;
    const rows = F.filter((f) => f.succ).sort((a, b) => succSort === "expo" ? b.expo - a.expo : a.succ[succSort] - b.succ[succSort]);
    $("succ-sort").querySelectorAll("button").forEach((b) => { b.setAttribute("aria-pressed", b.dataset.s === succSort); b.onclick = () => { succSort = b.dataset.s; successChart(); }; });
    const W = 760, rowH = 26, m = { l: 250, r: 150, t: 28, b: 26 }, H = m.t + m.b + rows.length * rowH;
    box.innerHTML = ""; const s = svg(W, H, "First-year move-up and degree completion by course"); box.appendChild(s);
    const X = (v) => m.l + v / 100 * (W - m.l - m.r);
    for (let v = 0; v <= 100; v += 25) { el("line", { x1: X(v), x2: X(v), y1: m.t - 6, y2: H - m.b, stroke: C.grid }, s); txt(s, X(v), H - 8, v + "%", { "text-anchor": "middle" }); }
    txt(s, W - m.r + 12, 16, "AI exposure · hires", { fill: C.ink2, "font-size": 11 });
    rows.forEach((f, i) => {
      const y = m.t + i * rowH + rowH / 2, a = f.succ.l2, d = f.succ.dip;
      txt(s, m.l - 10, y + 4, f.name, { "text-anchor": "end", fill: C.ink, "font-size": 12.5 });
      el("line", { x1: X(Math.min(a, d)), x2: X(Math.max(a, d)), y1: y, y2: y, stroke: "rgba(27,29,34,.25)", "stroke-width": 2 }, s);
      el("circle", { cx: X(a), cy: y, r: 5.5, fill: C.surf, stroke: C.lo, "stroke-width": 2.2 }, s);
      el("circle", { cx: X(d), cy: y, r: 5.5, fill: C.lo, stroke: C.surf, "stroke-width": 1.5 }, s);
      txt(s, W - m.r + 12, y + 4, `${f.expo}/100 · ${sg(f.cdi)}`, { fill: f.expo >= 67 ? C.hi : C.ink2, "font-size": 12, "font-weight": f.expo >= 67 ? 700 : 400 });
      const hit = el("rect", { x: 0, y: y - rowH / 2, width: W, height: rowH, fill: "transparent" }, s);
      hover(hit, () => `<b>${esc(f.name)}</b><div class="mut">${f.succ_type === "dut" ? "DUT (now BUT), cohort entering 2014 (year 2) and 2013 (diploma)" : "Licence, cohort entering 2014 (year 2) and 2012 (degree)"}</div><div>Move up to year 2 in one year: <b>${a}%</b></div><div>Repeat year 1: ${f.succ.red}%</div><div>${f.succ_type === "dut" ? "Diploma" : "Degree in 3 or 4 years"}: <b>${d}%</b></div><div>${num(f.succ.n)} new bac holders in the cohort</div><div>Target jobs: exposure centile ${f.expo}, CDI hires of 21-29 ${sg(f.cdi, 1)}</div>`);
    });
    tableView("tv-success", ["Course", "Programme", "Year 2 in one year", "Repeat year 1", "Degree / diploma", "Cohort size", "Exposure centile", "CDI hires 21-29"], rows.map((f) => [f.name, f.succ_type === "dut" ? "DUT" : "Licence", f.succ.l2 + "%", f.succ.red + "%", f.succ.dip + "%", num(f.succ.n), f.expo, sg(f.cdi, 1)]));
    // national, recent cohorts, by broad discipline and bac grade
    const N = I.nat, MEN = { P: "Pass", AB: "Fairly good", B: "Good", TB: "Very good" };
    $("tb-nat").innerHTML = `<table class="pt"><thead><tr><th>Broad discipline</th><th>Year 2 in one year</th><th>Repeat</th><th>Change course</th><th>Leave</th><th>Degree in 3-4 years</th><th>Degree, by bac grade (pass → very good)</th></tr></thead><tbody>` +
      N.map((r) => `<tr><td>${esc(r.disc)}</td><td><b>${r.l2}%</b></td><td>${r.red}%</td><td>${r.reo}%</td><td>${r.out}%</td><td><b>${r.dip}%</b></td><td>${["P", "AB", "B", "TB"].filter((k) => r.by_m[k]).map((k) => `<span title="${MEN[k]}">${r.by_m[k].dip}%</span>`).join(" → ")}</td></tr>`).join("") + `</tbody></table>`;
  }

  // ---------- D. Who enters each course: Parcoursup 2021-2025 ----------
  const MEAS = [[1, "Grant holders (boursiers)", "of admitted new bac holders hold a needs-based grant"], [2, "Vocational or technological bac", "of admitted new bac holders hold a vocational or technological bac"], [3, "Top bac grade (très bien)", "of admitted new bac holders got the top grade, mention très bien"], [4, "Women", "of all admitted students are women"]];
  let mSel = 1;
  function selection() {
    const box = $("ch-selection"); if (!box) return; box.innerHTML = "";
    $("sel-chips").innerHTML = MEAS.map(([k, lab]) => `<button type="button" class="chip" aria-pressed="${k === mSel}" data-m="${k}">${lab}</button>`).join("");
    $("sel-chips").querySelectorAll("button").forEach((b) => b.onclick = () => { mSel = +b.dataset.m; selection(); });
    const rows = F.filter((f) => f.pool && f.expo != null && f.pool[0] >= 5000);
    const W = 760, H = 400, m = { l: 56, r: 24, t: 16, b: 46 };
    const s = svg(W, H, "Courses: AI exposure of target jobs against the background of admitted students"); box.appendChild(s);
    const vals = rows.map((f) => f.pool[mSel]); const ymax = Math.ceil(Math.max(...vals) / 10) * 10 + (mSel === 4 ? 0 : 5);
    const X = (v) => m.l + v / 100 * (W - m.l - m.r), Y = (v) => m.t + (ymax - v) / ymax * (H - m.t - m.b);
    for (let v = 0; v <= ymax; v += 10) { el("line", { x1: m.l, x2: W - m.r, y1: Y(v), y2: Y(v), stroke: C.grid }, s); txt(s, m.l - 8, Y(v) + 4, v + "%", { "text-anchor": "end" }); }
    for (let v = 0; v <= 100; v += 20) txt(s, X(v), H - m.b + 18, v, { "text-anchor": "middle" });
    txt(s, (m.l + W - m.r) / 2, H - 6, "AI exposure of the jobs the course leads to (centile, 0 = least exposed, 100 = most)", { "text-anchor": "middle", fill: C.ink2 });
    const avg = I.all_pool[mSel]; el("line", { x1: m.l, x2: W - m.r, y1: Y(avg), y2: Y(avg), stroke: C.ink, "stroke-dasharray": "4 4", opacity: .6 }, s);
    txt(s, m.l + 6, Y(avg) - 6, `All courses: ${avg}%`, { fill: C.ink2, "font-size": 11, stroke: "#fff", "stroke-width": 3, "paint-order": "stroke" });
    const r = (n) => Math.max(4, Math.sqrt(n) / 16);
    const LAB = new Set(["admin", "compta", "banque", "info", "info_court", "prepa_sci", "inge", "sante", "infirmier", "droit", "iep", "staps", "journalisme", "lettres", "commerce_pge", "langues"]);
    rows.slice().sort((a, b) => b.pool[0] - a.pool[0]).forEach((f) => {
      const c = el("circle", { cx: X(f.expo), cy: Y(f.pool[mSel]), r: r(f.pool[0]), fill: f.expo >= 67 ? C.hi : C.lo, "fill-opacity": .55, stroke: C.surf, "stroke-width": 1.5 }, s);
      hover(c, () => `<b>${esc(f.name)}</b><div class="mut">${esc(f.group)} · ${num(f.pool[0])} new bac holders admitted, 2021-2025</div>${MEAS.map(([k, lab]) => `<div>${lab}: <b>${f.pool[k]}%</b> <span class="mut">(all: ${I.all_pool[k]}%)</span></div>`).join("")}<div>Target jobs: exposure centile ${f.expo}, CDI hires of 21-29 ${sg(f.cdi, 1)}</div>`);
      if (LAB.has(f.k)) txt(s, X(f.expo) + r(f.pool[0]) + 3, Y(f.pool[mSel]) + 4, f.name.replace(/ \(.*\)$/, ""), { fill: C.ink, "font-size": 11, stroke: "#fff", "stroke-width": 3.5, "paint-order": "stroke", "stroke-linejoin": "round" });
    });
    $("sel-legend").innerHTML = `<span><i style="background:${C.hi}"></i>Target jobs in the most exposed third</span><span><i style="background:${C.lo}"></i>Other courses</span><span>Circle size: number of students admitted</span>`;
    // trend 2021 -> 2025 for the selected measure, most exposed courses
    const yrs = [2021, 2022, 2023, 2024, 2025];
    const top = rows.filter((f) => f.expo >= 67).sort((a, b) => b.pool[mSel] - a.pool[mSel]);
    $("tb-sel-trend").innerHTML = `<table class="pt"><thead><tr><th>${esc(MEAS[mSel - 1][1])}, courses leading to the most exposed jobs</th>${yrs.map((y) => `<th>${y}</th>`).join("")}</tr></thead><tbody>` +
      top.map((f) => `<tr><td>${esc(f.name)}</td>${yrs.map((y) => `<td>${f.sel[y] ? f.sel[y][mSel] + "%" : "n/a"}</td>`).join("")}</tr>`).join("") +
      `<tr class="tot"><td>All courses</td>${yrs.map((y) => `<td>${I.all_sel[y][mSel]}%</td>`).join("")}</tr></tbody></table>`;
    tableView("tv-selection", ["Course", "Type", "Exposure centile", "Admitted 2021-25", "Grant holders", "Vocational/techno bac", "Top grade", "Women"], rows.slice().sort((a, b) => b.expo - a.expo).map((f) => [f.name, f.group, f.expo, num(f.pool[0]), f.pool[1] + "%", f.pool[2] + "%", f.pool[3] + "%", f.pool[4] + "%"]));
  }

  // headline numbers in the text
  function fill() {
    const q = L.fifths; const set = (id, v) => { const e = $(id); if (e) e.textContent = v; };
    set("k-q5", sg(q[5].cdi)); set("k-q1", sg(q[1].cdi)); set("k-q5cdd", sg(q[5].cdd)); set("k-q1cdd", sg(q[1].cdd));
    const fam = (k) => F.find((f) => f.k === k);
    const info = fam("info"), admin = fam("admin"), compta = fam("compta"), ps = fam("prepa_sci"), inge = fam("inge");
    set("k-info-l2", info.succ.l2 + "%"); set("k-info-dip", info.succ.dip + "%"); set("k-info-cdi", sg(info.cdi));
    set("k-admin-brs", admin.pool[1] + "%"); set("k-compta-brs", compta.pool[1] + "%"); set("k-ps-brs", ps.pool[1] + "%"); set("k-inge-brs", inge.pool[1] + "%"); set("k-all-brs", I.all_pool[1] + "%");
    set("k-admin-voc", admin.pool[2] + "%"); set("k-ps-tb", ps.pool[3] + "%"); set("k-corr", I.corr.expo_brs_spearman.toFixed(2).replace("-", "−"));
  }

  function init() {
    fill(); lineChart(false); fifthBars(); ageBars(); scatter(); profile(); courseBars(); successChart(); selection();
    const t = $("lift-all"); if (t) t.addEventListener("change", () => lineChart(t.checked));
    window.BOUSSOLE_EN = { families: F, lift: L, nat: I.nat, allPool: I.all_pool };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
