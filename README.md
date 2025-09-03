# Spend Wise

Application de gestion de dépenses personnelles développée avec React, TypeScript et Vite.

## Fonctionnalités

- Suivi des transactions (dépenses et revenus)
- Tableau de bord avec statistiques
- Catégorisation des dépenses
- Filtrage des transactions par période
- Support multilingue (Français/Anglais)
- Interface utilisateur réactive

## Installation

1. Cloner le dépôt
2. Installer les dépendances :
   ```bash
   npm install
   ```

## Démarrage

### Développement

Pour lancer l'application en mode développement avec le serveur JSON :

```bash
npm run dev:all
```

Cela lancera :
- Le serveur de développement Vite sur http://localhost:5173
- Le serveur JSON sur http://localhost:3001

### Production

Pour construire l'application pour la production :

```bash
npm run build
```

### Accès aux données

Le serveur JSON fournit les endpoints suivants :

- `GET /api/transactions` - Liste des transactions
- `GET /api/transactions/:id` - Détails d'une transaction
- `POST /api/transactions` - Créer une transaction
- `PUT /api/transactions/:id` - Mettre à jour une transaction
- `DELETE /api/transactions/:id` - Supprimer une transaction

- `GET /api/categories` - Liste des catégories
- `POST /api/categories` - Créer une catégorie

- `GET /api/users/1` - Récupérer les informations de l'utilisateur
- `PUT /api/users/1` - Mettre à jour les informations de l'utilisateur

## Structure du projet

- `/src`
  - `/application` - Logique métier et hooks personnalisés
  - `/domain` - Modèles et interfaces TypeScript
  - `/infrastructure` - Accès aux données et services externes
  - `/presentation` - Composants React et pages
  - `/data/db.json` - Base de données JSON

## Technologies utilisées

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Recharts
- json-server
- i18next

## Licence

MIT
# spend-wise
