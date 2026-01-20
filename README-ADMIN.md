# Administration de Scoop Afrique

Ce document fournit des informations sur la configuration et l'utilisation du panneau d'administration de Scoop Afrique.

## Accès à l'administration

- **URL d'administration** : `http://localhost:1337/admin`
- **Compte administrateur par défaut** :
  - Email : `admin@scoopafrique.com`
  - Mot de passe : `Admin123!`

## Rôles et permissions

### 1. Administrateur
- **Accès complet** à toutes les fonctionnalités
- **Peut** :
  - Gérer les utilisateurs et les rôles
  - Configurer les paramètres du site
  - Gérer tout le contenu
  - Accéder aux rapports et analyses

### 2. Journaliste/Éditeur
- **Accès limité** à la création et gestion de contenu
- **Peut** :
  - Créer, modifier et publier des articles
  - Gérer les médias (images, vidéos)
  - Gérer les catégories et les tags
- **Ne peut pas** :
  - Gérer les utilisateurs
  - Modifier les paramètres du site

### 3. Lecteur
- **Accès en lecture seule**
- **Peut** :
  - Voir les articles publiés
  - Effectuer des recherches
- **Ne peut pas** :
  - Accéder au panneau d'administration
  - Créer ou modifier du contenu

## Personnalisation du panneau d'administration

### Thème
Le thème a été personnalisé avec les couleurs de la marque Scoop Afrique (`#E31E24`).

### Configuration des vues
- Les articles sont affichés avec un aperçu du contenu
- Les médias sont organisés par catégories
- Les statistiques de lecture sont visibles pour les articles

## Création d'utilisateurs de test

Pour créer des utilisateurs de test avec différents rôles, exécutez :

```bash
node scripts/create-test-users.js
```

## Génération de données de test

Pour générer des données de test (articles, catégories, auteurs) :

```bash
node scripts/create-test-data.js
```

## Sécurité

- Tous les mots de passe sont hachés avec bcrypt
- Les sessions expirent après 30 minutes d'inactivité
- Les tentatives de connexion échouées sont limitées à 5 par heure par adresse IP

## Sauvegarde et restauration

### Sauvegarder la base de données

```bash
# Sauvegarder la base de données SQLite
cp .tmp/data.db .tmp/data.backup-$(date +%Y%m%d).db
```

### Restaurer la base de données

```bash
# Remplacer la base de données actuelle par une sauvegarde
cp .tmp/data.backup-20230101.db .tmp/data.db
```

## Dépannage

### Réinitialiser le mot de passe administrateur

1. Arrêtez le serveur Strapi
2. Exécutez :
   ```bash
   node node_modules/strapi/bin/strapi admin:reset-user-password
   ```
3. Suivez les instructions à l'écran

### Problèmes courants

- **Erreur de permission** : Assurez-vous que le serveur a les droits d'écriture sur les dossiers `public/uploads` et `.tmp`
- **Problèmes de base de données** : Vérifiez que le fichier `.tmp/data.db` n'est pas corrompu

## Support

Pour toute question ou problème, contactez l'équipe technique à l'adresse : `support@scoopafrique.com`
