'use strict';

module.exports = ({ strapi }) => ({
  async setup(ctx) {
    const user = ctx.state.user;
    if (!user) return ctx.unauthorized('Non autorisé');

    const twoFactorService = strapi.plugin('users-permissions').service('twoFactor');
    const { secret, qrCodeUrl } = await twoFactorService.generateSecret(user);
    
    return { secret, qrCodeUrl };
  },

  async verify(ctx) {
    const { token } = ctx.request.body;
    const user = ctx.state.user;
    if (!user) return ctx.unauthorized('Non autorisé');

    const twoFactorService = strapi.plugin('users-permissions').service('twoFactor');
    const isValid = await twoFactorService.verifyToken(user, token);
    
    if (!isValid) {
      return ctx.badRequest('Code 2FA invalide');
    }

    // Activer la 2FA pour l'utilisateur
    await strapi.entityService.update('plugin::users-permissions.user', user.id, {
      data: { twoFactorEnabled: true }
    });

    return { success: true };
  }
});
