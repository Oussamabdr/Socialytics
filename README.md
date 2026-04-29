# Sociallytics BI - Data Warehouse + Dashboard Design

## 1) Implementation de la base de donnees

Scripts fournis :

- `sociallytics_dw.sql`: creation du schema en etoile + chargement des donnees
- `dashboard_queries.sql`: vue metier + requetes d'analyse pour le dashboard

### Execution (MySQL)

1. Ouvrir un client MySQL (MySQL Workbench ou terminal MySQL).
2. Executer `sociallytics_dw.sql`.
3. Executer `dashboard_queries.sql`.

## 2) Dataset recommande pour BI

Utiliser la vue :

- `VW_INTERACTIONS_ENRICHED`

Cette vue centralise toutes les dimensions utiles :

- Membre / profil / region
- Publicite / annonceur / produit
- Contenu / createur / categorie contenu
- Action
- Temps (Date, Mois, Annee, Periode)
- Mesures (TempsVisionnage, Revenu)

## 3) Tableau de bord propose

## Page A - Interactions

Question couverte:

- Nombre des interactions par type (click, skip), annonceur, membre, profil, region, periode, categorie contenu.

Visuels:

- KPI: `Nb Interactions`
- Histogramme empile: Axe = `Periode`, Legende = `TypeAction`, Valeur = `Nb Interactions`
- Barre horizontale: Axe = `NomAnnonceur`, Valeur = `Nb Interactions`
- Matrice detail: `ProfilMembre`, `Pays`, `Ville`, `CategorieContenu`, `TypeAction`, `Nb Interactions`

## Page B - Top Createurs (Clicks)

Question couverte:

- Classement des createurs generateurs de clics (Top X) par categorie contenu et periode.

Visuels:

- Segment (slicer): `Top X` (What-if parameter: 3, 5, 10)
- Segment: `Periode`
- Segment: `CategorieContenu`
- Tableau classe: `RangCreateur`, `NomCreateur`, `Nb Clicks`
- Bar chart: Axe = `NomCreateur`, Valeur = `Nb Clicks`, filtre = Top X

## Page C - Visionnage

Question couverte:

- Temps de visionnage total et moyen par pub, annonceur, region, periode, contenu/categorie, membre, profil.

Visuels:

- KPI: `Temps Visionnage Total`
- KPI: `Temps Visionnage Moyen`
- Heatmap/matrice: Lignes = `NomAnnonceur`, Colonnes = `CategorieContenu`, Valeur = `Temps Visionnage Total`
- Tableau detail: `NomPub`, `NomAnnonceur`, `Pays`, `Ville`, `Periode`, `IdMembre`, `ProfilMembre`, `Temps Visionnage Total`, `Temps Visionnage Moyen`

## Page D - Revenus

Question couverte:

- Revenus par annonceur, pub, periode, profil membre, categorie contenu.

Visuels:

- KPI: `Revenu Total`
- Courbe: Axe = `Periode`, Valeur = `Revenu Total`
- Treemap: Groupe = `NomAnnonceur`, Detail = `NomPub`, Valeur = `Revenu Total`
- Matrice: `ProfilMembre`, `CategorieContenu`, `Revenu Total`

## 4) Mesures DAX (Power BI)

```DAX
Nb Interactions = COUNTROWS(VW_INTERACTIONS_ENRICHED)

Nb Clicks = CALCULATE(
    [Nb Interactions],
    VW_INTERACTIONS_ENRICHED[TypeAction] = "Click"
)

Nb Skips = CALCULATE(
    [Nb Interactions],
    VW_INTERACTIONS_ENRICHED[TypeAction] = "Skip"
)

Temps Visionnage Total = SUM(VW_INTERACTIONS_ENRICHED[TempsVisionnage])

Temps Visionnage Moyen = AVERAGE(VW_INTERACTIONS_ENRICHED[TempsVisionnage])

Revenu Total = SUM(VW_INTERACTIONS_ENRICHED[Revenu])
```

Mesure de ranking createur:

```DAX
Rang Createur Click =
RANKX(
    ALLSELECTED(VW_INTERACTIONS_ENRICHED[NomCreateur]),
    [Nb Clicks],
    ,
    DESC,
    DENSE
)
```

Filtre top X dans un visuel:

- Ajouter un parametre What-if `TopX`
- Filtrer le visuel avec la condition: `Rang Createur Click <= TopX Value`

## 5) Filtres globaux recommandes

Slicers a mettre sur chaque page:

- `Periode`
- `Pays`
- `ProfilMembre`
- `NomAnnonceur`
- `CategorieContenu`

## 6) Verification rapide SQL

```sql
SELECT COUNT(*) AS nb_rows FROM FACT_INTERACTION;
SELECT COUNT(*) AS nb_rows_view FROM VW_INTERACTIONS_ENRICHED;
SELECT TypeAction, COUNT(*) FROM VW_INTERACTIONS_ENRICHED GROUP BY TypeAction;
```

Attendu sur les donnees fournies:

- `FACT_INTERACTION` doit correspondre au volume d'insertions
- La vue renvoie le meme nombre de lignes

## 7) Dashboard web (UI BI)

Fichiers front:

- `web/index.html`
- `web/styles.css`
- `web/app.js`

Ouverture:

1. (Option simple) Ouvrir `web/index.html` dans un navigateur.
2. (Option live) Lancer l'API Node pour lire MySQL en temps reel.

### Option live (API)

1. Copier `server/.env.example` vers `server/.env`.
2. Renseigner une base MySQL accessible publiquement ou un service MySQL distant via `DATABASE_URL` ou `DB_HOST` / `DB_PORT` / `DB_USER` / `DB_PASSWORD` / `DB_NAME`.
3. Si vous voulez exposer l'app hors de la machine locale, laisser `HOST=0.0.0.0`.
4. Depuis `server/`:

```bash
npm install
npm start
```

4. Ouvrir http://localhost:5175
