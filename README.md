# API Trouve ton artisan

API Node.js et Express qui fournit les données des artisans depuis une base MySQL au site React.

## Prérequis

- Node.js (version LTS)
- MySQL 8 ou MariaDB

## Installation

1. Créer la base en exécutant le fichier `trouve_ton_artisan.sql` dans MySQL.
2. Créer un fichier `.env` à la racine (voir `.env.example`) et renseigner les identifiants MySQL.
3. Installer les dépendances :

```
npm install
```

## Lancement

```
node index.js
```

L'API répond ensuite sur http://localhost:3000, par exemple :

- http://localhost:3000/artisans : liste des artisans
- http://localhost:3000/artisans/top : artisans du mois
- http://localhost:3000/artisans/1 : fiche d'un artisan
