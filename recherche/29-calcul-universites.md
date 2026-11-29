---
layout: recherche
title: "29 · Calcul et outils d'IA pour les universités, ingénieurs IA intégrés (29/11/2026)"
slug: 29-calcul-universites
sujets: ["formation", "emploi"]
---
{% raw %}

GT Éducation, note « L'IA et les jeunes ». Deux propositions :
(A) accès subventionné des universités et des chercheurs au calcul et aux assistants d'IA payants ;
(B) des ingénieurs IA intégrés aux universités (« forward deployed engineers » du supérieur), sur le modèle des Research Software Engineers (RSE) britanniques.

Déjà fait, non refait : `research/28-raccourcir-formations/ia-recherche-acces.md` (Jean Zay et accès gratuit, rapport Pascal et al. 2025, pilote Mistral-AMUE, CSU, 69 971 doctorants, prix publics des abonnements) et `research/27-fde-forward-deployed-engineers/README.md` (salaires FDE en France).

Libellés : [P] lu dans la source primaire (page ou URL indiquée, consultée le 29/11/2026) ; [S] source secondaire nommée ; UNVERIFIED vu seulement dans un résumé de moteur de recherche. « calcul GT » = calcul du groupe.

## En bref
- Le calcul est passé du côté de l'industrie. En 2020, près de 70 % des docteurs en IA partent dans l'industrie, contre 21 % en 2004 ; l'industrie produit 96 % des plus gros modèles en 2021 (Ahmed, Wahed et Thompson, 2023) [S, résumé des auteurs]. La part des grands modèles issus de laboratoires académiques passe d'environ 65 % au début des années 2010 à environ 10 % au début des années 2020 (Besiroglu et al., 2024, p. 2) [P].
- Le manque de calcul fait reculer les universités moyennes. Après l'essor du deep learning en 2012, les universités classées 301 à 500 publient environ 25 % d'articles de moins que leur contrefactuel dans les grandes conférences d'IA ; les 50 premières en publient 40 de plus par an et par conférence (Ahmed et Wahed, 2020, p. 4 et 24, contrôle synthétique) [P].
- Le départ des professeurs coûte aux étudiants. Quand des professeurs titulaires d'IA quittent l'université, leurs étudiants créent moins de start-up d'IA (environ -5 % pour un écart-type) et lèvent 20 % de fonds en moins (Gofman et Jin, 2024, version de travail p. 3-4) [P].
- Preuve causale sur le calcul : une seule étude récente, sur les premiers ordinateurs (1950-1970). L'installation d'un ordinateur dans une université augmente les publications de 15 % et les citations de 22 % dans les sous-champs exposés des sciences physiques (Aldighieri et Malpassi, 2026, diapositive 4) [P, document de travail non publié].
- Ingénieurs de recherche (RSE) : aucune étude causale de leur effet sur la production scientifique n'a été trouvée.
- Précédents : États-Unis, NAIRR, 2,6 milliards de dollars demandés sur six ans [P] ; Royaume-Uni, plus d'un milliard de livres pour multiplier par 20 l'AIRR d'ici 2030 [P] ; Canada, 2 milliards de dollars canadiens [P] ; Union européenne, RAISE, 107 millions d'euros [P]. France : extension de Jean Zay, 40 millions d'euros [P] ; Alice Recoque, environ 355 millions d'euros [P] ; AI Factory France, 30,7 millions d'euros sur trois ans [P].

## 1. Pourquoi c'est important : le fossé du calcul

