'use strict';

module.exports = {
  async create(ctx) {
    try {
      const backupService = strapi.service('api::backup.backup');
      const result = await backupService.createBackup();
      return result;
    } catch (error) {
      ctx.throw(500, 'Erreur lors de la création de la sauvegarde', { error });
    }
  },
};
