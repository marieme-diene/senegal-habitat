# Sénégal Habitat — Plateforme Immobilière

Projet fullstack : React (frontend) + Laravel (backend API)

## 📁 Structure

```
senegal-habitat/
├── frontend/     ← React + Tailwind CSS
├── backend/      ← Laravel 12 API REST
└── README.md
```

## 🚀 Lancer le projet

### Backend
```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## 👥 Rôles
- **visiteur** → consulter annonces, rechercher
- **client** → favoris, contact, demande visite
- **agent** → gérer annonces, visites, messagerie
- **admin** → tout gérer, statistiques
