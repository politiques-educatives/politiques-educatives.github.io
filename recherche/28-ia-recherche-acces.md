---
layout: recherche
title: "Ce que l'IA change dans la formation à la recherche, et ce que coûterait l'accès des doctorants à l'IA"
slug: 28-ia-recherche-acces
sujets: ["formation", "emploi"]
---
{% raw %}

GT Éducation, 22/11/2026. Méthode : `research/26-lacunes-jeunes/PROTOCOLE.md`. Chiffres détaillés et citations dans `ia-ledger.csv`.
Libellés : [P] lu dans la source primaire (page indiquée) ; [S] résumé secondaire nommé ; UNVERIFIED vu seulement dans un résumé de moteur de recherche ou une page non ouverte.

## En bref (pour la note)
- L'IA accélère surtout les tâches de bureau de la thèse : analyse de données, code, rédaction. Elle aide peu pour trouver la question, collecter des données de terrain et vérifier un travail. Avec les capacités de 2026, une étude d'Anthropic estime le gain de production entre x1,35 (arts) et x2,02 (statistique), selon un modèle et une enquête auprès de chercheurs gros utilisateurs (Hermle et al., 2026) [P]. Ce n'est pas une mesure causale.
- Les seules preuves causales viennent d'expériences hors recherche : code 55,8 % plus rapide (Peng et al., 2023) ; rédaction 37 % plus rapide (Noy et Zhang, 2023) ; +14 % de productivité en moyenne et +34 % pour les débutants (Brynjolfsson, Li et Raymond, 2025) [P]. Sur une tâche de recherche (reproduire des articles publiés), l'IA n'a pas fait mieux que les humains seuls et a laissé passer plus d'erreurs graves (Brodeur et al., 2025) [P].
- À l'échelle de la science, on ne voit pas encore de rupture : 2,5 millions d'articles de 2015 à 2025 suivent leurs tendances d'avant 2023 (Bekkerman et al., 2026) [P]. Les chercheurs qui utilisent l'IA publient plus, mais la science se concentre sur moins de sujets (Hao et al., 2026 ; Kusumegi et al., 2025) [P].
- Le risque pour un doctorant : apprendre moins. L'IA sans garde-fou fait baisser de 17 % la note à l'examen passé sans elle (Bastani et al., 2025) [P]. Les étudiants qui font faire leurs exercices à l'IA couvrent plus de sujets mais les comprennent moins (Lehmann, Cornelius et Sting, 2025) [P].
- Accès : en France, le calcul public est gratuit et un doctorant peut déjà demander des heures de GPU sur Jean Zay pour un projet d'IA (GENCI, 2023) [P]. Mais il n'existe aucune licence nationale d'assistant d'IA pour les doctorants. Le rapport du ministère sur l'IA dans le supérieur a même exclu le doctorat de son champ (Pascal et al., 2025, p. 15) [P].
- Coût : 70 000 doctorants (MESR-SIES, 2026) [P] × 20 à 200 dollars par mois = 17 à 168 millions de dollars par an. Une licence d'établissement négociée coûte bien moins : la California State University paie 13 millions de dollars par an pour environ 533 000 étudiants et personnels (NPR, 2026) [S], soit environ 24 dollars par personne et par an (calcul GT).
- Enseigner tôt : une étude trouve que les doctorants qui enseignent progressent plus en méthode de recherche (Feldon et al., 2011) [P]. Mais en France, seuls 6 898 doctorants contractuels avaient une mission d'enseignement en 2024, contre 12 346 sans (DGRH, 2026) [P].

## 1. Ce que l'IA accélère dans la recherche et les études

