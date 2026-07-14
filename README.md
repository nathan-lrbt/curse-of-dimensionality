# Machine Learning: Lois de Concentration et Malediction de la Dimensionnalité - relation avec le calcul en précision finie

> Démos interactives pour l'exploration des phénomènes de concentration et de dimensionnalité en apprentissage automatique, dans un contexte de calcul en précision finie.

---

## Contexte et objectifs

Les techniques de Machine Learning reposent sur l'estimation de paramètres (dont les plus courants sont la moyenne et la variance) à partir de données. Les lois de concentration permettent de prouver le bénéfice de disposer de beaucoup de données pour l'estimation (loi faible des grands nombres et Théorème Central Limite). Mais cette concentration est aussi adverse dans l'apprentissage du fait de la dimension des representations (embeddings). Dans un contexte de calcul en précision finie, on démontre l'impact de ces phénomènes. Ce projet vise à construire des démos interactives (pour le site https://learn-ai.unige.ch) pour ces phénomènes. Toute la théorie est fournie, seule l’implémentation d'une demo interactive et ludique est requise. 

---

## Fonctionnalités prévues

-  **Tirage aléatoire** de valeurs selon des lois classiques : uniforme, gaussienne, mixtures,...
- **Calcul de statistiques** : moyenne, variance, ...
- **Simulation de précision finie** : arrondis selon une precision donnée
- **Visualisation** : tracé des résultats (histogrammes, courbes, ...) avec [JSXGraph](https://jsxgraph.org)
- **Présentation de la théorie** sur la page en lien avec les démos pour lier la démo aux équations avec [MathJax](https://www.mathjax.org/)
- **Import de données** : éventuellement permettre l'upload de données (CSV) + éventuelles propositions des étudiant.e.s

---

## Stack technique

| Composant | Technologie |
|---|---|
| Interface | HTML5 / CSS3 |
| Logique | JavaScript (vanilla) |
| Graphiques | [JSXGraph](https://jsxgraph.org) |
| Équations | [MathJax](https://www.mathjax.org/) |
| Prototypage | Python / Matplotlib *(hors livrable final)* |

> **Note :** Le livrable final est une application web (HTML/JS). Les prototypes Python réalisés en amont servent uniquement à valider les calculs et les visualisations ; ils ne constituent pas un livrable du projet.

---

## Structure du dépot

```
.
├── assets/         # Images, icons, SVGs
├── css/            # Stylesheets for the app
├── js/             # App logic, graphs, setup
├── python/         # Script for calculations
├── index.html      # Main entry point
├── LICENSE
└── README.md
```

---

## Installation et démarrage

Ce projet étant un site web sans API ou backend et utilisant du JavaScript natif, il est "standalone". Il suffit de cloner le dépot et de le servire sur un serveur web (type Nginx ou un simple serveur Python).

---
## Équipe

| Rôle         | Nom                       | Contact                            |
| ------------ | ------------------------- | ---------------------------------- |
| Superviseur  | Stéphane Marchand-Maillet | stephane.marchand-maillet@unige.ch |
| Étudiant·e·s | Brahim Elandaloussi       | brahim.elandaloussi@etu.unige.ch   |
|              | Nathan Lherbette          | nathan.lherbette@etu.unige.ch      |
|              | Raïzza Romano             | raizza.romano@etu.unige.ch         |

Groupe : **[Viper](https://viper.unige.ch/)** — Département d'Informatique, Faculté des Sciences, Université de Genève

---

## Références

- [learn-ai.unige.ch](https://learn-ai.unige.ch) — Plateforme cible
- [JSXGraph](https://jsxgraph.org) — Bibliothèque de visualisation interactive
- [MathJax](https://www.mathjax.org/) — Rendu d'équations mathématiques

---

## License

This project is licensed under the MIT License (see LICENSE file)
