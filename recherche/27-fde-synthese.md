---
layout: recherche
title: "27 · Les « Forward Deployed Engineers » (FDE) : offres en France, compétences, séniorité, conséquences pour l'orientation (22/11/2026)"
slug: 27-fde-synthese
sujets: ["emploi", "orientation"]
---
{% raw %}

Déclencheur et règles : `CONTEXTE.md`. Trois volets :
| Fichier | Contenu |
|---|---|
| `fde-offres-france.md`, `fde-offres-france.csv`, `collecte/` | 84 offres en France (72 ouvertes le 22/11), comparaison le même jour France / Royaume-Uni / États-Unis sur 47 employeurs |
| `fde-competences-seniorite.md`, `fde-ledger.csv` | Le métier à l'international : origine (Palantir), compétences, séniorité, salaires, durabilité, lien avec la littérature IA et débutants (42 chiffres) |
| `fde-implications-boussole.md` | Formations françaises qui y mènent (InserSup), preuves sur l'association technique + relationnel, 7 options pour la Boussole, messages d'orientation par niveau |

## Ce qu'on retient
1. **Un métier en forte hausse, mais petit.** Environ 1 500 offres FDE ouvertes dans le monde, 4,6 fois plus qu'un an plus tôt (TrueUp, via Rachitsky, 10/11/2026), en partie des « sales engineers » renommés ; à comparer à environ 113 000 embauches annuelles d'ingénieurs logiciels aux États-Unis. Le 22/11, sur 47 employeurs tech et IA à pages carrières publiques : 25 offres FDE au sens strict en France (3,1 % de leurs offres ; Mistral en publie 13), 56 au Royaume-Uni, 211 aux États-Unis. Échantillon non représentatif du marché français.
2. **Un métier de milieu de carrière, pas une porte d'entrée.** Offres françaises : expérience médiane de 5 ans quand elle est indiquée, 4 stages et 2 postes juniors sur 72. International : parmi les offres qui précisent, 60 % demandent 3 à 5 ans, 12 % 0 à 2 ans (Bloomberry) ; Palantir est l'exception qui embauche des jeunes diplômés. 45 % des FDE étaient ingénieurs logiciels avant. Ce n'est donc pas un contre-exemple, à grande échelle, au constat « l'IA ferme la porte d'entrée » (Palladino, Bergeaud et al., 2026).
3. **Ce que demandent les offres : la relation client avant tout.** En France, 89 % demandent du travail direct avec les clients, 86 % de la communication avec des dirigeants ; côté technique, agents 64 %, Python 60 %, API 51 %, LLM 47 %. 54 % ne citent aucun diplôme ; celles rédigées en français citent bac+5 ou grande école ; aucune ne cite un BUT ou l'alternance. Salaire affiché en France : 50 à 90 k€ (non-manager) ; médiane des fourchettes américaines 200 à 300 k$.
4. **L'assemblage dure plus que le titre.** Coder + comprendre un client + connaître un domaine : c'est l'assemblage que la littérature valorise (maths et compétences sociales complémentaires, Deming 2017 ; Weinberger 2014 ; le savoir propre à une technologie s'use vite, Deming et Noray 2020). Le titre FDE peut changer ou disparaître.
5. **En France, la voie la plus proche : la double compétence et l'expérience en entreprise.** Master MIAGE : 75,1 % d'emploi salarié à 30 mois et 2 690 € de salaire médian, contre 69,5 % et 2 370 € pour l'ensemble des masters (InserSup, diplômés 2021 ; descriptif) ; 58 % de ses diplômés passés par l'alternance. Un stage pendant les études : environ +6 % de salaire en Allemagne (Margaryan et al., 2022, causal).

## Messages d'orientation
Seconde : garder des maths, essayer le code (NSI, projet). Terminale : regarder les formations à double compétence et la part d'alternance. Licence : ajouter un domaine à la technique ; faire un stage long ou une alternance face à des clients ou des utilisateurs. Pour tous : viser un assemblage durable, pas un titre à la mode ; le FDE se gagne en général après 3 à 5 ans de métier.

## Mise à jour du 22/11 (deuxième passe : `fde-offres-france-complement.md`, `fde-verification.md`, `verification-42pc.md`)
- **Offres en France : au moins 116 postes FDE au sens strict, chez 84 employeurs** (contre 35 au premier passage) : France Travail (28 résultats, environ 22 postes uniques), APEC (19 résultats, surtout les mêmes), LinkedIn sans compte (93 annonces avec « FDE » dans le titre ; minimum, LinkedIn masque une partie des résultats). Mistral n'en représente plus que 12. Sur France Travail et l'APEC, 17 des 21 nouveaux postes viennent d'ESN, de cabinets de conseil ou de recruteurs (Alten, Klanik, SII, Talan, Wavestone, Forvis Mazars…) ; LinkedIn ajoute des start-up françaises de l'IA et trois grands groupes hors tech (CMA CGM, Allianz Technology, Magnum).
- **Séniorité revue** : expérience médiane demandée 4 ans ; 8 postes juniors et 4 stages. Diplôme : bac+5 quand il est cité. Salaires affichés (France Travail, APEC) : 36 à 145 k€, surtout 45 à 90 k€.
- **APEC [P]** : offres de développeurs passées de 31 330 en 2022 à 12 690 en 2025 (Apec, « Les métiers cadres porteurs », édition 2026, p. 10).
- **Vérification des chiffres internationaux** : 34 sur 43 confirmés à la source (libellés [P]) ; corrigés : Anthropic demande 8 ans et plus à Paris et 4 ans et plus à Londres (pas 3) ; Ramp 3 ans « souhaités » ; la donnée Lightcast vient de Dice ; SignalFire +30 % = hausse de la part des FDE dans les embauches d'ingénieurs depuis 2022. Introuvables (payants) : FT +800 %, WSJ, Business Insider, Indeed Inde. La conclusion tient : métier en hausse, petit, surtout de milieu de carrière.
- **« -42 % » de la carte `info` : exact, mais mal sourcé et incomplet** : embauches en CDI de développeurs et ingénieurs informatiques de 21-29 ans (PCS 388A, 478A), fin 2022 à début 2026, contre -11 % dans les métiers moins exposés ; document de travail LIFT 2026-02, graphique 3, p. 6 (absent du Bloc-notes Éco n° 463). Phrase corrigée dans `site/build_data.py` et les deux `data.js` (local, non publié).
- **Tracker LIFT** : données publiques, sans catégorie FDE ; ses chiffres de synthèse (dont « 111 au dernier trimestre », repris dans la revue vivante) ne concordent pas avec sa propre série mensuelle : à revérifier avant toute nouvelle citation.

## Limites
Offres : LinkedIn sans compte ne montre qu'une partie des résultats ; comptages = minimum. Pas de données d'insertion pour 42 et Epitech. Plusieurs chiffres internationaux de presse sont de seconde main (voir `fde-ledger.csv`).
{% endraw %}
