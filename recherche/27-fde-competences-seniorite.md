---
layout: recherche
title: "Les « Forward Deployed Engineers » (FDE) : compétences, séniorité, durabilité (vue internationale)"
slug: 27-fde-competences-seniorite
sujets: ["emploi", "orientation"]
---
{% raw %}

Recherche du 22/11/2026, GT Éducation. Sources consultées le 22/11/2026. Chiffres détaillés et citations dans `fde-ledger.csv`.
Libellés : [P] lu dans la source ; [S] résumé secondaire nommé ; UNVERIFIED sinon. Les pages ont été lues avec un outil d'extraction : une citation marquée « reformulé » dans le ledger n'est pas garantie mot pour mot.
Périmètre : surtout les États-Unis. La France n'est traitée qu'à travers une offre de Mistral AI (voir § 3).

## En bref
- Le FDE est un ingénieur logiciel placé chez le client. Il écrit du code de production dans les systèmes du client, et fait remonter ce qu'il apprend vers le produit. Rôle créé par Palantir au début des années 2010.
- Les offres explosent, mais à partir d'une base très petite : environ 1 500 offres ouvertes dans le monde en novembre 2026, 4,6 fois plus qu'un an avant (TrueUp, via Rachitsky) [P].
- Le profil type : 3 à 5 ans d'expérience (60 % des offres qui précisent l'expérience), surtout d'anciens ingénieurs logiciels (45 %) (Bloomberry, 2026) [P]. Seuls 12 % des offres visent 0 à 2 ans. Palantir est l'exception : il recrute des jeunes diplômés.
- Ce n'est pas un contre-exemple de masse à la « porte d'entrée qui se ferme » : le volume est minuscule face aux 113 000 embauches annuelles d'ingénieurs logiciels aux États-Unis, et l'accès passe le plus souvent par un premier emploi d'ingénieur.
- Ce qui est durable, c'est la fonction (déployer une technologie chez un client) et le paquet de compétences (technique + relation client + métier). Le titre, lui, est en partie une ré-étiquette d'anciens rôles (« sales engineer », « solutions engineer »).

## 1. Origine et définition

**Palantir.** Le rôle naît chez Palantir au début des années 2010, sous le nom interne « Delta » ; les ingénieurs du produit s'appellent « Devs ». Formule de Palantir reprise par le Pragmatic Engineer : le Dev travaille sur « une capacité, beaucoup de clients », le Delta sur « un client, beaucoup de capacités » (Orosz, 12 août 2025) [P, citation de Palantir de seconde main]. Jusqu'en 2016 environ, Palantir comptait plus de FDE que d'ingénieurs produit (même source) [P de la source, non vérifié chez Palantir]. En 2011, Palantir a rebaptisé ses « solutions engineers » et « integration engineers » en FDE (Hollands, a16z, 27 janv. 2026) [P].
- **Delta et Echo.** Les offres Palantir portent l'étiquette « Delta » (ingénieur FDSE) ou « Echo » (Deployment Strategist), sans la définir [P, offres Lever]. Le Deployment Strategist (Echo) cadre le problème avec le client, identifie les données, forme les utilisateurs et présente les résultats aux dirigeants ; il « travaille avec les FDE sur les pipelines de données » ; il demande de savoir programmer ou utiliser un logiciel statistique (Python, R, SQL), sans nombre d'années ; 25 à 75 % de déplacements ; 110 000 à 170 000 USD [P]. Andrusko (a16z, 16 janv. 2026) confirme « Deltas » et « Echoes » comme jargon interne [P]. Lecture : l'Echo est le versant conseil et relation, le Delta le versant code. Le billet de Palantir « Dev versus Delta » n'a pas été retrouvé.

