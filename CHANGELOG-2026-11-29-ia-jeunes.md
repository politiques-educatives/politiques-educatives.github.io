# 29/11/2026 · Note « L'IA et les jeunes » v30 et ses preuves sur le site (non publié)

Section « L'IA et l'emploi des débutants » (thème Orientation et emploi, `#orientation/ia`).

## Ce qui change
- **La note v29** (Google Doc du 28/11/2026) remplace la v18 : bloc « La note » dans « Pour aller plus loin » (message en une minute, quatre propositions, tableau « Comment elles s'inscrivent dans le programme », constat et « Comment y remédier »), avec les liens « Lire et commenter la note (Google Doc) » et « Composer le discours d'une minute ». Entrée de la liste des notes : Google Doc, sans PDF (`_data/notes.yml`, clé `lien`). La v18 PDF passe dans « Tout le reste du thème ».
- **Composer le discours d'une minute** : lien vers l'outil public (https://claude.ai/artifact/AfVnMRYT8GdaXnijxaC8Yp) sous « Éléments de langage » (`edl_outil` dans `sections.yml`).
- **Toutes les preuves de la note, en une phrase** : 119 sources du registre du 28/11, filtrables par thème (8 thèmes) et « vérifiées seulement », chacune avec son statut (vérifié 71, à vérifier 40, secondaire 8) et un lien vers le dossier de recherche quand il est publié ; plus les 5 affirmations à ne pas faire faute de preuve. Laissés de côté : les positions des candidats (thème I), la note d'une conversation privée, un résumé marqué « ne pas republier », une chronique transcrite à la main.
- **13 dossiers de recherche publiés** sous `/recherche/` : 23 (veille IA et jeunes), 25 (aides à l'embauche des jeunes : preuves causales ; institutions françaises), 27 (forward deployed engineers : synthèse ; compétences et séniorité), 28 (IA, recherche et accès des doctorants), 30 (seniors et juniors ; apprendre plus vite), 35 (égalité des chances et orientation), 38 (liberal arts), 39 (signaux d'embauche), 41 (adoption de l'IA et embauche), 42 (révolutions techniques passées). Rattachés à `ia` (10), `jeunes` (25 ×2, 39), `orienter` (35), `bac` (38). Sections retirées à la publication : liens au livret d'un candidat, « propositions candidates », options Boussole à arbitrer ; en-têtes de travail (chemins de fichiers) retirés.
- **5 fiches de sources** (`sources.yml`) pour les études citées par la note qui manquaient : Aghion et al. 2025 (vérifié), CAE Note n° 94 (vérifié, sans lien : URL à ajouter), Feigenbaum et Gross 2024 (vérifié), Dauth et al. 2021 (vérifié), Goldin et Katz 2008 (secondaire, résumé officiel seulement).
- **Mise à jour v30 (29/11/2026, après-midi)** : texte repris du Doc v30 (`../notes/ia-jeunes-emploi/2026-11-29-note-v30-gdoc.md`) : six propositions dont « Les meilleurs outils pour nos chercheurs et nos étudiants » et « Des ingénieurs de l'IA dans chaque université », tableau à six lignes, paragraphe « ce qui marche pour l'emploi des jeunes ». Dossier 29 (calcul et outils d'IA pour les universités) publié et rattaché à `ia` (14 dossiers au total). 9 fiches de plus : Ahmed, Wahed et Thompson 2023 (secondaire, résumé des auteurs), Besiroglu et al. 2024, Ahmed et Wahed 2020 (document de travail), Gofman et Jin 2024 (pages de la version de travail), CNRS 2024 Jean Zay, Pascal et al. 2025, Cahuc, Carcillo et Le Barbanchon 2019, Coquet OFCE PB 135, Cahuc et Hervelin (toutes vérifiées sauf mention). Sans lien faute d'URL lue : Gofman et Jin, Pascal et al., Coquet. L'entrée de la liste des notes devient `note-ia-jeunes-v30`.
- `build_recherche.py` : filtre de noms étendu (mots entiers), retrait de l'en-tête YAML des sources.

## Mettre à jour le texte de la note (après une modification du Google Doc)
1. Exporter le texte du Doc dans `../notes/ia-jeunes-emploi/<AAAA-MM-JJ>-note-<vNN>-gdoc.md` (connecteur Google Drive, `read_file_content`).
2. `python3 scripts/build_note_ia.py --date <date de la version>` (prend le dernier `*-gdoc.md` ; imprime les phrases inachevées laissées de côté).

## Publier (avec le feu vert d'Adrien)
```
python3 scripts/build_recherche.py && python3 scripts/build_note_ia.py --date 2026-11-29 && python3 scripts/build_preuves_ia.py && python3 scripts/check_sections.py
git add -A . && git commit -m "Note IA et jeunes v30, ses preuves et 14 dossiers de recherche" && git push
```
Jekyll n'est pas installé en local : rendu vérifié sur un aperçu sans Jekyll (contenu de la section lu dans le DOM de Chrome) ; la capture d'écran est restée blanche en mode headless.