| Chiffre | Source | Page / URL | Libellé |
|---|---|---|---|
| « In 2020, nearly 70% of AI Ph.D. holders were recruited by industry, up from only 21% in 2004 » | Ahmed et Thompson, Brookings, 5/12/2023, résumant Ahmed, Wahed et Thompson (2023), Science 379(6635) | brookings.edu/articles/what-should-be-done-about-the-growing-influence-of-industry-in-ai-research/ | [S] (article Science payant, non lu ; résumé par ses auteurs) |
| Industrie : 96 % des plus gros modèles d'IA en 2021, contre 11 % en 2010 ; modèles 29 fois plus grands que ceux du monde académique en 2021 | idem | idem | [S] |
| Embauches de chercheurs en IA par l'industrie multipliées par 8 depuis 2006, effectif académique à peu près stable | idem ; MIT Sloan, 18/05/2023 | mitsloan.mit.edu/ideas-made-to-matter/study-industry-now-dominates-ai-research | [S] |
| Agences fédérales américaines hors défense : 1,5 Md$ pour la recherche académique en IA en 2021 ; Google a dépensé autant en 2019 pour DeepMind seul | MIT Sloan, idem | idem | [S] |
| Grands modèles (quartile supérieur de calcul) issus de laboratoires académiques : environ 65 % au début des années 2010, environ 10 % au début des années 2020 ; équipes purement industrielles : environ 81 % en 2022 | Besiroglu, Bergerson, Michael, Heim, Luo et Thompson (2024), « The Compute Divide in Machine Learning », arXiv 2401.02452 | p. 2 | [P] |
| Le plus gros modèle académique (ProtT5-XXL, supercalculateurs d'Oak Ridge) a utilisé moins de 1 % du calcul du plus gros modèle industriel | idem | p. 2 | [P] |
| Dans les articles de NeurIPS, les équipes industrielles déclarent un matériel 5 fois plus puissant ; environ 30 % ont mieux que la meilleure équipe académique | idem | p. 3 | [P] |
| Une hausse de 10 % des mots liés au calcul dans les résumés va avec une baisse de 1,73 % de la part des articles purement académiques du sujet (2012-2021) | idem | p. 3 | [P], corrélation |
| Après 2012, universités classées 1 à 50 : +40 articles par an et par conférence ; classées 201 à 300 : -14 ; 301 à 500 : -5 (environ -25 % par rapport au contrefactuel) | Ahmed et Wahed (2020), « The De-democratization of AI », arXiv 2010.15581, contrôle synthétique généralisé, 171 394 articles, 57 conférences | p. 4 ; p. 24 | [P], document de travail |
| 211 départs (totaux ou partiels) de professeurs d'IA entre 2004 et 2018 en Amérique du Nord (149 vers l'industrie, 62 pour créer une start-up) ; 1 en 2004, 40 en 2017 et en 2018 | Gofman et Jin (2024), Journal of Finance 79(1), p. 631-667 ; version de travail du 31/07/2022 | VT p. 3 et p. 14 (section B.3) | [P], version de travail |
| Un écart-type de plus de départs de professeurs titulaires, 4 à 6 ans avant le diplôme : environ -5 % d'entrepreneurs en IA parmi les diplômés, -20 % de fonds levés en amorçage (1,66 M$ de moins que la moyenne) ; pas d'effet des départs récents ni des non-titulaires | idem | VT p. 3-4 | [P] |

Lecture : le calcul et les professeurs sont deux goulets distincts. L'étude de Gofman et Jin dit que l'université transmet un savoir que les étudiants ne trouvent pas en ligne ; la proposition (B) y répond en partie (garder des experts dans l'université), la proposition (A) répond au premier goulet.

## 2. Preuves que l'accès au calcul ou à des ingénieurs augmente la production scientifique

| Chiffre | Source | Page / URL | Libellé |
|---|---|---|---|
| Installation d'un ordinateur dans une université américaine (1950-1970), triple différence : sciences physiques +15 % de publications et +22 % de citations dans les sous-champs exposés ; sciences sociales +10 % et +32 % ; pas d'arbitrage quantité-qualité | Aldighieri et Malpassi (2026), « Technological Breakthroughs and the Progress of Science: Evidence from Early Computers », Northwestern, diapositives LSE du 13/05/2026 | p-aldighieri.github.io/files/2026-05-13_Computers_and_Science_LSE.pdf, diapositive 4/31 | [P], document de travail non publié |
| Les effets croissent avec l'intensité de calcul d'avant 1950 : 90e contre 10e centile, +31 % contre +17 % de publications | idem | diapositive 4/31 | [P] |
| Calcul haute performance local et efficacité de la recherche : effet dans certaines disciplines (chimie, physique), pas dans d'autres (informatique, économie) | Apon et al. (2015), Empirical Economics 48(1), p. 283-312 | econpapers.repec.org/RePEc:spr:empeco:v:48:y:2015:i:1:p:283-312 | UNVERIFIED (résumé seulement ; analyse d'efficacité, pas causale) |
| Effet causal des RSE ou ingénieurs intégrés sur la production scientifique | aucune étude trouvée ; une étude en cours (Bock, Sutherland et al., ICSE SERS 2026 : 39 RSE, 1 018 scientifiques, 54 projets) ne donne que des résultats préliminaires | conf.researchr.org (SERS 2026) | UNVERIFIED |

