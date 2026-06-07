# Sénégal Habitat — Backend Laravel API

## Installation

```bash
cd backend

# 1. Installer les dependances
composer install

# 2. Copier l env
cp .env.example .env

# 3. Generer la cle
php artisan key:generate

# 4. Configurer MySQL dans .env
DB_DATABASE=senegal_habitat
DB_USERNAME=root
DB_PASSWORD=

# 5. Creer la base dans phpMyAdmin puis importer senegal_habitat.sql
# OU lancer les migrations
php artisan migrate --seed

# 6. Lancer le serveur
php artisan serve
# → http://localhost:8000/api
```

## Comptes de test

| Role   | Email                  | Mot de passe |
|--------|------------------------|--------------|
| Admin  | admin@habitat.sn       | password     |
| Agent  | amadou@agent.sn        | password     |
| Client | ousmane@gmail.com      | password     |

## Endpoints API

### Auth
| Methode | URL            | Description     |
|---------|----------------|-----------------|
| POST    | /api/register  | Inscription     |
| POST    | /api/login     | Connexion       |
| POST    | /api/logout    | Deconnexion     |
| GET     | /api/me        | Profil connecte |

### Biens
| Methode | URL              | Auth  | Description         |
|---------|------------------|-------|---------------------|
| GET     | /api/biens       | Non   | Liste avec filtres  |
| GET     | /api/biens/{id}  | Non   | Detail d un bien    |
| POST    | /api/biens       | Agent | Creer annonce       |
| PUT     | /api/biens/{id}  | Agent | Modifier annonce    |
| DELETE  | /api/biens/{id}  | Agent | Supprimer annonce   |

### Favoris
| Methode | URL                | Auth   | Description        |
|---------|--------------------|--------|--------------------|
| GET     | /api/favoris       | Client | Mes favoris        |
| POST    | /api/favoris/{id}  | Client | Ajouter favori     |
| DELETE  | /api/favoris/{id}  | Client | Retirer favori     |

### Visites
| Methode | URL               | Auth   | Description         |
|---------|-------------------|--------|---------------------|
| GET     | /api/visites      | Oui    | Mes visites         |
| POST    | /api/visites      | Client | Demander visite     |
| PUT     | /api/visites/{id} | Agent  | Accepter/Refuser    |

### Admin
| Methode | URL                       | Auth  | Description        |
|---------|---------------------------|-------|--------------------|
| GET     | /api/admin/stats          | Admin | Statistiques       |
| GET     | /api/admin/users          | Admin | Liste utilisateurs |
| PUT     | /api/admin/users/{id}     | Admin | Modifier user      |
| PATCH   | /api/admin/biens/{id}/valider | Admin | Valider annonce |
| PATCH   | /api/admin/biens/{id}/refuser | Admin | Refuser annonce |

## Base de donnees

```
users       → id, nom, prenom, email, telephone, password, role, actif
biens       → id, user_id, titre, description, prix, ville, quartier, surface, chambres, salles_bain, type_bien, transaction, latitude, longitude, statut
images      → id, bien_id, url, principale
favoris     → id, user_id, bien_id
messages    → id, expediteur_id, destinataire_id, bien_id, contenu, parent_id, lu
visites     → id, user_id, bien_id, date_visite, heure, statut
```
