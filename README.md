# ReputoSAAS – Frontend

SPA React (Vite + TypeScript + Tailwind) pour l'API [ReputoSAAS](../README.md).

## Démarrage

```bash
cd frontend
npm install
cp .env.example .env   # ajuster VITE_API_URL si besoin
npm run dev
```

L'app tourne sur `http://localhost:3000` (le backend FastAPI doit autoriser cette origine via `FRONTEND_URL`, ce qui est déjà la valeur par défaut).

Le backend doit tourner en parallèle :

```bash
# depuis la racine du repo
uvicorn app.main:app --reload
```

## Compte de démo

Le backend n'a pas encore de base de données branchée : `/auth/register` ne persiste rien et `/auth/login`
n'accepte que les identifiants codés en dur `demo@example.com` / `password`. Un bouton sur l'écran de
connexion préremplit ces identifiants.

## Fonctionnalités couvertes

- Connexion / inscription (JWT, stocké en `localStorage`)
- Tableau de bord : connexion d'une fiche Google (Place ID), statistiques (total, note moyenne, répartition),
  liste des avis avec filtre par note et pagination, réponse aux avis
- Abonnement : formule et statut courants
- Compte : informations du profil connecté

Le `place_id` n'est pas encore persisté côté API (aucun endpoint pour l'associer à un compte) : il est donc
gardé côté client (`localStorage`) jusqu'à ce que le backend expose cette fonctionnalité.

## Build de production

```bash
npm run build
npm run preview
```