**Définitions des autres entreprises.**
| Entreprise | Définition ou trait distinctif | Source |
|---|---|---|
| OpenAI | Équipe créée en 2025, de 2 à plus de 10 FDE. Différent du « solutions architect », qui conseille et code rarement : le FDE code dans l'infrastructure du client. | Orosz, 12 août 2025 [P] |
| OpenAI (offre NY) | Mener les déploiements, « contribuer directement dans le code », mesurer le succès par des évaluations (evals) qui modifient les feuilles de route produit et modèle. | Offre OpenAI, consultée 22/11/2026 [P] |
| Anthropic | FDE de l'équipe Applied AI, intégré chez les clients les plus stratégiques ; livre des serveurs MCP, sous-agents, « agent skills » ; fait remonter les schémas répétables au produit. | Offre Anthropic (copie Built In) [P] |
| Salesforce | Des gens qui « codent, conseillent et traduisent l'IA agentique en solutions » ; équipe bâtie à partir de l'ingénierie, des services professionnels et du « customer success ». | Salesforce Newsroom, 18 mars 2026 [P] |
| Databricks, ServiceNow | Le FDE prend un problème non cadré, construit le « dernier kilomètre » et porte le résultat ; puis passe la main aux équipes produit et exploitation. ServiceNow finance son équipe FDE comme de la R&D. | Insight Partners, 14 juil. 2026 [P] |
| Ramp | FDE senior : 5 ans et plus préférés ; recrute quelques jeunes diplômés exceptionnels. | Orosz, 12 août 2025 [P] |
| Scale AI | Pas de définition primaire trouvée (seulement un podcast a16z). | à vérifier |

**Essais.**
- a16z, Schmidt (4 juin 2025), « Trading Margin for Moat » [P] : dans les applications d'IA complexes, la personnalisation est souvent faite par des employés de services professionnels, « parfois rebaptisés » FDE. Thèse : accepter une marge brute plus faible pour devenir le « système de travail » du client. Exemple : ServiceNow à 63,2 % de marge brute à l'introduction en bourse, Workday à 54,1 %, contre environ 80 % idéal ; en 2024, 79 % et 75 %. À la date de l'article, 22 des 311 offres d'OpenAI étaient des postes FDE ou ingénieur solutions.
- Cagan, SVPG (17 sept. 2025) [P] : le FDE est un moyen de découvrir les vrais problèmes du client ; il vaut pour la plupart des produits, pas seulement les cas difficiles. Sans stratégie de plateforme, on finit avec « des milliers de solutions sur mesure ». Palantir n'est pas Accenture : il s'engage sur un résultat, pas sur un cahier des charges.
- Orosz, Pragmatic Engineer (12 août 2025 ; 26 mars 2026) : voir § 2, 3 et 5. Les parties payantes n'ont pas été lues.

**Données sur les offres (méthodes et périodes différentes : ne pas additionner).**
| Mesure | Chiffre | Source | Label |
|---|---|---|---|
| Offres FDE ouvertes, monde, nov. 2026 | environ 1 500 ; x 4,6 sur un an | TrueUp, via Rachitsky, 10 nov. 2026 | [P] |
| Offres d'ingénierie, toutes catégories | +2,5 % sur un an (29 % en 2024, 15 % en 2025) | idem | [P] |
| Offres FDE, janv.-oct. 2025 vs 2024 | +1 165 % | Revealera, via Bloomberry | [P] |
| Offres Indeed, janv. à sept. 2025 | +800 % | FT, via Salesforce | [S] |
| Offres Indeed, 2025 vs 2024 | x 10 | WSJ, via Pragmatic Engineer | [S] |
| Offres Indeed, avril 2025 / avril 2026 | 643 / 5 330 | Business Insider, via NewsBytes | UNVERIFIED |
| Offres Lightcast, janv.-août 2026 vs 2025 | plus de +1 000 % ; plus de +4 600 % vs 2023 | NYT, via Fortune, 3 sept. 2026 | [S] |
| Offres Indeed en Inde, juin 2025 à juin 2026 | x 19 | Indeed, via Analytics India Magazine | [S] |
| Sociétés cotées citant le rôle | 8 (2024), 50 (2025) | AlphaSense, via WSJ et Orosz | [S] |

Lecture. Toutes les sources vont dans le même sens : forte hausse depuis 2025. Mais la base est minuscule : Rachitsky parle « historiquement de quelques dizaines » d'offres FDE, surtout chez Palantir [P]. Lui-même note qu'une partie de la hausse vient de rôles comme « sales engineer » rebaptisés FDE [P].

## 2. Compétences

**Techniques** (Bloomberry, environ 1 000 offres, part des offres qui citent la compétence) [P] :
- Langages et cloud : Python 66 %, TypeScript 35 %, AWS 32 %, GCP 22 %, Azure 18 %, Kubernetes 14 %.
- IA : agents 35 %, expérience des LLM 31 %, RAG 12 %. Les offres d'OpenAI et Anthropic ajoutent les évaluations (evals), l'ingénierie de prompts, les serveurs MCP [P].
- Intégration : « intégrer des systèmes et API » dans 32 % des offres.
- Dice (via Fortune) : API, pipelines de données, infrastructure cloud, mettre l'IA en production [S].

