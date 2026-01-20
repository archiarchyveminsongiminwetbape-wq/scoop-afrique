module.exports = (/* { env } */) => ({
  auth: {
    secret: process.env.ADMIN_JWT_SECRET || 'votre-secret-jwt-tres-securise',
  },
  apiToken: {
    salt: process.env.API_TOKEN_SALT || 'votre-sel-pour-les-tokens',
  },
  transfer: {
    token: {
      salt: process.env.TRANSFER_TOKEN_SALT || 'votre-sel-pour-les-tokens-de-transfert',
    },
  },
  watchIgnoreFiles: [
    '**/config/sync/**',
  ],
  theme: {
    // Couleurs principales de Scoop Afrique
    colors: {
      primary100: '#f6e6e6',
      primary200: '#e0b3b3',
      primary500: '#E31E24', // Rouge Scoop Afrique
      primary600: '#c41a1f',
      primary700: '#a51519',
      buttonPrimary500: '#E31E24',
      buttonPrimary600: '#c41a1f',
      danger700: '#b72b1a'
    },
    // Personnalisation du logo
    logo: {
      path: '/uploads/logo-scoop-afrique.png', // Chemin vers votre logo
      width: 150,
    },
    // Personnalisation du menu
    menu: {
      logo: '/uploads/logo-icone.png', // Icône pour le menu réduit
    },
    // Personnalisation des polices
    fonts: {
      family: 'Inter, sans-serif',
      size: '0.9rem',
    },
  },
  // Personnalisation des vues
  translations: {
    fr: {
      'app.components.LeftMenu.navbrand.title': 'Scoop Afrique',
      'app.components.LeftMenu.navbrand.workplace': 'Tableau de bord',
      'Auth.form.welcome.title': 'Bienvenue sur Scoop Afrique',
      'Auth.form.welcome.subtitle': 'Connectez-vous à votre compte',
    },
  },
});
