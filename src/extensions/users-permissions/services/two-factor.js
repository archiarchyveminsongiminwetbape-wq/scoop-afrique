'use strict';

const speakeasy = require('speakeasy');
const qrcode = require('qrcode');

module.exports = ({ strapi }) => ({
  async generateSecret(user) {
    const secret = speakeasy.generateSecret({ name: `Scoop Afrique (${user.email})` });
    
    // Sauvegarder le secret dans la base de données
    await strapi.entityService.update('plugin::users-permissions.user', user.id, {
      data: { twoFactorSecret: secret.base32 }
    });

    // Générer le QR code
    const qrCodeUrl = await qrcode.toDataURL(secret.otpauth_url);
    
    return {
      secret: secret.base32,
      qrCodeUrl
    };
  },

  async verifyToken(user, token) {
    const secret = user.twoFactorSecret;
    if (!secret) return false;

    return speakeasy.totp.verify({
      secret,
      encoding: 'base32',
      token,
      window: 1 // Tolère un décalage d'une fenêtre (30 secondes avant/après)
    });
  },

  async isTwoFactorEnabled(user) {
    return !!user.twoFactorEnabled;
  }
});