### 1.1 Mesures directes sur les chercheurs
- **Hermle et al. (2026), « AI for Scientific Discovery: How Researchers Use Claude », Anthropic Institute, 5 nov. 2026** [P]. Données : 207 049 sessions Claude et Claude Code (août-sept. 2026) et une enquête auprès de 528 scientifiques, surtout en sciences de la vie, « active adopters of AI » (p. 5, p. 10).
  - Ce que l'IA fait beaucoup : analyse de données, 33,7 % des sessions Claude et 48,1 % des sessions Claude Code, contre 27,6 % du temps des chercheurs ; rédaction, 32,0 % des sessions contre 16,0 % du temps (p. 9).
  - Ce qu'elle fait peu : collecte de données, 11,5 % des sessions contre 28,6 % du temps (p. 9-10), surtout quand la collecte est physique (clinique, biochimie) ; idées et hypothèses, 4,2 % des sessions contre 7,1 % du temps (p. 10). Les répondants classent ces deux tâches comme les plus importantes pour obtenir des résultats (p. 11).
  - Gain simulé : avec les capacités actuelles et une adoption large, l'IA pourrait prendre 27 % à 52 % du temps de chercheur nécessaire à une étude (médiane 38 %), soit une production multipliée par 1,35 (arts) à 2,02 (statistique) (p. 23-24). Raison des limites : l'IA reste surtout un assistant, le chercheur garde du temps sur presque chaque étape (p. 25). Le travail physique prend 38 % à 41 % du temps dans les sciences de laboratoire, contre 4 % dans le champ médian (p. 25).
  - Comparaison et limites : c'est une projection par un modèle (fonction de production d'idées, Jones 2026), calibrée sur une enquête auprès de gros utilisateurs, pas une expérience. Les auteurs ajoutent que le choix des questions peut rester un goulet (p. 30).
- **Bekkerman, Li, Kargar et Somers (2026), « Large Language Models Have Not Yet Transformed Science », arXiv 2611.22975** [P]. 2,5 millions d'articles en texte intégral, cinq disciplines, 2015-2025 : hors changement de vocabulaire, la plupart des tendances d'avant 2023 continuent, avec peu de ruptures (résumé, p. 1). 796 mots sur 14 484 montent fortement après 2022 (p. 5).
- **Hao, Xu, Li et Evans (2026), Nature 649, p. 1237-1243** [P, résumé arXiv 2412.07727]. 41,3 millions d'articles en sciences de la nature : les scientifiques qui utilisent l'IA publient 3,02 fois plus d'articles, sont 4,84 fois plus cités et deviennent chefs de projet 1,37 an plus tôt. Mais l'IA réduit de 4,63 % l'éventail des sujets étudiés et de 22 % les échanges entre scientifiques. Comparaison entre utilisateurs et non-utilisateurs : sélection possible (les meilleurs adoptent plus tôt).
- **Kusumegi, Yang, Ginsparg, de Vaan, Stuart et Yin (2025), Science 390, p. 1240-1243** [P, résumé arXiv 2601.13187]. 2,1 millions de prépublications : les auteurs qui adoptent l'IA pour rédiger produisent 23,7 % à 89,3 % d'articles en plus selon le champ et l'origine. Mais le lien entre complexité du texte et qualité s'inverse : plus de manuscrits « linguistically complex but substantively underwhelming ». Étude observationnelle (avant/après adoption détectée par un classifieur).
- **Korinek (2023), « Language Models and Cognitive Automation for Economic Research », NBER WP 30957 (publié au JEL)** [P]. 25 usages classés en six domaines : idées, rédaction, recherche bibliographique, analyse de données, code, dérivations mathématiques (p. 1-2). Les LLM servent d'abord à automatiser les « micro tasks » trop petites pour un assistant de recherche humain (p. 2). En 2023, la recherche bibliographique était d'« utilité limitée » à cause des références inventées (p. 15). Témoignage d'expert, pas une mesure ; la mise à jour 2025 n'a pas été lue.

