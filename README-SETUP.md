# Scoop Afrique - Guide d'Installation Complète

## 🚀 Installation du Projet

Ce guide vous aidera à installer et configurer le projet Scoop Afrique sur votre machine locale.

### 📋 Prérequis

- Node.js 18+ 
- npm 9+
- Git

### 🛠️ Étapes d'Installation

#### 1. Cloner le Repository

```bash
git clone https://github.com/archiarchyveminsongiminwetbape-wq/scoop-afrique.git
cd scoop-afrique
```

#### 2. Installation du Backend (Strapi)

```bash
cd backend
npm install
```

Une fois l'installation terminée, démarrez le backend :

```bash
npm run develop
```

Le backend sera accessible à : http://localhost:1337
- **Admin Panel** : http://localhost:1337/admin

#### 3. Installation du Frontend (Next.js)

Ouvrez un nouveau terminal et naviguez vers le dossier frontend :

```bash
cd frontend
npm install
```

Une fois l'installation terminée, démarrez le frontend :

```bash
npm run dev
```

Le frontend sera accessible à : http://localhost:3000

### 🔧 Configuration des Variables d'Environnement

Les fichiers d'environnement sont déjà créés mais vous pouvez les modifier :

**Backend (.env)** :
```
DATABASE_CLIENT=sqlite
DATABASE_FILENAME=.tmp/data.db
JWT_SECRET=your-jwt-secret-key-change-in-production
API_TOKEN_SALT=your-api-token-salt-change-in-production
APP_KEYS=your-app-keys-change-in-production
NODE_ENV=development
```

**Frontend (.env.local)** :
```
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
NEXT_PUBLIC_SITE_NAME=Scoop Afrique
```

### 📂 Structure du Projet

```
scoop-afrique/
├── backend/                 # API Strapi
│   ├── config/             # Configuration Strapi
│   ├── src/                # Code source du backend
│   ├── package.json        # Dépendances backend
│   └── .env               # Variables d'environnement
├── frontend/               # Application Next.js
│   ├── src/               # Code source du frontend
│   │   └── app/           # Pages App Router
│   ├── package.json       # Dépendances frontend
│   ├── .env.local         # Variables d'environnement
│   └── tailwind.config.js # Configuration Tailwind
└── README.md              # Documentation
```

### 🚀 Démarrage Rapide

1. **Installer les dépendances** :
   ```bash
   # Backend
   cd backend && npm install
   
   # Frontend (dans un autre terminal)
   cd frontend && npm install
   ```

2. **Démarrer les serveurs** :
   ```bash
   # Backend (Terminal 1)
   cd backend && npm run develop
   
   # Frontend (Terminal 2)
   cd frontend && npm run dev
   ```

3. **Accéder aux applications** :
   - Frontend : http://localhost:3000
   - Backend API : http://localhost:1337
   - Admin Panel : http://localhost:1337/admin

### 🎯 Prochaines Étapes

1. **Configurer le contenu dans Strapi** :
   - Accédez à http://localhost:1337/admin
   - Créez votre premier administrateur
   - Configurez les content-types (Articles, Catégories, Vidéos)

2. **Personnaliser le frontend** :
   - Modifiez les composants dans `src/app/`
   - Ajoutez vos propres styles et fonctionnalités

3. **Déploiement** :
   - Frontend : Vercel, Netlify
   - Backend : Railway, Heroku, DigitalOcean
   - Base de données : PostgreSQL pour la production

### 🐛 Dépannage

**Problèmes courants** :

1. **Port déjà utilisé** :
   - Changez les ports dans les fichiers de configuration
   - Ou arrêtez les processus utilisant ces ports

2. **Problèmes de dépendances** :
   - Supprimez `node_modules` et `package-lock.json`
   - Réinstallez avec `npm install`

3. **Problèmes de base de données** :
   - Supprimez le dossier `.tmp` dans le backend
   - Redémarrez le backend pour recréer la base de données

### 📞 Support

Pour toute question ou problème, veuillez consulter la documentation officielle :
- [Strapi Documentation](https://docs.strapi.io/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
