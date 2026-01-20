export default ({ env }) => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  app: {
    keys: env.array('APP_KEYS'),
  },
  url: env('PUBLIC_URL', 'http://localhost:1337'),
  proxy: env.bool('IS_PROXIED', false),
  cron: {
    enabled: env.bool('CRON_ENABLED', false),
  },
  admin: {
    auth: {
      secret: env('ADMIN_JWT_SECRET'),
    },
    url: '/dashboard', // Chemin personnalisé pour le panneau d'administration
    autoOpen: false, // Ne pas ouvrir automatiquement le navigateur au démarrage
  },
  // Configuration CORS pour permettre les requêtes du frontend
  cors: {
    origin: env('CORS_ORIGIN', 'http://localhost:3000,http://127.0.0.1:3000'),
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'],
    headers: ['Content-Type', 'Authorization', 'Origin', 'Accept'],
    keepHeaderOnError: true,
  },
});