### 1.2 Expériences causales hors recherche (tâches proches de celles d'un doctorant)
| Tâche | Étude | Comparaison | Résultat |
|---|---|---|---|
| Code | Peng, Kalliamvakou, Cihon et Demirer (2023), arXiv 2302.06590 [P] | 95 développeurs, avec ou sans Copilot, même tâche (serveur HTTP) | 55,8 % plus rapide (IC 95 % : 21 % à 89 %) ; gains plus forts pour les moins expérimentés (p. 2) |
| Rédaction | Noy et Zhang (2023), Science 381 [P, version de travail] | 444 diplômés, moitié avec ChatGPT | Temps -0,8 écart-type (10 minutes de moins sur 27, soit -37 %) ; qualité +0,4 écart-type (p. 1, p. 4) |
| Conseil (analyse, rédaction) | Dell'Acqua et al. (2023), HBS WP 24-013 [P] | 758 consultants BCG | Dans la « frontière » de l'IA : +12,2 % de tâches, 25,1 % plus vite, qualité supérieure de plus de 40 %. Hors frontière : 19 points de moins de bonnes réponses (p. 4) |
| Support client | Brynjolfsson, Li et Raymond (2025), QJE 140(2) [P, NBER WP 31161] | 5 179 agents, déploiement progressif | +14 % en moyenne, +34 % pour les novices ; avec l'IA, 2 mois d'ancienneté valent 6 mois sans (p. 2, p. 4) |
| Reproduction d'articles | Brodeur et al. (2025), IZA DP 17645, publié dans PNAS [P] | 288 chercheurs en 103 équipes tirées au sort : humains seuls, assistés par IA, IA pilotée | Humains seuls et équipes assistées réussissent autant ; les humains seuls réussissent 57 points de plus que l'IA pilotée et trouvent plus d'erreurs graves que les deux autres groupes (résumé) |
| Écart d'éducation | Cruces et al. (2026), NBER WP 34851 [S] | 1 174 adultes argentins, tâche de gestion | L'écart entre plus et moins diplômés passe de 0,548 à 0,139 écart-type avec l'IA (résumé de recherche, non lu) |