**Non techniques.**
- Travail direct avec le client : 55 % des offres (Bloomberry) [P]. Déplacements exigés : 68 % [P].
- Cadrage de problèmes ambigus : « FDEs work in a ton of ambiguity » (OpenAI, via Orosz) [P]. Palantir : « petites équipes, supervision minimale, responsabilité de bout en bout » [P via Fortune].
- Communication avec des interlocuteurs techniques et non techniques ; savoir dire des vérités difficiles aux dirigeants (Salesforce) [P].
- Connaissance d'un métier : Anthropic valorise la finance, la santé ou un autre secteur [P] ; OpenAI a des postes FDE santé et droit [P]. Bloomberry : quand l'offre précise un secteur (21 % des offres), c'est d'abord la finance (24 %), la défense et l'État (18 %), la santé (17 %), l'assurance (17 %) [P].
- « Le différenciateur, c'est de relier la technique à un problème d'entreprise » (Dice, via Fortune) [S].

**Part du code et du client.** Aucune enquête ne mesure le partage du temps. Indications éparses :
| Source | Temps avec le client | Label |
|---|---|---|
| Serval (First Round, 24 févr. 2026) | environ 20 %, le reste à construire le produit | [P] |
| Palantir (Pragmatic Engineer) | environ 25 % sur site | [P] |
| Commure (idem) | jusqu'à 50 % sur site | [P] |
| OpenAI New York (offre) | jusqu'à 50 % de déplacements | [P] |
| Palantir jeune diplômé (offre) | 25 à 50 % de déplacements | [P] |
Bloomberry classe 60 % des offres en « FDE bâtisseur », 30 % en « sales engineer + », 10 % en outils internes [P] : le rôle va du quasi-développeur au quasi-avant-vente.

## 3. Séniorité, accès et salaires

**Années d'expérience.**
| Employeur ou source | Exigence | Label |
|---|---|---|
| Bloomberry (offres qui précisent) | 0-2 ans : 12 % ; 3-5 ans : 60 % ; 6-8 ans : 20 % ; 9 ans et plus : 8 % | [P] |
| Palantir | jeunes diplômés (diplômés de déc. 2026 ou printemps 2027) ; diplôme d'ingénieur « préféré » (informatique, électronique, maths, physique, data science) | [P] offre Lever |
| Palantir (Pragmatic Engineer) | à partir d'environ 1 an après le diplôme | [P] |
| Anthropic | 3 ans et plus (offre 2026), 4 ans et plus (autre offre) ; licence ou expérience équivalente ; anciens fondateurs techniques encouragés | [P] / [S] |
| OpenAI | 5 ans et plus (New York) ; 7 ans et plus (FDSE San Francisco) | [P] / UNVERIFIED |
| Ramp | 5 ans et plus pour les seniors, quelques jeunes diplômés | [P] |
| Mistral AI, Paris | au moins 2 ans comme data scientist ou ingénieur logiciel sur des produits IA ; existe aussi un stage FDE | [P] |

**Parcours antérieurs** (100 profils LinkedIn de FDE, Bloomberry) [P] : ingénieur logiciel 45 %, ingénieur solutions ou architecte 22 %, data engineer ou data scientist 15 %, consultant technique 10 %, fondateur ou premier salarié de startup 8 %. Salesforce recrute 40 à 50 % de ses FDE en interne [P]. First Round : Palantir recrutait beaucoup de jeunes diplômés ; les recruteurs se méfient des profils trop spécialisés (« plus de 10 ans chez un FAANG ») [P].

**Diplômes.** Palantir : ingénieur ou disciplines quantitatives (maths, physique) « préférés » [P]. Anthropic : licence « ou expérience équivalente » [S]. Salesforce : « la curiosité plutôt que les diplômes » [P]. Pas de donnée chiffrée sur les diplômes des FDE (Bloomberry ne les mesure pas).

**Salaires (États-Unis, salaires affichés, pas une prime causale).**
- Médiane affichée : plus de 188 000 USD pour les FDE contre environ 145 000 USD pour les ingénieurs logiciels classiques (Lightcast, via Dice et Fortune) [S]. Écart brut : environ +30 %, sans contrôle de l'expérience, de l'entreprise ou de la ville.
- Médiane de base : 173 816 USD (Bloomberry, offres qui publient une fourchette) [P].
- Fourchettes : Palantir jeune diplômé 135 000 à 145 000 ; OpenAI 185 000 à 300 000 ; Anthropic 200 000 à 300 000 [P].
- Inde : 9 à 16 lakh de roupies de base (Glassdoor, 28 déclarations), via Analytics India Magazine [S].

