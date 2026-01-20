'use strict';

/**
 * Script pour créer des utilisateurs de test avec différents rôles
 * Exécuter avec: node scripts/create-test-users.js
 */

const { createCoreController } = require('@strapi/strapi').factories;
const { createStrapiInstance } = require('@strapi/strapi');
const bcrypt = require('bcryptjs');

// Configuration des utilisateurs de test
const testUsers = [
  {
    username: 'admin',
    email: 'admin@scoopafrique.com',
    password: 'Admin123!',
    role: 'Administrateur',
    firstname: 'Admin',
    lastname: 'Scoop',
  },
  {
    username: 'journaliste1',
    email: 'journaliste1@scoopafrique.com',
    password: 'Journaliste123!',
    role: 'Journaliste/Éditeur',
    firstname: 'Jean',
    lastname: 'Dupont',
  },
  {
    username: 'lecteur1',
    email: 'lecteur1@scoopafrique.com',
    password: 'Lecteur123!',
    role: 'Lecteur',
    firstname: 'Marie',
    lastname: 'Martin',
  },
];

async function createTestUsers() {
  console.log('Début de la création des utilisateurs de test...');
  
  // Initialiser Strapi
  const strapi = await createStrapiInstance();
  
  try {
    // Parcourir chaque utilisateur de test
    for (const userData of testUsers) {
      console.log(`Création de l'utilisateur: ${userData.username} (${userData.role})`);
      
      // Vérifier si l'utilisateur existe déjà
      const existingUser = await strapi.query('admin::user').findOne({
        where: { email: userData.email },
      });
      
      if (existingUser) {
        console.log(`L'utilisateur avec l'email ${userData.email} existe déjà.`);
        continue;
      }
      
      // Hasher le mot de passe
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      
      // Créer l'utilisateur
      await strapi.query('admin::user').create({
        data: {
          firstname: userData.firstname,
          lastname: userData.lastname,
          email: userData.email,
          username: userData.username,
          password: hashedPassword,
          registrationToken: null,
          isActive: true,
          roles: [], // Les rôles seront attribués après la création de l'utilisateur
        },
      });
      
      console.log(`Utilisateur ${userData.username} créé avec succès.`);
    }
    
    // Attribuer les rôles aux utilisateurs
    for (const userData of testUsers) {
      const user = await strapi.query('admin::user').findOne({
        where: { email: userData.email },
        populate: ['roles'],
      });
      
      if (!user) continue;
      
      // Trouver le rôle correspondant
      const role = await strapi.query('admin::role').findOne({
        where: { name: userData.role },
      });
      
      if (role) {
        await strapi.query('admin::user').update({
          where: { id: user.id },
          data: {
            roles: [role.id],
          },
        });
        
        console.log(`Rôle ${role.name} attribué à l'utilisateur ${user.username}`);
      }
    }
    
    console.log('Création des utilisateurs de test terminée avec succès!');
  } catch (error) {
    console.error('Erreur lors de la création des utilisateurs de test:', error);
  } finally {
    // Détruire l'instance Strapi
    await strapi.destroy();
    process.exit(0);
  }
}

// Exécuter le script
createTestUsers();
