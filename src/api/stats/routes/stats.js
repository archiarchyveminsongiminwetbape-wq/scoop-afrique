'use strict';

/**
 * stats router
 */

const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::stats.stats', {
  only: ['find'],
  config: {
    find: {
      auth: false, // Pour permettre l'accès sans authentification (à sécuriser en production)
      policies: [],
      middlewares: [],
    },
  },
});