## 4. Lien avec la littérature « IA et embauche des débutants »

**Ce que dit la littérature.**
- États-Unis : l'emploi des 22-25 ans dans les métiers exposés est 19 % en dessous de celui des métiers moins exposés (paie ADP jusqu'à juin 2026) ; cela passe par moins d'embauches, pas plus de départs ; la baisse se concentre là où l'IA remplace des tâches, alors que l'emploi est stable ou en hausse là où elle les complète (Brynjolfsson, Chandar et Chen, version du 12 août 2026) [P].
- France : embauches en CDI des 21-29 ans -28,3 % dans le cinquième des métiers les plus exposés contre -7,5 % dans le moins exposé, novembre 2022 à mars 2026 (Palladino, Bergeaud, Bertheau, Bunel et Degos, 2026) [S, repris de `research/26-lacunes-jeunes/ia-note-v6-faits.md`].
- Offres de développement logiciel aux États-Unis, T1 2026 : 4,5 % de niveau débutant, 69,3 % de niveau senior (Indeed Hiring Lab, 23 juil. 2026) [P].

**Le FDE est-il un contre-exemple ?** Réponse prudente : non, pas à l'échelle du marché.
1. **Volume.** Environ 1 500 offres FDE ouvertes dans le monde (TrueUp) ou 5 330 sur Indeed en avril 2026 (UNVERIFIED), contre environ 113 000 embauches d'ingénieurs logiciels par an aux seuls États-Unis, en recul de moitié depuis le pic de 239 000 en 2022 (Rachitsky) [P]. Même s'il était ouvert aux débutants, le FDE ne compenserait pas la baisse.
2. **Accès.** 12 % des offres FDE qui précisent l'expérience visent 0 à 2 ans (Bloomberry) [P]. C'est plus que 4,5 % pour le développement logiciel (Indeed Hiring Lab) [P], mais les deux mesures ne sont pas construites pareil : comparaison indicative seulement. Hors Palantir, la plupart des employeurs demandent 3 à 7 ans.
3. **Cohérence avec « Canaries ».** Le FDE fait ce que l'IA complète mal : comprendre un client, des données sales et un métier, porter un résultat. C'est le cas « l'IA complète le travail » où Brynjolfsson et al. trouvent un emploi stable ou en hausse. Mais ce lien est une interprétation : aucune étude ne mesure l'emploi des FDE dans ces données.

**Le paquet « social + technique » (Deming, 2017).** Deming montre que les emplois à forte interaction sociale ont gagné près de 12 points de part dans l'emploi américain de 1980 à 2012, et que la croissance des emplois et des salaires est la plus forte quand ils demandent à la fois des maths et des compétences sociales (QJE 132(4), résumé publié) [S]. Le FDE est presque une définition de ce paquet : code de production plus relation client et cadrage. Le salaire affiché supérieur de 30 % environ à celui des ingénieurs logiciels (Lightcast) [S] va dans ce sens, mais ce n'est qu'un écart brut, sans contrôle. Aucune étude ne teste Deming sur les FDE.

**Expertise métier.** Les offres valorisent un secteur (finance, santé, défense, droit) [P]. Insight Partners rapporte qu'un responsable de Databricks préfère des profils de début de carrière, « plus ouverts à faire autrement » [P] : opinion, pas donnée.

Distinguer : les seules données sont des comptages d'offres (Revealera, TrueUp, Indeed, Lightcast) et des profils LinkedIn (100 profils). Tout le reste (a16z, SVPG, First Round, Insight, Pragmatic Engineer) est de l'opinion d'investisseurs ou de praticiens.

## 5. Métier durable ou titre de passage ?

**Arguments pour un titre de passage.**
- **Ré-étiquette.** Palantir a lui-même rebaptisé des ingénieurs solutions en 2011 (a16z) [P] ; Rachitsky attribue une partie de la hausse au changement de nom des « sales engineers » [P] ; Schmidt (a16z) parle d'employés de services « parfois rebaptisés » FDE [P].
- **Économie de services.** Andrusko (a16z, 16 janv. 2026) : copier Palantir sans plateforme, c'est devenir des « services coûteux avec un multiple de logiciel » ; le déploiement sur site doit être un échafaudage temporaire, borné dans le temps [P]. Cagan : sans plateforme, des milliers de solutions sur mesure [P].
- **Cycle de chaque mission.** Chez Databricks et ServiceNow, le FDE passe la main une fois le résultat prouvé ; un responsable dit vouloir que son équipe « se rende inutile » (Insight Partners) [P].
- **Attrait faible chez les ingénieurs.** Selon un recruteur, « peut-être 10 % » du marché veut ce rôle ; le WSJ le juge « moins prestigieux » que l'ingénierie produit ; d'anciens FDE y voient de l'« IT services » (Orosz, 26 mars 2026) [S].
- **Bon seulement dans certains cas.** Clients gros et concentrés, enjeux élevés, produits non standard (First Round ; Andrusko) [P].

