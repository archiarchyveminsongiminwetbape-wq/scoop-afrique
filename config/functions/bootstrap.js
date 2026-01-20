'use strict';

/**
 * An asynchronous bootstrap function that runs before
 * your application gets started.
 *
 * This gives you an opportunity to set up your data model,
 * run jobs, or perform some special logic.
 */

module.exports = async () => {
  // Démarrer les sauvegardes planifiées en production
  if (process.env.NODE_ENV === 'production') {
    const backupService = strapi.service('api::backup.backup');
    if (backupService && typeof backupService.setupScheduledBackups === 'function') {
      backupService.setupScheduledBackups();
      console.log('Sauvegardes automatiques configurées');
    }
  }

  // Configuration des rôles par défaut
  await setupDefaultRoles();

  // Vérifier si l'initialisation a déjà été effectuée
  const pluginStore = strapi.store({
    environment: '',
    type: 'type',
    name: 'setup',
  });

  const isInitialized = await pluginStore.get({ key: 'hasInitialized' });
  if (isInitialized) return;

  // Créer les rôles par défaut s'ils n'existent pas
  const roles = await Promise.all([
    // Rôle Administrateur
    strapi.query('admin::role').findOne({
      where: { code: 'strapi-super-admin' },
    }),
    
    // Rôle Journaliste/Éditeur
    strapi.query('admin::role').findOne({
      where: { code: 'journaliste-editor' },
    }),
    
    // Rôle Lecteur
    strapi.query('admin::role').findOne({
      where: { code: 'lecteur' },
    }),
  ]);

  // Créer le rôle Journaliste/Éditeur s'il n'existe pas
  if (!roles[1]) {
    await strapi.query('admin::role').create({
      data: {
        name: 'Journaliste/Éditeur',
        code: 'journaliste-editor',
        description: 'Peut créer et éditer du contenu, mais ne peut pas gérer les utilisateurs ou les paramètres du site',
      },
    });
  }

  // Créer le rôle Lecteur s'il n'existe pas
  if (!roles[2]) {
    await strapi.query('admin::role').create({
      data: {
        name: 'Lecteur',
        code: 'lecteur',
        description: 'Accès en lecture seule au contenu, sans accès au panneau d\'administration',
      },
    });
  }

  // Configurer les permissions pour le rôle Journaliste/Éditeur
  if (roles[1]) {
    // Permissions pour les articles
    await strapi.query('admin::permission').update({
      where: { role: roles[1].id, action: 'api::article.article.create' },
      data: { enabled: true },
    });
    
    await strapi.query('admin::permission').update({
      where: { role: roles[1].id, action: 'api::article.article.read' },
      data: { enabled: true },
    });
    
    await strapi.query('admin::permission').update({
      where: { role: roles[1].id, action: 'api::article.article.update' },
      data: { enabled: true },
    });
    
    await strapi.query('admin::permission').update({
      where: { role: roles[1].id, action: 'api::article.article.delete' },
      data: { enabled: true },
    });
    
    // Permissions pour les médias
    await strapi.query('admin::permission').update({
      where: { role: roles[1].id, action: 'plugin::upload.assets.create' },
      data: { enabled: true },
    });
    
    await strapi.query('admin::permission').update({
      where: { role: roles[1].id, action: 'plugin::upload.assets.read' },
      data: { enabled: true },
    });
    
    await strapi.query('admin::permission').update({
      where: { role: roles[1].id, action: 'plugin::upload.assets.update' },
      data: { enabled: true },
    });
    
    await strapi.query('admin::permission').update({
      where: { role: roles[1].id, action: 'plugin::upload.assets.download' },
      data: { enabled: true },
    });
    
    await strapi.query('admin::permission').update({
      where: { role: roles[1].id, action: 'plugin::upload.assets.copy-link' },
      data: { enabled: true },
    });
  }

  // Configurer les permissions pour le rôle Lecteur
  if (roles[2]) {
    // Permissions de lecture seule pour les articles
    await strapi.query('admin::permission').update({
      where: { role: roles[2].id, action: 'api::article.article.read' },
      data: { enabled: true },
    });
    
    // Désactiver l'accès au panneau d'administration
    await strapi.query('admin::permission').update({
      where: { role: roles[2].id, action: 'admin::users.read' },
      data: { enabled: false },
    });
  }

  // Marquer l'initialisation comme terminée
  await pluginStore.set({ key: 'hasInitialized', value: true });

  console.log('Configuration des rôles et permissions terminée');
};
