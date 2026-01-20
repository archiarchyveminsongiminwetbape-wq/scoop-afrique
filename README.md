# Scoop Afrique - Plateforme Média

Plateforme d'information et de divertissement inspirée de Brut, spécialisée dans le contenu panafricain.

## 🚀 Technologies

- **Frontend**: Next.js 14 avec TypeScript et Tailwind CSS
- **Backend**: Strapi Headless CMS
- **Base de données**: SQLite (développement) / PostgreSQL (production)
- **Hébergement vidéo**: YouTube
- **CI/CD**: GitHub Actions

## 📂 Structure du projet

```
scoop-afrique/
├── frontend/          # Application Next.js
└── backend/           # API Strapi
```

## 🛠️ Installation

### Prérequis

- Node.js 18+
- npm 9+
- PostgreSQL (pour la production)

### Démarrage en développement

1. **Backend**
   ```bash
   cd backend
   npm install
   npm run develop
   ```
   - Accès admin : http://localhost:1337/admin

2. **Frontend**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   - Application : http://localhost:3000

## 🔧 Configuration

### Variables d'environnement

Créez un fichier `.env` dans chaque dossier avec les variables nécessaires.

**Frontend (`.env.local`)**
```
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
NEXT_PUBLIC_SITE_NAME=Scoop Afrique
```

**Backend (`.env`)**
```
DATABASE_CLIENT=sqlite
DATABASE_FILENAME=.tmp/data.db
JWT_SECRET=your-jwt-secret
```

## 🚀 Déploiement

Le projet peut être déployé sur des services comme:
- Vercel (frontend)
- Railway/Heroku (backend)
- PostgreSQL (base de données)
- Cloudinary (médias)

## 📝 Licence

[LICENSE]