**Arguments pour un métier durable.**
- **Ancienneté de la fonction.** Palantir pratique ce modèle depuis environ 15 ans. Cagan rappelle que SAP développait déjà sur le mainframe du client [S, via un blog]. Le métier de « sales engineer » existe depuis des décennies dans les nomenclatures américaines (effectifs BLS : à vérifier).
- **Besoin structurel de l'IA d'entreprise.** Les modèles ne marchent pas « tels quels » dans les systèmes des clients ; les laboratoires (OpenAI, Anthropic, Mistral, Google) en recrutent tous [P]. Salesforce a triplé son équipe en six mois [P].
- **Marges compatibles.** Le modèle accepte une marge plus faible au début, comme ServiceNow et Workday qui sont passés de 63 % et 54 % à 79 % et 75 % (Schmidt) [P]. Palantir aurait environ 80 % de marge brute (commentaire boursier, UNVERIFIED, à vérifier dans le 10-K).

**Bilan.** La fonction (adapter une technologie générique au client, sur place, avec du code) est ancienne et va durer tant que l'IA d'entreprise demande de l'intégration. Le titre « FDE » est en partie une mode et une ré-étiquette ; il pourra se fondre dans « solutions engineer », « applied AI engineer » ou « AI engineer ». Le paquet de compétences, lui, est transférable : un FDE peut revenir vers l'ingénierie produit, le conseil ou la création d'entreprise (Serval : FDE souvent anciens ou futurs fondateurs, First Round) [P].

## 6. Pistes pour l'orientation (à discuter, pas des conclusions)
- Le FDE n'est pas un métier d'entrée pour un bachelier ou un jeune diplômé, sauf rares employeurs. Il se prépare par un premier emploi d'ingénieur logiciel, de data ou de conseil technique.
- Ce qu'il récompense est enseignable tôt : programmer (Python), travailler sur des données réelles, cadrer un problème avec un « client », présenter à des non-spécialistes, connaître un secteur. Piste : projets avec de vrais commanditaires dans les formations d'ingénieurs, BUT informatique et masters, et doubles compétences métier + code.
- Pour la Boussole : ne pas présenter « FDE » comme une filière. Présenter le paquet « technique + relation + métier », plus durable que le titre.

## Ce qui a été cherché sans résultat
- Données propres de LinkedIn Economic Graph sur les FDE : seulement une mention de seconde main (NYT, via Fortune).
- Article d'Indeed Hiring Lab sur les FDE : non trouvé ; l'article de Hiring Lab sur la séniorité ne mentionne pas les FDE.
- Articles originaux du FT, du WSJ et de Business Insider : non lus (payants ou bloqués) ; chiffres repris de seconde main.
- Billet Palantir « Dev versus Delta » et définition officielle de « Echo » : non trouvés.
- Définition primaire du FDE chez Scale AI : non trouvée.
- Partie payante du rapport de Rachitsky (après la 6e conclusion) et des articles du Pragmatic Engineer (Ramp, « The Pulse » de mai 2026).
- Toute étude causale sur la prime salariale des FDE ou sur leur âge d'accès : aucune.
- Nombre d'offres FDE en France : non cherché ici au-delà de Mistral (offres Paris, EMEA, cybersécurité, stage).

## À vérifier
- Le chiffre 643 / 5 330 offres Indeed (Business Insider) et le +800 % (FT) dans la source d'origine.
- La signification du +30 % de SignalFire (22 juin 2026) : embauches, effectifs ou offres, et sur quelle période.
- La marge brute de Palantir (10-K) et le classement de ses revenus en services.
- Les exigences exactes de l'offre FDSE d'OpenAI San Francisco (7 ans), page non ouverte.
- Le chiffre de Deming (12 points) dans l'article publié : les versions de travail donnent 9,3 ou 10 points.
- Les effectifs de « sales engineers » (BLS) pour mesurer l'ancienneté du métier voisin.
{% endraw %}
