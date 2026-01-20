'use strict';

/**
 * Script pour créer des données de test
 * Exécuter avec: node scripts/create-test-data.js
 */

const { createStrapi } = require('@strapi/strapi');
const faker = require('faker/locale/fr');

// Configuration des données de test
const testData = {
  categories: [
    { nom: 'Politique', description: 'Actualités politiques nationales et internationales', couleur: '#E31E24' },
    { nom: 'Économie', description: 'Actualités économiques et financières', couleur: '#3498db' },
    { nom: 'Société', description: 'Faits de société et questions sociales', couleur: '#2ecc71' },
    { nom: 'Culture', description: 'Actualités culturelles et artistiques', couleur: '#9b59b6' },
    { nom: 'Sport', description: 'Actualités sportives', couleur: '#f39c12' },
  ],
  auteurs: [
    { 
      nom: 'Jean Dupont', 
      biographie: 'Journaliste politique avec plus de 10 ans d\'expérience.',
      email: 'jean.dupont@scoopafrique.com',
      fonction: 'Rédacteur en chef'
    },
    { 
      nom: 'Marie Martin', 
      biographie: 'Spécialiste des questions économiques.',
      email: 'marie.martin@scoopafrique.com',
      fonction: 'Éditeur économique'
    },
    { 
      nom: 'Pierre Durand', 
      biographie: 'Journaliste sportif passionné de football.',
      email: 'pierre.durand@scoopafrique.com',
      fonction: 'Journaliste sportif'
    },
  ],
};

// Générer des articles de test
function generateArticles(count, categories, auteurs) {
  const articles = [];
  
  for (let i = 0; i < count; i++) {
    const randomCategory = faker.random.arrayElement(categories);
    const randomAuteur = faker.random.arrayElement(auteurs);
    
    articles.push({
      titre: faker.lorem.sentence(),
      contenu: Array(5).fill().map(() => `<p>${faker.lorem.paragraph()}</p>`).join(''),
      resume: faker.lorem.paragraph(),
      date_publication: faker.date.recent(30),
      est_a_la_une: faker.datatype.boolean(),
      statut: faker.random.arrayElement(['brouillon', 'en_relecture', 'publie']),
      temps_lecture: faker.datatype.number({ min: 2, max: 15 }),
      categorie: randomCategory.id,
      auteur: randomAuteur.id,
      tags: [], // Les tags seront ajoutés plus tard
    });
  }
  
  return articles;
}

async function createTestData() {
  console.log('Début de la création des données de test...');
  
  // Initialiser Strapi
  const strapi = await createStrapi();
  
  try {
    // Créer les catégories
    console.log('Création des catégories...');
    const createdCategories = [];
    
    for (const categoryData of testData.categories) {
      const existingCategory = await strapi.query('api::categorie.categorie').findOne({
        where: { nom: categoryData.nom },
      });
      
      if (!existingCategory) {
        const category = await strapi.entityService.create('api::categorie.categorie', {
          data: categoryData,
        });
        createdCategories.push(category);
        console.log(`Catégorie créée: ${category.nom}`);
      } else {
        createdCategories.push(existingCategory);
        console.log(`Catégorie existante: ${existingCategory.nom}`);
      }
    }
    
    // Créer les auteurs
    console.log('\nCréation des auteurs...');
    const createdAuteurs = [];
    
    for (const auteurData of testData.auteurs) {
      const existingAuteur = await strapi.query('api::auteur.auteur').findOne({
        where: { email: auteurData.email },
      });
      
      if (!existingAuteur) {
        const auteur = await strapi.entityService.create('api::auteur.auteur', {
          data: auteurData,
        });
        createdAuteurs.push(auteur);
        console.log(`Auteur créé: ${auteur.nom}`);
      } else {
        createdAuteurs.push(existingAuteur);
        console.log(`Auteur existant: ${existingAuteur.nom}`);
      }
    }
    
    // Créer des articles
    console.log('\nCréation des articles...');
    const articles = generateArticles(10, createdCategories, createdAuteurs);
    
    for (const articleData of articles) {
      await strapi.entityService.create('api::article.article', {
        data: articleData,
      });
      console.log(`Article créé: ${articleData.titre}`);
    }
    
    console.log('\nDonnées de test créées avec succès!');
  } catch (error) {
    console.error('Erreur lors de la création des données de test:', error);
  } finally {
    // Détruire l'instance Strapi
    await strapi.destroy();
    process.exit(0);
  }
}

// Installer faker si nécessaire
if (!require('faker')) {
  console.log('Installation de faker...');
  const { execSync } = require('child_process');
  execSync('npm install faker@5.5.3 --save', { stdio: 'inherit' });
}

// Exécuter le script
createTestData();