Preuve indirecte pour (B), déjà au dossier : l'IA fait gagner le plus aux débutants sur les tâches codifiées (Peng et al., 2023 ; Brynjolfsson, Li et Raymond, 2025), mais hors de sa « frontière » elle fait faire des erreurs (Dell'Acqua et al., 2023) : voir `28-raccourcir-formations/ia-recherche-acces.md`, section 1.2. Un ingénieur qui sait où passe la frontière est l'argument, pas une preuve mesurée.

## 3. Précédents étrangers et budgets

| Chiffre | Source | Page / URL | Libellé |
|---|---|---|---|
| NAIRR : 2,6 Md$ sur une première période de six ans, dont 2,25 Md$ pour les fournisseurs de ressources ; puis 750 M$ tous les deux ans pour renouveler | NAIRR Task Force, rapport final, janvier 2023 | nsf-gov-resources.nsf.gov/files/NAIRR-TF-Final-Report-2023.pdf, p. 8 et p. 60-61 (pages du PDF) | [P] |
| Le rapport demande que chaque fournisseur prévoie du personnel de support aux utilisateurs | idem | p. 46, p. 55 | [P] |
| Pilote NAIRR lancé en janvier 2024 ; environ 100 M$ d'apports en nature de 28 partenaires privés ; plus de 600 projets, plus de 6 000 étudiants | NSF, « NAIRR 2 Year Progress Update » | nsf-gov-resources.nsf.gov/files/NAIRR-2-Year-Progress-Update.pdf, p. 3 | [P] |
| Exemples d'apports : 20 M$ de crédits Azure ; 30 M$ dont 24 M$ de calcul NVIDIA ; jusqu'à 1 M$ de crédits de modèles et 250 000 $ de comptes ChatGPT (OpenAI) ; API Claude pour 10 chercheurs (Anthropic) | idem | p. 18-19 | [P] |
| Plus de 1 020 projets de recherche soutenus, 113 « NAIRR Classroom awards » | nairrpilot.org | nairrpilot.org | [P], page non datée |
| Royaume-Uni : jusqu'à 2 Md£ d'ici 2030, dont plus d'1 Md£ pour multiplier par 20 l'AI Research Resource (AIRR) et jusqu'à 750 M£ pour un supercalculateur à Édimbourg ; AIRR à 420 exaFLOP d'IA | DSIT, « UK Compute Roadmap », juillet 2025 | assets.publishing.service.gov.uk/media/68791dc82bad77c3dae4dddb/uk_compute_roadmap_print-version.pdf, p. 6, 11, 12 | [P] |
| La feuille de route prévoit de « continuer à investir » dans les programmes pour les RSE | idem | p. 15 | [P] |
| UKRI : 5 réseaux « Digital Research Technical Professional (DRTP) Skills NetworkPlus », 9 M£ au total (18/07/2025) | UKRI | ukri.org/news/government-and-ukri-launch-compute-roadmap/ | [P] |
| EPSRC et UKRI DRI : 16 M£ pour 11 projets en faveur des personnels techniques de recherche, dont les RSE (18/03/2024) | UKRI | ukri.org/news/new-funding-to-support-research-technical-professionals/ | [P] |
| Bourses EPSRC pour RSE : 7 lauréats en 2016, 4 en 2017 ; appel 2020 jusqu'à 4,5 M£ pour 4 à 8 bourses | Software Sustainability Institute ; UKRI | software.ac.uk ; ukri.org/opportunity/research-software-engineer-fellowships-2020 | UNVERIFIED |
| Nombre de RSE au Royaume-Uni | non trouvé. Society of RSE : 649 membres en janvier 2023 (lettre de la société), « 700+ » en 2024 | society-rse.org | UNVERIFIED |
| Canada : stratégie de 2 Md$ CA (budget 2024) : jusqu'à 700 M$ (AI Compute Challenge), jusqu'à 1 Md$ (calcul public), jusqu'à 300 M$ (AI Compute Access Fund, pour les PME) | ISDE Canada, communiqué du 5/12/2024 | canada.ca/en/innovation-science-economic-development/news/2024/12/... | [P] |
| Access Fund : premiers 66 M$ pour 44 projets de PME (mai 2026) | ISDE Canada | canada.ca, communiqué de mai 2026 | UNVERIFIED |
| UE, RAISE : pilote de 107 M€ (Horizon Europe), lancé le 3 novembre 2025 | Commission, Espace européen de la recherche | european-research-area.ec.europa.eu/news/commission-launches-resource-ai-science-europe-raise | [P] |
| UE : 600 M€ d'Horizon Europe pour l'accès des chercheurs au calcul ; 58 M€ pour réseaux d'excellence et réseaux doctoraux | Stratégie européenne de l'IA dans la science | research-and-innovation.ec.europa.eu/.../european-ai-science-strategy_en | UNVERIFIED (page non ouverte) |
| EuroHPC : 6 nouvelles AI Factories (dont la France), environ 485 M€ d'investissement européen et national (12/03/2025) | Commission | digital-strategy.ec.europa.eu/en/news/second-wave-ai-factories-set-drive-eu-wide-innovation | [P] |
| Estonie, TI-Hüpe (AI Leap) : 20 000 lycéens (classes de 10e et 11e) et 3 000 enseignants dès le 1/09/2025 ; 38 000 élèves et 2 000 enseignants de plus en septembre 2026 ; négociations avec OpenAI et Anthropic | Ministère de l'Éducation estonien, 25/02/2025 | hm.ee/en/news/estonia-announces-groundbreaking-national-initiative-ai-leap-programme-bring-ai-tools-all | [P] |
| Estonie : coût du programme | non publié dans les sources trouvées | | non trouvé |

