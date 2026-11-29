#!/usr/bin/env python3
"""Turn the source register of the « L'IA et les jeunes » note (one sentence per source) into _data/preuves_ia.json,
shown in the section « L'IA et l'emploi des débutants » as « Toutes les preuves de la note, en une phrase ».

Source: ../notes/ia-jeunes-emploi/2026-11-28-registre-sources-une-phrase.md (horizons-education-ia), read only.
Left out on purpose (printed so the drop can be checked):
  - theme « I. Positions des candidats » (the site carries no candidate or party label);
  - private material: dictations, conversations, items marked for internal use or « ne pas republier »;
  - any row naming a group member or a candidate (same filter as build_recherche.py).
Each entry keeps its theme, source, sentence, type and verification status; the « Dossier » column becomes a link to the
published research page when the dossier is on the site (/recherche/<slug>.html), otherwise it is dropped.
The « Trous » table (claims with no direct source) is kept: claim and verdict only.
Usage: python3 scripts/build_preuves_ia.py [registre.md]
"""
import json, os, re, sys, yaml

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "..", "notes", "ia-jeunes-emploi", "2026-11-28-registre-sources-une-phrase.md")
lines = open(SRC, encoding="utf-8").read().splitlines()

PRIVATE = re.compile(r"wispr|conversation avec|usage interne|ne pas republier|transcription partielle|sovane|whatsapp|slack", re.I)
NAMES = re.compile(r"gavini|rufenacht|virginie(?!-occidentale)|v[ée]ronique|\bmato\b|landau|lemesle|édouard philippe|edouard philippe|"
                   r"\bphilippe\b|lisnard|villepin|mélenchon|bardella|attal|retailleau|geffray", re.I)
SUBS = [(re.compile(r"\s*\(via la revue vivante d'Adrien\)"), " (via une revue de littérature)"),
        (re.compile(r"\s*d'Adrien\b"), ""), (re.compile(r"\badrien\b", re.I), "l'auteur")]

# published research pages: (dossier number, file name) -> slug, read from FILES in build_recherche.py
FILES = re.findall(r'\("([^"]+\.md)", "([^"]+)"', open(os.path.join(HERE, "scripts", "build_recherche.py"), encoding="utf-8").read())
by_file = {}
for path, slug in FILES:
    num = re.match(r"(\d+)", path).group(1)
    by_file[(num, os.path.basename(path))] = slug


def dossiers(cell):
    """Link only when the exact file cited by the register is published on the site."""
    out = []
    for m in re.finditer(r"(?:research/)?(\d{2})[^/\s;,]*/([\w.-]+\.md)|\b(\d{2}-[\w-]+)\.md", cell):
        key = (m.group(1), m.group(2)) if m.group(1) else (m.group(3)[:2], m.group(3) + ".md")
        s = by_file.get(key)
        if s and s not in out: out.append(s)
    return out


def sub(s):
    for rx, rep in SUBS: s = rx.sub(rep, s)
    return s.strip()


def statut_court(s):
    s0 = s.lower()
    if s0.startswith("vérifié") or "lu à la source" in s0 or "[p]" in s0 or "source primaire" in s0 or "page citée" in s0 or "lu en entier" in s0:
        if "unverified" not in s0 and "à vérifier" not in s0[:20]: return "vérifié"
    if "unverified" in s0 or s0.startswith("à vérifier") or "non vérifié" in s0: return "à vérifier"
    return "secondaire"


preuves, trous, dropped, part = [], [], [], "main"
for line in lines:
    if line.startswith("## Trous"): part = "trous"; continue
    if not re.match(r"^\| \d+ \|", line): continue
    cells = [c.strip() for c in line.strip().strip("|").split("|")]
    if part == "main":
        n, theme, source, phrase, typ, statut, dos = (cells + [""] * 7)[:7]
        if theme.startswith("I.") or PRIVATE.search(line) or NAMES.search(line):
            dropped.append(f"#{n} {source[:70]}"); continue
        preuves.append({"n": int(n), "theme": theme, "source": sub(source), "phrase": sub(phrase), "type": typ,
                        "statut": statut_court(statut), "detail_statut": sub(statut), "dossiers": dossiers(dos)})
    else:
        n, claim, contenu, verdict = (cells + [""] * 4)[:4]
        trous.append({"affirmation": sub(claim), "verdict": sub(PRIVATE.sub("", verdict))})

themes = []
for p in preuves:
    if p["theme"] not in themes: themes.append(p["theme"])
out = {"source": os.path.basename(SRC), "themes": themes, "preuves": preuves, "trous": trous}
with open(os.path.join(HERE, "_data", "preuves_ia.json"), "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)
print(f"preuves_ia.json : {len(preuves)} preuves, {len(themes)} thèmes, {len(trous)} trous ; laissées de côté : {len(dropped)}")
for d in dropped: print("  laissée de côté :", d)
