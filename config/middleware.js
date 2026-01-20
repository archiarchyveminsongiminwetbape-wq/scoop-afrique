module.exports = [
  'strapi::errors',
  {
    name: 'strapi::security',
    config: {
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          'connect-src': ["'self'", 'https:'],
          'img-src': ["'self'", 'data:', 'blob:', 'res.cloudinary.com', 'dl.airtable.com', '*.amazonaws.com'],
          'media-src': ["'self'", 'data:', 'blob:', 'res.cloudinary.com', 'dl.airtable.com', '*.amazonaws.com'],
          upgradeInsecureRequests: null,
        },
      },
    },
  },
  {
    name: 'strapi::cors',
    config: {
      origin: ['http://localhost:3000', 'https://scoopafrique.com'],
      headers: ['Content-Type', 'Authorization', 'X-Frame-Options'],
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'],
      keepHeaderOnError: true,
    },
  },
  'strapi::poweredBy',
  'strapi::logger',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
  {
    name: 'global::rate-limit',
    config: {
      interval: { min: 1 }, // 1 minute
      max: 100, // limite de 100 requêtes par minute par IP
      headers: true,
      skip: (req) => {
        // Ne pas limiter les requêtes du panneau d'administration
        return req.path.startsWith('/admin') || 
               req.path.startsWith('/content-manager') ||
               req.path.startsWith('/upload') ||
               req.path.startsWith('/connect');
      },
    },
  },
];
