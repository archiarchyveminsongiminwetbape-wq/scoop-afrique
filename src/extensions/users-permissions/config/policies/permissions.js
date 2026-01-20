'use strict';

module.exports = async (ctx, next) => {
  if (ctx.state.user) {
    const twoFactorService = strapi.plugin('users-permissions').service('twoFactor');
    const isTwoFactorEnabled = await twoFactorService.isTwoFactorEnabled(ctx.state.user);
    
    if (isTwoFactorEnabled && !ctx.state.twoFactorVerified) {
      return ctx.unauthorized('Vérification 2FA requise');
    }
  }
  
  return next();
};
