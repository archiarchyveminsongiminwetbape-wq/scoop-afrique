'use strict';

/**
 * stats controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::stats.stats', ({ strapi }) => ({
  async find(ctx) {
    try {
      // Récupérer les statistiques des articles
      const articles = await strapi.entityService.findMany('api::article.article', {
        fields: ['id', 'publishedAt', 'status'],
      });

      // Calculer les statistiques des articles
      const articleStats = {
        total: articles.length,
        published: articles.filter(a => a.status === 'publie').length,
        drafts: articles.filter(a => ['brouillon', 'en_revision'].includes(a.status)).length,
        // Calculer la moyenne d'articles par jour sur les 30 derniers jours
        avgPerDay: await calculateAvgArticlesPerDay(),
      };

      // Récupérer les statistiques des médias
      const mediaFiles = await strapi.entityService.findMany('plugin::upload.file', {
        fields: ['size', 'mime'],
      });

      // Calculer les statistiques des médias
      const mediaStats = {
        total: mediaFiles.length,
        images: mediaFiles.filter(f => f.mime.startsWith('image/')).length,
        videos: mediaFiles.filter(f => f.mime.startsWith('video/')).length,
        totalSize: formatBytes(mediaFiles.reduce((acc, file) => acc + file.size, 0)),
      };

      return {
        articles: articleStats,
        media: mediaStats,
        lastUpdated: new Date().toISOString(),
      };
    } catch (err) {
      console.error('Erreur lors de la récupération des statistiques:', err);
      ctx.throw(500, 'Impossible de récupérer les statistiques');
    }
  },
}));

// Fonction utilitaire pour calculer la moyenne d'articles par jour
async function calculateAvgArticlesPerDay() {
  // Récupérer les 30 derniers jours
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const articles = await strapi.entityService.findMany('api::article.article', {
    filters: {
      createdAt: { $gte: thirtyDaysAgo.toISOString() },
    },
    fields: ['createdAt'],
  });

  // Compter les articles par jour
  const articlesByDay = {};
  articles.forEach(article => {
    const date = new Date(article.createdAt).toISOString().split('T')[0];
    articlesByDay[date] = (articlesByDay[date] || 0) + 1;
  });

  // Calculer la moyenne
  const daysWithArticles = Object.keys(articlesByDay).length || 1;
  return articles.length / daysWithArticles;
}

// Fonction utilitaire pour formater la taille des fichiers
function formatBytes(bytes, decimals = 2) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}
