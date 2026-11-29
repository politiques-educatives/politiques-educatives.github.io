#!/usr/bin/env python3
"""Copy the text of the « L'IA et les jeunes » note into _data/note_ia.yml for the section « L'IA et l'emploi des débutants ».

Source (since 29/11/2026): a Markdown export of the Google Doc of the note, as written by the Google Drive connector
(bold-only lines are headings, proposals are paragraphs starting with « **Titre.** », the programme table is a Markdown
table). Default: the most recent ../notes/ia-jeunes-emploi/*-gdoc.md (horizons-education-ia). Wording unchanged, except:
  - an unfinished last sentence of a paragraph (no final punctuation: a draft in progress) is left out and printed;
  - the heading « Ce que le candidat peut dire, en une minute » is shown as « Le message en une minute » (no label on the site).
The figure (an image in the Doc) is replaced by its caption. The author line is kept out (the site names no member).

Refresh after the Doc changes:
  1. export the Doc text to ../notes/ia-jeunes-emploi/<date>-note-<v>-gdoc.md (Google Drive connector, read_file_content);
  2. python3 scripts/build_note_ia.py [--version v29 --date 2026-11-28] [source.md]
Usage: python3 scripts/build_note_ia.py [source.md] [--version vNN] [--date YYYY-MM-DD]
"""
import argparse, glob, os, re, yaml

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NOTES = os.path.join(HERE, "..", "notes", "ia-jeunes-emploi")
GDOC = "https://docs.google.com/document/d/1dVSCyM8tyF9NKPhGybxTwEuFY_7stk4l7kdqGpwQj58/edit"
EDL_OUTIL = "https://claude.ai/artifact/AfVnMRYT8GdaXnijxaC8Yp"

ap = argparse.ArgumentParser()
ap.add_argument("src", nargs="?")
ap.add_argument("--version", default=None, help="version label shown on the site (default: read from the file name, e.g. v29)")
ap.add_argument("--date", default=None, help="date of the version, YYYY-MM-DD (default: read from the file name)")
ap.add_argument("--gdoc", default=GDOC)
a = ap.parse_args()
SRC = a.src or max(glob.glob(os.path.join(NOTES, "*-gdoc.md")))
name = os.path.basename(SRC)
version = a.version or (re.search(r"-(v\d+)-", name) or [None, ""])[1]
date = a.date or (re.match(r"(\d{4}-\d{2}-\d{2})", name) or [None, ""])[1]
text = open(SRC, encoding="utf-8").read()

END = re.compile(r"[.?!»)…:]\s*$")
dropped = []


def clean(p):
    """Drop an unfinished last sentence (a draft in progress in the Doc)."""
    p = p.strip()
    if not p or END.search(p):
        return p
    parts = re.split(r"(?<=[.?!])\s+", p)
    dropped.append(parts[-1])
    return " ".join(parts[:-1]).strip()


blocks = [b.strip() for b in re.split(r"\n\s*\n", text) if b.strip()]
heading = re.compile(r"^\*\*([^*]+)\*\*$")
titre, secs, cur = None, {}, None
for b in blocks:
    m = heading.match(b)
    if m:
        if titre is None:
            titre = m.group(1).strip(); continue
        cur = m.group(1).strip(); secs[cur] = []; continue
    if cur is None:
        continue   # author line
    secs[cur].append(b)


def sec(prefix):
    k = next((k for k in secs if k.lower().startswith(prefix.lower())), None)
    assert k, f"section « {prefix} » introuvable dans {name}"
    return secs[k]


def first_sentence(p):
    m = re.match(r"(.+?[.?!])\s+(.*)$", p, re.S)
    return (m.group(1), m.group(2)) if m else (p, "")


minute = [c for c in map(clean, sec("Ce que le candidat")) if c]
constat, figure = [], ""
for p in sec("Le constat"):
    if p.startswith("Figure."):
        figure = p; continue
    p = clean(p)
    if p:
        t, rest = first_sentence(p)
        constat.append({"titre": t, "texte": rest})
remedier, props = [], []
for p in sec("Comment y remédier"):
    m = re.match(r"^\*\*(.+?)\*\*\s*(.*)$", p, re.S)
    if m:
        props.append({"titre": m.group(1).strip().rstrip("."), "texte": clean(m.group(2))})
    else:
        p = clean(p)
        if p: remedier.append(p)
prog = sec("Comment cela s'inscrit")
rows, conclusion = [], ""
for p in prog:
    if p.startswith("|"):
        for line in p.splitlines():
            cells = [re.sub(r"\\\*|\*", "", c).strip() for c in line.strip().strip("|").split("|")]
            if all(re.fullmatch(r":?-*:?", c) for c in cells):
                continue
            rows.append(cells)
    else:
        conclusion = clean(p)
rows = [r for r in rows if any(r)]
entetes, lignes = rows[0], rows[1:]

data = {
    "source": name,
    "version": version,
    "date": date,
    "gdoc": a.gdoc,
    "edl_outil": EDL_OUTIL,
    "titre": titre,
    "minute": minute,
    "constat": constat,
    "figure": figure,
    "remedier": remedier,
    "propositions": props,
    "programme": {"entetes": entetes, "lignes": lignes},
    "conclusion": conclusion,
}
assert constat and props and lignes, "note structure changed"
with open(os.path.join(HERE, "_data", "note_ia.yml"), "w", encoding="utf-8") as f:
    f.write("# Généré par scripts/build_note_ia.py depuis l'export du Google Doc de la note ; ne pas modifier à la main.\n")
    yaml.safe_dump(data, f, allow_unicode=True, sort_keys=False, width=1000)
print(f"note_ia.yml ({name}, {version}, {date}) : {len(minute)} paragraphes du message, {len(constat)} constats, "
      f"{len(props)} propositions, {len(lignes)} lignes du tableau")
for d in dropped:
    print("  phrase inachevée laissée de côté :", d[:120])
