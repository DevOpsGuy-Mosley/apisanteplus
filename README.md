# API Santé+ 🌱

API backend pour l'application Santé+ - Guide des plantes médicinales.

## 🚀 Installation

1. **Installer les dépendances :**
```bash
cd api
npm install
```

2. **Configuration de l'environnement :**
```bash
cp env.example .env
```

3. **Modifier le fichier `.env` avec vos configurations :**
```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/santeplus
JWT_SECRET=your_super_secret_jwt_key_here
CORS_ORIGIN=http://localhost:3000
```

4. **Démarrer le serveur :**
```bash
# Mode développement
npm run dev

# Mode production
npm start
```

## 📚 Documentation API

### Base URL
```
http://localhost:3000/api
```

### Authentification
Toutes les routes protégées nécessitent un token JWT dans l'en-tête :
```
Authorization: Bearer <token>
```

## 🔐 Routes d'authentification

### POST /auth/register
Inscription d'un nouvel utilisateur

**Body :**
```json
{
  "username": "nom_utilisateur",
  "email": "email@example.com",
  "password": "motdepasse",
  "biography": "Ma biographie (optionnel)"
}
```

### POST /auth/login
Connexion d'un utilisateur

**Body :**
```json
{
  "usernameOrEmail": "nom_utilisateur ou email@example.com",
  "password": "motdepasse"
}
```

### GET /auth/me
Obtenir les informations de l'utilisateur connecté

**Headers :** `Authorization: Bearer <token>`

## 👤 Routes utilisateurs

### PUT /users/profile
Mettre à jour le profil utilisateur

**Headers :** `Authorization: Bearer <token>`

**Body :**
```json
{
  "username": "nouveau_nom (optionnel)",
  "email": "nouvel_email@example.com (optionnel)",
  "biography": "Nouvelle biographie (optionnel)"
}
```

### DELETE /users/profile
Supprimer le compte utilisateur

**Headers :** `Authorization: Bearer <token>`

## 🌿 Routes plantes

### GET /plants
Obtenir toutes les plantes avec filtres

**Query Parameters :**
- `category` : Filtrer par catégorie (Tête, Bras, Pieds)
- `search` : Recherche textuelle
- `page` : Numéro de page (défaut: 1)
- `limit` : Nombre d'éléments par page (défaut: 20, max: 50)

**Exemple :**
```
GET /plants?category=Tête&search=menthe&page=1&limit=10
```

### GET /plants/:id
Obtenir une plante par ID

### POST /plants
Créer une nouvelle plante

**Headers :** `Authorization: Bearer <token>`

**Body :**
```json
{
  "name": "Nom de la plante",
  "description": "Description détaillée",
  "category": "Tête|Bras|Pieds",
  "imageUrl": "https://example.com/image.jpg (optionnel)",
  "benefits": ["Bénéfice 1", "Bénéfice 2"] (optionnel),
  "usage": "Mode d'emploi (optionnel)",
  "precautions": "Précautions d'usage (optionnel)"
}
```

### PUT /plants/:id
Mettre à jour une plante (auteur seulement)

**Headers :** `Authorization: Bearer <token>`

### DELETE /plants/:id
Supprimer une plante (auteur seulement)

**Headers :** `Authorization: Bearer <token>`

### POST /plants/:id/like
Aimer/Ne plus aimer une plante

**Headers :** `Authorization: Bearer <token>`

### GET /plants/categories
Obtenir toutes les catégories disponibles

## 🛠️ Technologies utilisées

- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **MongoDB** - Base de données
- **Mongoose** - ODM pour MongoDB
- **JWT** - Authentification
- **bcryptjs** - Hachage des mots de passe
- **express-validator** - Validation des données
- **CORS** - Gestion des requêtes cross-origin
- **Helmet** - Sécurité HTTP

## 📝 Structure du projet

```
api/
├── models/          # Modèles de données
│   ├── User.js
│   └── Plant.js
├── routes/          # Routes API
│   ├── auth.js
│   ├── users.js
│   └── plants.js
├── middleware/      # Middlewares
│   └── auth.js
├── server.js        # Point d'entrée
├── package.json
└── README.md
```

## 🔧 Scripts disponibles

- `npm start` - Démarrer en mode production
- `npm run dev` - Démarrer en mode développement avec nodemon
- `npm test` - Lancer les tests (à implémenter)

## 🚨 Gestion des erreurs

L'API retourne des réponses JSON standardisées :

**Succès :**
```json
{
  "success": true,
  "message": "Message de succès",
  "data": { ... }
}
```

**Erreur :**
```json
{
  "success": false,
  "message": "Message d'erreur",
  "errors": [...] // Détails des erreurs de validation
}
```

## 🔒 Sécurité

- Authentification JWT
- Hachage des mots de passe avec bcrypt
- Validation des données d'entrée
- Protection CORS
- Headers de sécurité avec Helmet
- Sanitisation des données

## 📊 Codes de statut HTTP

- `200` - Succès
- `201` - Créé avec succès
- `400` - Données invalides
- `401` - Non authentifié
- `403` - Non autorisé
- `404` - Ressource non trouvée
- `500` - Erreur serveur
