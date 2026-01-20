// Configuration personnalisée pour le panneau d'administration
export default {
  config: {
    // Personnalisation du menu principal
    menus: {
      // Réorganiser le menu pour mettre en avant le contenu
      content: ['api::article.article', 'api::categorie.categorie', 'api::auteur.auteur', 'api::tag.tag'],
      // Déplacer les paramètres en bas
      general: ['plugins::users-permissions.roles', 'plugins::users-permissions.users'],
    },
    // Personnalisation des notifications
    notifications: {
      releases: false, // Désactiver les notifications de mise à jour
    },
    // Personnalisation du header
    head: {
      favicon: '/uploads/favicon.ico',
    },
    // Personnalisation du tableau de bord
    locales: ['fr'],
    translations: {
      fr: {
        'app.components.LeftMenu.navbrand.title': 'Scoop Afrique',
        'app.components.LeftMenu.navbrand.workplace': 'Tableau de bord',
        'Auth.form.welcome.title': 'Bienvenue sur Scoop Afrique',
        'Auth.form.welcome.subtitle': 'Connectez-vous à votre compte',
        'HomePage.helmet.title': 'Tableau de bord - Scoop Afrique',
        'app.components.HomePage.welcome': 'Bienvenue sur votre tableau de bord',
      },
    },
    // Configuration du thème
    theme: {
      colors: {
        primary100: '#f6e6e6',
        primary200: '#e0b3b3',
        primary500: '#E31E24',
        primary600: '#c41a1f',
        primary700: '#a51519',
        buttonPrimary500: '#E31E24',
        buttonPrimary600: '#c41a1f',
        danger700: '#b72b1a',
      },
    },
  },
  bootstrap(app) {
    // Code d'initialisation personnalisé
    console.log('Scoop Afrique Admin Panel - Initialisé');
    
    // Ajouter des middlewares personnalisés si nécessaire
    app.use(async (ctx, next) => {
      await next();
    });
  },
  // Surcharge du composant de page d'accueil
  async register() {
    // Importer le composant personnalisé
    const customDashboard = () => import(/* webpackChunkName: 'custom-dashboard' */ './components/Dashboard/stats-widget');
    
    // Surcharger la page d'accueil
    const plugin = window.strapi.plugins['content-manager'];
    if (plugin) {
      plugin.injectContentManagerComponent('homePage', 'home-header', {
        name: 'CustomDashboard',
        Component: customDashboard,
      });
    }
  },
};
