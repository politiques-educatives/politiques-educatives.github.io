---
layout: recherche
title: "Adoption de l'IA, embauche des jeunes, PIB et licenciements : trois vérifications"
slug: 41-adoption-ia-embauche
sujets: ["emploi"]
---
{% raw %}
_Dossier de recherche GT Éducation, 28 novembre 2026. Pour la note IA et jeunes._

**Conventions.** [P] = ouvert et lu à la source primaire ce jour. [R] = repris du dossier interne `18-ia-embauches-exposition/2026-11-19-ia-embauches-milburn.md`, non relu ici. [S] = résumé de presse ou de moteur de recherche seulement. UNVERIFIED = non ouvert à la source.

---

## 1. Les entreprises qui adoptent l'IA grandissent-elles et embauchent-elles plus ?

**Réponse courte.** Oui en moyenne, pour l'emploi total de l'entreprise, avec une preuve quasi causale pour la France (double différence, pas de tendance préalable) mais sur de l'IA d'avant ChatGPT et un petit échantillon. Aucune étude française lue ne mesure l'effet sur l'embauche des jeunes à l'intérieur des entreprises adoptantes. Le signal sur les jeunes vient d'ailleurs : des études descriptives par métier (France) ou par entreprise (États-Unis).

### 1.1 L'étude d'Aghion et coauteurs [P]
- Aghion, Bunel, Jaravel, Mikaelsen, Roulet et Søgaard, « How Different Uses of AI Shape Labor Demand: Evidence from France », *AEA Papers and Proceedings*, 2025, 115 : 62-67, DOI 10.1257/pandp.20251047. Version acceptée (13/05/2025) lue : https://researchonline.lse.ac.uk/id/eprint/128375/1/PandP-2025-1047_revised_13_05_2025.pdf
- **Données** : enquête TIC de l'Insee sur l'usage de l'IA en 2017 et 2020 (sept usages), appariée à l'exhaustif des salariés du privé (BTS, Insee) et aux bilans. IA « classique », pas générative.
- **Qui adopte** (section II, tableau 1) : emploi presque deux fois plus grand, ventes plus de deux fois plus grandes, productivité du travail +16 %, part d'ingénieurs +60 %. Les adoptants sont donc très sélectionnés.
- **Conception** (section III, équation 1, figure 2) : double différence en étude d'événement, effets fixes d'entreprise et d'industrie par année, panel équilibré 2014-2022, 232 entreprises adoptantes entre 2017 et 2020 contre 636 non adoptantes (elles n'avaient pas adopté en 2017). Pas de tendance préalable.
- **Effet** : l'emploi et les ventes augmentent de façon marquée après l'adoption, avec une semi-élasticité d'environ 0,05 (soit environ +5 %) pour l'emploi comme pour les ventes « après quelques années ». Les auteurs en déduisent que le gain de productivité l'emporte sur le remplacement.
- **Par métier** (section IV, figure 3) : même dans les métiers « très exposés et substituables » (comptables, télévendeurs, secrétaires ; 19 % des métiers d'une entreprise en moyenne, note 5), l'emploi augmente dans les entreprises adoptantes.
- **Par usage** (figures 4-5) : réponse positive pour l'IA en sécurité informatique, faiblement négative pour les processus administratifs. Les auteurs concluent que l'hétérogénéité tient aux usages plus qu'aux caractéristiques des métiers.
- **Par âge** : aucune ventilation par âge dans le texte principal (recherche des mots « young » et « age » : rien). Éventuels résultats dans l'annexe en ligne : UNVERIFIED.
- **Causal ou descriptif ?** Quasi causal : étude d'événement sans tendance préalable, mais l'identification repose sur l'hypothèse d'absence de choc de demande ou d'offre concomitant (note 3). Les auteurs renvoient à Aghion et al. (2024), qui valident la méthode par une variable instrumentale à partir d'une autre technologie.
- **Limites** : 868 entreprises, adoption observée à seulement deux dates (2017, 2020), IA antérieure à l'IA générative, effet « chez l'adoptant » sans mesurer les concurrents évincés. Les auteurs soulignent que le principal risque est d'être évincé par un concurrent qui adopte.

### 1.2 Le précédent sur l'automatisation (même équipe) [R]
- Aghion, Antonin, Bunel et Jaravel, « Modern Manufacturing Capital, Labor Demand and Product Market Dynamics: Evidence from France », CEP DP 1910, 2023 : +1 % d'automatisation fait +0,37 % d'emploi dans l'entreprise (instrument : productivité des fournisseurs étrangers, donc causal). Robots et machines, pas l'IA.

### 1.3 Autres études crédibles
| Étude | Données et conception | Résultat | Causal ? | Statut |
|---|---|---|---|---|
| Babina, Fedyk, He et Hodson (2024), « Artificial intelligence, firm growth, and product innovation », *JFE* 151 : 103745 | CV de salariés, entreprises cotées américaines, 2010-2018 ; +1 écart-type d'investissement en IA | Environ +19,5 % de ventes, +18,1 % d'emploi, +22,3 % de valeur boursière sur 8 ans ; croissance concentrée dans les grandes entreprises | Corrélation robuste, instruments partiels | [R] |
| Banque de France, Palladino, Bergeaud, Bertheau, Bunel et Degos (2026), « Generative AI: the first changes in the labour market are affecting young people », Eco Notepad n° 463, 8 oct. 2026. https://www.banque-france.fr/system/files/2026-10/Billet_463_EN.pdf | DMMO (déclarations mensuelles de mouvements de main-d'œuvre), 2019 à mars 2026 ; quintiles d'exposition à l'IA par métier | Les 21-29 ans : embauches en CDI en mars 2026 environ 28 % sous leur niveau de novembre 2022 dans le quintile le plus exposé, contre 8 % dans le moins exposé, soit environ 20 points d'écart (texte, Graphique 2). Fins de CDI : -23 % contre -6 %. L'écart se resserre à 30-39 et 40-49 ans et disparaît presque à 50 ans et plus. **L'emploi total des entreprises déclarant un usage intensif de l'IA ne diffère pas significativement de celui des autres.** | Descriptif, par métier et non par adoption (l'écart ne prouve pas l'IA : taux, conjoncture) | [P] |
| Brynjolfsson, Chandar et Chen (2026), « Canaries in the Coal Mine? », Stanford | Paie ADP, États-Unis, à juin 2026 | 22-25 ans dans les métiers exposés : emploi 19 % sous la trajectoire des métiers peu exposés ; canal : moins d'embauches ; concentré là où l'IA automatise, stable ou en hausse là où elle complète | Descriptif, tendances préalables pour certains groupes | [R] |
| Hampole, Papanikolaou, Schmidt et Seegmiller (2025), NBER w33509 | CV et offres Revelio, 2010-2023 | Net, l'exposition est neutre ou légèrement positive pour l'emploi une fois la croissance des adoptants prise en compte ; perdants : métiers de gestion, finance, ingénierie | Quasi causal (exposition par tâche) | [R] |
| Lichtinger et Hosseini (2025-2026), « Generative AI as Seniority-Biased Technological Change » | 62 M de CV, 285 000 entreprises américaines | Après adoption de l'IA générative, emploi junior en baisse dans les adoptants (environ -9 % en 6 trimestres, version 2025), par moins d'embauches ; emploi senior inchangé | Double différence sur adoptants, chiffre à revérifier | [S] |

**Lecture pour la note.**
1. Dans l'entreprise qui adopte, l'emploi total monte en moyenne (France : environ +5 %, Aghion et al.). Le canal est la productivité : plus de ventes, donc plus d'embauches.
2. Le seul résultat « jeunes à l'intérieur des adoptants » est américain et peu solide (Lichtinger et Hosseini, [S]). En France, le signal sur les jeunes est par métier (Banque de France) et passe par les embauches, pas par les licenciements.
3. Ne pas écrire « l'IA détruit les emplois des jeunes en France » : le papier de la Banque de France lui-même note l'absence d'écart d'emploi total pour les entreprises à usage intensif.

---

## 2. Le PIB français est-il continuellement négatif depuis début 2026 ?

**Sources primaires [P]** : Insee, Informations rapides n° 106 (30/04/2026), n° 184 (30/07/2026), n° 263 (30/10/2026, tableau « Le PIB et ses composantes », p. 1) ; série trimestrielle https://www.insee.fr/fr/statistiques/2830547 (dernière mise à jour 27/11/2026, lue via un outil de résumé : valeurs à reconfirmer sur la page).

| Trimestre | Première estimation | Après révision (IR 263, 30/10) | Résultats détaillés (27/11) |
|---|---|---|---|
| T4 2025 | +0,2 % (cité dans IR 106) | +0,2 % | +0,2 % |
| T1 2026 | 0,0 % (IR 106) | -0,2 % | -0,2 % |
| T2 2026 | +0,2 % (IR 184, après -0,1 % au T1) | 0,0 % | 0,0 % |
| T3 2026 | -0,1 % (IR 263) | n.a. | -0,2 % |

- Liens : IR 106 https://www.insee.fr/fr/statistiques/fichier/8986227/IR106_CNT1e_1T2026.pdf ; IR 184 https://www.insee.fr/fr/statistiques/fichier/version-html/9033097/IR184-CNT1e-2T2026.pdf ; IR 263 https://www.insee.fr/fr/statistiques/fichier/version-html/9111036/IR263_CNT1e_%203T2026.pdf.
- Dans l'IR 263 : PIB -0,1 % au T3 « après une stabilité au deuxième trimestre » ; acquis de croissance 2026 de +0,2 % ; croissance 2025 : +0,9 %. Au T3, les exportations reculent de 1,7 % (contribution du commerce extérieur : -0,6 point), la consommation des ménages accélère (+0,4 %), la FBCF recule de 0,6 %.
- Le chiffre du T3 à -0,2 % dans les résultats détaillés du 27/11 provient du seul résumé de la page de série ; je n'ai pas ouvert la publication détaillée (UNVERIFIED).

**Verdict : partiellement vrai, donc à ne pas écrire tel quel.** Faux strictement : le T2 est à 0,0 % (premier chiffre +0,2 %), pas négatif. Vrai en substance : trois trimestres sur trois sans croissance positive (-0,2 %, 0,0 %, -0,1 % ou -0,2 %), soit un PIB environ 0,3 % sous son niveau de fin 2025 (somme simple des taux, à ma propre arithmétique). Formulation exacte : « le PIB est à l'arrêt, voire en léger recul, depuis le début de 2026 ». Attention : le T1 a été publié à 0,0 % puis révisé à -0,2 %, donc les chiffres bougent.

---

## 3. Vagues de licenciements en 2026, ou embauches en retrait ?

**Emploi total [P]** (Insee, Informations rapides n° 294, 27/11/2026, https://www.insee.fr/fr/statistiques/9164251) : emploi salarié stable au T3 2026 (0,0 %, environ -12 200 emplois), -0,3 % sur un an (environ -94 400), 27,1 millions d'emplois ; secteur privé -0,1 % sur le trimestre et -0,5 % sur un an. Pas d'effondrement : un recul lent.

**PSE** (Dares, données provisoires) [S], page source bloquée par un contrôle anti-robot, donc UNVERIFIED : ruptures de contrats prévues dans des PSE validés ou homologués environ 12 200 au T1 2026 (-10,2 % sur un trimestre) et environ 12 900 au T2 2026 (+3,8 %), 177 PSE validés ou homologués ; 227 procédures initiées au T2 (+32 % sur un an). Source à ouvrir : https://dares.travail-emploi.gouv.fr/donnees/les-dispositifs-publics-daccompagnement-des-restructurations. Ordre de grandeur : 12 900 ruptures par trimestre, contre environ 1,1 million de fins de CDI par trimestre (non vérifié ; la Dares estime à 2-3 % la part des licenciements économiques dans les fins de CDI, audition Assemblée nationale, [S]).

**Embauches des jeunes [P]** : Banque de France, Eco Notepad 463 : embauches en CDI des 21-29 ans environ -28 % depuis nov. 2022 dans les métiers les plus exposés à l'IA contre -8 % dans les moins exposés ; fins de CDI -23 % contre -6 %. Le ralentissement est celui du renouvellement : moins d'entrées, moins de sorties.

**Verdict : réduction des embauches, pas vague de licenciements.** L'emploi salarié recule de 0,3 % sur un an, les PSE restent d'environ 12 000 à 13 000 ruptures prévues par trimestre (UNVERIFIED), et le signal le plus net sur les jeunes porte sur les embauches. À écrire : « l'emploi ne s'effondre pas, mais la porte d'entrée se rétrécit ».

## Non vérifié (à ne pas citer sans ouverture)
- Annexe en ligne d'Aghion et al. (par type d'usage, éventuellement par âge).
- Publication détaillée Insee du 27/11/2026 pour le PIB du T3 (-0,2 %).
- Chiffres Dares PSE T1 et T2 2026 (page bloquée) ; PSE du T3 2026 non publiés au 09/11 selon rh-news.fr [S].
- Lichtinger et Hosseini : chiffre de -9 %.
- Flux d'embauches DSN ou DPAE nationaux 2026 : aucun chiffre trouvé.
{% endraw %}
