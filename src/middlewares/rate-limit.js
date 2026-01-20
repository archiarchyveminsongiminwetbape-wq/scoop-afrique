'use strict';

const rateLimit = require('express-rate-limit');
const { RateLimitError } = require('@strapi/utils').errors;

module.exports = (config, { strapi }) => {
  const { interval = { min: 15 }, max = 100, headers = true, skip = () => false } = config;
  
  // Convertir l'intervalle en millisecondes
  const windowMs = interval.min * 60 * 1000;
  
  // Configuration du rate limiter
  const limiter = rateLimit({
    windowMs,
    max,
    headers,
    skip,
    handler: (req, res) => {
      throw new RateLimitError('Trop de requêtes, veuillez réessayer plus tard.', {
        code: 'RATE_LIMIT_EXCEEDED',
        status: 429,
        meta: {
          limit: max,
          window: `${interval.min} minutes`,
          resetTime: new Date(Date.now() + windowMs).toISOString(),
        },
      });
    },
    // Utiliser l'adresse IP du client comme clé
    keyGenerator: (req) => {
      return req.ip || req.connection.remoteAddress;
    },
  });

  return (ctx, next) => {
    // Si la requête doit être ignorée, passer au middleware suivant
    if (skip(ctx.request)) {
      return next();
    }

    // Utiliser le middleware de limitation de taux
    return new Promise((resolve, reject) => {
      limiter(ctx.request, ctx.response, (err) => {
        if (err) {
          return reject(err);
        }
        return resolve(next());
      });
    });
  };
};