Leçon pour la note : l'IA fait gagner le plus aux débutants sur les tâches codifiées (Peng ; Brynjolfsson). Un doctorant de première année est ce débutant. Mais hors de la « frontière » de l'IA, elle fait faire des erreurs (Dell'Acqua), et sur la vérification de travaux de recherche elle n'aide pas encore (Brodeur).

### 1.3 Le risque : moins apprendre
- **Bastani et al. (2025), PNAS 122(26), e2422633122** [P, résumé]. Près de 1 000 lycéens turcs, essai randomisé. Pendant les exercices, l'IA améliore les notes de 48 % (ChatGPT simple) et de 127 % (tuteur qui ne donne pas la réponse). À l'examen sans IA, le groupe ChatGPT simple a 17 % de moins que ceux qui ne l'ont jamais eu ; le tuteur à garde-fous évite en grande partie cette perte.
- **Lehmann, Cornelius et Sting (2025), « AI Meets the Classroom », arXiv 2409.09047** [P]. Deux expériences en laboratoire préenregistrées : aucun effet moyen de l'IA sur l'apprentissage. Mais ceux qui lui font faire les exercices couvrent plus de sujets et comprennent moins chacun ; ceux qui lui demandent des explications comprennent mieux. L'IA creuse l'écart entre forts et faibles (résumé, p. 1). Étude de terrain sur deux cours de programmation de master dans une université néerlandaise (p. 6).
- Implication : raccourcir le doctorat parce que l'IA fait les exercices à la place du doctorant serait une erreur. Il faut garder les étapes où le doctorant apprend seul (cours de base, premières preuves, premier code), puis lui donner l'outil.

### 1.4 Ce que l'IA comprime, et ce qu'elle ne comprime pas
| Tâche de thèse | L'IA comprime ? | Preuve |
|---|---|---|
| Revue de littérature | Oui en partie (lecture, synthèse), avec vérification des références | Synthèse de littérature : 6,8 % des sessions Claude (Hermle, 2026, p. 9) ; références inventées en 2023 (Korinek, p. 15) ; adopteurs citent des travaux plus variés (Kusumegi, 2025) |
| Code, nettoyage de données | Oui, le plus | 55,8 % plus rapide (Peng) ; analyse de données surreprésentée (Hermle, p. 9) |
| Rédaction | Oui | -37 % de temps (Noy et Zhang) ; 32 % des sessions (Hermle) ; risque de textes creux (Kusumegi) |
| Trouver la question, les idées | Peu | 4,2 % des sessions contre 7,1 % du temps (Hermle, p. 10) ; goulet possible (p. 30) |
| Terrain, collecte physique, accès aux données | Non | 11,5 % des sessions contre 28,6 % du temps ; 38 % à 41 % de temps physique en laboratoire (Hermle, p. 9-10, 25). Accès aux données administratives : aucune étude trouvée |
| Stratégie d'identification | Non mesuré | Aucune étude trouvée |
| Vérification, arbitrage (referee) | Pas encore | Humains seuls trouvent plus d'erreurs graves (Brodeur, 2025) |

### 1.5 Études sur les doctorants eux-mêmes
- Aucune étude causale publiée sur l'IA et les doctorants ou les assistants de recherche n'a été trouvée.
- Un essai est enregistré : Huang, Long et Pi (Université de Pékin), AEARCTR-0017030, oct. 2025, environ 400 étudiants (doctorat, master, licence) en économie, rédaction d'un projet de recherche avec ou sans IA ; statut « In development », pas de résultat [P].

## 2. Accès au calcul et aux outils d'IA pour les chercheurs

### 2.1 France
- **GENCI, Jean Zay (IDRIS-CNRS)** [P, « Modalités d'accès » v1.15, 17/05/2023]. L'accès au calcul est gratuit, contre publication des résultats (p. 2). Le porteur de projet doit être permanent, postdoctorant ou ingénieur ; mais pour les Accès Dynamiques du comité IA (CT10), il peut être un doctorant ou un stagiaire de M2 (p. 3). Les Accès Dynamiques sont ouverts en permanence, pour un an, réponse en quelques jours à quelques semaines (p. 13). Jean Zay compte 1 456 GPU H100 depuis l'extension de 2025 (UNVERIFIED, presse).
- **Rapport MESR « IA et enseignement supérieur » (Pascal, Taddei, de Falco, Gallié, juillet 2025)** [P]. La mission a exclu le doctorat, « considérant que le doctorat relevait davantage des problématiques liées à la recherche » (p. 15). Constat : les établissements n'ont pas la puissance de calcul pour donner des modèles à tous ; Jean Zay demande une réservation, « souvent avec des mois d'attente » pour les gros travaux (p. 80). Recommandation 17 : des data centers d'inférence souverains, en lien avec le regroupement ILaaS de mutualisation (p. 80-81).
- **Mistral pour l'enseignement supérieur** [S, Le Monde Informatique, 17/06/2025]. Partenariat MESR, AMUE et Mistral AI : test avec plus de 3 000 utilisateurs dans 21 établissements dès septembre 2025 (étudiants, enseignants, administratifs ; les chercheurs ne sont pas cités), objectif 180 établissements, appel d'offres « courant 2026 ». Lancement officiel le 10 février 2026 selon l'AEF (UNVERIFIED). Résultat de l'appel d'offres : non trouvé.
- **Albert (DINUM)** [S, GT `research/07-outil-ia-public.md`]. API interministérielle pour les agents publics, plus de 70 projets et plus de 100 000 requêtes par semaine ; aucun usage pour l'enseignement supérieur ou les doctorants n'est mentionné.
- **Stratégie nationale** (UNVERIFIED, pages officielles vues en résumé) : objectif 2025 de 200 thèses supplémentaires par an en IA ; 9 IA-clusters dotés de 360 M€ sur cinq ans (mai 2024). Aucun bilan trouvé, et aucune mesure d'accès des doctorants à des assistants d'IA.
- **Licences ChatGPT Edu ou Claude for Education d'universités françaises** : aucune trouvée.

### 2.2 Europe, Royaume-Uni, États-Unis
- **EuroHPC, AI Factories** [P, FAQ] : appel « AI for Science » ouvert aux universités et instituts de recherche ; accès gratuit ; en échange, citer la ressource et rendre un rapport. Volumes d'heures : non indiqués sur la FAQ. Les accès « Playground » et « Fast Lane » apparaissent « temporarily closed » sur d'autres pages (UNVERIFIED).
- **Royaume-Uni, AI Research Resource (Isambard-AI, Dawn)** (UNVERIFIED, pages gov.uk et UKRI vues en résumé) : voie « Gateway » ouverte en continu, jusqu'à 10 000 heures GPU sur 3 mois pour un premier projet ; l'appel « AI Open Access » (jusqu'à 8 millions d'heures GPU au total, 50 000 à 1,4 million par projet) est clos.
- **États-Unis, NAIRR pilot (NSF)** (UNVERIFIED) : plus de 800 projets depuis 2024 ; les doctorants peuvent demander avec un parrain enseignant ; projets de 12 mois.

### 2.3 Universités qui donnent un assistant d'IA à tous
| Université | Outil | Public | Prix | Source |
|---|---|---|---|---|
| California State University (23 campus) | ChatGPT Edu | environ 470 000 étudiants et 63 000 personnels | 17 M$ (contrat initial sans appel d'offres), puis 13 M$ par an pendant trois ans | NPR, 25/05/2026 [S]. Seul un quart des étudiants utilisateurs de ChatGPT disent utiliser la version de la CSU |
| Oxford | ChatGPT Edu | tous étudiants et personnels, depuis 2025-26 | gratuit pour l'utilisateur ; prix non publié | ox.ac.uk, 19/09/2025 (UNVERIFIED) |
| LSE | Claude for Education | tous les étudiants, depuis mai 2025 | prix non publié | lse.ac.uk, 2/04/2025 (UNVERIFIED) |

### 2.4 Coût d'un accès individuel pour tous les doctorants français
- Doctorants : 69 971 en 2025-2026 (MESR-SIES, Note Flash n° 21, juillet 2026) [P].
- Prix publics : Claude Pro 20 $ par mois (17 $ en annuel), Claude Max à partir de 100 $ [P, claude.com] ; Mistral Pro 14,99 $, 5,99 $ pour les étudiants [P, mistral.ai] ; ChatGPT Plus 20 $, Pro 100 $ ou 200 $ (UNVERIFIED, aide OpenAI vue en résumé ; nouvelles souscriptions Pro 200 $ suspendues depuis le 10/09/2026).

| Hypothèse | Prix par mois | Coût annuel pour 70 000 doctorants (calcul GT) |
|---|---|---|
| Licence d'établissement, prix CSU | environ 2 $ (24 $ par an) | environ 1,7 M$ |
| Mistral Pro étudiant | 5,99 $ | 5,0 M$ |
| Abonnement standard (Claude Pro, ChatGPT Plus) | 20 $ | 16,8 M$ |
| Abonnement intensif | 100 $ | 84 M$ |
| Abonnement maximal (proposition) | 200 $ | 168 M$ |

- Ordre de grandeur : 200 $ par mois représente moins d'un dixième de la rémunération minimale d'un doctorant contractuel, 2 300 euros brut par mois depuis le 1er janvier 2026 (arrêté du 26 décembre 2022) [P] (taux de change non appliqué).
- Les prix CSU ne se transposent pas tels quels : licence de base, négociée pour 533 000 personnes, et faible usage réel. Un doctorant qui code avec un agent consomme bien plus qu'un étudiant de licence.

## 3. Enseigner tôt et alléger les cours

### 3.1 Ce que dit la recherche
- **Feldon et al. (2011), Science 333, p. 1037-1039** [P]. 95 doctorants débutants en sciences, trois universités : ceux qui enseignent et font de la recherche progressent plus, en un an, pour formuler des hypothèses testables et concevoir des expériences valides que ceux qui font seulement de la recherche (comparaison avant/après avec contrôles ; pas de tirage au sort).
- **Bettinger, Long et Taylor (2016), Economics of Education Review 52, p. 63-76** [P, résumé]. Ohio, 12 universités publiques, variable instrumentale (disponibilité des enseignants titulaires) : les étudiants dont le premier cours est fait par un doctorant choisissent plus souvent cette matière ; les doctorants qui enseignent plus souvent finissent plus tôt et sont plus souvent recrutés par une université.
- **Ehrenberg et Mavros (1995), Journal of Human Resources 30(3), p. 581-609** [P, résumé]. Cornell, quatre disciplines dont l'économie, 25 ans de cohortes : à capacités égales, les doctorants financés par une bourse ou un poste d'assistant de recherche finissent plus souvent et plus vite que ceux financés par un poste d'assistant d'enseignement. Contre-point à Bettinger : beaucoup d'enseignement peut ralentir la thèse.

### 3.2 France
- Contrat doctoral : trois ans ; activités complémentaires (dont l'enseignement) limitées à un sixième du temps de travail, soit 64 heures équivalent TD par an ou 32 jours d'autres missions, payées en plus (décret n° 2009-464 modifié en 2016, selon Sorbonne Université) [S].
- En 2024, 6 898 doctorants contractuels avaient une mission d'enseignement ; 12 346 n'en avaient pas (DGRH, Note n° 3, 2026, p. 2) [P], soit 36 % avec enseignement (calcul GT).
- Durée réelle : 42 % des thèses soutenues en 2025 l'ont été en moins de 40 mois ; en sciences humaines et sociales, 11 % seulement, et 65 % en 52 mois ou plus (MESR-SIES, 2026, p. 1) [P]. 79 % des inscrits en première année ont un financement dédié (p. 2) [P].
- Pas de cours obligatoires lourds en doctorat en France : la formation de type « deux ans de cours » se fait en master. La comparaison pertinente est donc master (2 ans) + thèse (3 à 4,5 ans) contre le doctorat américain.

### 3.3 Comparaisons
- **États-Unis, économie** [P, NCSES, SED 2023, tableau 8-13] : 1 393 docteurs en 2023 ; âge médian au doctorat 31,8 ans ; 9,0 ans après la licence ; 7,8 ans après l'entrée en études graduées ; 5,8 ans après l'entrée en doctorat. Toutes disciplines : 5,7 ans après l'entrée en doctorat (tableau 1-12).
- **MIT, économie** [P] : deux ans de cours (au moins 10 des 12 demi-semestres du tronc commun, deux champs majeurs à finir avant la fin de la deuxième année, deux champs mineurs, un cours de recherche en deuxième année) ; enseigner au moins une fois, obligatoire pour les entrants depuis 2025, entre la troisième et la cinquième année.
- **Royaume-Uni** (UNVERIFIED) : les doctorants financés par l'UKRI peuvent enseigner s'ils le veulent, rémunérés, avec une recommandation d'au plus six heures par semaine (pages de Sheffield et UCL vues en résumé).

## Ce qui a été cherché sans résultat
- Étude causale de l'effet de l'IA sur la productivité des doctorants ou des assistants de recherche (seul un essai enregistré, sans résultat).
- Étude de l'effet de l'IA sur le nettoyage de données de recherche ou sur la qualité des revues de littérature, en conditions contrôlées.
- Étude sur l'IA et la stratégie d'identification, ou l'accès aux données administratives.
- Licence nationale ou d'université française d'assistant d'IA pour les doctorants ; bilan de l'expérimentation Mistral ESR ; résultat de l'appel d'offres 2026.
- Prix par siège de ChatGPT Edu ou Claude for Education (non publics).
- Évaluation d'une réforme qui raccourcit le doctorat ou allège les cours grâce à l'IA : aucune.
- Effet causal de l'enseignement en première année de doctorat sur la durée de la thèse en France : rien trouvé.

## À vérifier
- Chiffres de la page Légifrance du décret 2009-464 (64 h ETD, un sixième) : lus via une page d'université, pas sur Légifrance (accès refusé).
- Hao et al. et Kusumegi et al. : seuls les résumés arXiv ont été lus.
- Dell'Acqua, Brynjolfsson et al. : pages du PDF de la version de travail, pas de la version publiée.
- Royaume-Uni (AIRR, UKRI 6 heures), NAIRR, Oxford, LSE, ChatGPT : vus en résumé, à ouvrir avant citation.
- Mise à jour 2025 de Korinek (agents d'IA pour la recherche) : non lue.
{% endraw %}
