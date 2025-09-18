# 🚀 Déploiement Vercel - API Santé+

## ✅ Base de données nettoyée
- 11 utilisateurs de test supprimés
- 3 plantes de test supprimées
- Base de données prête pour la production

## 🔧 Déploiement Vercel

### 1. Préparer le projet
```bash
# Dans le dossier api/
npm install
```

### 2. Variables d'environnement Vercel

Dans le dashboard Vercel, ajoutez ces variables :

```env
MONGODB_URI=mongodb+srv://kouadioguymosley_db_user:JdB8leg1JaC1be9H@santeplus.sccxqk8.mongodb.net/?retryWrites=true&w=majority&appName=santeplus
JWT_SECRET=santeplus_super_secret_jwt_key_2024_secure_production_vercel
NODE_ENV=production
CORS_ORIGIN=*
```

### 3. Déploiement

#### Option A: Via Vercel CLI
```bash
# Installer Vercel CLI
npm i -g vercel

# Se connecter
vercel login

# Déployer
vercel

# Déployer en production
vercel --prod
```

#### Option B: Via GitHub
1. Pousser le code sur GitHub
2. Aller sur [vercel.com](https://vercel.com)
3. Cliquer sur "New Project"
4. Connecter le repo GitHub
5. Configurer les variables d'environnement
6. Déployer

### 4. URL de l'API

Une fois déployée, l'API sera disponible sur :
```
https://votre-projet-api.vercel.app/api
```

## 📱 Mise à jour Flutter

Après le déploiement, mettez à jour `lib/services/api_service.dart` :

```dart
class ApiService {
  // Remplacer par votre URL Vercel
  static const String baseUrl = 'https://votre-projet-api.vercel.app/api';
  
  // ... reste du code
}
```

## 🧪 Test de l'API déployée

```bash
# Test health check
curl https://votre-projet-api.vercel.app/api/health

# Test inscription
curl -X POST https://votre-projet-api.vercel.app/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@example.com","password":"password123"}'
```

## 📋 Endpoints disponibles

- `GET /api/health` - Health check
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `GET /api/auth/me` - Profil utilisateur
- `GET /api/plants` - Liste des plantes
- `POST /api/plants` - Créer une plante
- `PUT /api/plants/:id` - Modifier une plante
- `DELETE /api/plants/:id` - Supprimer une plante
- `POST /api/plants/:id/like` - Aimer une plante
- `GET /api/plants/categories` - Catégories

---

**🎉 Votre API est prête pour le déploiement !**
