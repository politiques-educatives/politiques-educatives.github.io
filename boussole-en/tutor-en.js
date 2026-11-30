// Claire, the English voice guide of the Boussole (ElevenLabs Conversational AI widget, Adrien's personal account).
// The agent id lives in tutor-config.js (written by tools/create_agent_en.py in ~/tuteur-ia). Until it is set, the
// panel says the guide is being set up and loads nothing.
// Client tools (names must match the agent's tool definitions): show_course, find_courses, rank_courses, show_section, course_facts.
// Relies on the page script's globals D (Boussole data), S (state), renderList(), findOffers(); and on window.BOUSSOLE_EN (insights-en.js).
(function () {
  const AGENT = (window.BOUSSOLE_EN_TUTOR || {}).agentId || "";
  const WIDGET = "https://unpkg.com/@elevenlabs/convai-widget-embed@0.19.0/dist/index.js";
  const $ = (id) => document.getElementById(id);
  const SECTIONS = { "background-and-success": "origin", "ai-and-hiring": "ai-now", "courses-and-ai": "ai-courses", "step-1": "e0", "step-2": "e1", "map": "carte", "bac": "e2",
    "after-the-bac": "e3", "course-outcomes": "debouches", "first-year-success": "e4", "success-by-course": "uni-success", "who-enters": "uni-selection",
    "masters-or-work": "e45", "jobs-and-ai": "e5", "glossary": "words" };

  function en() { return (window.BOUSSOLE_EN && window.BOUSSOLE_EN.families) || []; }
  function resolve(x) {
    const s = String(x || "").toLowerCase().trim(); if (!s || typeof D === "undefined") return null;
    const e = en().find((f) => f.k === s) || en().find((f) => f.name.toLowerCase().includes(s)) ||
      en().find((f) => s.split(/\s+/).some((w) => w.length > 3 && (f.name + " " + f.fr).toLowerCase().includes(w)));
    const k = e ? e.k : null;
    return D.fams.find((f) => f.k === (k || s)) || D.fams.find((f) => (f.n + " " + f.s + " " + f.jobs).toLowerCase().includes(s)) || null;
  }
  function facts(f) {
    const e = en().find((x) => x.k === f.k) || {};
    return {
      key: f.k, name: e.name || f.s, french_name: f.s, type: e.group || f.g,
      boussole_grade_A_to_E: f.band ? f.band[0] : null, ai_tasks_out_of_10: f.sur10, maths_out_of_5: f.math, people_skills_out_of_5: f.social,
      typical_first_jobs_french: f.jobs,
      employment_rate_30_months_percent: f.ins ? Math.round(f.ins.emploi) : null, median_net_monthly_salary_eur: f.ins ? f.ins.salaire : null,
      ai_exposure_centile_of_target_jobs: e.expo ?? null,
      change_in_permanent_hires_age_21_29_since_nov_2022_percent: e.cdi ?? null,
      first_year: e.succ ? { move_up_in_one_year_percent: e.succ.l2, repeat_percent: e.succ.red, degree_percent: e.succ.dip, programme: e.succ_type === "dut" ? "DUT, 2013-2014 cohorts" : "licence, 2012-2014 cohorts" } : null,
      admitted_2021_2025: e.pool ? { new_bac_holders: e.pool[0], grant_holders_percent: e.pool[1], vocational_or_technological_bac_percent: e.pool[2], top_bac_grade_percent: e.pool[3], women_percent: e.pool[4] } : null,
      parcoursup_courses: f.nb,
    };
  }
  function flash(node) { if (!node) return; node.scrollIntoView({ behavior: "smooth", block: "center" }); node.classList.add("flash"); setTimeout(() => node.classList.remove("flash"), 2500); }

  const clientTools = {
    show_course: async ({ course }) => {
      const f = resolve(course); if (!f) return "Unknown course. Keys: " + D.fams.map((x) => x.k).join(", ");
      const q = $("q"); if (q) q.value = ""; S.voie = null; S.bac = null; S.open = f.i; renderList();
      flash(document.querySelector(`.fam[data-i="${f.i}"]`));
      return JSON.stringify({ shown: true, course: facts(f) });
    },
    find_courses: async ({ course, place }) => {
      const f = resolve(course); if (!f) return "Unknown course. Keys: " + D.fams.map((x) => x.k).join(", ");
      let list = findOffers(f, place || "", 5), note = "";
      if (!list.length && place) { list = findOffers(f, "", 5); note = `Nothing found for "${place}"; these are the largest in France.`; }
      return JSON.stringify({ course: facts(f), note, courses: list.map((o) => ({ course: o[4], institution: o[1], town: o[2], department: o[3], places: o[5], access_rate_percent: o[6] >= 0 ? o[6] : null, public: !!o[8] })) });
    },
    rank_courses: async ({ by, type } = {}) => {
      const t = String(type || "").toLowerCase(), b = String(by || "exposure").toLowerCase();
      let rows = en().filter((f) => !t || f.group.toLowerCase().includes(t));
      const key = b.startsWith("hire") ? (f) => f.cdi : b.startsWith("succ") || b.startsWith("deg") ? (f) => (f.succ ? -f.succ.dip : null) : b.startsWith("grant") ? (f) => (f.pool ? -f.pool[1] : null) : (f) => -f.expo;
      rows = rows.filter((f) => key(f) != null).sort((a, c) => key(a) - key(c));
      return JSON.stringify(rows.map((f) => ({ key: f.k, name: f.name, type: f.group, exposure_centile: f.expo, hires_change_percent: f.cdi, degree_percent: f.succ ? f.succ.dip : null, grant_holders_percent: f.pool ? f.pool[1] : null })));
    },
    show_section: async ({ section }) => {
      const id = SECTIONS[String(section || "").toLowerCase()] || section; const node = $(id) || document.querySelector(`[aria-labelledby="${id}"]`);
      if (!node) return "Unknown section. Options: " + Object.keys(SECTIONS).join(", ");
      flash(node); return JSON.stringify({ shown: section });
    },
    course_facts: async ({ course }) => { const f = resolve(course); return f ? JSON.stringify(facts(f)) : "Unknown course. Keys: " + D.fams.map((x) => x.k).join(", "); },
  };

  function mount() {
    const slot = $("tutor-slot"); if (!slot) return;
    if (!AGENT) { slot.innerHTML = '<p class="small">The voice guide is being set up. Come back soon.</p>'; return; }
    const w = document.createElement("elevenlabs-convai"); w.setAttribute("agent-id", AGENT); w.setAttribute("variant", "expanded");
    const v = () => ({ year: ($("t-year") || {}).value || "unknown", interests: ($("t-int") || {}).value || "unknown", place: ($("t-place") || {}).value || "unknown", profile: ($("t-prof") || {}).value || "pupil" });
    w.setAttribute("dynamic-variables", JSON.stringify(v()));
    ["t-year", "t-int", "t-place", "t-prof"].forEach((id) => { const n = $(id); if (n) n.addEventListener("change", () => w.setAttribute("dynamic-variables", JSON.stringify(v()))); });
    w.addEventListener("elevenlabs-convai:call", (e) => { e.detail.config.clientTools = clientTools; });
    slot.appendChild(w);
    const sc = document.createElement("script"); sc.src = WIDGET; sc.async = true; document.body.appendChild(sc);
  }
  window.BOUSSOLE_EN_TOOLS = clientTools; // for testing in the console
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
