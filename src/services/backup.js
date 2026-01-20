'use strict';

const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const cron = require('node-cron');

module.exports = ({ strapi }) => ({
  async createBackup() {
    const backupDir = path.join(process.cwd(), 'backups');
    if (!fs.existsSync(backupDir)) {
      fs.mkdirSync(backupDir, { recursive: true });
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backupFile = path.join(backupDir, `backup-${timestamp}.db`);

    // Copier la base de données SQLite
    await new Promise((resolve, reject) => {
      exec(`sqlite3 .tmp/data.db .dump > ${backupFile}`, (error, stdout, stderr) => {
        if (error) {
          console.error('Erreur lors de la sauvegarde de la base de données:', error);
          return reject(error);
        }
        resolve();
      });
    });

    // Sauvegarder les fichiers uploadés
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    if (fs.existsSync(uploadsDir)) {
      const uploadsBackupDir = path.join(backupDir, 'uploads');
      if (!fs.existsSync(uploadsBackupDir)) {
        fs.mkdirSync(uploadsBackupDir, { recursive: true });
      }
      
      // Copier les fichiers uploadés
      await new Promise((resolve, reject) => {
        exec(`xcopy "${uploadsDir}" "${path.join(uploadsBackupDir, timestamp)}\" /E /I /H /Y`, (error) => {
          if (error) {
            console.error('Erreur lors de la sauvegarde des fichiers uploadés:', error);
            return reject(error);
          }
          resolve();
        });
      });
    }

    return { success: true, file: backupFile };
  },

  setupScheduledBackups() {
    // Planifier une sauvegarde quotidienne à minuit
    cron.schedule('0 0 * * *', async () => {
      try {
        const result = await this.createBackup();
        console.log('Sauvegarde automatique effectuée:', result.file);
        
        // Envoyer une notification
        await this.notifyBackupSuccess(result.file);
      } catch (error) {
        console.error('Échec de la sauvegarde automatique:', error);
        await this.notifyBackupFailure(error);
      }
    }, {
      timezone: 'Africa/Douala'
    });
  },

  async notifyBackupSuccess(backupFile) {
    try {
      await strapi.plugins['email'].services.email.send({
        to: 'admin@scoopafrique.com',
        from: 'noreply@scoopafrique.com',
        subject: 'Sauvegarde réussie - Scoop Afrique',
        text: `La sauvegarde a été effectuée avec succès. Fichier : ${backupFile}`,
      });
    } catch (error) {
      console.error('Erreur lors de l\'envoi de la notification de sauvegarde:', error);
    }
  },

  async notifyBackupFailure(error) {
    try {
      await strapi.plugins['email'].services.email.send({
        to: 'admin@scoopafrique.com',
        from: 'noreply@scoopafrique.com',
        subject: 'Échec de la sauvegarde - Scoop Afrique',
        text: `La sauvegarde automatique a échoué : ${error.message}`,
      });
    } catch (emailError) {
      console.error('Erreur lors de l\'envoi de la notification d\'échec:', emailError);
    }
  }
});