## 4. France

| Chiffre | Source | Page / URL | Libellé |
|---|---|---|---|
| Extension de Jean Zay : 40 M€ (France 2030) ; 1 456 GPU H100 ; puissance de 36,85 à 125,9 PFlop/s ; plus de 1 000 projets d'IA dès 2023 | CNRS, communiqué du 28/03/2024 | cnrs.fr/en/press/genci-and-cnrs-choose-eviden-make-jean-zay-supercomputer-one-most-powerful-france | [P] (le GT notait « 1 456 H100 » UNVERIFIED ; désormais vérifié) |
| Plus 10 M€ pour le programme national de recherche en IA et les communautés IA | idem | idem | [P] |
| Alice Recoque (exascale) : environ 355 M€ au total, 50 % EuroHPC, 50 % France, Pays-Bas et Grèce ; installation à partir de 2026 | Commission, 18/11/2025 | digital-strategy.ec.europa.eu/fr/news/alice-recoque-europes-second-exascale-supercomputer-its-way | [P] |
| AI Factory France (AI2F) : 30,7 M€, 3 ans, 20 partenaires ; renforce le support technique GENCI et des 3 centres (CINES, IDRIS, TGCC) ; guichet unique début 2026 ; Alice Recoque prévue fin 2026 | GENCI, communiqué du 5/11/2025 | genci.fr/sites/default/files/brique/fichier/11-2025/CP_AI2F_Quater_docx.pdf | [P] |
| IA-clusters : 9 lauréats, 360 M€ de France 2030 sur cinq ans (21-22/05/2024) | MESR | enseignementsup-recherche.gouv.fr/fr/france-2030-l-ia-comme-un-accelerateur-et-un-differentiateur-d-innovation-96213 | UNVERIFIED (site du ministère inaccessible depuis l'outil ; montants par lauréat vus en résumé) |
| Équipe « Support aux utilisateurs IA » de l'IDRIS : « une douzaine d'ingénieurs » | offre d'emploi CNRS reprise par jobijoba (page retirée) | jobijoba.com | UNVERIFIED |
| GENCI : demande « chroniquement supérieure » à l'offre ; saturation de Jean Zay d'un facteur 5 | GENCI, « 2025 année charnière » | genci.fr (PDF 03-2026) | UNVERIFIED |
| Expérimentation Mistral ESR (AMUE) : 540 « parts » pour 180 établissements adhérents ; 515 attribuées à 72 établissements au 9/02/2026 ; 47 établissements dans l'« Alliance Mistral » ; 45 millions de jetons par part sur 300 jours | AMUE, webconférence du 10/02/2026 | observatoire-ia-formation.univ-amu.fr/not-s3-storage/MISTRAL_ESR_-_webconf_du_10_fevrier_2026_Vdef.pdf, p. 10, 13 | [P] |
| Appel d'offres : accord-cadre « IA générative souveraine », appel d'offres européen, construction à partir du printemps 2026 (sourcing) ; mono ou multi-attributaire « à définir » ; pas de prix | idem | p. 7-8 | [P]. Résultat de l'appel d'offres : non trouvé |
| ILaaS : consortium d'établissements qui mutualise l'inférence ; 5 nœuds en 2025, 17 contributeurs | idem | p. 15 | [P] |
| Universités et assimilés : 70 (33 pluridisciplinaires avec santé, 20 hors santé, 5 scientifiques ou médicales, 4 droit-économie, 8 lettres-SHS) | MESR, jeu « Principaux établissements d'enseignement supérieur », version du 26/02/2025 | data.enseignementsup-recherche.gouv.fr, champ typologie_d_universites_et_assimiles | [P], comptage GT |
| Étudiants des universités publiques, rentrée 2025 : 1 578 097 | MESR-SIES, Atlas régional des effectifs, niveau « Pays » | data.enseignementsup-recherche.gouv.fr, jeu fr-esr-atlas_regional-effectifs-d-etudiants-inscrits | [P], somme GT |
| Ensemble du supérieur 2025-2026 : 3,05 millions ; universités : 1 672 900 | MESR-SIES, Note Flash n° 17, juillet 2026 | enseignementsup-recherche.gouv.fr | UNVERIFIED (site inaccessible ; écart avec l'Atlas à expliquer, périmètre) |
| Doctorants 2025-2026 : 69 971 | MESR-SIES, Note Flash n° 21, juillet 2026 | déjà au dossier 28 | [P] |
| Enseignants-chercheurs titulaires 2024 : environ 55 420, sur 92 690 enseignants du supérieur public | DGRH, Note n° 3, 2026 | enseignementsup-recherche.gouv.fr | UNVERIFIED (vu en résumé) |

## 5. Prix unitaires

| Chiffre | Source | Page / URL | Libellé |
|---|---|---|---|
| AWS, p5.48xlarge (8 H100), à la demande, US East : 55,04 $ de l'heure, soit 6,88 $ par GPU-heure | AWS, liste publique des prix EC2, publiée le 24/11/2026 | b0.p.awsstatic.com/pricing/2.0/meteredUnitMaps/ec2/USD/current/ec2-ondemand-without-sec-sel/... | [P], calcul GT pour le prix par GPU |
| Lambda, HGX H100 (8 GPU) : 4,59 $ par GPU-heure ; HGX B200 : 7,69 $ | Lambda | lambda.com/pricing | [P] |
| Claude for Education : 216 $ par utilisateur et par an (siège standard), 600 $ (premium) | UT Dallas, page de service informatique | atlas.utdallas.edu/TDClient/30/Portal/Requests/Service/578/Claude-for-Education | [P], tarif interne d'une université |
| ChatGPT Edu et Claude à Stanford : standard sans frais pour enseignants, personnels et étudiants (payé centralement) ; premium 51,50 $ par mois sur la durée du contrat, 125 $ au mois | Stanford UIT, pages modifiées le 13/10/2026 | uit.stanford.edu/rates/openai-chatgpt-edu ; uit.stanford.edu/rates/claude | [P], tarifs de refacturation interne |
| ChatGPT Edu : 144 $ par an à UC Davis ; USC 3,1 M$ par an pour 80 000 utilisateurs | presse universitaire | ats.ucdavis.edu ; dailytrojan.com | UNVERIFIED |
| Mistral : Pro 14,99 $ par mois, étudiant 5,99 $ (12 mois max.), Team 24,99 $ par utilisateur et par mois, Enterprise sur devis | mistral.ai/pricing | mistral.ai/pricing | [P] |
| Gemini for Education « included in your Workspace for Education plan free of charge » | Google, 30/06/2025 | blog.google/products-and-platforms/products/education/gemini-iste-2025/ | [P] |
| Salaires FDE affichés en France : surtout 45 à 90 k€ | déjà au dossier 27 | `27-fde-forward-deployed-engineers/README.md` | [P] dans le dossier 27 |

## 6. Chiffrage (calcul GT)

Conversions : dollars laissés en dollars (aucun taux de change appliqué). Toutes les hypothèses sont à discuter.

### (A) Accès aux outils et réserve de calcul

Publics (sources section 4) : 1 578 097 étudiants des universités publiques ; 69 971 doctorants ; environ 55 420 enseignants-chercheurs (UNVERIFIED). Chercheurs et doctorants : environ 125 400.

| Scénario | Hypothèse de prix | Coût annuel (calcul GT) |
|---|---|---|
| Bas : licence négociée de base pour tous (étudiants, doctorants, enseignants-chercheurs, 1,70 million) | 24 $ par an, prix CSU (dossier 28, [S]) | environ 41 M$ |
| Médian : base pour les étudiants + siège premium pour chercheurs et doctorants | 24 $ par an (étudiants) + 600 $ par an (premium UT Dallas, [P]) | 37,9 + 75,2 = environ 113 M$ |
| Haut : base pour les étudiants + abonnement maximal pour chercheurs et doctorants | 24 $ + 200 $ par mois (2 400 $ par an) | 37,9 + 300,9 = environ 339 M$ |
| Option zéro licence : Gemini for Education inclus dans Workspace for Education | 0 $ (Google, [P]) | 0, mais dépendance à un seul fournisseur, hors souveraineté |

Réserve de calcul, au choix :
- Cloud : 10 millions de GPU-heures H100 par an × 4,59 à 6,88 $ = 46 à 69 M$ par an (calcul GT).
- Public : l'extension de Jean Zay (40 M€) a ajouté 1 456 H100, soit au plus 12,75 millions de GPU-heures par an (1 456 × 8 760 h, calcul GT). Sur cinq ans de vie (hypothèse GT), cela fait environ 0,63 € par GPU-heure, hors électricité, bâtiment et personnel. Acheter du public est donc bien moins cher que louer, mais la file d'attente existe déjà (« des mois d'attente », Pascal et al., 2025, p. 80, dossier 28).
- Proposition chiffrée : un « droit de tirage » réservé aux doctorants et jeunes chercheurs, équivalent à une extension de Jean Zay tous les deux ou trois ans, soit 13 à 20 M€ par an (calcul GT sur 40 M€).

### (B) Ingénieurs IA intégrés

| Scénario | Effectif | Coût chargé par poste | Coût annuel (calcul GT) |
|---|---|---|---|
| Bas | 2 par université × 70 = 140 | 65 k€ | environ 9 M€ |
| Médian | 3 par université × 70 = 210 | 90 k€ | environ 19 M€ |
| Haut | 5 par université × 70 = 350 | 130 k€ | environ 46 M€ |

Coût chargé = salaire affiché 45 à 90 k€ (dossier 27) × 1,45 (hypothèse GT de charges employeur, à vérifier) = environ 65 à 130 k€. Le haut de fourchette correspond au marché privé ; la grille des ingénieurs de recherche publics est probablement plus basse (à vérifier).

### Ordres de grandeur pour comparer
- NAIRR : 2,6 Md$ sur six ans, soit environ 433 M$ par an (calcul GT).
- IA-clusters : 360 M€ sur cinq ans, soit 72 M€ par an (calcul GT, montant UNVERIFIED).
- Royaume-Uni : 16 M£ (2024) et 9 M£ (2025) pour les personnels techniques de recherche, dont les RSE [P].
- Total (A) médian + réserve publique + (B) médian : environ 113 M$ + 13 à 20 M€ + 19 M€ par an.

## Ce qui a été cherché sans résultat
- Étude causale de l'accès au calcul (GPU, crédits cloud, allocations XSEDE ou ACCESS, NAIRR) sur la production des chercheurs : rien après 2000, hormis Ahmed et Wahed (2020, choc ImageNet) ; le projet IRIS-XSEDE n'a pas publié de résultat trouvé.
- Étude causale de l'effet des RSE ou d'ingénieurs intégrés.
- Nombre de RSE au Royaume-Uni (seulement des effectifs d'adhérents).
- Coût du programme estonien TI-Hüpe.
- Résultat et prix de l'appel d'offres AMUE (accord-cadre IA générative).
- Prix par siège publié par OpenAI, Anthropic ou Mistral pour l'enseignement supérieur (seulement des tarifs internes d'universités).
- Jurowetzki et al. (2021) : non ouvert.

## À vérifier avant usage
- Ahmed, Wahed et Thompson (2023) : lire l'article Science (payant) ; chiffres repris du résumé de ses auteurs.
- Gofman et Jin : pages de la version de travail 2022, pas de la version publiée.
- Aldighieri et Malpassi : diapositives, pas d'article ; ne pas présenter comme publié.
- Effectifs étudiants : écart entre Atlas (1,58 M dans les universités publiques) et Note Flash n° 17 (1,67 M) ; trancher sur le site du ministère.
- IA-clusters 360 M€ et enseignants-chercheurs 55 420 : site du ministère à ouvrir.
- Taux de charges de 1,45 : hypothèse.
{% endraw %}
