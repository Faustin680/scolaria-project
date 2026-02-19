# Variables d'environnement et démarrage local

Ce document indique les variables d'environnement requises et les commandes pour lancer le projet en local.

## Fichiers utiles
- Frontend: créez un fichier `.env.local` à la racine du projet.
- Backend: créez un fichier `backend/.env`.

## Exemples minimaux
`.env.local` (frontend)

VITE_CLERK_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
VITE_API_URL=http://localhost:5000/api

`backend/.env` (backend)

PORT=5000
CLERK_SECRET_KEY=sk_test_your_secret_key_here
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_publishable_key_here

## Notes
- `VITE_CLERK_PUBLISHABLE_KEY` est utilisé par le client Clerk (frontend).
- `CLERK_SECRET_KEY` est la clé serveur (utilisée par `@clerk/clerk-sdk-node`) pour appeler les APIs Clerk et mettre à jour les métadonnées utilisateur.
- `VITE_API_URL` doit pointer vers votre backend (par défaut `http://localhost:5000/api`).

## Commandes locales
Ouvrir deux terminaux séparés:

Frontend (racine):
```bash
npm install
npm run dev
```

Backend:
```bash
cd backend
npm install
npm run dev
```

## Vérifications rapides
- Assurez-vous que `VITE_CLERK_PUBLISHABLE_KEY` est présent dans `.env.local` et que `CLERK_SECRET_KEY` est présent dans `backend/.env`.
- L'application frontend ajoute automatiquement le token d'auth (via `getToken()` de Clerk) dans l'entête `Authorization: Bearer <token>`; le backend utilise `getAuth(req)` pour en extraire `userId`.

---

Si vous voulez, j'ajoute des scripts npm pour lancer frontend+backend en parallèle (par ex. via `concurrently`).