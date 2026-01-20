'use strict';

module.exports = {
  routes: [
    {
      method: 'POST',
      path: '/backup',
      handler: 'backup.create',
      config: {
        policies: ['is-admin'],
        auth: { strategy: 'jwt' }
      }
    }
  ]
};
